import { useMemo, useState, type FormEvent } from 'react';
import { Dices, Shuffle, Workflow } from 'lucide-react';
import { binarySearchSteps, bubbleSteps, insertionSteps, type AlgoStep } from '../../lib/algoSteps';
import { cx } from '../../lib/utils';
import { AlgoPlayer } from '../../components/AlgoPlayer';

type AlgoId = 'bubble' | 'insertion' | 'binary';

const ALGOS: Array<{
  id: AlgoId;
  name: string;
  short: string;
  complexity: string;
  description: string;
}> = [
  {
    id: 'bubble',
    name: 'Tri à bulles',
    short: 'Bulles',
    complexity: 'O(n²)',
    description: 'Compare les voisins et échange tant qu’ils ne sont pas dans le bon ordre.',
  },
  {
    id: 'insertion',
    name: 'Tri par insertion',
    short: 'Insertion',
    complexity: 'O(n²), O(n) si presque trié',
    description: 'Insère chaque valeur à sa place dans la partie déjà triée, comme des cartes à jouer.',
  },
  {
    id: 'binary',
    name: 'Recherche dichotomique',
    short: 'Dichotomie',
    complexity: 'O(log n)',
    description: 'Élimine la moitié de l’intervalle à chaque comparaison. Le tableau doit être trié.',
  },
];

const NOTES: Record<AlgoId, string[]> = {
  bubble: [
    'À chaque passe, la plus grande valeur restante « remonte » à sa place définitive.',
    'Deux boucles imbriquées : le nombre de comparaisons est en O(n²) dans le pire cas.',
    'Simple à comprendre et à écrire, mais inefficace sur de grands tableaux.',
  ],
  insertion: [
    'La partie gauche du tableau reste triée à chaque étape, comme une main de cartes.',
    'Si le tableau est déjà presque trié, la boucle interne s’arrête vite : coût linéaire O(n).',
    'Dans le pire cas (tableau inversé), chaque élément est décalé : O(n²).',
  ],
  binary: [
    'On compare la cible au milieu de l’intervalle, puis on garde uniquement la moitié gauche ou droite.',
    'Chaque comparaison divise la taille par 2 : 1 024 éléments → au plus 10 comparaisons.',
    'La dichotomie exige un tableau trié. Sans tri, elle peut conclure à tort que la valeur est absente.',
  ],
};

function parseNumbers(text: string): { numbers: number[] | null; error: string | null } {
  const tokens = text.split(/[,\s;]+/).filter(Boolean);
  if (tokens.length < 3) return { numbers: null, error: 'Entre au moins 3 nombres, séparés par des virgules.' };
  if (tokens.length > 8) return { numbers: null, error: 'Entre au plus 8 nombres pour garder une visualisation lisible.' };
  const nums = tokens.map((t) => Number(t));
  if (nums.some((n) => !Number.isInteger(n) || n < 1 || n > 99)) {
    return { numbers: null, error: 'Utilise uniquement des nombres entiers entre 1 et 99.' };
  }
  return { numbers: nums, error: null };
}

function randomNumbers(count = 6): number[] {
  const pool = Array.from({ length: 20 }, (_, i) => i + 1);
  const out: number[] = [];
  while (out.length < count) {
    const idx = Math.floor(Math.random() * pool.length);
    out.push(pool[idx]);
    pool.splice(idx, 1);
  }
  return out;
}

export function AlgoLab() {
  const [algo, setAlgo] = useState<AlgoId>('bubble');
  const [applied, setApplied] = useState<number[]>([5, 2, 8, 1, 9, 3]);
  const [inputText, setInputText] = useState('5, 2, 8, 1, 9, 3');
  const [appliedTarget, setAppliedTarget] = useState(8);
  const [targetText, setTargetText] = useState('8');
  const [inputError, setInputError] = useState<string | null>(null);

  const steps: AlgoStep[] = useMemo(() => {
    if (algo === 'bubble') return bubbleSteps(applied);
    if (algo === 'insertion') return insertionSteps(applied);
    return binarySearchSteps(applied, appliedTarget);
  }, [algo, applied, appliedTarget]);

  const activeAlgo = ALGOS.find((a) => a.id === algo) ?? ALGOS[0];
  const sortedPreview = [...applied].sort((a, b) => a - b);

  const applyForm = (event: FormEvent) => {
    event.preventDefault();
    const parsed = parseNumbers(inputText);
    if (parsed.error || !parsed.numbers) {
      setInputError(parsed.error);
      return;
    }
    if (algo === 'binary') {
      const target = Number(targetText);
      if (!Number.isInteger(target) || target < 1 || target > 99) {
        setInputError('Choisis une cible entière entre 1 et 99.');
        return;
      }
      setAppliedTarget(target);
    }
    setInputError(null);
    setApplied(parsed.numbers);
  };

  const randomize = () => {
    const nums = randomNumbers();
    setApplied(nums);
    setInputText(nums.join(', '));
    const target = nums[Math.floor(Math.random() * nums.length)];
    setAppliedTarget(target);
    setTargetText(String(target));
    setInputError(null);
  };

  return (
    <div className="lab-algo-page">
      <div className="algo-tabs" role="tablist" aria-label="Algorithme à visualiser">
        {ALGOS.map((a) => (
          <button
            type="button"
            role="tab"
            aria-selected={algo === a.id}
            key={a.id}
            className={cx('algo-choice', algo === a.id && 'is-active')}
            onClick={() => setAlgo(a.id)}
          >
            <span className="algo-choice-icon"><Workflow size={17} /></span>
            <span>
              <strong>{a.name}</strong>
              <small>{a.complexity}</small>
            </span>
          </button>
        ))}
      </div>

      <div className="lab-grid lab-algo-grid">
        <aside className="lab-side">
          <section className="lab-panel algo-config-panel">
            <div className="lab-panel-head lab-panel-head-compact">
              <div>
                <span className="eyebrow-mini">Réglages</span>
                <h2>Prépare ton tableau</h2>
              </div>
            </div>
            <form className="algo-form" onSubmit={applyForm}>
              <label className="field-label">
                Nombres (3 à 8, séparés par des virgules)
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  spellCheck={false}
                  inputMode="numeric"
                  aria-label="Nombres à trier ou dans lesquels chercher"
                />
              </label>
              {algo === 'binary' && (
                <label className="field-label">
                  Valeur à chercher
                  <input
                    type="text"
                    value={targetText}
                    onChange={(e) => setTargetText(e.target.value)}
                    inputMode="numeric"
                    aria-label="Valeur cible pour la recherche dichotomique"
                  />
                </label>
              )}
              {inputError && <div className="field-error">{inputError}</div>}
              <div className="algo-form-actions">
                <button type="submit" className="btn btn-dark btn-sm">
                  <Shuffle size={15} /> Mettre à jour
                </button>
                <button type="button" className="btn btn-outline btn-sm" onClick={randomize}>
                  <Dices size={15} /> Aléatoire
                </button>
              </div>
            </form>
            {algo === 'binary' && (
              <div className="algo-sorted-note">
                <span className="eyebrow-mini">Tableau trié utilisé</span>
                <code>{sortedPreview.join(' · ')}</code>
                <p>La dichotomie trie d’abord les données pour garantir un résultat juste.</p>
              </div>
            )}
          </section>

          <section className="lab-panel algo-note-panel">
            <span className="eyebrow-mini">À comprendre</span>
            <h3>{activeAlgo.name}</h3>
            <p>{activeAlgo.description}</p>
            <ul className="algo-notes">
              {NOTES[algo].map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </section>
        </aside>

        <section className="lab-panel algo-stage-panel">
          <div className="lab-panel-head">
            <div>
              <span className="eyebrow-mini">Visualisation pas à pas</span>
              <h2>{activeAlgo.name}</h2>
            </div>
            <span className="complexity-badge">{activeAlgo.complexity}</span>
          </div>
          <AlgoPlayer steps={steps} hideSwaps={algo === 'binary'} />
          <div className="algo-stage-foot">
            Les barres plus hautes représentent les plus grandes valeurs. Utilise les boutons ou le curseur pour
            explorer chaque étape à ton rythme.
          </div>
        </section>
      </div>
    </div>
  );
}
