import type { SqlJsStatic } from 'sql.js';

export interface SqlResult {
  columns: string[];
  rows: (string | number | null)[][];
  rowCount: number;
}

let sqlPromise: Promise<SqlJsStatic> | null = null;

/** Charge sql.js et son WASM à la demande (allège le chargement initial du site). */
function getSqlEngine(): Promise<SqlJsStatic> {
  if (!sqlPromise) {
    sqlPromise = (async () => {
      const [sqlModule, wasmModule] = await Promise.all([
        import('sql.js'),
        import('sql.js/dist/sql-wasm.wasm?url'),
      ]);
      const initSqlJs = sqlModule.default;
      return initSqlJs({ locateFile: () => wasmModule.default });
    })();
  }
  return sqlPromise;
}

/**
 * Exécute une requête sur une base SQLite neuve, initialisée avec `schema` puis `seed`.
 * Retourne le dernier jeu de résultats (utile si la requête contient plusieurs instructions).
 */
export async function runSql(schema: string, seed: string, query: string): Promise<SqlResult> {
  const trimmed = query.trim();
  if (!trimmed) throw new Error('Écris une requête SQL avant de l’exécuter.');
  const SQL = await getSqlEngine();
  const db = new SQL.Database();
  try {
    if (schema.trim()) db.run(schema);
    if (seed.trim()) db.run(seed);
    const results = db.exec(trimmed);
    if (!results.length) {
      return { columns: [], rows: [], rowCount: 0 };
    }
    const last = results[results.length - 1];
    const rows = last.values.map((row) =>
      row.map((value) => (typeof value === 'number' || typeof value === 'string' || value === null ? value : String(value))),
    ) as (string | number | null)[][];
    return { columns: last.columns, rows, rowCount: rows.length };
  } catch (err) {
    throw new Error(cleanSqlError(err));
  } finally {
    db.close();
  }
}

function cleanSqlError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  return raw.replace(/^Error:\s*/i, '').replace(/^near "([^"]+)": syntax error$/i, 'Erreur de syntaxe près de « $1 ».');
}

export interface SqlTestResult {
  ok: boolean;
  columnsMatch: boolean;
  rowsMatch: boolean;
  result?: SqlResult;
  error?: string;
  expectedColumns: string[];
  expectedRows: (string | number | null)[][];
}

function normalizeValue(value: unknown): string | number | null {
  if (value === null || value === undefined) return null;
  if (typeof value === 'number') return Number.isFinite(value) ? value : String(value);
  if (typeof value === 'string') return value;
  return String(value);
}

function rowKey(row: (string | number | null)[]): string {
  return JSON.stringify(row.map((v) => (v === null ? [0] : [typeof v, v])));
}

export function compareSqlRows(
  result: SqlResult,
  expectedColumns: string[],
  expectedRows: (string | number | null)[][],
  ordered = false,
): { columnsMatch: boolean; rowsMatch: boolean; mappedRows: (string | number | null)[][] } {
  const lowerResultCols = result.columns.map((c) => c.trim().toLowerCase());
  const indices = expectedColumns.map((col) => lowerResultCols.indexOf(col.trim().toLowerCase()));
  const columnsMatch = indices.every((i) => i >= 0) && result.columns.length === expectedColumns.length;
  if (!columnsMatch) {
    return { columnsMatch: false, rowsMatch: false, mappedRows: [] };
  }
  const mappedRows = result.rows.map((row) => indices.map((i) => normalizeValue(row[i])));
  const normExpected = expectedRows.map((row) => row.map(normalizeValue));
  let rowsMatch = mappedRows.length === normExpected.length;
  if (rowsMatch) {
    if (ordered) {
      rowsMatch = mappedRows.every((row, i) => rowKey(row) === rowKey(normExpected[i]));
    } else {
      const a = mappedRows.map(rowKey).sort();
      const b = normExpected.map(rowKey).sort();
      rowsMatch = a.every((key, i) => key === b[i]);
    }
  }
  return { columnsMatch, rowsMatch, mappedRows };
}

export async function testSqlExercise(
  schema: string,
  seed: string,
  query: string,
  expectedColumns: string[],
  expectedRows: (string | number | null)[][],
  ordered = false,
): Promise<SqlTestResult> {
  try {
    const result = await runSql(schema, seed, query);
    const cmp = compareSqlRows(result, expectedColumns, expectedRows, ordered);
    return {
      ok: cmp.columnsMatch && cmp.rowsMatch,
      columnsMatch: cmp.columnsMatch,
      rowsMatch: cmp.rowsMatch,
      result: { ...result, rows: cmp.mappedRows.length ? cmp.mappedRows : result.rows },
      expectedColumns,
      expectedRows,
    };
  } catch (err) {
    return {
      ok: false,
      columnsMatch: false,
      rowsMatch: false,
      error: err instanceof Error ? err.message : String(err),
      expectedColumns,
      expectedRows,
    };
  }
}
