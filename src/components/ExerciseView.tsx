import { useEffect, useState, type ReactNode } from 'react';
import { ArrowRight, Check, Lightbulb, RotateCcw } from 'lucide-react';
import type { Exercise } from '../data/types';
import { DIFFICULTY_LABEL, EXERCISE_TYPE_LABEL, moduleOfExercise } from '../data';
import { cx } from '../lib/utils';
import { useProgress } from '../context/ProgressContext';
import { useTeacher } from '../context/TeacherContext';
import { CodeBlock, ExerciseTypeIcon, InlineText } from './ui';
import {
  CodeBody,
  DebugBody,
  FillBody,
  MatchBody,
  MultiBody,
  OpenBody,
  OrderBody,
  QcmBody,
  SqlBody,
  TrueFalseBody,
} from './ExerciseBodies';

export type ExerciseViewMode = 'inline' | 'session' | 'exam';

interface ExerciseViewProps {
  exercise: Exercise;
  mode?: ExerciseViewMode;
  onAnswer?: (correct: boolean, xpGained: number) => void;
  onContinue?: () => void;
  continueLabel?: string;
  className?: string;
}

export function ExerciseView({
  exercise,
  mode = 'inline',
  onAnswer,
  onContinue,
  continueLabel,
  className,
}: ExerciseViewProps) {
  const { recordExercise } = useProgress();
  const [phase, setPhase] = useState<'answering' | 'answered'>('answering');
  const [correct, setCorrect] = useState<boolean | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [xpGained, setXpGained] = useState(0);
  const [resetKey, setResetKey] = useState(0);
  const { registerExerciseFocus } = useTeacher();

  useEffect(
    () => registerExerciseFocus(exercise.moduleId, exercise.id),
    [exercise.moduleId, exercise.id, registerExerciseFocus],
  );

  const isExam = mode === 'exam';
  const submitted = phase === 'answered';
  const mod = moduleOfExercise(exercise);

  const handleSubmit = (isCorrect: boolean) => {
    if (phase === 'answered') return;
    const result = recordExercise(exercise.id, isCorrect);
    setXpGained(result.xpGained);
    setCorrect(isCorrect);
    setPhase('answered');
    onAnswer?.(isCorrect, result.xpGained);
  };

  const handleRetry = () => {
    setPhase('answering');
    setCorrect(null);
    setShowHint(false);
    setXpGained(0);
    setResetKey((k) => k + 1);
  };

  const bodyProps = {
    submitted,
    correct,
    isExam,
    onSubmit: handleSubmit,
  };
  const bodyKey = `${exercise.id}-${resetKey}`;

  const contextCode =
    (exercise.type === 'qcm' || exercise.type === 'multi' || exercise.type === 'truefalse') && exercise.code
      ? exercise.code
      : null;
  const contextLang =
    exercise.type === 'qcm' || exercise.type === 'multi' || exercise.type === 'truefalse'
      ? exercise.lang ?? 'text'
      : 'text';

  return (
    <div className={cx('exercise', `mode-${mode}`, className)}>
      <div className="ex-head">
        <div className="ex-meta">
          <span className="type-pill">
            <ExerciseTypeIcon type={exercise.type} />
            {EXERCISE_TYPE_LABEL[exercise.type]}
          </span>
          <span className={`diff-pill diff-${exercise.difficulty}`}>{DIFFICULTY_LABEL[exercise.difficulty]}</span>
          {mod && <span className="ex-module-code">{mod.code}</span>}
        </div>
        {exercise.hint && !submitted && (
          <button type="button" className={cx('hint-btn', showHint && 'is-active')} aria-expanded={showHint} onClick={() => setShowHint((v) => !v)}>
            <Lightbulb size={15} />
            {showHint ? 'Masquer l’indice' : 'Un indice ?'}
          </button>
        )}
      </div>

      <h3 className="ex-title">{exercise.title}</h3>
      <p className="ex-prompt">
        <InlineText text={exercise.prompt} />
      </p>

      {showHint && exercise.hint && !submitted && (
        <div className="hint-box">
          <Lightbulb size={16} />
          <div>
            <strong>Indice</strong>
            <InlineText text={exercise.hint} />
          </div>
        </div>
      )}

      {contextCode && (
        <div className="ex-context-code">
          <CodeBlock code={contextCode} lang={contextLang} compact />
        </div>
      )}

      <div className="ex-body">
        {exercise.type === 'qcm' && <QcmBody key={bodyKey} exercise={exercise} {...bodyProps} />}
        {exercise.type === 'multi' && <MultiBody key={bodyKey} exercise={exercise} {...bodyProps} />}
        {exercise.type === 'truefalse' && <TrueFalseBody key={bodyKey} exercise={exercise} {...bodyProps} />}
        {exercise.type === 'match' && <MatchBody key={bodyKey} exercise={exercise} {...bodyProps} />}
        {exercise.type === 'order' && <OrderBody key={bodyKey} exercise={exercise} {...bodyProps} />}
        {exercise.type === 'fill' && <FillBody key={bodyKey} exercise={exercise} {...bodyProps} />}
        {exercise.type === 'debug' && <DebugBody key={bodyKey} exercise={exercise} {...bodyProps} />}
        {exercise.type === 'code' && <CodeBody key={bodyKey} exercise={exercise} {...bodyProps} />}
        {exercise.type === 'sql' && <SqlBody key={bodyKey} exercise={exercise} {...bodyProps} />}
        {exercise.type === 'open' && <OpenBody key={bodyKey} exercise={exercise} {...bodyProps} />}
      </div>

      {mode !== 'inline' && !submitted && (
        <div className="ex-skip-row">
          <button type="button" className="text-btn" onClick={() => handleSubmit(false)}>
            Je passe cette question
          </button>
        </div>
      )}

      {submitted && isExam && (
        <div className="ex-feedback is-recorded" role="status">
          <div className="feedback-head">
            <span className="feedback-icon">
              <Check size={20} />
            </span>
            <div className="feedback-title-wrap">
              <div className="feedback-title">Réponse enregistrée</div>
              <div className="feedback-sub">La correction s’affiche à la fin de l’examen.</div>
            </div>
          </div>
        </div>
      )}

      {submitted && !isExam && (
        <div className={cx('ex-feedback', correct ? 'is-correct' : 'is-wrong')} role="status">
          <div className="feedback-head">
            <span className="feedback-icon">{correct ? <Check size={20} /> : <Lightbulb size={20} />}</span>
            <div className="feedback-title-wrap">
              <div className="feedback-title">{correct ? 'Juste, bien vu !' : 'Pas tout à fait — voici la clé'}</div>
              {xpGained > 0 && <div className="feedback-xp">+{xpGained} XP</div>}
            </div>
          </div>
          <div className="feedback-body">
            <InlineText text={exercise.explanation} />
          </div>
          {mode === 'inline' && (
            <div className="feedback-actions">
              <button type="button" className="btn btn-outline btn-sm" onClick={handleRetry}>
                <RotateCcw size={15} /> Réessayer
              </button>
            </div>
          )}
        </div>
      )}

      {mode !== 'inline' && submitted && onContinue && (
        <div className="ex-continue-row">
          <button type="button" className="btn btn-dark btn-lg" onClick={onContinue}>
            {continueLabel ?? 'Question suivante'} <ArrowRight size={17} />
          </button>
        </div>
      )}
    </div>
  );
}

/** Affichage statique de la solution, utilisé dans le bilan d'examen. */
export function ExerciseSolution({ exercise }: { exercise: Exercise }) {
  let content: ReactNode = null;
  if (exercise.type === 'qcm') {
    content = (
      <div className="solution-answer">
        <b>{String.fromCharCode(65 + exercise.correct)}.</b> <InlineText text={exercise.options[exercise.correct]} />
      </div>
    );
  } else if (exercise.type === 'multi') {
    content = (
      <ul className="solution-list">
        {exercise.correct.map((i) => (
          <li key={i}>
            <b>{String.fromCharCode(65 + i)}.</b> <InlineText text={exercise.options[i]} />
          </li>
        ))}
      </ul>
    );
  } else if (exercise.type === 'truefalse') {
    content = <div className="solution-answer"><b>{exercise.correct ? 'Vrai' : 'Faux'}</b></div>;
  } else if (exercise.type === 'match') {
    content = (
      <ul className="solution-list">
        {exercise.pairs.map((pair, i) => (
          <li key={i}>
            <InlineText text={pair.left} /> → <b>{pair.right}</b>
          </li>
        ))}
      </ul>
    );
  } else if (exercise.type === 'order') {
    content = (
      <ol className="solution-list solution-ordered">
        {exercise.items.map((item, i) => (
          <li key={i}>
            <InlineText text={item} />
          </li>
        ))}
      </ol>
    );
  } else if (exercise.type === 'fill') {
    content = (
      <ol className="solution-list solution-ordered">
        {exercise.blanks.map((blank, i) => (
          <li key={i}>
            <code>{blank.accept[0]}</code>
          </li>
        ))}
      </ol>
    );
  } else if (exercise.type === 'debug') {
    content = (
      <>
        <div className="solution-answer">
          Ligne <b>{exercise.buggyLine}</b>
        </div>
        <CodeBlock code={exercise.fixedCode} lang={exercise.lang} compact />
      </>
    );
  } else if (exercise.type === 'code') {
    content = <CodeBlock code={exercise.solution} lang="javascript" compact />;
  } else if (exercise.type === 'sql') {
    content = <CodeBlock code={exercise.solution} lang="sql" compact />;
  } else if (exercise.type === 'open') {
    content = (
      <div className="solution-open">
        <InlineText text={exercise.modelAnswer} />
      </div>
    );
  }
  return (
    <div className="ex-solution">
      <div className="solution-label">Réponse attendue</div>
      {content}
    </div>
  );
}
