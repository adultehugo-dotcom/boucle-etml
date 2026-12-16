import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Filter,
  GraduationCap,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Timer,
  X,
  Zap,
} from 'lucide-react';
import { ALL_EXERCISES, BRANCHES, BRANCH_MAP, EXERCISE_TYPE_LABEL, MODULE_MAP, MODULE_STATS } from '../data';
import type { BranchId, Difficulty, ExerciseType } from '../data/types';
import { useProgress } from '../context/ProgressContext';
import { useSession } from '../context/SessionContext';
import { getOverallProgress } from '../lib/progress';
import { filterExercises, getErrorExercises, pickExamExercises, pickExercises } from '../lib/session';
import { cx, shuffleWithRng, stripMarkdown } from '../lib/utils';
import { EmptyState, ExerciseTypeIcon, ProgressBar } from '../components/ui';

const TYPE_OPTIONS: Array<ExerciseType | 'all'> = [
  'all',
  'qcm',
  'multi',
  'truefalse',
  'match',
  'order',
  'fill',
  'code',
  'sql',
  'debug',
  'open',
];

const DIFFICULTY_OPTIONS: Array<{ value: Difficulty | 'all'; label: string }> = [
  { value: 'all', label: 'Toutes' },
  { value: 'facile', label: 'Facile' },
  { value: 'moyen', label: 'Moyen' },
  { value: 'difficile', label: 'Difficile' },
];

export function PracticePage() {
  const navigate = useNavigate();
  const { state } = useProgress();
  const { startSession } = useSession();
  const overall = getOverallProgress(state);
  const errorExercises = useMemo(() => getErrorExercises(state), [state]);

  const [branch, setBranch] = useState<BranchId | 'all'>('all');
  const [type, setType] = useState<ExerciseType | 'all'>('all');
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');
  const [query, setQuery] = useState('');
  const [count, setCount] = useState(10);
  const [prioritize, setPrioritize] = useState(true);
  const [visibleCount, setVisibleCount] = useState(12);

  const pool = useMemo(
    () => filterExercises({ branch, type, difficulty, query }),
    [branch, type, difficulty, query],
  );

  useEffect(() => {
    setVisibleCount(12);
  }, [branch, type, difficulty, query]);

  const hasFilters = branch !== 'all' || type !== 'all' || difficulty !== 'all' || query.trim() !== '';

  const resetFilters = () => {
    setBranch('all');
    setType('all');
    setDifficulty('all');
    setQuery('');
  };

  const launch = (exerciseIds: string[], title: string, subtitle: string, mode: 'practice' | 'exam' = 'practice', durationSec?: number) => {
    if (exerciseIds.length === 0) return;
    startSession({ title, subtitle, exerciseIds, mode, durationSec });
    navigate('/session');
  };

  const launchQuick = () => {
    const picked = pickExercises(ALL_EXERCISES, state, 10);
    launch(picked.map((e) => e.id), 'Session éclair', '10 questions mixtes · tous modules', 'practice');
  };

  const launchExam = () => {
    const picked = pickExamExercises(state, 20);
    launch(
      picked.map((e) => e.id),
      'Examen blanc',
      `${picked.length} questions · 25 minutes · correction à la fin`,
      'exam',
      25 * 60,
    );
  };

  const launchErrors = () => {
    const picked = shuffleWithRng(errorExercises).slice(0, 20);
    launch(
      picked.map((e) => e.id),
      'Mes erreurs',
      `${picked.length} exercice${picked.length > 1 ? 's' : ''} à corriger`,
      'practice',
    );
  };

  const launchCustom = () => {
    if (!pool.length) return;
    const picked = prioritize ? pickExercises(pool, state, count) : shuffleWithRng(pool).slice(0, count);
    const filtersLabel: string[] = [];
    if (branch !== 'all') filtersLabel.push(BRANCH_MAP[branch].short);
    if (type !== 'all') filtersLabel.push(EXERCISE_TYPE_LABEL[type]);
    if (difficulty !== 'all') filtersLabel.push(difficulty);
    launch(
      picked.map((e) => e.id),
      'Session sur mesure',
      `${picked.length} question${picked.length > 1 ? 's' : ''}${filtersLabel.length ? ` · ${filtersLabel.join(' · ')}` : ' · tous les modules'}`,
      'practice',
    );
  };

  const visibleExercises = pool.slice(0, visibleCount);

  return (
    <div className="practice-page">
      <header className="page-head">
        <div>
          <span className="eyebrow">Entraînement</span>
          <h1 className="page-title">
            Transforme la théorie <em>en réflexes.</em>
          </h1>
          <p className="page-lead">
            {MODULE_STATS.exercises} exercices corrigés et expliqués : QCM, vrai/faux, associations, code, SQL, chasse au bug et cas
            pratiques. Choisis un mode rapide ou compose une session sur mesure.
          </p>
        </div>
        <div className="page-head-stat">
          <span className="page-head-stat-label">Déjà maîtrisés</span>
          <strong>{overall.exercisesMastered}<small> / {overall.exercisesTotal}</small></strong>
          <ProgressBar value={(overall.exercisesMastered / overall.exercisesTotal) * 100} color="var(--orange)" />
          <span className="page-head-stat-sub">{overall.accuracy > 0 ? `${overall.accuracy} % de bonnes réponses` : 'À toi de jouer'}</span>
        </div>
      </header>

      <section className="mode-grid" aria-label="Modes d'entraînement rapides">
        <article className="mode-card mode-card-quick">
          <div className="mode-card-icon"><Zap size={22} /></div>
          <span className="eyebrow-mini">Le plus rapide</span>
          <h2>Session éclair</h2>
          <p>10 questions mixtes, tous modules confondus, en priorité sur ce que tu ne maîtrises pas encore.</p>
          <div className="mode-card-meta">
            <span><Sparkles size={14} /> 10 questions</span>
            <span><Clock size={14} /> ~8 min</span>
          </div>
          <button type="button" className="btn btn-dark btn-block" onClick={launchQuick}>
            <Play size={16} /> Lancer la session éclair
          </button>
        </article>

        <article className="mode-card mode-card-exam">
          <div className="mode-card-icon"><GraduationCap size={22} /></div>
          <span className="eyebrow-mini">Conditions réelles</span>
          <h2>Examen blanc</h2>
          <p>20 questions auto-corrigées, un chrono de 25 minutes et la correction complète à la fin seulement.</p>
          <div className="mode-card-meta">
            <span><Timer size={14} /> 25 minutes</span>
            <span><CheckCircle2 size={14} /> Correction à la fin</span>
          </div>
          <button type="button" className="btn btn-dark btn-block" onClick={launchExam}>
            <GraduationCap size={16} /> Lancer l’examen blanc
          </button>
        </article>

        <article className={cx('mode-card mode-card-errors', errorExercises.length === 0 && 'is-empty')}>
          <div className="mode-card-icon"><RotateCcw size={22} /></div>
          <span className="eyebrow-mini">Cible tes lacunes</span>
          <h2>Mes erreurs</h2>
          {errorExercises.length > 0 ? (
            <p>
              {errorExercises.length} exercice{errorExercises.length > 1 ? 's' : ''} où ta dernière réponse était fausse.
              Corrige-les maintenant, c’est le meilleur moment.
            </p>
          ) : (
            <p>Aucune erreur en attente pour l’instant. Dès qu’un exercice est raté, il apparaît ici pour être retravaillé.</p>
          )}
          <div className="mode-card-meta">
            <span><RotateCcw size={14} /> {errorExercises.length} à revoir</span>
          </div>
          <button type="button" className="btn btn-outline btn-block" disabled={errorExercises.length === 0} onClick={launchErrors}>
            <RotateCcw size={16} /> Reprendre mes erreurs
          </button>
        </article>
      </section>

      <section className="builder-card">
        <div className="builder-head">
          <div>
            <span className="eyebrow-mini">Sur mesure</span>
            <h2>Compose ta session</h2>
            <p>Filtre par domaine, format ou difficulté, puis choisis la longueur.</p>
          </div>
          {hasFilters && (
            <button type="button" className="text-btn" onClick={resetFilters}>
              <X size={14} /> Réinitialiser
            </button>
          )}
        </div>

        <div className="builder-body">
          <div className="builder-filters">
            <div className="builder-row">
              <span className="builder-label">Domaine</span>
              <div className="pill-row">
                <button type="button" className={cx('pill', branch === 'all' && 'is-active')} onClick={() => setBranch('all')}>
                  Tous
                </button>
                {BRANCHES.map((b) => (
                  <button
                    type="button"
                    key={b.id}
                    className={cx('pill pill-branch', branch === b.id && 'is-active')}
                    style={{ '--bcolor': b.color } as CSSProperties}
                    onClick={() => setBranch(b.id)}
                  >
                    <i style={{ background: b.color }} /> {b.short}
                  </button>
                ))}
              </div>
            </div>

            <div className="builder-row">
              <span className="builder-label">Format</span>
              <div className="pill-row">
                {TYPE_OPTIONS.map((t) => (
                  <button
                    type="button"
                    key={t}
                    className={cx('pill pill-type', type === t && 'is-active')}
                    onClick={() => setType(t)}
                  >
                    {t === 'all' ? 'Tous' : (
                      <>
                        <ExerciseTypeIcon type={t} size={13} /> {EXERCISE_TYPE_LABEL[t]}
                      </>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="builder-row builder-row-split">
              <div className="builder-inline-group">
                <span className="builder-label">Difficulté</span>
                <div className="pill-row">
                  {DIFFICULTY_OPTIONS.map((d) => (
                    <button
                      type="button"
                      key={d.value}
                      className={cx('pill', difficulty === d.value && 'is-active')}
                      onClick={() => setDifficulty(d.value)}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>
              <label className="builder-search">
                <Search size={16} />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Mot-clé : JOIN, Docker, boucle…"
                  aria-label="Filtrer les exercices par mot-clé"
                />
                {query && (
                  <button type="button" className="input-clear" onClick={() => setQuery('')} aria-label="Effacer">
                    <X size={14} />
                  </button>
                )}
              </label>
            </div>
          </div>

          <aside className="builder-summary">
            <div className="builder-summary-block">
              <span className="builder-label">Longueur</span>
              <div className="segmented">
                {[5, 10, 15, 20].map((n) => (
                  <button
                    type="button"
                    key={n}
                    className={cx(selectedCountClass(count, n))}
                    onClick={() => setCount(n)}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
            <label className="switch-row">
              <input type="checkbox" checked={prioritize} onChange={(e) => setPrioritize(e.target.checked)} />
              <span className="switch-ui" aria-hidden="true" />
              <span>
                <strong>Prioriser ce que je ne maîtrise pas</strong>
                <small>Les exercices non maîtrisés passent en premier.</small>
              </span>
            </label>
            <div className="builder-summary-result">
              <span>
                <b>{pool.length}</b> exercice{pool.length > 1 ? 's' : ''} disponible{pool.length > 1 ? 's' : ''}
              </span>
              <span>Session de {Math.min(count, pool.length)} question{Math.min(count, pool.length) > 1 ? 's' : ''}</span>
            </div>
            <button type="button" className="btn btn-orange btn-block btn-lg" disabled={pool.length === 0} onClick={launchCustom}>
              <Play size={17} /> Lancer ma session
            </button>
          </aside>
        </div>
      </section>

      <section className="bank-section">
        <div className="section-head section-head-tight">
          <div>
            <span className="eyebrow">Banque d’exercices</span>
            <h2 className="section-title">Pioche <em>où tu veux.</em></h2>
          </div>
          <span className="bank-count">
            <Filter size={14} /> {pool.length} exercice{pool.length > 1 ? 's' : ''}
          </span>
        </div>

        {pool.length === 0 ? (
          <EmptyState
            icon={<Search size={24} />}
            title="Aucun exercice ne correspond"
            action={
              <button type="button" className="btn btn-dark" onClick={resetFilters}>
                Réinitialiser les filtres
              </button>
            }
          >
            Essaie un autre mot-clé ou élargis les filtres pour retrouver des exercices.
          </EmptyState>
        ) : (
          <>
            <div className="bank-list">
              {visibleExercises.map((exercise) => {
                const mod = MODULE_MAP[exercise.moduleId];
                const branchInfo = BRANCH_MAP[mod.branch];
                const stat = state.exercises[exercise.id];
                const status = stat?.lastCorrect ? 'mastered' : stat ? 'error' : 'new';
                return (
                  <Link
                    key={exercise.id}
                    to={`/parcours/${exercise.moduleId}?vue=entrainement&exo=${exercise.id}`}
                    className="bank-row"
                    style={{ '--bcolor': branchInfo.color } as CSSProperties}
                  >
                    <span className="bank-type">
                      <ExerciseTypeIcon type={exercise.type} size={15} />
                      <span>{EXERCISE_TYPE_LABEL[exercise.type]}</span>
                    </span>
                    <div className="bank-main">
                      <strong>{exercise.title}</strong>
                      <p>{stripMarkdown(exercise.prompt).slice(0, 150)}</p>
                    </div>
                    <span className="bank-module">
                      <i style={{ background: branchInfo.color }} /> {mod.code}
                    </span>
                    <span className={`diff-pill diff-${exercise.difficulty}`}>{exercise.difficulty}</span>
                    <span className={`exo-status exo-status-${status}`}>
                      {status === 'mastered' ? 'Maîtrisé' : status === 'error' ? 'À revoir' : 'À faire'}
                    </span>
                    <span className="bank-arrow"><ArrowUpRight size={17} /></span>
                  </Link>
                );
              })}
            </div>
            {visibleCount < pool.length && (
              <div className="bank-more">
                <button type="button" className="btn btn-outline" onClick={() => setVisibleCount((c) => c + 15)}>
                  Afficher {Math.min(15, pool.length - visibleCount)} exercices de plus
                  <ArrowRight size={16} />
                </button>
                <span>{visibleCount} sur {pool.length} affichés</span>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}

function selectedCountClass(current: number, n: number): string {
  return cx('segmented-btn', current === n && 'is-active');
}
