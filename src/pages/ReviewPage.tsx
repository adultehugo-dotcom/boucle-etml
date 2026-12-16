import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Layers,
  Play,
  RotateCcw,
  Sparkles,
  Target,
} from 'lucide-react';
import { ALL_CARDS, BRANCH_MAP, EXERCISE_TYPE_LABEL, MODULES, MODULE_MAP } from '../data';
import { getDueCards, getNextDueDate, getOverallProgress } from '../lib/progress';
import { useProgress } from '../context/ProgressContext';
import { useSession } from '../context/SessionContext';
import { getErrorExercises } from '../lib/session';
import { cx, dayKey, formatDayShort, seededShuffle, shuffleWithRng } from '../lib/utils';
import { EmptyState, ExerciseTypeIcon, ProgressBar } from '../components/ui';
import { FlashcardRunner } from '../components/FlashcardRunner';
import { ExerciseView } from '../components/ExerciseView';

type ReviewTab = 'cards' | 'all' | 'errors';

export function ReviewPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { state } = useProgress();
  const { startSession } = useSession();

  const tabParam = searchParams.get('tab');
  const tab: ReviewTab = tabParam === 'all' || tabParam === 'errors' ? tabParam : 'cards';
  const deckParam = searchParams.get('deck');

  const overall = getOverallProgress(state);
  const dueCards = useMemo(() => getDueCards(state), [state]);
  const nextDue = getNextDueDate(state);
  const errorExercises = useMemo(() => getErrorExercises(state), [state]);

  const [activeDeckId, setActiveDeckId] = useState<string | null>(deckParam);
  const [openErrorId, setOpenErrorId] = useState<string | null>(null);
  const [extraDeck, setExtraDeck] = useState<typeof ALL_CARDS | null>(null);
  const deckRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (deckParam && MODULE_MAP[deckParam]) {
      setActiveDeckId(deckParam);
    }
  }, [deckParam]);

  const setTab = (next: ReviewTab) => {
    const params = new URLSearchParams(searchParams);
    if (next === 'cards') params.delete('tab');
    else params.set('tab', next);
    params.delete('deck');
    setSearchParams(params, { replace: true });
    setExtraDeck(null);
    if (next !== 'all') setActiveDeckId(null);
  };

  const chooseDeck = (moduleId: string) => {
    setActiveDeckId(moduleId);
    const params = new URLSearchParams(searchParams);
    params.set('deck', moduleId);
    setSearchParams(params, { replace: true });
    window.setTimeout(() => deckRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  };

  const startExtraReview = () => {
    const picked = seededShuffle(ALL_CARDS, `libre-${dayKey()}-${Date.now() % 1000}`).slice(0, 20);
    setExtraDeck(picked);
  };

  const launchErrorsSession = () => {
    const picked = shuffleWithRng(errorExercises.map((e) => e.id)).slice(0, 20);
    startSession({
      title: 'Mes erreurs',
      subtitle: `${picked.length} exercice${picked.length > 1 ? 's' : ''} à corriger`,
      exerciseIds: picked,
      mode: 'practice',
    });
    navigate('/session');
  };

  const activeDeckModule = activeDeckId ? MODULE_MAP[activeDeckId] : null;

  return (
    <div className="review-page">
      <header className="page-head">
        <div>
          <span className="eyebrow">Révisions</span>
          <h1 className="page-title">
            Réviser au bon moment, <em>pas tout relire.</em>
          </h1>
          <p className="page-lead">
            Les cartes mémoire reviennent juste avant que tu ne les oublies. Et chaque erreur d’exercice reste dans ta
            liste de rattrapage jusqu’à ce qu’elle soit corrigée.
          </p>
        </div>
        <div className="review-head-stats">
          <div className="review-head-stat">
            <span>À réviser aujourd’hui</span>
            <strong>{dueCards.length}</strong>
          </div>
          <div className="review-head-stat">
            <span>Cartes révisées</span>
            <strong>{overall.cardsReviewed}<small> / {overall.cardsTotal}</small></strong>
          </div>
          <div className="review-head-stat">
            <span>Erreurs à corriger</span>
            <strong>{errorExercises.length}</strong>
          </div>
        </div>
      </header>

      <div className="module-tabs review-tabs" role="tablist" aria-label="Révisions">
        <button type="button" role="tab" id="review-tab-cards" aria-controls="review-panel-cards" aria-selected={tab === 'cards'} className={cx('module-tab', tab === 'cards' && 'is-active')} onClick={() => setTab('cards')}>
          <Sparkles size={17} /> À réviser aujourd’hui <span className="tab-count">{dueCards.length}</span>
        </button>
        <button type="button" role="tab" id="review-tab-all" aria-controls="review-panel-all" aria-selected={tab === 'all'} className={cx('module-tab', tab === 'all' && 'is-active')} onClick={() => setTab('all')}>
          <Layers size={17} /> Toutes les cartes <span className="tab-count">{ALL_CARDS.length}</span>
        </button>
        <button type="button" role="tab" id="review-tab-errors" aria-controls="review-panel-errors" aria-selected={tab === 'errors'} className={cx('module-tab', tab === 'errors' && 'is-active')} onClick={() => setTab('errors')}>
          <Target size={17} /> Mes erreurs <span className="tab-count">{errorExercises.length}</span>
        </button>
      </div>

      {/* ---------------------------- CARTES DUES ---------------------------- */}
      {tab === 'cards' && (
        <div className="review-content" role="tabpanel" id="review-panel-cards" aria-labelledby="review-tab-cards" tabIndex={0}>
          {extraDeck ? (
            <>
              <div className="review-banner">
                <div>
                  <span className="eyebrow-mini">Révision libre</span>
                  <h3>20 cartes pour s’entretenir</h3>
                  <p>Ces cartes ne sont pas forcément dues : c’est un tour supplémentaire, sans pression.</p>
                </div>
                <button type="button" className="btn btn-outline" onClick={() => setExtraDeck(null)}>
                  <ArrowLeft size={15} /> Revenir aux cartes dues
                </button>
              </div>
              <div className="flash-card-wrap">
                <FlashcardRunner key="extra-deck" cards={extraDeck} allowReplay shuffleSeed="libre" />
              </div>
            </>
          ) : dueCards.length === 0 ? (
            <div className="review-empty-card">
              <div className="review-empty-icon"><Check size={30} /></div>
              <span className="eyebrow">Paquet à jour</span>
              <h2>Tout est révisé pour aujourd’hui.</h2>
              <p>
                {nextDue
                  ? `Prochaine échéance : ${formatDayShort(nextDue)}. Reviens ce jour-là, ou fais un tour libre dès maintenant.`
                  : 'Commence par un paquet pour créer tes premières échéances.'}
              </p>
              <div className="review-empty-actions">
                <button type="button" className="btn btn-dark" onClick={startExtraReview}>
                  <RotateCcw size={16} /> Réviser 20 cartes quand même
                </button>
                <button type="button" className="btn btn-outline" onClick={() => setTab('all')}>
                  <Layers size={16} /> Choisir un paquet par module
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="review-banner">
                <div>
                  <span className="eyebrow-mini">Ta file du jour</span>
                  <h3>{dueCards.length} carte{dueCards.length > 1 ? 's' : ''} à réviser</h3>
                  <p>Réponds dans ta tête, révèle la réponse, puis sois honnête sur ton niveau. Les intervalles s’adaptent.</p>
                </div>
                <div className="review-banner-tip">
                  <kbd className="kbd">Espace</kbd> révéler · <kbd className="kbd">1</kbd>–<kbd className="kbd">4</kbd> noter
                </div>
              </div>
              <div className="flash-card-wrap">
                <FlashcardRunner key="due-deck" cards={dueCards} allowReplay={false} shuffleSeed="due" />
              </div>
            </>
          )}

          <section className="srs-note">
            <div className="srs-note-col">
              <span className="srs-note-num">01</span>
              <strong>Sois honnête</strong>
              <p>« Correct » veut dire que tu as trouvé l’idée avant de révéler. Pas « ça me dit quelque chose ».</p>
            </div>
            <div className="srs-note-col">
              <span className="srs-note-num">02</span>
              <strong>Les délais s’allongent</strong>
              <p>Une carte réussie revient dans 1, 3, 7, 14 puis 30 jours. Tu révises de moins en moins souvent.</p>
            </div>
            <div className="srs-note-col">
              <span className="srs-note-num">03</span>
              <strong>Une carte ratée revient vite</strong>
              <p>« À revoir » remet la carte dans la file d’aujourd’hui. C’est normal : c’est le moment de la fixer.</p>
            </div>
          </section>
        </div>
      )}

      {/* ------------------------- TOUS LES PAQUETS ------------------------- */}
      {tab === 'all' && (
        <div className="review-content" role="tabpanel" id="review-panel-all" aria-labelledby="review-tab-all" tabIndex={0}>
          {activeDeckModule && (
            <div className="deck-runner" ref={deckRef}>
              <div className="deck-runner-head">
                <button type="button" className="text-btn" onClick={() => { setActiveDeckId(null); const params = new URLSearchParams(searchParams); params.delete('deck'); setSearchParams(params, { replace: true }); }}>
                  <ArrowLeft size={15} /> Tous les paquets
                </button>
                <div className="deck-runner-title">
                  <span className="branch-chip">
                    <i style={{ background: BRANCH_MAP[activeDeckModule.branch].color }} />
                    {activeDeckModule.code}
                  </span>
                  <h3>{activeDeckModule.title}</h3>
                </div>
                <Link to={`/parcours/${activeDeckModule.id}?vue=cartes`} className="link-arrow">
                  Ouvrir dans le module <ArrowUpRight size={14} />
                </Link>
              </div>
              <div className="flash-card-wrap">
                <FlashcardRunner key={`deck-${activeDeckModule.id}`} cards={activeDeckModule.flashcards} allowReplay shuffleSeed={activeDeckModule.id} />
              </div>
            </div>
          )}

          <div className="deck-section-head">
            <div>
              <span className="eyebrow">Paquets par module</span>
              <h2 className="section-title">Choisis un paquet <em>à travailler.</em></h2>
            </div>
            <span className="bank-count"><Layers size={14} /> {ALL_CARDS.length} cartes</span>
          </div>
          <div className="deck-grid">
            {MODULES.map((module) => {
              const branch = BRANCH_MAP[module.branch];
              const reviewed = module.flashcards.filter((c) => (state.cards[c.id]?.reps ?? 0) > 0).length;
              const dueCount = getDueCards(state, module.flashcards).length;
              const pct = module.flashcards.length ? (reviewed / module.flashcards.length) * 100 : 0;
              return (
                <button
                  type="button"
                  key={module.id}
                  className={cx('deck-card', activeDeckId === module.id && 'is-active')}
                  style={{ '--mcolor': branch.color, '--msoft': branch.soft } as CSSProperties}
                  onClick={() => chooseDeck(module.id)}
                >
                  <div className="deck-card-top">
                    <span className="deck-code" style={{ color: branch.color }}>{module.code}</span>
                    <span className={cx('deck-due', dueCount === 0 && 'is-zero')}>
                      {dueCount === 0 ? 'À jour' : `${dueCount} due${dueCount > 1 ? 's' : ''}`}
                    </span>
                  </div>
                  <strong className="deck-title">{module.title}</strong>
                  <div className="deck-card-stats">
                    <span>{reviewed}/{module.flashcards.length} révisées</span>
                    <span>{Math.round(pct)} %</span>
                  </div>
                  <ProgressBar value={pct} color={branch.color} height={5} />
                  <span className="deck-open">
                    {activeDeckId === module.id ? 'Paquet ouvert' : 'Réviser ce paquet'} <ArrowRight size={14} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ----------------------------- MES ERREURS ---------------------------- */}
      {tab === 'errors' && (
        <div className="review-content" role="tabpanel" id="review-panel-errors" aria-labelledby="review-tab-errors" tabIndex={0}>
          {errorExercises.length === 0 ? (
            <EmptyState
              icon={<Check size={26} />}
              title="Aucune erreur en attente"
              action={
                <Link to="/entrainement" className="btn btn-dark">
                  Lancer une session <ArrowRight size={16} />
                </Link>
              }
            >
              Chaque exercice dont la dernière réponse est fausse apparaît ici. Pour l’instant, tu n’as rien à rattraper :
              continue à t’entraîner, les erreurs sont normales et utiles.
            </EmptyState>
          ) : (
            <>
              <div className="review-banner">
                <div>
                  <span className="eyebrow-mini">Rattrapage</span>
                  <h3>{errorExercises.length} exercice{errorExercises.length > 1 ? 's' : ''} à corriger</h3>
                  <p>Refais-les ici, tranquillement. Dès que ta réponse est juste, l’exercice sort de cette liste.</p>
                </div>
                <button type="button" className="btn btn-dark" onClick={launchErrorsSession}>
                  <Play size={16} /> Tout refaire en session
                </button>
              </div>
              <div className="exo-list">
                {errorExercises.map((exercise) => {
                  const mod = MODULE_MAP[exercise.moduleId];
                  const isOpen = openErrorId === exercise.id;
                  const stat = state.exercises[exercise.id];
                  return (
                    <div className={cx('exo-card', isOpen && 'is-open')} key={exercise.id}>
                      <button
                        type="button"
                        className="exo-card-head"
                        aria-expanded={isOpen}
                        onClick={() => setOpenErrorId(isOpen ? null : exercise.id)}
                      >
                        <span className="exo-card-type">
                          <ExerciseTypeIcon type={exercise.type} size={14} />
                          {EXERCISE_TYPE_LABEL[exercise.type]}
                        </span>
                        <span className="exo-card-title">{exercise.title}</span>
                        <span className="exo-card-module">{mod.code}</span>
                        <span className="exo-status exo-status-error">{stat?.attempts ?? 0} essai{stat && stat.attempts > 1 ? 's' : ''}</span>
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
            </>
          )}
        </div>
      )}
    </div>
  );
}
