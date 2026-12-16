import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Clock,
  Dumbbell,
  Layers,
  Play,
  RotateCcw,
  Sparkles,
  Target,
} from 'lucide-react';
import { BRANCH_MAP, EXERCISE_TYPE_LABEL, KIND_LABEL, MODULE_MAP, YEAR_LABEL, getModuleDuration } from '../data';
import { getDueCards, getModuleProgress } from '../lib/progress';
import { useProgress } from '../context/ProgressContext';
import { useSession } from '../context/SessionContext';
import { cx } from '../lib/utils';
import { EmptyState, ExerciseTypeIcon, InlineText, ProgressBar, Ring } from '../components/ui';
import { ExerciseView } from '../components/ExerciseView';
import { FlashcardRunner } from '../components/FlashcardRunner';

type TabId = 'cours' | 'entrainement' | 'cartes';

export function ModulePage() {
  const { moduleId = '' } = useParams();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { state } = useProgress();
  const { startSession } = useSession();

  const module = MODULE_MAP[moduleId];
  const exoParam = searchParams.get('exo');
  const vueParam = searchParams.get('vue');
  const tab: TabId =
    vueParam === 'entrainement' || vueParam === 'cartes' || vueParam === 'cours'
      ? vueParam
      : exoParam
        ? 'entrainement'
        : 'cours';

  const [openExerciseId, setOpenExerciseId] = useState<string | null>(exoParam);

  useEffect(() => {
    if (exoParam && module?.exercises.some((e) => e.id === exoParam)) {
      setOpenExerciseId(exoParam);
      const timer = window.setTimeout(() => {
        document.getElementById(`exo-${exoParam}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 180);
      return () => window.clearTimeout(timer);
    }
  }, [exoParam, module]);

  const progress = useMemo(() => (module ? getModuleProgress(module, state) : null), [module, state]);

  if (!module || !progress) {
    return (
      <EmptyState
        icon={<BookOpen size={26} />}
        title="Ce module est introuvable"
        action={
          <Link to="/parcours" className="btn btn-dark">
            Retour au parcours
          </Link>
        }
      >
        Le module demandé n’existe pas ou a été déplacé. Retrouve tous les modules dans le parcours.
      </EmptyState>
    );
  }

  const branch = BRANCH_MAP[module.branch];
  const style = { '--mcolor': branch.color, '--msoft': branch.soft } as CSSProperties;
  const nextLesson = module.lessons.find((l) => !state.lessons[l.id]) ?? module.lessons[0];
  const allLessonsDone = progress.lessonsDone === progress.lessonsTotal;
  const errorExercises = module.exercises.filter((e) => {
    const s = state.exercises[e.id];
    return s && !s.lastCorrect;
  });
  const dueCards = getDueCards(state, module.flashcards);

  const setTab = (next: TabId) => {
    const params = new URLSearchParams(searchParams);
    if (next === 'cours') params.delete('vue');
    else params.set('vue', next);
    params.delete('exo');
    setSearchParams(params, { replace: true });
  };

  const startModuleSession = (ids: string[], title: string, subtitle: string) => {
    startSession({
      title,
      subtitle,
      exerciseIds: ids,
      mode: 'practice',
    });
    navigate('/session');
  };

  const startAllExercises = () => {
    startModuleSession(
      module.exercises.map((e) => e.id),
      `${module.code} · ${module.title}`,
      `${module.exercises.length} exercices du module`,
    );
  };

  const startErrors = () => {
    startModuleSession(
      errorExercises.map((e) => e.id),
      `${module.code} · Mes erreurs`,
      `${errorExercises.length} exercice${errorExercises.length > 1 ? 's' : ''} à corriger`,
    );
  };

  return (
    <div className="module-page" style={style}>
      <div className="breadcrumb">
        <Link to="/parcours" className="breadcrumb-link">
          <ArrowLeft size={14} /> Parcours
        </Link>
        <span>/</span>
        <Link to={`/parcours?branch=${module.branch}`} className="breadcrumb-link">
          {branch.short}
        </Link>
        <span>/</span>
        <span className="breadcrumb-current">{module.code}</span>
      </div>

      <header className="module-hero">
        <div className="module-hero-main">
          <div className="module-hero-chips">
            <span className="branch-chip">
              <i style={{ background: branch.color }} /> {branch.name}
            </span>
            <span className="kind-chip">{KIND_LABEL[module.kind]}</span>
            <span className="kind-chip">{YEAR_LABEL[module.year]}</span>
            {module.periods && <span className="kind-chip">{module.periods}</span>}
          </div>
          <div className="module-hero-title-row">
            <span className="module-hero-code">{module.code}</span>
            <h1>{module.title}</h1>
          </div>
          <p className="module-hero-desc">{module.description}</p>
          <div className="module-hero-meta">
            <span><BookOpen size={15} /> {module.lessons.length} leçon{module.lessons.length > 1 ? 's' : ''}</span>
            <span><Dumbbell size={15} /> {module.exercises.length} exercices</span>
            <span><Layers size={15} /> {module.flashcards.length} cartes</span>
            <span><Clock size={15} /> {getModuleDuration(module)} min de lecture</span>
          </div>
          <div className="module-hero-actions">
            <Link
              to={`/parcours/${module.id}/lecon/${nextLesson.id}`}
              className="btn btn-dark btn-lg"
            >
              {allLessonsDone ? 'Relire une leçon' : progress.lessonsDone > 0 ? 'Continuer le cours' : 'Commencer le cours'}{' '}
              <ArrowRight size={17} />
            </Link>
            <button type="button" className="btn btn-outline btn-lg" onClick={() => setTab('entrainement')}>
              <Dumbbell size={17} /> S’entraîner
            </button>
          </div>
        </div>

        <aside className="module-progress-card">
          <div className="module-progress-top">
            <Ring value={progress.percent} size={88} stroke={8} color={branch.color} track="rgba(19,32,26,.10)">
              <span className="module-ring-num">{progress.percent}<small>%</small></span>
            </Ring>
            <div>
              <span className="eyebrow-mini">Progression du module</span>
              <strong className="module-progress-status">
                {progress.completed ? 'Module terminé 🎉' : progress.started ? 'Bien lancé·e' : 'Prêt·e à commencer ?'}
              </strong>
              <span className="module-progress-sub">
                {progress.lessonsDone}/{progress.lessonsTotal} leçons · {progress.exercisesMastered}/{progress.exercisesTotal} exos · {progress.cardsReviewed}/{progress.cardsTotal} cartes
              </span>
            </div>
          </div>
          <div className="module-progress-list">
            <button type="button" className="module-progress-line" onClick={() => setTab('cours')}>
              <span><BookOpen size={15} /> Leçons lues</span>
              <strong>{progress.lessonsDone} / {progress.lessonsTotal}</strong>
            </button>
            <button type="button" className="module-progress-line" onClick={() => setTab('entrainement')}>
              <span><Target size={15} /> Exercices maîtrisés</span>
              <strong>{progress.exercisesMastered} / {progress.exercisesTotal}</strong>
            </button>
            <button type="button" className="module-progress-line" onClick={() => setTab('cartes')}>
              <span><Layers size={15} /> Cartes révisées</span>
              <strong>{progress.cardsReviewed} / {progress.cardsTotal}</strong>
            </button>
          </div>
          <ProgressBar value={progress.percent} color={branch.color} height={7} />
        </aside>
      </header>

      <section className="objectives-card">
        <div className="objectives-head">
          <Sparkles size={17} />
          <h2>À la fin de ce module, tu sauras…</h2>
        </div>
        <ul className="objectives-list">
          {module.objectives.map((objective, i) => (
            <li key={i}>
              <span className="objective-check"><Check size={13} strokeWidth={3} /></span>
              <InlineText text={objective} />
            </li>
          ))}
        </ul>
      </section>

      <div className="module-tabs" role="tablist" aria-label="Contenu du module">
        <button type="button" role="tab" id="module-tab-cours" aria-controls="module-panel-cours" aria-selected={tab === 'cours'} className={cx('module-tab', tab === 'cours' && 'is-active')} onClick={() => setTab('cours')}>
          <BookOpen size={17} /> Cours <span className="tab-count">{module.lessons.length}</span>
        </button>
        <button type="button" role="tab" id="module-tab-entrainement" aria-controls="module-panel-entrainement" aria-selected={tab === 'entrainement'} className={cx('module-tab', tab === 'entrainement' && 'is-active')} onClick={() => setTab('entrainement')}>
          <Dumbbell size={17} /> Entraînement <span className="tab-count">{module.exercises.length}</span>
        </button>
        <button type="button" role="tab" id="module-tab-cartes" aria-controls="module-panel-cartes" aria-selected={tab === 'cartes'} className={cx('module-tab', tab === 'cartes' && 'is-active')} onClick={() => setTab('cartes')}>
          <Layers size={17} /> Cartes <span className="tab-count">{module.flashcards.length}</span>
        </button>
      </div>

      {tab === 'cours' && (
        <div className="module-tab-content cours-layout" role="tabpanel" id="module-panel-cours" aria-labelledby="module-tab-cours" tabIndex={0}>
          <div className="lesson-list">
            {module.lessons.map((lesson, index) => {
              const done = Boolean(state.lessons[lesson.id]);
              return (
                <Link
                  key={lesson.id}
                  to={`/parcours/${module.id}/lecon/${lesson.id}`}
                  className={cx('lesson-row', done && 'is-done')}
                >
                  <span className="lesson-row-num">{String(index + 1).padStart(2, '0')}</span>
                  <div className="lesson-row-main">
                    <div className="lesson-row-top">
                      <h3>{lesson.title}</h3>
                      {done && (
                        <span className="done-chip">
                          <Check size={13} /> Lue
                        </span>
                      )}
                    </div>
                    <p>{lesson.summary}</p>
                    <div className="lesson-row-meta">
                      <span><Clock size={13} /> {lesson.duration} min</span>
                      <span>{lesson.blocks.length} sections</span>
                      <span>3 points clés</span>
                    </div>
                  </div>
                  <span className="lesson-row-arrow">
                    {done ? <RotateCcw size={16} /> : <ArrowRight size={17} />}
                  </span>
                </Link>
              );
            })}
          </div>
          <aside className="module-aside">
            <span className="eyebrow-mini">La boucle conseillée</span>
            <h3>Comment travailler ce module</h3>
            <ol className="loop-steps">
              <li className={cx(progress.lessonsDone > 0 && 'is-done')}>
                <span className="loop-step-num">{progress.lessonsDone > 0 ? <Check size={13} /> : '1'}</span>
                <div>
                  <strong>Lis les fiches</strong>
                  <p>Une leçon à la fois, puis marque-la comme lue.</p>
                </div>
              </li>
              <li className={cx(progress.exercisesTried > 0 && 'is-done')}>
                <span className="loop-step-num">{progress.exercisesTried > 0 ? <Check size={13} /> : '2'}</span>
                <div>
                  <strong>Fais les exercices</strong>
                  <p>Valide, lis la correction, puis réessaie si besoin.</p>
                </div>
              </li>
              <li className={cx(progress.cardsReviewed > 0 && 'is-done')}>
                <span className="loop-step-num">{progress.cardsReviewed > 0 ? <Check size={13} /> : '3'}</span>
                <div>
                  <strong>Révise les cartes</strong>
                  <p>Reviens-y dans quelques jours : c’est là que ça s’ancre.</p>
                </div>
              </li>
            </ol>
            {allLessonsDone && (
              <button type="button" className="btn btn-dark btn-block" onClick={() => setTab('entrainement')}>
                Passer à l’entraînement <ArrowRight size={16} />
              </button>
            )}
          </aside>
        </div>
      )}

      {tab === 'entrainement' && (
        <div className="module-tab-content" role="tabpanel" id="module-panel-entrainement" aria-labelledby="module-tab-entrainement" tabIndex={0}>
          <div className="training-banner">
            <div>
              <span className="eyebrow-mini">Entraînement ciblé</span>
              <h3>{progress.exercisesMastered} exercice{progress.exercisesMastered > 1 ? 's' : ''} maîtrisé{progress.exercisesMastered > 1 ? 's' : ''} sur {module.exercises.length}</h3>
              <p>
                Fais les exercices dans l’ordre que tu veux. Chaque correction explique la bonne réponse et le piège à
                éviter. Tu peux réessayer autant de fois que nécessaire.
              </p>
            </div>
            <div className="training-banner-actions">
              <button type="button" className="btn btn-dark" onClick={startAllExercises}>
                <Play size={16} /> Lancer le module en session
              </button>
              {errorExercises.length > 0 && (
                <button type="button" className="btn btn-outline" onClick={startErrors}>
                  <RotateCcw size={16} /> Reprendre mes erreurs ({errorExercises.length})
                </button>
              )}
            </div>
          </div>

          <div className="exo-list">
            {module.exercises.map((exercise, index) => {
              const stat = state.exercises[exercise.id];
              const status = stat?.lastCorrect ? 'mastered' : stat ? 'error' : 'new';
              const isOpen = openExerciseId === exercise.id;
              return (
                <div className={cx('exo-card', isOpen && 'is-open')} key={exercise.id} id={`exo-${exercise.id}`}>
                  <button
                    type="button"
                    className="exo-card-head"
                    aria-expanded={isOpen}
                    onClick={() => setOpenExerciseId(isOpen ? null : exercise.id)}
                  >
                    <span className="exo-card-num">{String(index + 1).padStart(2, '0')}</span>
                    <span className="exo-card-type">
                      <ExerciseTypeIcon type={exercise.type} size={14} />
                      {EXERCISE_TYPE_LABEL[exercise.type]}
                    </span>
                    <span className="exo-card-title">{exercise.title}</span>
                    <span className={`exo-status exo-status-${status}`}>
                      {status === 'mastered' ? 'Maîtrisé' : status === 'error' ? 'À revoir' : 'À faire'}
                    </span>
                    <ChevronDown size={18} className="exo-card-chevron" />
                  </button>
                  {isOpen && (
                    <div className="exo-card-body">
                      <ExerciseView exercise={exercise} mode="inline" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'cartes' && (
        <div className="module-tab-content" role="tabpanel" id="module-panel-cartes" aria-labelledby="module-tab-cartes" tabIndex={0}>
          <div className="cards-banner">
            <div>
              <span className="eyebrow-mini">Cartes mémoire</span>
              <h3>{module.flashcards.length} cartes pour ancrer l’essentiel</h3>
              <p>
                {dueCards.length > 0
                  ? `${dueCards.length} carte${dueCards.length > 1 ? 's sont dues' : ' est due'} aujourd’hui. Révise le paquet, puis note honnêtement ta réponse : les cartes reviendront au bon moment.`
                  : 'Toutes les cartes de ce module sont à jour. Tu peux quand même rejouer le paquet pour t’entretenir.'}
              </p>
            </div>
            <div className="cards-banner-note">
              <Sparkles size={15} /> Raccourcis : <kbd className="kbd">Espace</kbd> révéler · <kbd className="kbd">1</kbd> à <kbd className="kbd">4</kbd> noter
            </div>
          </div>
          <div className="flash-card-wrap">
            <FlashcardRunner key={module.id} cards={module.flashcards} allowReplay />
          </div>
        </div>
      )}
    </div>
  );
}
