import { useState } from 'react';
import { Eraser, Loader2, Play, RotateCcw, Sparkles } from 'lucide-react';
import { runJsCode, type LogEntry } from '../../lib/codeRunner';
import { cx } from '../../lib/utils';
import { CodeEditor } from '../../components/CodeEditor';

interface Preset {
  id: string;
  label: string;
  code: string;
}

const PRESETS: Preset[] = [
  {
    id: 'boucle',
    label: 'Boucle & tableau',
    code: `const notes = [12, 8, 15, 6, 11];
let total = 0;

for (const note of notes) {
  total += note;
}

console.log("Notes :", notes);
console.log("Somme :", total);
console.log("Moyenne :", total / notes.length);`,
  },
  {
    id: 'map',
    label: 'map & filter',
    code: `const prix = [12, 45, 8, 30, 17];

// Remise de 20 % sur chaque prix
const remises = prix.map((p) => Math.round(p * 0.8 * 100) / 100);

// On garde seulement les prix remisés au-dessus de 20
const chers = remises.filter((p) => p > 20);

console.log("Prix remisés :", remises);
console.log("Au-dessus de 20 :", chers);`,
  },
  {
    id: 'objet',
    label: 'Objet & destructuring',
    code: `const apprenant = {
  prenom: "Lina",
  module: "319",
  progression: 72,
};

const { prenom, module: mod, progression } = apprenant;

console.log(\`\${prenom} suit le module \${mod} (\${progression} %).\`);
console.log(
  progression >= 50 ? "Bonne dynamique !" : "Encore un petit effort."
);`,
  },
  {
    id: 'recursif',
    label: 'Récursivité',
    code: `function factorielle(n) {
  if (n <= 1) return 1; // cas de base
  return n * factorielle(n - 1); // appel récursif
}

for (let n = 1; n <= 6; n++) {
  console.log(\`\${n}! = \${factorielle(n)}\`);
}`,
  },
  {
    id: 'async',
    label: 'Asynchrone (await)',
    code: `function attendre(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function chargerProfil() {
  console.log("Chargement du profil…");
  await attendre(300);
  return { nom: "Sam", role: "dev" };
}

const profil = await chargerProfil();
console.log("Profil chargé :", profil);`,
  },
];

const DEFIS = [
  {
    title: 'Inverser une chaîne',
    prompt: 'Écris une fonction inverser(texte) qui renvoie "elcuob" pour "boucle".',
    starter: `function inverser(texte) {
  // Ton code ici
  return texte;
}

console.log(inverser("boucle")); // Objectif : "elcuob"`,
  },
  {
    title: 'Compter les voyelles',
    prompt: 'compterVoyelles("apprendre") doit renvoyer 3 (a, e, e).',
    starter: `function compterVoyelles(texte) {
  let total = 0;
  // Parcours chaque lettre de texte…
  return total;
}

console.log(compterVoyelles("apprendre")); // Objectif : 3`,
  },
  {
    title: 'Somme des nombres pairs',
    prompt: 'sommePairs([1, 2, 3, 4, 5, 6]) doit renvoyer 12.',
    starter: `function sommePairs(nombres) {
  let somme = 0;
  // Additionne seulement les nombres pairs…
  return somme;
}

console.log(sommePairs([1, 2, 3, 4, 5, 6])); // Objectif : 12`,
  },
];

function hasSpecialValue(value: unknown): boolean {
  return Boolean(value && typeof value === 'object' && '__special' in value);
}

export function JsLab() {
  const [presetId, setPresetId] = useState(PRESETS[0].id);
  const [code, setCode] = useState(PRESETS[0].code);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [returnValue, setReturnValue] = useState<unknown>(undefined);
  const [duration, setDuration] = useState<number | null>(null);
  const [running, setRunning] = useState(false);
  const [hasRun, setHasRun] = useState(false);

  const loadCode = (next: string, activePreset?: string) => {
    setCode(next);
    if (activePreset) setPresetId(activePreset);
    setLogs([]);
    setError(null);
    setReturnValue(undefined);
    setDuration(null);
    setHasRun(false);
  };

  const run = async () => {
    if (running) return;
    setRunning(true);
    setError(null);
    const res = await runJsCode(code);
    setLogs(res.logs);
    setError(res.error ?? null);
    setDuration(res.durationMs);
    setReturnValue(res.ok && res.value !== undefined && !hasSpecialValue(res.value) ? res.value : undefined);
    setHasRun(true);
    setRunning(false);
  };

  return (
    <div className="lab-grid lab-js-grid">
      <section className="lab-panel lab-editor-panel">
        <div className="lab-panel-head">
          <div>
            <span className="eyebrow-mini">Bac à sable JavaScript</span>
            <h2>Écris, lance, observe.</h2>
          </div>
          <button type="button" className="text-btn" onClick={() => loadCode(PRESETS.find((p) => p.id === presetId)?.code ?? PRESETS[0].code)}>
            <RotateCcw size={14} /> Réinitialiser
          </button>
        </div>
        <div className="preset-row" role="group" aria-label="Exemples de code">
          {PRESETS.map((preset) => (
            <button
              type="button"
              key={preset.id}
              className={cx('pill', presetId === preset.id && 'is-active')}
              onClick={() => loadCode(preset.code, preset.id)}
            >
              {preset.label}
            </button>
          ))}
        </div>
        <div className="lab-editor-shell">
          <div className="editor-top">
            <span className="editor-file">bac-a-sable.js</span>
            <span className="editor-tip">JavaScript moderne · await accepté</span>
          </div>
          <CodeEditor value={code} onChange={setCode} minRows={18} ariaLabel="Éditeur JavaScript du bac à sable" onRun={run} />
          <div className="lab-run-bar">
            <span className="editor-tip">Ctrl + Entrée pour exécuter</span>
            <button type="button" className="btn btn-orange" onClick={run} disabled={running}>
              {running ? <Loader2 size={16} className="spin" /> : <Play size={16} />}
              {running ? 'Exécution…' : 'Exécuter'}
            </button>
          </div>
        </div>
      </section>

      <div className="lab-side">
        <section className="lab-panel console-panel">
          <div className="lab-panel-head lab-panel-head-compact">
            <div className="console-title">
              <span className="codeblock-dots"><i /><i /><i /></span>
              <h2>Console</h2>
            </div>
            <div className="console-tools">
              {duration !== null && hasRun && <span className="console-time">{duration} ms</span>}
              <button type="button" className="text-btn" onClick={() => { setLogs([]); setError(null); setReturnValue(undefined); setHasRun(false); }}>
                <Eraser size={14} /> Effacer
              </button>
            </div>
          </div>
          <div className="console-body">
            {!hasRun && !running && (
              <div className="console-placeholder">
                <span>›</span> Clique sur « Exécuter » pour voir le résultat ici.
              </div>
            )}
            {running && (
              <div className="console-placeholder">
                <span>›</span> Exécution en cours…
              </div>
            )}
            {hasRun && !error && logs.length === 0 && returnValue === undefined && (
              <div className="console-placeholder">
                <span>›</span> Code exécuté sans erreur, mais rien n’a été affiché. Utilise console.log(...).
              </div>
            )}
            {logs.map((log, i) => (
              <div key={i} className={cx('console-line', `is-${log.level}`)}>
                <span className="console-prompt">{log.level === 'error' ? '✕' : log.level === 'warn' ? '!' : '›'}</span>
                <span className="console-text">{log.text}</span>
              </div>
            ))}
            {error && (
              <div className="console-line is-error">
                <span className="console-prompt">✕</span>
                <span className="console-text">{error}</span>
              </div>
            )}
            {hasRun && returnValue !== undefined && (
              <div className="console-line is-return">
                <span className="console-prompt">←</span>
                <span className="console-text">Valeur retournée : {JSON.stringify(returnValue)}</span>
              </div>
            )}
          </div>
        </section>

        <section className="lab-panel defis-panel">
          <div className="lab-panel-head lab-panel-head-compact">
            <div>
              <span className="eyebrow-mini">Défis express</span>
              <h2>À toi d’essayer</h2>
            </div>
            <Sparkles size={17} />
          </div>
          <div className="defi-list">
            {DEFIS.map((defi, i) => (
              <div className="defi-item" key={defi.title}>
                <span className="defi-num">{String(i + 1).padStart(2, '0')}</span>
                <div className="defi-text">
                  <strong>{defi.title}</strong>
                  <p>{defi.prompt}</p>
                </div>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => loadCode(defi.starter)}>
                  Charger
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
