/// <reference types="vite/client" />

export interface LogEntry {
  level: 'log' | 'info' | 'warn' | 'error';
  text: string;
}

export interface TestResultView {
  ok: boolean;
  args: unknown[];
  expected: unknown;
  received: unknown;
  label?: string;
  error?: string;
}

export interface RunJsResult {
  ok: boolean;
  logs: LogEntry[];
  error?: string;
  value?: unknown;
  durationMs: number;
}

export interface TestsRunResult {
  ok: boolean;
  passed: number;
  total: number;
  results: TestResultView[];
  logs: LogEntry[];
  error?: string;
  durationMs: number;
}

const WORKER_SOURCE = String.raw`
const MAX_LOGS = 120;

function fmt(value) {
  if (typeof value === 'string') return value;
  if (value === undefined) return 'undefined';
  if (value === null) return 'null';
  if (typeof value === 'function') return '[Function ' + (value.name || 'anonyme') + ']';
  if (typeof value === 'number' || typeof value === 'boolean' || typeof value === 'bigint') return String(value);
  if (value instanceof Error) return value.name + ': ' + value.message;
  try { return JSON.stringify(value); } catch (e) { return String(value); }
}

function serialize(value) {
  if (value === undefined) return { __special: 'undefined' };
  if (typeof value === 'function') return { __special: 'function' };
  if (typeof value === 'number' && Number.isNaN(value)) return { __special: 'NaN' };
  if (typeof value === 'number' && !Number.isFinite(value)) return { __special: String(value) };
  try { return JSON.parse(JSON.stringify(value)); } catch (e) { return { __special: String(value) }; }
}

function deepEqual(a, b) {
  if (a === b) return true;
  if (typeof a === 'number' && typeof b === 'number' && Number.isNaN(a) && Number.isNaN(b)) return true;
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) if (!deepEqual(a[i], b[i])) return false;
    return true;
  }
  const ka = Object.keys(a);
  const kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  for (const k of ka) {
    if (!Object.prototype.hasOwnProperty.call(b, k)) return false;
    if (!deepEqual(a[k], b[k])) return false;
  }
  return true;
}

function errorMessage(err) {
  if (err && typeof err === 'object') {
    const name = err.name || 'Erreur';
    const msg = err.message || String(err);
    return name + ': ' + msg;
  }
  return String(err);
}

self.onmessage = async function (event) {
  const data = event.data || {};
  const id = data.id;
  const logs = [];
  const fakeConsole = {};
  ['log', 'info', 'warn', 'error'].forEach(function (level) {
    fakeConsole[level] = function () {
      if (logs.length < MAX_LOGS) {
        const args = Array.prototype.slice.call(arguments);
        logs.push({ level: level, text: args.map(fmt).join(' ') });
      }
    };
  });
  fakeConsole.table = fakeConsole.log;
  fakeConsole.clear = function () {};
  fakeConsole.debug = fakeConsole.log;
  const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;

  if (data.mode === 'run') {
    try {
      const fn = new AsyncFunction('console', '"use strict";\n' + String(data.code || ''));
      const value = await fn(fakeConsole);
      self.postMessage({ id: id, ok: true, logs: logs, value: serialize(value) });
    } catch (err) {
      self.postMessage({ id: id, ok: false, logs: logs, error: errorMessage(err) });
    }
    return;
  }

  if (data.mode === 'tests') {
    const tests = data.tests || [];
    const fnName = data.functionName;
    try {
      const code = String(data.code || '');
      const wrapped = '"use strict";\n' + code + '\n; return typeof ' + fnName + ' === "function" ? ' + fnName + ' : undefined;';
      const fn = new AsyncFunction('console', wrapped);
      const candidate = await fn(fakeConsole);
      if (typeof candidate !== 'function') {
        self.postMessage({
          id: id,
          ok: false,
          error: 'La fonction ' + fnName + ' est introuvable. Vérifie son nom et sa définition.',
          logs: logs,
          passed: 0,
          total: tests.length,
          results: []
        });
        return;
      }
      const results = [];
      for (const test of tests) {
        try {
          const received = await candidate.apply(null, test.args || []);
          results.push({
            ok: deepEqual(received, test.expected),
            args: test.args || [],
            expected: test.expected,
            received: serialize(received),
            label: test.label || ''
          });
        } catch (err) {
          results.push({
            ok: false,
            args: test.args || [],
            expected: test.expected,
            received: { __special: 'undefined' },
            error: errorMessage(err),
            label: test.label || ''
          });
        }
      }
      const passed = results.filter(function (r) { return r.ok; }).length;
      self.postMessage({ id: id, ok: passed === results.length, passed: passed, total: results.length, results: results, logs: logs });
    } catch (err) {
      self.postMessage({
        id: id,
        ok: false,
        error: errorMessage(err),
        logs: logs,
        passed: 0,
        total: tests.length,
        results: []
      });
    }
  }
};
`;

let requestCounter = 0;

function dispatchToWorker(payload: Record<string, unknown>, timeoutMs: number): Promise<Record<string, unknown>> {
  return new Promise((resolve) => {
    const id = ++requestCounter;
    let settled = false;
    let worker: Worker;
    const blob = new Blob([WORKER_SOURCE], { type: 'application/javascript' });
    const url = URL.createObjectURL(blob);
    const finish = (data: Record<string, unknown>) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      try {
        worker.terminate();
      } catch {
        /* noop */
      }
      URL.revokeObjectURL(url);
      resolve(data);
    };
    const timer = window.setTimeout(() => {
      finish({
        id,
        ok: false,
        error: "Le code a mis trop de temps à répondre (limite : 4 secondes). Vérifie qu'il n'y a pas de boucle infinie.",
        logs: [],
        results: [],
        passed: 0,
        total: Array.isArray(payload.tests) ? payload.tests.length : 0,
      });
    }, timeoutMs);
    try {
      worker = new Worker(url);
      worker.onmessage = (event: MessageEvent) => {
        const data = event.data as Record<string, unknown>;
        if (data && data.id === id) finish(data);
      };
      worker.onerror = (event) => {
        finish({
          id,
          ok: false,
          error: event.message || "Le code n'a pas pu être exécuté.",
          logs: [],
          results: [],
          passed: 0,
          total: Array.isArray(payload.tests) ? payload.tests.length : 0,
        });
      };
      worker.postMessage({ ...payload, id });
    } catch (err) {
      finish({ id, ok: false, error: String(err), logs: [], results: [], passed: 0, total: 0 });
    }
  });
}

export async function runJsCode(code: string): Promise<RunJsResult> {
  const start = performance.now();
  if (!code.trim()) {
    return { ok: false, logs: [], error: 'Écris au moins une ligne de code avant de lancer.', durationMs: 0 };
  }
  const data = await dispatchToWorker({ mode: 'run', code }, 4000);
  return {
    ok: Boolean(data.ok),
    logs: (data.logs as LogEntry[]) ?? [],
    error: data.error as string | undefined,
    value: data.value,
    durationMs: Math.round(performance.now() - start),
  };
}

export async function runJsTests(
  code: string,
  functionName: string,
  tests: { args: unknown[]; expected: unknown; label?: string }[],
): Promise<TestsRunResult> {
  const start = performance.now();
  if (!code.trim()) {
    return {
      ok: false,
      passed: 0,
      total: tests.length,
      results: [],
      logs: [],
      error: 'Le code est vide. Complète la fonction avant de lancer les tests.',
      durationMs: 0,
    };
  }
  const data = await dispatchToWorker({ mode: 'tests', code, functionName, tests }, 4000);
  return {
    ok: Boolean(data.ok),
    passed: Number(data.passed ?? 0),
    total: Number(data.total ?? tests.length),
    results: (data.results as TestResultView[]) ?? [],
    logs: (data.logs as LogEntry[]) ?? [],
    error: data.error as string | undefined,
    durationMs: Math.round(performance.now() - start),
  };
}

export function formatRuntimeValue(value: unknown): string {
  if (value && typeof value === 'object' && '__special' in value) {
    const special = (value as { __special: string }).__special;
    if (special === 'undefined') return 'undefined';
    if (special === 'function') return '[Function]';
    return special;
  }
  if (typeof value === 'string') return JSON.stringify(value);
  if (value === undefined) return 'undefined';
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}
