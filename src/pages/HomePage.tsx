import { useMemo, useState, type CSSProperties } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Circle,
  Clock,
  Flame,
  Layers,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import { ALL_EXERCISES, BRANCHES, BRANCH_MAP, MODULE_MAP, MODULE_STATS, MODULES, YEAR_LABEL } from '../data';
import { getModuleProgress, getBranchProgress, getOverallProgress, getStreakInfo, getTodayActivity } from '../lib/progress';
import { hashString } from '../lib/utils';
import { dayKey } from '../lib/utils';
import { pickExercises } from '../lib/session';
import { useProgress } from '../context/ProgressContext';
import { useSession } from '../context/SessionContext';
import { InlineText, ProgressBar, Ring } from '../components/ui';

type NextStep =
  | { kind: 'lesson'; moduleId: string; lessonId: string }
  | { kind: 'exercise'; moduleId: string; exerciseId: string }
  | null;

function findNextStep(state: Parameters<typeof getModuleProgress>[1]): NextStep {
  for (const module of MODULES) {
    for (const lesson of module.lessons) {
      if (!state.lessons[lesson.id]) return { kind: 'lesson', moduleId: module.id, lessonId: lesson.id };
    }
  }
  for (const module of MODULES) {
    const exercise = module.exercises.find((e) => !state.exercises[e.id]?.lastCorrect);
    if (exercise) return { kind: 'exercise', moduleId: module.id, exerciseId: exercise.id };
  }
  return null;
}

function pickDailyChallenge(date: string) {
  const pool = ALL_EXERCISES.filter((e) => e.type === 'qcm' || e.type === 'truefalse');
  const index = hashString(`defi-${date}`) % pool.length;
  return pool[index];
}

function DailyChallenge({ exercise }: { exercise: (typeof ALL_EXERCISES)[number] }) {
  const { recordExercise } = useProgress();
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const options = exercise.type === 'truefalse' ? ['Vrai', 'Faux'] : exercise.type === 'qcm' ? exercise.options : [];
  const correctIndex =
    exercise.type === 'truefalse' ? (exercise.correct ? 0 : 1) : exercise.type === 'qcm' ? exercise.correct : 0;
  const mod = MODULE_MAP[exercise.moduleId];
  const isCorrect = selected === correctIndex;

  const submit = () => {
    if (selected === null || submitted) return;
    setSubmitted(true);
    recordExercise(exercise.id, selected === correctIndex);
  };

  return (
    <div className="daily-challenge">
      <p className="daily-prompt">
        <InlineText text={exercise.prompt} />
      </p>
      <div className="daily-options">
        {options.map((option, i) => {
          let cls = '';
          if (submitted) {
            if (i === correctIndex) cls = 'is-correct';
            else if (i === selected) cls = 'is-wrong';
          } else if (i === selected) {
            cls = 'is-selected';
          }
          return (
            <button
              type="button"
              key={i}
              className={`daily-option ${cls}`}
              disabled={submitted}
              onClick={() => setSelected(i)}
            >
              <span className="daily-letter">{exercise.type === 'truefalse' ? (i === 0 ? 'V' : 'F') : String.fromCharCode(65 + i)}</span>
              <span>
                <InlineText text={option} />
              </span>
              {submitted && i === correctIndex && <Check size={16} />}
            </button>
          );
        })}
        {exercise.type !== 'qcm' && exercise.type !== 'truefalse' && (
          <p className="daily-prompt">Réponds directement dans l’exercice complet.</p>
        )}
      </div>
      {!submitted ? (
        <div className="daily-actions">
          <button type="button" className="btn btn-dark btn-sm" disabled={selected === null} onClick={submit}>
            Vérifier
          </button>
          <span className="ex-hint-inline">Issu du module {mod?.code}</span>
        </div>
      ) : (
        <div className={`daily-result ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
          <strong>{isCorrect ? 'Bien joué !' : 'Raté — c’est comme ça qu’on apprend.'}</strong>
          <p>
            <InlineText text={exercise.explanation} />
          </p>
          <Link
            to={`/parcours/${exercise.moduleId}?vue=entrainement&exo=${exercise.id}`}
            className="link-arrow"
          >
            Ouvrir l’exercice complet <ArrowUpRight size={14} />
          </Link>
        </div>
      )}
    </div>
  );
}

export function HomePage() {
  const navigate = useNavigate();
  const { state } = useProgress();
  const { startSession } = useSession();

  const today = dayKey();
  const todayAct = getTodayActivity(state, today);
  const { streak, activeToday } = getStreakInfo(state);
  const overall = getOverallProgress(state);
  const branchProgress = useMemo(() => getBranchProgress(state), [state]);
  const nextStep = useMemo(() => findNextStep(state), [state]);
  const challenge = useMemo(() => pickDailyChallenge(today), [today]);

  const goalPct = Math.min(100, Math.round((todayAct.xp / state.goal) * 100));
  const goalReached = todayAct.xp >= state.goal;
  const hasStarted = overall.lessonsDone + overall.exercisesTried + overall.cardsReviewed > 0;

  const launchQuick = () => {
    const picked = pickExercises(ALL_EXERCISES, state, 10);
    startSession({
      title: 'Session éclair',
      subtitle: '10 questions mixtes pour se mettre en jambes',
      exerciseIds: picked.map((e) => e.id),
      mode: 'practice',
    });
    navigate('/session');
  };

  const nextModule = nextStep ? MODULE_MAP[nextStep.moduleId] : null;
  const nextLesson = nextStep?.kind === 'lesson' ? nextModule?.lessons.find((l) => l.id === nextStep.lessonId) : null;
  const nextExercise = nextStep?.kind === 'exercise' && nextModule ? nextModule.exercises.find((e) => e.id === nextStep.exerciseId) : null;
  const nextProgress = nextModule ? getModuleProgress(nextModule, state) : null;

  const tasks = [
    { label: 'Lire une leçon', done: todayAct.lessons >= 1, icon: Layers },
    { label: 'Faire 3 exercices', done: todayAct.exercises >= 3, icon: Target },
    { label: 'Réviser 5 cartes', done: todayAct.cards >= 5, icon: Sparkles },
  ];

  return (
    <div className="home-page">
      {/* HERO */}
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="eyebrow-dot" /> Atelier de révision · ETML développement
          </span>
          <h1 className="hero-title">
            Le code s’apprend
            <br />
            <em>en boucle.</em>
          </h1>
          <p className="hero-lead">
            Comprends une notion, entraîne-toi tout de suite, révise au bon moment. Tout ton cursus d’informaticien·ne
            en développement, réuni dans un seul atelier.
          </p>
          <div className="hero-actions">
            {nextStep ? (
              <Link
                to={nextStep.kind === 'lesson' ? `/parcours/${nextStep.moduleId}/lecon/${nextStep.lessonId}` : `/parcours/${nextStep.moduleId}?vue=entrainement&exo=${nextStep.exerciseId}`}
                className="btn btn-dark btn-lg"
              >
                {hasStarted ? 'Reprendre là où j’en étais' : 'Commencer le parcours'} <ArrowRight size={17} />
              </Link>
            ) : (
              <Link to="/parcours" className="btn btn-dark btn-lg">
                Explorer le parcours <ArrowRight size={17} />
              </Link>
            )}
            <button type="button" className="btn btn-outline btn-lg" onClick={launchQuick}>
              <Zap size={17} /> Entraînement éclair
            </button>
          </div>
          <div className="hero-points">
            <span><CheckCircle2 size={15} /> 24 modules officiels + CIE</span>
            <span><CheckCircle2 size={15} /> Exercices corrigés et expliqués</span>
            <span><CheckCircle2 size={15} /> Aligné sur le plan fédéral SEFRI</span>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="hero-orbit" />
          <div className="hero-code-card">
            <div className="hero-code-head">
              <span className="codeblock-dots"><i /><i /><i /></span>
              <span className="hero-code-tab">boucle.ts</span>
              <span className="hero-code-tag">atelier</span>
            </div>
            <pre className="hero-code">
              <span className="ln">1</span><span className="tk-kw">const</span> <span className="tk-var">boucle</span> = {'{'}
              {'\n'}
              <span className="ln">2</span>  <span className="tk-prop">comprendre</span>: <span className="tk-str">"une fiche claire"</span>,
              {'\n'}
              <span className="ln">3</span>  <span className="tk-prop">pratiquer</span>: <span className="tk-str">"des exos interactifs"</span>,
              {'\n'}
              <span className="ln">4</span>  <span className="tk-prop">réviser</span>: <span className="tk-str">"des cartes au bon moment"</span>,
              {'\n'}
              <span className="ln">5</span>  <span className="tk-prop">vérifier</span>: <span className="tk-str">"ton labo de code"</span>,
              {'\n'}
              <span className="ln">6</span>{'};'}
              {'\n'}
              <span className="ln">7</span>
              {'\n'}
              <span className="ln">8</span><span className="tk-kw">while</span> (<span className="tk-op">!</span><span className="tk-var">maîtrisé</span>) {'{'}
              {'\n'}
              <span className="ln">9</span>  <span className="tk-var">boucle</span>.<span className="tk-fn">exécuter</span>();
              {'\n'}
              <span className="ln">10</span>{'}'}
            </pre>
            <div className="hero-code-console">
              <span className="console-dot" /> <span className="tk-str">✓</span> 1 notion comprise · 1 réflexe ancré
            </div>
          </div>
          <div className="hero-float hero-float-a">
            <span className="hero-float-icon"><Flame size={17} /></span>
            <div>
              <strong>{streak} jour{streak > 1 ? 's' : ''} de série</strong>
              <small>{activeToday ? 'Aujourd’hui, c’est fait.' : 'Un petit tour aujourd’hui ?'}</small>
            </div>
          </div>
          <div className="hero-float hero-float-b">
            <span className="hero-float-check"><Check size={15} /></span>
            <div>
              <strong>Comprendre → Pratiquer</strong>
              <small>puis réviser au bon moment</small>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-strip" aria-label="Chiffres clés">
        <div className="stat-cell">
          <strong>{MODULE_STATS.modules}</strong>
          <span>modules</span>
          <small>officiels, CIE et généraux</small>
        </div>
        <div className="stat-cell">
          <strong>{MODULE_STATS.lessons}</strong>
          <span>fiches de cours</span>
          <small>claires et illustrées</small>
        </div>
        <div className="stat-cell">
          <strong>{MODULE_STATS.exercises}</strong>
          <span>exercices interactifs</span>
          <small>10 formats différents</small>
        </div>
        <div className="stat-cell">
          <strong>{MODULE_STATS.cards}</strong>
          <span>cartes mémoire</span>
          <small>répétition espacée</small>
        </div>
        <div className="stat-cell stat-cell-accent">
          <strong>3</strong>
          <span>labos</span>
          <small>JS · SQL · algorithmes</small>
        </div>
      </section>

      {/* TODAY */}
      <section className="section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Ton tableau de bord</span>
            <h2 className="section-title">
              Aujourd’hui, on avance <em>d’un cran.</em>
            </h2>
          </div>
          <Link to="/progres" className="link-arrow">
            Voir mes progrès <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="today-grid">
          <article className="today-card plan-card">
            <div className="today-card-head">
              <span className="eyebrow-mini">Objectif du jour</span>
              <span className={`plan-status ${goalReached ? 'is-done' : ''}`}>
                {goalReached ? 'Atteint !' : `${todayAct.xp} / ${state.goal} XP`}
              </span>
            </div>
            <div className="plan-main">
              <Ring value={goalPct} size={96} stroke={9} color="var(--ink)" track="rgba(19,32,26,.12)">
                <span className="plan-ring-number">{goalPct}<small>%</small></span>
              </Ring>
              <div className="plan-tasks">
                {tasks.map((task) => {
                  const Icon = task.icon;
                  return (
                    <div key={task.label} className={`plan-task ${task.done ? 'is-done' : ''}`}>
                      <span className="plan-task-check">{task.done ? <Check size={13} strokeWidth={3} /> : <Circle size={13} />}</span>
                      <Icon size={15} />
                      <span>{task.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="plan-foot">
              <Flame size={15} /> Série de {streak} jour{streak > 1 ? 's' : ''}
              <span>·</span> {overall.percent} % du parcours exploré
            </div>
          </article>

          <article className="today-card resume-card">
            <div className="today-card-head">
              <span className="eyebrow-mini">Reprendre</span>
              {nextModule && <span className="module-code-chip">{nextModule.code}</span>}
            </div>
            {nextStep && nextModule && nextLesson && nextProgress ? (
              <>
                <span className="resume-module">{nextModule.title}</span>
                <h3 className="resume-title">{nextLesson.title}</h3>
                <p className="resume-summary">{nextLesson.summary}</p>
                <div className="resume-meta">
                  <span><Clock size={14} /> {nextLesson.duration} min</span>
                  <span>Leçon {nextModule.lessons.findIndex((l) => l.id === nextLesson.id) + 1} / {nextModule.lessons.length}</span>
                  <span>{nextProgress.percent} % du module</span>
                </div>
                <ProgressBar value={nextProgress.percent} color={nextModule.branch ? BRANCH_MAP[nextModule.branch].color : 'var(--orange)'} />
                <div className="resume-actions">
                  <Link to={`/parcours/${nextModule.id}/lecon/${nextLesson.id}`} className="btn btn-dark">
                    {hasStarted ? 'Continuer la leçon' : 'Ouvrir la première leçon'} <ArrowRight size={16} />
                  </Link>
                  <Link to={`/parcours/${nextModule.id}`} className="btn btn-ghost">
                    Voir le module
                  </Link>
                </div>
              </>
            ) : nextStep && nextModule && nextExercise && nextProgress ? (
              <>
                <span className="resume-module">{nextModule.title}</span>
                <h3 className="resume-title">Toutes les leçons sont lues. Place à la pratique !</h3>
                <p className="resume-summary">Prochain exercice : {nextExercise.title}</p>
                <div className="resume-meta">
                  <span>Exercices maîtrisés : {nextProgress.exercisesMastered} / {nextProgress.exercisesTotal}</span>
                </div>
                <ProgressBar value={nextProgress.percent} color={BRANCH_MAP[nextModule.branch].color} />
                <div className="resume-actions">
                  <Link to={`/parcours/${nextModule.id}?vue=entrainement&exo=${nextExercise.id}`} className="btn btn-dark">
                    Ouvrir l’exercice <ArrowRight size={16} />
                  </Link>
                  <Link to="/revisions" className="btn btn-ghost">
                    Réviser les cartes
                  </Link>
                </div>
              </>
            ) : (
              <>
                <h3 className="resume-title">Tout le parcours est maîtrisé.</h3>
                <p className="resume-summary">Entretiens tes réflexes avec une session mixte ou tes cartes mémoire.</p>
                <div className="resume-actions">
                  <button type="button" className="btn btn-dark" onClick={launchQuick}>
                    Lancer une session <ArrowRight size={16} />
                  </button>
                </div>
              </>
            )}
          </article>

          <article className="today-card challenge-card">
            <div className="today-card-head">
              <span className="eyebrow-mini">Défi du jour</span>
              <span className="challenge-badge"><Sparkles size={13} /> 1 question</span>
            </div>
            <DailyChallenge key={challenge.id} exercise={challenge} />
          </article>
        </div>
      </section>

      {/* DOMAINS */}
      <section className="section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Explorer par domaine</span>
            <h2 className="section-title">
              8 terrains de jeu, <em>un seul métier.</em>
            </h2>
          </div>
          <Link to="/parcours" className="link-arrow">
            Tous les modules <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="domain-grid">
          {BRANCHES.map((branch) => {
            const progress = branchProgress.find((b) => b.id === branch.id);
            const modules = MODULES.filter((m) => m.branch === branch.id);
            const style = { '--bcolor': branch.color, '--bsoft': branch.soft } as CSSProperties;
            return (
              <Link key={branch.id} to={`/parcours?branch=${branch.id}`} className="domain-card" style={style}>
                <div className="domain-card-top">
                  <span className="domain-index">{branch.index}</span>
                  <span className="domain-count">{modules.length} module{modules.length > 1 ? 's' : ''}</span>
                </div>
                <h3>{branch.name}</h3>
                <p>{branch.description}</p>
                <div className="domain-card-foot">
                  <ProgressBar value={progress?.percent ?? 0} color={branch.color} height={6} />
                  <span className="domain-percent">{progress?.percent ?? 0} %</span>
                  <ArrowUpRight size={17} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* YEARS */}
      <section className="section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Ton parcours</span>
            <h2 className="section-title">
              Du premier script au <em>système distribué.</em>
            </h2>
          </div>
        </div>
        <div className="year-grid">
          {[1, 2, 3, 4].map((year) => {
            const yearModules = MODULES.filter((m) => m.year === year);
            const lessonsTotal = yearModules.reduce((sum, m) => sum + m.lessons.length, 0);
            const lessonsDone = yearModules.reduce(
              (sum, m) => sum + m.lessons.filter((l) => state.lessons[l.id]).length,
              0,
            );
            const avg = yearModules.length
              ? Math.round(yearModules.reduce((sum, m) => sum + getModuleProgress(m, state).percent, 0) / yearModules.length)
              : 0;
            const highlights = yearModules.slice(0, 3);
            return (
              <article className={`year-card year-card-${year}`} key={year}>
                <div className="year-card-top">
                  <span className="year-num">0{year}</span>
                  <span className="year-label">{YEAR_LABEL[year]}</span>
                </div>
                <div className="year-counts">
                  <strong>{yearModules.length}</strong> modules
                  <span>·</span>
                  <strong>{lessonsTotal}</strong> leçons
                </div>
                <div className="year-chips">
                  {highlights.map((m) => (
                    <Link key={m.id} to={`/parcours/${m.id}`} className="year-chip">
                      <span className="year-chip-code">{m.code}</span>
                      <span>{m.title}</span>
                    </Link>
                  ))}
                  {yearModules.length > highlights.length && (
                    <span className="year-chip year-chip-more">+ {yearModules.length - highlights.length} autres modules</span>
                  )}
                </div>
                <div className="year-foot">
                  <ProgressBar value={avg} color="var(--ink)" height={6} />
                  <div className="year-foot-row">
                    <span>{lessonsDone} / {lessonsTotal} leçons lues</span>
                    <Link to={`/parcours?year=${year}`} className="link-arrow">
                      Explorer <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="cta-band-copy">
          <span className="eyebrow eyebrow-light">Session éclair</span>
          <h2>10 minutes. 10 questions. <em>Et ça rentre.</em></h2>
          <p>Un mélange de tous les modules, choisi en priorité parmi ce que tu ne maîtrises pas encore.</p>
        </div>
        <div className="cta-band-actions">
          <button type="button" className="btn btn-lime btn-lg" onClick={launchQuick}>
            Lancer une session éclair <Zap size={17} />
          </button>
          <Link to="/revisions" className="btn btn-outline-light btn-lg">
            Réviser mes cartes
          </Link>
        </div>
      </section>
    </div>
  );
}
