import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  Clock,
  RotateCcw,
  Sparkles,
  Timer,
  X,
} from 'lucide-react';
import { EXERCISE_MAP, EXERCISE_TYPE_LABEL, MODULE_MAP } from '../data';
import type { Exercise } from '../data/types';
import { useProgress } from '../context/ProgressContext';
import { useSession, type SessionConfig } from '../context/SessionContext';
import { cx, formatClock, shuffleWithRng } from '../lib/utils';
import { ExerciseSolution, ExerciseView } from '../components/ExerciseView';
import { ExerciseTypeIcon, InlineText, ProgressBar, Ring } from '../components/ui';

interface AnswerRecord {
  exerciseId: string;
  correct: boolean;
  unanswered?: boolean;
}

export function SessionPage() {
  const navigate = useNavigate();
  const { session, startSession, clearSession } = useSession();
  const { recordSession } = useProgress();

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [finished, setFinished] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [remaining, setRemaining] = useState(session?.durationSec ?? 0);
  const [xpEarned, setXpEarned] = useState(0);
  const xpRef = useRef(0);
  const recordedRef = useRef(false);
  const deadlineRef = useRef<number | null>(null);

  const exercises = useMemo<Exercise[]>(
    () => (session ? session.exerciseIds.map((id) => EXERCISE_MAP[id]).filter(Boolean) : []),
    [session],
  );

  // Réinitialise le chrono si une nouvelle session est lancée depuis le bilan.
  // On se base sur une échéance réelle : le temps reste juste même si l'onglet est ralenti.
  useEffect(() => {
    if (!session) return;
    if (session.mode === 'exam' && session.durationSec) {
      deadlineRef.current = Date.now() + session.durationSec * 1000;
      setRemaining(session.durationSec);
    } else {
      deadlineRef.current = null;
      setRemaining(0);
    }
  }, [session]);

  useEffect(() => {
    if (!session || finished) return;
    const timer = window.setInterval(() => {
      setElapsed((e) => e + 1);
      if (session.mode === 'exam' && session.durationSec) {
        const deadline = deadlineRef.current ?? Date.now() + session.durationSec * 1000;
        deadlineRef.current = deadline;
        setRemaining(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [session, finished]);

  const finishSession = () => {
    if (!session || recordedRef.current) return;
    recordedRef.current = true;
    const finalAnswers: AnswerRecord[] = exercises.map(
      (ex, i) => answers[i] ?? { exerciseId: ex.id, correct: false, unanswered: true },
    );
    setAnswers(finalAnswers);
    const score = finalAnswers.filter((a) => a.correct).length;
    recordSession({ title: session.title, score, total: exercises.length, xp: xpRef.current });
    setFinished(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Fin automatique de l'examen quand le temps est écoulé.
  useEffect(() => {
    if (!session || session.mode !== 'exam' || !session.durationSec || finished) return;
    if (remaining <= 0) finishSession();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining, finished, session]);

  if (!session || exercises.length === 0) {
    return <Navigate to="/entrainement" replace />;
  }

  const total = exercises.length;
  const currentExercise = exercises[Math.min(index, total - 1)];
  const isExam = session.mode === 'exam';
  const isLast = index >= total - 1;

  const handleAnswer = (_correct: boolean, xp: number) => {
    if (!currentExercise) return;
    setAnswers((prev) => [...prev, { exerciseId: currentExercise.id, correct: _correct }]);
    xpRef.current += xp;
    setXpEarned(xpRef.current);
  };

  const handleContinue = () => {
    if (isLast) {
      finishSession();
    } else {
      setIndex((i) => i + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const leave = (to = '/entrainement', confirm = true) => {
    if (confirm && !finished && answers.length > 0) {
      const ok = window.confirm('Quitter la session en cours ? Tes réponses de cette session ne seront pas comptées dans le bilan.');
      if (!ok) return;
    }
    clearSession();
    navigate(to);
  };

  const launchAnother = (config: SessionConfig) => {
    recordedRef.current = false;
    xpRef.current = 0;
    setXpEarned(0);
    setIndex(0);
    setAnswers([]);
    setFinished(false);
    setElapsed(0);
    setRemaining(config.durationSec ?? 0);
    startSession(config);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* ------------------------------- BILAN ------------------------------- */
  if (finished) {
    const finalAnswers: AnswerRecord[] = exercises.map(
      (ex, i) => answers[i] ?? { exerciseId: ex.id, correct: false, unanswered: true },
    );
    const correctCount = finalAnswers.filter((a) => a.correct).length;
    const unansweredCount = finalAnswers.filter((a) => a.unanswered).length;
    const scorePct = Math.round((correctCount / total) * 100);
    const wrongExercises = exercises.filter((_, i) => !finalAnswers[i]?.correct);
    const verdict =
      scorePct >= 90
        ? 'Impressionnant.'
        : scorePct >= 75
          ? 'Très solide !'
          : scorePct >= 60
            ? 'Bonne base, continue.'
            : scorePct >= 40
              ? 'Tu es sur la bonne voie.'
              : 'C’est en se trompant qu’on apprend.';
    const wrongPool = wrongExercises.map((e) => e.id);
    const retryWrong = () => {
      launchAnother({
        title: 'Mes erreurs de la session',
        subtitle: `${wrongPool.length} question${wrongPool.length > 1 ? 's' : ''} à retravailler`,
        exerciseIds: shuffleWithRng(wrongPool),
        mode: 'practice',
      });
    };

    return (
      <div className="session-page">
        <div className="session-top">
          <button type="button" className="text-btn" onClick={() => leave('/entrainement', false)}>
            <ArrowLeft size={15} /> Retour à l’entraînement
          </button>
          <div className="session-title-block">
            <span className="eyebrow-mini">Récapitulatif · {isExam ? 'Examen blanc' : 'Entraînement'}</span>
            <strong>{session.title}</strong>
          </div>
          <div className="session-top-right">
            <Link to="/progres" className="text-btn" onClick={() => clearSession()}>
              <BarChart3 size={15} /> Mes progrès
            </Link>
          </div>
        </div>

        <div className="result-card">
          <div className="result-top">
            <Ring value={scorePct} size={150} stroke={12} color={scorePct >= 60 ? 'var(--success)' : 'var(--orange)'} track="rgba(19,32,26,.08)">
              <div className="result-ring-label">
                <strong>{scorePct}%</strong>
                <span>{correctCount} / {total}</span>
              </div>
            </Ring>
            <div className="result-copy">
              <span className="eyebrow">{isExam ? 'Examen blanc terminé' : 'Session terminée'}</span>
              <h1>
                {verdict} <em>{isExam ? 'Correction complète ci-dessous.' : 'Regarde ce qui a résisté.'}</em>
              </h1>
              <p>
                {correctCount} bonne{correctCount > 1 ? 's' : ''} réponse{correctCount > 1 ? 's' : ''} sur {total}
                {unansweredCount > 0 ? ` · ${unansweredCount} sans réponse` : ''}
                {wrongExercises.length > 0 ? ' · Les corrections des questions ratées sont ouvertes plus bas.' : ' · Sans faute, beau travail !'}
              </p>
              <div className="result-stats">
                <span className="result-stat"><Sparkles size={15} /> +{xpEarned} XP</span>
                <span className="result-stat"><Clock size={15} /> {formatClock(elapsed)}</span>
                <span className="result-stat"><Check size={15} /> {correctCount} / {total} justes</span>
                {wrongExercises.length > 0 && (
                  <span className="result-stat result-stat-warn"><X size={15} /> {wrongExercises.length} à revoir</span>
                )}
              </div>
            </div>
          </div>
          <div className="result-actions">
            {wrongPool.length > 0 && (
              <button type="button" className="btn btn-dark" onClick={retryWrong}>
                <RotateCcw size={16} /> Refaire les questions ratées
              </button>
            )}
            {isExam ? (
              <button type="button" className="btn btn-outline" onClick={() => leave('/entrainement', false)}>
                Retour à l’entraînement
              </button>
            ) : (
              <button type="button" className="btn btn-outline" onClick={() => leave('/entrainement', false)}>
                Nouvelle session
              </button>
            )}
            <Link to="/progres" className="btn btn-ghost" onClick={() => clearSession()}>
              Voir mes progrès <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <section className="recap-section">
          <div className="section-head section-head-tight">
            <div>
              <span className="eyebrow">Correction détaillée</span>
              <h2 className="section-title">Reprends chaque question <em>sans stress.</em></h2>
            </div>
          </div>
          <div className="recap-list">
            {exercises.map((exercise, i) => {
              const answer = finalAnswers[i];
              const mod = MODULE_MAP[exercise.moduleId];
              const status = answer.unanswered ? 'unanswered' : answer.correct ? 'correct' : 'wrong';
              return (
                <details key={`${exercise.id}-${i}`} className={cx('recap-item', `is-${status}`)} open={status !== 'correct'}>
                  <summary className="recap-summary">
                    <span className="recap-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className={cx('recap-status-icon', `is-${status}`)}>
                      {status === 'correct' ? <Check size={15} /> : <X size={15} />}
                    </span>
                    <span className="recap-type"><ExerciseTypeIcon type={exercise.type} size={13} /> {EXERCISE_TYPE_LABEL[exercise.type]}</span>
                    <span className="recap-title">{exercise.title}</span>
                    <span className="recap-module">{mod.code}</span>
                    <span className="recap-chevron"><ChevronDown size={17} /></span>
                  </summary>
                  <div className="recap-body">
                    <div className="recap-question">
                      <span className="recap-label">Question</span>
                      <p><InlineText text={exercise.prompt} /></p>
                      {status === 'unanswered' && <span className="recap-unanswered">Sans réponse — le chrono ou la session est arrivé au bout.</span>}
                    </div>
                    <div className="recap-explanation">
                      <span className="recap-label">Explication</span>
                      <p><InlineText text={exercise.explanation} /></p>
                    </div>
                    <ExerciseSolution exercise={exercise} />
                    <div className="recap-links">
                      <Link to={`/parcours/${mod.id}`} className="link-arrow">
                        Revoir le module {mod.code} <ArrowRight size={14} />
                      </Link>
                      <Link to={`/parcours/${mod.id}/lecon/${mod.lessons[0].id}`} className="link-arrow">
                        Relire les fiches <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </details>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  /* ------------------------------ SESSION EN COURS ------------------------------ */
  const answeredCount = answers.length;
  const progressPct = (answeredCount / total) * 100;
  const urgent = isExam && (session.durationSec ?? 0) > 0 && remaining <= 120;

  return (
    <div className="session-page">
      <div className="session-top">
        <button type="button" className="text-btn" onClick={() => leave()}>
          <X size={16} /> Quitter
        </button>
        <div className="session-title-block">
          <span className="eyebrow-mini">{isExam ? 'Examen blanc · correction à la fin' : 'Session d’entraînement'}</span>
          <strong>{session.title}</strong>
        </div>
        <div className="session-top-right">
          {isExam && session.durationSec ? (
            <span className={cx('session-timer', urgent && 'is-urgent')}>
              <Timer size={16} /> {formatClock(remaining)}
            </span>
          ) : (
            <span className="session-timer is-soft">
              <Clock size={15} /> {formatClock(elapsed)}
            </span>
          )}
          <span className="session-counter">
            <b>{index + 1}</b> / {total}
          </span>
        </div>
      </div>

      <div className="session-progress">
        <ProgressBar value={progressPct} height={7} color={isExam ? 'var(--orange)' : 'var(--ink)'} />
        <div className="session-dots" aria-label="Progression de la session">
          {exercises.map((ex, i) => {
            const answer = answers[i];
            let cls = 'is-upcoming';
            if (answer) cls = !isExam && !answer.correct ? 'is-wrong' : 'is-done';
            else if (i === index) cls = 'is-current';
            return <span key={`${ex.id}-${i}`} className={cx('session-dot', cls)} title={`Question ${i + 1}`} />;
          })}
        </div>
      </div>

      <div className="session-card">
        <ExerciseView
          key={`${session.title}-${currentExercise.id}-${index}`}
          exercise={currentExercise}
          mode={isExam ? 'exam' : 'session'}
          onAnswer={handleAnswer}
          onContinue={handleContinue}
          continueLabel={isLast ? 'Voir mon résultat' : 'Question suivante'}
        />
      </div>

      <div className="session-footnote">
        {isExam
          ? 'Examen blanc : la correction et les explications s’affichent à la fin. Tu peux passer une question, elle compte alors comme incorrecte.'
          : 'Chaque réponse est enregistrée dans ta progression. Lis l’explication avant de passer à la suite.'}
      </div>
    </div>
  );
}
