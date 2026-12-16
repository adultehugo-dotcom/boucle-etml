import fs from 'node:fs';
import path from 'node:path';
import initSqlJs from 'sql.js';
import { ALL_CARDS, ALL_EXERCISES, ALL_LESSONS, MODULES, MODULE_MAP, MODULE_STATS, RECOMMENDED_ORDER } from '../src/data';
import type { Exercise, FillExercise, SqlExercise, CodeExercise } from '../src/data/types';

const errors: string[] = [];
const warnings: string[] = [];
const sqlExercises: SqlExercise[] = [];
const fail = (msg: string) => errors.push(msg);
const warn = (msg: string) => warnings.push(msg);

function deepEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (typeof a === 'number' && typeof b === 'number' && Number.isNaN(a) && Number.isNaN(b)) return true;
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((v, i) => deepEqual(v, b[i]));
  }
  const ka = Object.keys(a as object);
  const kb = Object.keys(b as object);
  if (ka.length !== kb.length) return false;
  return ka.every((k) => Object.prototype.hasOwnProperty.call(b, k) && deepEqual((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]));
}

// 1. Structure & unicité
const expectedIds = new Set(RECOMMENDED_ORDER);
if (MODULES.length !== RECOMMENDED_ORDER.length) fail(`Modules: ${MODULES.length} chargés, ${RECOMMENDED_ORDER.length} attendus dans RECOMMENDED_ORDER`);
for (const id of RECOMMENDED_ORDER) if (!MODULE_MAP[id]) fail(`Module manquant: ${id}`);
for (const m of MODULES) if (!expectedIds.has(m.id)) fail(`Module non listé dans RECOMMENDED_ORDER: ${m.id}`);

const seenIds = new Set<string>();
const register = (kind: string, id: string) => {
  if (seenIds.has(id)) fail(`ID dupliqué (${kind}): ${id}`);
  seenIds.add(id);
};

for (const m of MODULES) {
  register('module', m.id);
  if (!m.title || !m.tagline || !m.description) fail(`${m.id}: champs descriptifs manquants`);
  if (!m.objectives || m.objectives.length < 3) fail(`${m.id}: moins de 3 objectifs`);
  if (m.lessons.length < 2) fail(`${m.id}: moins de 2 leçons`);
  if (m.exercises.length < 5) fail(`${m.id}: moins de 5 exercices`);
  if (m.flashcards.length < 4) fail(`${m.id}: moins de 4 cartes`);
  const lessonTypes = new Set<string>();
  for (const l of m.lessons) {
    register('leçon', l.id);
    if (!l.id.startsWith(`${m.id}-l`)) fail(`${l.id}: préfixe inattendu pour ${m.id}`);
    if (!l.title || !l.summary) fail(`${l.id}: titre ou résumé manquant`);
    if (!(l.duration >= 3 && l.duration <= 25)) fail(`${l.id}: durée invalide (${l.duration})`);
    if (!Array.isArray(l.blocks) || l.blocks.length < 4) fail(`${l.id}: moins de 4 blocs`);
    if (!Array.isArray(l.takeaways) || l.takeaways.length !== 3) fail(`${l.id}: il faut exactement 3 takeaways`);
    for (const b of l.blocks) lessonTypes.add(b.type);
    if (l.blocks.some((b) => (b.type === 'p' || b.type === 'callout') && !b.text)) fail(`${l.id}: bloc texte vide`);
  }
  if (!lessonTypes.has('p')) fail(`${m.id}: aucune leçon avec un paragraphe`);
  if (!lessonTypes.has('table') && !lessonTypes.has('code')) warn(`${m.id}: ni tableau ni code dans les leçons`);

  for (const c of m.flashcards) {
    register('carte', c.id);
    if (c.moduleId !== m.id) fail(`${c.id}: moduleId incorrect (${c.moduleId})`);
    if (!c.front || !c.back) fail(`${c.id}: recto/verso vide`);
  }
  for (const e of m.exercises) {
    register('exercice', e.id);
    if (e.moduleId !== m.id) fail(`${e.id}: moduleId incorrect (${e.moduleId})`);
    if (!e.title || !e.prompt || !e.explanation) fail(`${e.id}: titre, énoncé ou explication manquant`);
    if (!['facile', 'moyen', 'difficile'].includes(e.difficulty)) fail(`${e.id}: difficulté invalide`);
    validateExercise(e);
  }
}

function validateExercise(e: Exercise) {
  if (e.type === 'qcm') {
    if (!Array.isArray(e.options) || e.options.length < 2) fail(`${e.id}: options insuffisantes`);
    if (!Number.isInteger(e.correct) || e.correct < 0 || e.correct >= e.options.length) fail(`${e.id}: index correct invalide`);
    if (new Set(e.options).size !== e.options.length) warn(`${e.id}: options en double`);
  }
  if (e.type === 'multi') {
    if (!Array.isArray(e.options) || e.options.length < 3) fail(`${e.id}: options insuffisantes`);
    if (!Array.isArray(e.correct) || e.correct.length < 2) fail(`${e.id}: multi doit avoir au moins 2 bonnes réponses`);
    if (e.correct.some((i) => !Number.isInteger(i) || i < 0 || i >= e.options.length)) fail(`${e.id}: index correct invalide`);
    if (new Set(e.correct).size !== e.correct.length) fail(`${e.id}: index correct en double`);
  }
  if (e.type === 'truefalse' && typeof e.correct !== 'boolean') fail(`${e.id}: correct doit être booléen`);
  if (e.type === 'match') {
    if (!Array.isArray(e.pairs) || e.pairs.length < 3) fail(`${e.id}: moins de 3 paires`);
    if (new Set(e.pairs.map((p) => p.left)).size !== e.pairs.length) fail(`${e.id}: paires left en double`);
    if (new Set(e.pairs.map((p) => p.right)).size !== e.pairs.length) fail(`${e.id}: paires right en double`);
  }
  if (e.type === 'order') {
    if (!Array.isArray(e.items) || e.items.length < 3) fail(`${e.id}: moins de 3 éléments à ordonner`);
    if (new Set(e.items).size !== e.items.length) fail(`${e.id}: éléments en double`);
  }
  if (e.type === 'fill') validateFill(e);
  if (e.type === 'debug') {
    const lines = e.code.split('\n');
    if (!Number.isInteger(e.buggyLine) || e.buggyLine < 1 || e.buggyLine > lines.length) fail(`${e.id}: buggyLine hors limites (${e.buggyLine}/${lines.length})`);
    if (!e.fixedCode || !e.lang) fail(`${e.id}: fixedCode ou lang manquant`);
  }
  if (e.type === 'code') validateCodeSolution(e);
  if (e.type === 'sql') sqlExercises.push(e);
  if (e.type === 'open' && (!e.modelAnswer || e.modelAnswer.length < 40)) fail(`${e.id}: réponse modèle trop courte`);
}

function validateFill(e: FillExercise) {
  const markers = [...e.text.matchAll(/\[\[(\d+)\]\]/g)].map((m) => Number(m[1]));
  const expected = Array.from({ length: e.blanks.length }, (_, i) => i + 1);
  const unique = [...new Set(markers)].sort((a, b) => a - b);
  if (unique.length !== markers.length) fail(`${e.id}: placeholder [[n]] répété`);
  if (JSON.stringify(unique) !== JSON.stringify(expected)) fail(`${e.id}: placeholders ${JSON.stringify(unique)} != blanks ${JSON.stringify(expected)}`);
  e.blanks.forEach((b, i) => {
    if (!Array.isArray(b.accept) || b.accept.length === 0 || b.accept.some((a) => !a || !a.trim())) fail(`${e.id}: blank ${i + 1} sans réponse acceptée`);
  });
}

function validateCodeSolution(e: CodeExercise) {
  if (!Array.isArray(e.tests) || e.tests.length < 2) fail(`${e.id}: moins de 2 tests`);
  try {
    const fn = new Function(`${e.solution}\n; return typeof ${e.functionName} === 'function' ? ${e.functionName} : undefined;`)();
    if (typeof fn !== 'function') {
      fail(`${e.id}: fonction ${e.functionName} introuvable dans la solution`);
      return;
    }
    e.tests.forEach((t, i) => {
      try {
        const received = fn(...t.args);
        if (!deepEqual(received, t.expected)) {
          fail(`${e.id}: test ${i + 1} échoue — attendu ${JSON.stringify(t.expected)}, obtenu ${JSON.stringify(received)} (args ${JSON.stringify(t.args)})`);
        }
      } catch (err) {
        fail(`${e.id}: test ${i + 1} lève une erreur — ${err instanceof Error ? err.message : String(err)}`);
      }
    });
    try {
      const starterFn = new Function(`${e.starter}\n; return typeof ${e.functionName} === 'function' ? ${e.functionName} : undefined;`)();
      if (typeof starterFn === 'function' && e.tests.every((t) => deepEqual(starterFn(...t.args), t.expected))) {
        warn(`${e.id}: le code de départ passe déjà tous les tests`);
      }
    } catch {
      /* un starter incomplet peut ne pas compiler, c'est acceptable */
    }
  } catch (err) {
    fail(`${e.id}: la solution ne compile pas — ${err instanceof Error ? err.message : String(err)}`);
  }
}

// 2. SQL dans SQLite réel
const wasmPath = path.resolve('node_modules/sql.js/dist/sql-wasm.wasm');
if (!fs.existsSync(wasmPath)) fail(`wasm sql.js introuvable: ${wasmPath}`);
const SQL = await initSqlJs({ locateFile: () => wasmPath });
const norm = (v: unknown) => (v === null || v === undefined ? null : typeof v === 'number' ? v : String(v));
const rowKey = (row: (string | number | null)[]) => JSON.stringify(row.map((v) => (v === null ? [0] : [typeof v, v])));

for (const e of sqlExercises) {
  const db = new SQL.Database();
  try {
    db.run(e.schema);
    db.run(e.seed);
    const res = db.exec(e.solution);
    if (!res.length) {
      fail(`${e.id}: la solution SQL ne renvoie aucun résultat`);
      continue;
    }
    const last = res[res.length - 1];
    const cols = last.columns.map((c) => c.trim().toLowerCase());
    const expectedCols = e.columns.map((c) => c.trim().toLowerCase());
    const idx = expectedCols.map((c) => cols.indexOf(c));
    const colsOk = idx.every((i) => i >= 0) && last.columns.length === e.columns.length;
    if (!colsOk) fail(`${e.id}: colonnes SQL — attendu ${JSON.stringify(e.columns)}, obtenu ${JSON.stringify(last.columns)}`);
    const mapped = last.values.map((row) => idx.map((i) => norm(i >= 0 ? row[i] : null)));
    const expected = e.expected.map((row) => row.map(norm));
    let rowsOk = mapped.length === expected.length;
    if (rowsOk) {
      if (e.ordered) rowsOk = mapped.every((row, i) => rowKey(row) === rowKey(expected[i]));
      else rowsOk = mapped.map(rowKey).sort().every((k, i) => k === expected.map(rowKey).sort()[i]);
    }
    if (!rowsOk) fail(`${e.id}: lignes SQL — attendu ${JSON.stringify(e.expected)}, obtenu ${JSON.stringify(mapped)}`);
  } catch (err) {
    fail(`${e.id}: erreur SQL — ${err instanceof Error ? err.message : String(err)}`);
  } finally {
    db.close();
  }
}

// 3. Couverture des types
const typeCounts: Record<string, number> = {};
for (const e of ALL_EXERCISES) typeCounts[e.type] = (typeCounts[e.type] ?? 0) + 1;

console.log('=== BOUCLE — VALIDATION DU CONTENU ===');
console.log(`Modules: ${MODULE_STATS.modules} · Leçons: ${MODULE_STATS.lessons} · Exercices: ${MODULE_STATS.exercises} · Cartes: ${MODULE_STATS.cards}`);
console.log('Répartition des exercices:', typeCounts);
console.log(`SQL testés: ${sqlExercises.length} · Code testé: ${ALL_EXERCISES.filter((e) => e.type === 'code').length}`);
if (warnings.length) {
  console.log(`\nAvertissements (${warnings.length}):`);
  warnings.forEach((w) => console.log('  ⚠', w));
}
if (errors.length) {
  console.log(`\nERREURS (${errors.length}):`);
  errors.forEach((e) => console.log('  ✗', e));
  process.exit(1);
}
console.log('\n✓ Tout le contenu est valide.');
