import { Fragment, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Check, ChevronDown, Loader2, Play, RotateCcw, X } from 'lucide-react';
import type {
  CodeExercise,
  DebugExercise,
  FillExercise,
  MatchExercise,
  MultiExercise,
  OpenExercise,
  OrderExercise,
  QcmExercise,
  SqlExercise,
  TrueFalseExercise,
} from '../data/types';
import { cx, normalizeAnswer, seededShuffle } from '../lib/utils';
import { formatRuntimeValue, runJsTests, type TestsRunResult } from '../lib/codeRunner';
import { testSqlExercise, type SqlTestResult } from '../lib/sqlRunner';
import { CodeBlock, InlineText } from './ui';
import { CodeEditor } from './CodeEditor';
import { ResultTable } from './ResultTable';

export interface BodyProps<T> {
  exercise: T;
  submitted: boolean;
  correct: boolean | null;
  isExam: boolean;
  onSubmit: (correct: boolean) => void;
}

/* ---------------------------------- QCM ---------------------------------- */

export function QcmBody({ exercise, submitted, isExam, onSubmit }: BodyProps<QcmExercise>) {
  const [selected, setSelected] = useState<number | null>(null);
  return (
    <>
      <div className="options-list" role="radiogroup" aria-label={exercise.title}>
        {exercise.options.map((option, index) => {
          let stateClass = '';
          if (submitted && !isExam) {
            if (index === exercise.correct) stateClass = 'is-correct';
            else if (index === selected) stateClass = 'is-wrong';
          } else if (index === selected) {
            stateClass = 'is-selected';
          }
          const showCheck = submitted && !isExam && index === exercise.correct;
          const showCross = submitted && !isExam && index === selected && index !== exercise.correct;
          return (
            <button
              key={index}
              type="button"
              role="radio"
              aria-checked={selected === index}
              className={cx('option', stateClass)}
              disabled={submitted}
              onClick={() => setSelected(index)}
            >
              <span className="option-marker">{String.fromCharCode(65 + index)}</span>
              <span className="option-text">
                <InlineText text={option} />
              </span>
              {showCheck && <Check size={18} className="option-icon" />}
              {showCross && <X size={18} className="option-icon" />}
            </button>
          );
        })}
      </div>
      {!submitted && (
        <div className="ex-actions">
          <button
            type="button"
            className="btn btn-dark"
            disabled={selected === null}
            onClick={() => selected !== null && onSubmit(selected === exercise.correct)}
          >
            Valider ma réponse
          </button>
        </div>
      )}
    </>
  );
}

/* ------------------------------ Choix multiples --------------------------- */

export function MultiBody({ exercise, submitted, isExam, onSubmit }: BodyProps<MultiExercise>) {
  const [selected, setSelected] = useState<number[]>([]);
  const toggle = (index: number) => {
    setSelected((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index].sort((a, b) => a - b)));
  };
  const isCorrect =
    selected.length === exercise.correct.length && selected.every((i) => exercise.correct.includes(i));

  return (
    <>
      <div className="options-list" role="group" aria-label={exercise.title}>
        {exercise.options.map((option, index) => {
          const isSelected = selected.includes(index);
          const isRight = exercise.correct.includes(index);
          let stateClass = isSelected ? 'is-selected' : '';
          if (submitted && !isExam) {
            if (isRight) stateClass = 'is-correct';
            else if (isSelected) stateClass = 'is-wrong';
          }
          return (
            <button
              key={index}
              type="button"
              role="checkbox"
              aria-checked={isSelected}
              className={cx('option option-multi', stateClass)}
              disabled={submitted}
              onClick={() => toggle(index)}
            >
              <span className={cx('option-check', isSelected && 'is-checked')}>
                {isSelected && <Check size={13} strokeWidth={3} />}
              </span>
              <span className="option-text">
                <InlineText text={option} />
              </span>
              {submitted && !isExam && isRight && <Check size={18} className="option-icon" />}
              {submitted && !isExam && isSelected && !isRight && <X size={18} className="option-icon" />}
            </button>
          );
        })}
      </div>
      {!submitted && (
        <div className="ex-actions">
          <span className="ex-hint-inline">Plusieurs réponses sont possibles.</span>
          <button type="button" className="btn btn-dark" disabled={selected.length === 0} onClick={() => onSubmit(isCorrect)}>
            Valider ma réponse
          </button>
        </div>
      )}
    </>
  );
}

/* ------------------------------- Vrai / Faux ------------------------------ */

export function TrueFalseBody({ exercise, submitted, isExam, onSubmit }: BodyProps<TrueFalseExercise>) {
  const [selected, setSelected] = useState<boolean | null>(null);
  const renderBtn = (value: boolean, label: string) => {
    let stateClass = selected === value ? 'is-selected' : '';
    if (submitted && !isExam) {
      if (value === exercise.correct) stateClass = 'is-correct';
      else if (selected === value) stateClass = 'is-wrong';
    }
    return (
      <button
        type="button"
        className={cx('tf-btn', stateClass)}
        disabled={submitted}
        aria-pressed={selected === value}
        onClick={() => setSelected(value)}
      >
        <span className="tf-symbol">{value ? 'V' : 'F'}</span>
        <span>{label}</span>
        {submitted && !isExam && value === exercise.correct && <Check size={18} />}
        {submitted && !isExam && selected === value && value !== exercise.correct && <X size={18} />}
      </button>
    );
  };
  return (
    <>
      <div className="tf-row">
        {renderBtn(true, 'Vrai')}
        {renderBtn(false, 'Faux')}
      </div>
      {!submitted && (
        <div className="ex-actions">
          <button
            type="button"
            className="btn btn-dark"
            disabled={selected === null}
            onClick={() => selected !== null && onSubmit(selected === exercise.correct)}
          >
            Valider ma réponse
          </button>
        </div>
      )}
    </>
  );
}

/* ------------------------------- Association ------------------------------ */

export function MatchBody({ exercise, submitted, isExam, onSubmit }: BodyProps<MatchExercise>) {
  const [values, setValues] = useState<Record<number, string>>({});
  const rights = useMemo(() => seededShuffle(exercise.pairs.map((p) => p.right), `${exercise.id}-match`), [exercise]);
  const allFilled = exercise.pairs.every((_, i) => Boolean(values[i]));
  const isCorrect = exercise.pairs.every((pair, i) => values[i] === pair.right);

  return (
    <>
      <div className="match-list">
        {exercise.pairs.map((pair, index) => {
          const chosen = values[index] ?? '';
          let stateClass = chosen ? 'is-filled' : '';
          if (submitted && !isExam) stateClass = chosen === pair.right ? 'is-correct' : 'is-wrong';
          return (
            <div className={cx('match-row', stateClass)} key={index}>
              <div className="match-left">
                <span className="match-num">{index + 1}</span>
                <InlineText text={pair.left} />
              </div>
              <div className="match-right">
                <div className="select-wrap">
                  <select
                    aria-label={`Correspondance pour ${pair.left}`}
                    value={chosen}
                    disabled={submitted}
                    onChange={(e) => setValues((prev) => ({ ...prev, [index]: e.target.value }))}
                  >
                    <option value="">Choisir…</option>
                    {rights.map((right) => (
                      <option key={right} value={right}>
                        {right}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={16} aria-hidden="true" />
                </div>
                {submitted && !isExam && chosen !== pair.right && (
                  <div className="match-fix">
                    <Check size={13} /> {pair.right}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {!submitted && (
        <div className="ex-actions">
          <button type="button" className="btn btn-dark" disabled={!allFilled} onClick={() => onSubmit(isCorrect)}>
            Valider les associations
          </button>
        </div>
      )}
    </>
  );
}

/* ----------------------------- Remise en ordre ---------------------------- */

export function OrderBody({ exercise, submitted, isExam, onSubmit }: BodyProps<OrderExercise>) {
  const [order, setOrder] = useState<number[]>(() => {
    const base = exercise.items.map((_, i) => i);
    for (let attempt = 0; attempt < 6; attempt++) {
      const candidate = seededShuffle(base, `${exercise.id}-order-${attempt}`);
      if (candidate.some((v, i) => v !== i)) return candidate;
    }
    return [...base].reverse();
  });

  const move = (position: number, direction: -1 | 1) => {
    const target = position + direction;
    if (target < 0 || target >= order.length) return;
    setOrder((prev) => {
      const next = [...prev];
      [next[position], next[target]] = [next[target], next[position]];
      return next;
    });
  };

  const isCorrect = order.every((itemIndex, position) => itemIndex === position);
  const isCode = Boolean(exercise.lang && !['text', 'txt', 'fr'].includes(exercise.lang));

  return (
    <>
      <ol className="order-list">
        {order.map((itemIndex, position) => {
          let stateClass = '';
          if (submitted && !isExam) stateClass = itemIndex === position ? 'is-correct' : 'is-wrong';
          return (
            <li className={cx('order-row', stateClass)} key={itemIndex}>
              <span className="order-pos">{position + 1}</span>
              <span className={cx('order-text', isCode && 'is-code')}>
                <InlineText text={exercise.items[itemIndex]} />
              </span>
              {!submitted && (
                <span className="order-controls">
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label={`Monter : ${exercise.items[itemIndex]}`}
                    disabled={position === 0}
                    onClick={() => move(position, -1)}
                  >
                    <ArrowUp size={16} />
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label={`Descendre : ${exercise.items[itemIndex]}`}
                    disabled={position === order.length - 1}
                    onClick={() => move(position, 1)}
                  >
                    <ArrowDown size={16} />
                  </button>
                </span>
              )}
              {submitted && !isExam && (itemIndex === position ? <Check size={17} className="order-icon" /> : <X size={17} className="order-icon" />)}
            </li>
          );
        })}
      </ol>
      {!submitted && (
        <div className="ex-actions">
          <span className="ex-hint-inline">Utilise les flèches pour réordonner.</span>
          <button type="button" className="btn btn-dark" onClick={() => onSubmit(isCorrect)}>
            Valider l’ordre
          </button>
        </div>
      )}
    </>
  );
}

/* ------------------------------ Texte à trous ----------------------------- */

export function FillBody({ exercise, submitted, isExam, onSubmit }: BodyProps<FillExercise>) {
  const [values, setValues] = useState<Record<number, string>>({});
  const [activeBlank, setActiveBlank] = useState<number>(0);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const tokens = useMemo(() => exercise.text.split(/(\[\[\d+\]\])/g), [exercise.text]);
  const allFilled = exercise.blanks.every((_, i) => (values[i] ?? '').trim().length > 0);
  const isBlankCorrect = (index: number) =>
    (exercise.blanks[index]?.accept ?? []).some((accepted) => normalizeAnswer(accepted) === normalizeAnswer(values[index] ?? ''));
  const isCorrect = exercise.blanks.every((_, i) => isBlankCorrect(i));

  const placeWord = (word: string) => {
    if (submitted) return;
    let target = activeBlank;
    if ((values[target] ?? '').trim().length > 0) {
      const firstEmpty = exercise.blanks.findIndex((_, i) => !(values[i] ?? '').trim());
      if (firstEmpty >= 0) target = firstEmpty;
    }
    setValues((prev) => ({ ...prev, [target]: word }));
    const nextEmpty = exercise.blanks.findIndex((_, i) => i !== target && !(values[i] ?? '').trim());
    const focusIndex = nextEmpty >= 0 ? nextEmpty : target;
    window.requestAnimationFrame(() => inputRefs.current[focusIndex]?.focus());
  };

  return (
    <>
      <div className="fill-text">
        {tokens.map((token, tokenIndex) => {
          if (!token) return null;
          const match = token.match(/^\[\[(\d+)\]\]$/);
          if (match) {
            const idx = Number(match[1]) - 1;
            const blank = exercise.blanks[idx];
            if (!blank) return <Fragment key={tokenIndex}>{token}</Fragment>;
            let stateClass = '';
            if (submitted && !isExam) stateClass = isBlankCorrect(idx) ? 'is-correct' : 'is-wrong';
            const typed = values[idx] ?? '';
            const minCh = Math.max(blank.width ?? 7, (blank.placeholder ?? '').length + 2, 6);
            const widthCh = Math.min(46, Math.max(minCh, typed.length + 2));
            return (
              <input
                key={tokenIndex}
                ref={(el) => {
                  inputRefs.current[idx] = el;
                }}
                type="text"
                className={cx('fill-input', stateClass)}
                style={{ width: `${widthCh}ch` }}
                value={values[idx] ?? ''}
                placeholder={blank.placeholder ?? '…'}
                aria-label={`Réponse ${idx + 1}`}
                disabled={submitted}
                autoComplete="off"
                spellCheck={false}
                onFocus={() => setActiveBlank(idx)}
                onChange={(e) => setValues((prev) => ({ ...prev, [idx]: e.target.value }))}
              />
            );
          }
          const lines = token.split('\n');
          return (
            <Fragment key={tokenIndex}>
              {lines.map((line, i) => (
                <Fragment key={i}>
                  {i > 0 && <br />}
                  {line}
                </Fragment>
              ))}
            </Fragment>
          );
        })}
      </div>

      {exercise.bank && exercise.bank.length > 0 && (
        <div className="word-bank" aria-label="Banque de mots">
          {exercise.bank.map((word, i) => (
            <button
              type="button"
              key={`${word}-${i}`}
              className="word-chip"
              disabled={submitted}
              onClick={() => placeWord(word)}
            >
              {word}
            </button>
          ))}
        </div>
      )}

      {submitted && !isExam && !isCorrect && (
        <div className="fill-key">
          <span>Réponses attendues :</span>
          {exercise.blanks.map((blank, i) => (
            <span key={i} className="fill-key-item">
              <b>{i + 1}.</b> <code>{blank.accept[0]}</code>
            </span>
          ))}
        </div>
      )}

      {!submitted && (
        <div className="ex-actions">
          <button type="button" className="btn btn-dark" disabled={!allFilled} onClick={() => onSubmit(isCorrect)}>
            Valider le texte
          </button>
        </div>
      )}
    </>
  );
}

/* --------------------------- Chasse au bug (debug) ------------------------ */

export function DebugBody({ exercise, submitted, correct, isExam, onSubmit }: BodyProps<DebugExercise>) {
  const [selected, setSelected] = useState<number | null>(null);
  const lines = useMemo(() => exercise.code.split('\n'), [exercise.code]);
  const bugIndex = exercise.buggyLine - 1;

  return (
    <>
      <p className="body-instruction">Clique sur la ligne qui contient l’erreur.</p>
      <div className="debug-code" role="group" aria-label="Lignes de code">
        {lines.map((line, index) => {
          let stateClass = selected === index ? 'is-selected' : '';
          if (submitted && !isExam) {
            if (index === bugIndex) stateClass = 'is-correct';
            else if (selected === index) stateClass = 'is-wrong';
          }
          return (
            <button
              key={index}
              type="button"
              className={cx('debug-line', stateClass)}
              disabled={submitted}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              <span className="debug-ln">{index + 1}</span>
              <code>{line || ' '}</code>
              {submitted && !isExam && index === bugIndex && <Check size={15} />}
              {submitted && !isExam && selected === index && index !== bugIndex && <X size={15} />}
            </button>
          );
        })}
      </div>
      {!submitted && (
        <div className="ex-actions">
          <button
            type="button"
            className="btn btn-dark"
            disabled={selected === null}
            onClick={() => selected !== null && onSubmit(selected === bugIndex)}
          >
            Valider la ligne
          </button>
        </div>
      )}
      {submitted && !isExam && (
        <div className="solution-block">
          <div className="solution-label">{correct ? 'Version corrigée (pour confirmer)' : 'Version corrigée'}</div>
          <CodeBlock code={exercise.fixedCode} lang={exercise.lang} compact />
        </div>
      )}
    </>
  );
}

/* -------------------------------- Éditeur JS ------------------------------ */

function formatArg(value: unknown): string {
  if (typeof value === 'string') return JSON.stringify(value);
  return formatRuntimeValue(value);
}

export function CodeBody({ exercise, submitted, correct, isExam, onSubmit }: BodyProps<CodeExercise>) {
  const [code, setCode] = useState(exercise.starter);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<TestsRunResult | null>(null);

  const run = async () => {
    if (running || submitted) return;
    setRunning(true);
    const res = await runJsTests(code, exercise.functionName, exercise.tests);
    setRunning(false);
    setResult(res);
  };

  const validate = () => {
    if (running || submitted || !result || result.error) return;
    onSubmit(result.ok);
  };

  const showResults = result !== null && !(isExam && submitted);

  return (
    <>
      <div className="editor-shell">
        <div className="editor-top">
          <span className="editor-file">{exercise.functionName}.js</span>
          <button
            type="button"
            className="text-btn"
            disabled={submitted || running}
            onClick={() => {
              setCode(exercise.starter);
              setResult(null);
            }}
          >
            <RotateCcw size={13} /> Réinitialiser
          </button>
        </div>
        <CodeEditor
          value={code}
          onChange={(next) => {
            setCode(next);
            setResult(null);
          }}
          disabled={submitted}
          ariaLabel="Éditeur de code JavaScript"
          onRun={run}
        />
        <div className="editor-bottom">
          <span className="editor-tip">Tests automatiques : {exercise.tests.length}</span>
          {!submitted && (
            <button type="button" className="btn btn-orange btn-sm" onClick={run} disabled={running}>
              {running ? <Loader2 size={15} className="spin" /> : <Play size={15} />}
              {running ? 'Exécution…' : 'Exécuter les tests'}
            </button>
          )}
        </div>
      </div>

      {showResults && result && (
        <div className="test-panel">
          <div className={cx('test-summary', result.ok ? 'is-ok' : 'is-ko')}>
            <span className="test-summary-main">
              {result.ok ? <Check size={17} /> : <X size={17} />}
              {result.error && result.results.length === 0
                ? 'Le code n’a pas pu être exécuté'
                : `${result.passed} / ${result.total} test${result.total > 1 ? 's' : ''} réussi${result.passed > 1 ? 's' : ''}`}
            </span>
            <span className="test-summary-time">{result.durationMs} ms</span>
          </div>
          {result.error && <div className="run-error">{result.error}</div>}
          {result.results.length > 0 && (
            <ul className="test-list">
              {result.results.map((test, index) => (
                <li key={index} className={cx('test-item', test.ok ? 'is-ok' : 'is-ko')}>
                  <div className="test-item-head">
                    {test.ok ? <Check size={15} /> : <X size={15} />}
                    <code>
                      {exercise.functionName}({test.args.map(formatArg).join(', ')})
                    </code>
                    {test.label && <span className="test-label">{test.label}</span>}
                  </div>
                  {!test.ok && (
                    <div className="test-item-detail">
                      {test.error ? (
                        <span className="test-error">{test.error}</span>
                      ) : (
                        <>
                          <span>
                            Attendu : <code>{formatRuntimeValue(test.expected)}</code>
                          </span>
                          <span>
                            Obtenu : <code>{formatRuntimeValue(test.received)}</code>
                          </span>
                        </>
                      )}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
          {result.logs.length > 0 && (
            <details className="test-logs">
              <summary>Console ({result.logs.length})</summary>
              <pre>
                {result.logs.map((log, i) => (
                  <div key={i} className={`log-${log.level}`}>
                    {log.text}
                  </div>
                ))}
              </pre>
            </details>
          )}
        </div>
      )}

      {result && !result.error && !submitted && (
        <div className="validate-row">
          <div className="validate-copy">
            <strong>
              {result.ok
                ? 'Tous les tests passent.'
                : result.results.length > 0
                  ? `${result.passed} / ${result.total} test${result.total > 1 ? 's' : ''} passe${result.passed > 1 ? 'nt' : ''}.`
                  : 'Tests exécutés.'}
            </strong>
            <span>
              {result.ok
                ? 'Tu peux valider ta réponse pour l’enregistrer.'
                : 'Corrige ton code et relance les tests, ou valide quand même pour découvrir la correction.'}
            </span>
          </div>
          <button type="button" className="btn btn-dark" onClick={validate} disabled={running}>
            Valider ma réponse
          </button>
        </div>
      )}

      {submitted && !correct && !isExam && (
        <div className="solution-block">
          <div className="solution-label">Une solution possible</div>
          <CodeBlock code={exercise.solution} lang="javascript" compact />
        </div>
      )}
    </>
  );
}

/* ---------------------------------- SQL ---------------------------------- */

export function SqlBody({ exercise, submitted, correct, isExam, onSubmit }: BodyProps<SqlExercise>) {
  const [query, setQuery] = useState('');
  const [running, setRunning] = useState(false);
  const [res, setRes] = useState<SqlTestResult | null>(null);

  const run = async () => {
    if (running || submitted) return;
    setRunning(true);
    const result = await testSqlExercise(
      exercise.schema,
      exercise.seed,
      query,
      exercise.columns,
      exercise.expected,
      Boolean(exercise.ordered),
    );
    setRunning(false);
    setRes(result);
  };

  const validate = () => {
    if (running || submitted || !res || res.error) return;
    onSubmit(res.ok);
  };

  const showResults = res !== null && !(isExam && submitted);

  return (
    <>
      <details className="schema-details">
        <summary>Voir le schéma et les données de départ</summary>
        <div className="schema-content">
          <div className="schema-label">Schéma</div>
          <CodeBlock code={exercise.schema} lang="sql" compact hideCopy />
          <div className="schema-label">Données</div>
          <CodeBlock code={exercise.seed} lang="sql" compact hideCopy />
        </div>
      </details>

      <div className="sql-shell">
        <div className="editor-top">
          <span className="editor-file">requete.sql</span>
          <span className="editor-tip">SQLite</span>
        </div>
        <textarea
          className="sql-input"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setRes(null);
          }}
          onKeyDown={(e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
              e.preventDefault();
              void run();
            }
          }}
          placeholder="SELECT ...&#10;FROM ...&#10;WHERE ...;"
          rows={5}
          spellCheck={false}
          disabled={submitted}
          aria-label="Éditeur de requête SQL"
        />
        <div className="editor-bottom">
          <span className="editor-tip">Ctrl + Entrée pour exécuter</span>
          {!submitted && (
            <button type="button" className="btn btn-orange btn-sm" onClick={run} disabled={running}>
              {running ? <Loader2 size={15} className="spin" /> : <Play size={15} />}
              {running ? 'Exécution…' : 'Exécuter la requête'}
            </button>
          )}
        </div>
      </div>

      {showResults && res && (
        <div className="test-panel">
          <div className={cx('test-summary', res.ok ? 'is-ok' : 'is-ko')}>
            <span className="test-summary-main">
              {res.ok ? <Check size={17} /> : <X size={17} />}
              {res.error ? 'Erreur SQL' : res.ok ? 'Résultat correct' : 'Le résultat ne correspond pas encore'}
            </span>
            {res.result && !res.error && (
              <span className="test-summary-time">
                {res.result.rowCount} ligne{res.result.rowCount > 1 ? 's' : ''}
              </span>
            )}
          </div>
          {res.error && <div className="run-error">{res.error}</div>}
          {!res.error && res.result && (
            <>
              <div className="result-block">
                <div className="result-label">Ton résultat</div>
                <ResultTable columns={res.result.columns} rows={res.result.rows} />
              </div>
              {!res.ok && (
                <>
                  {!res.columnsMatch && (
                    <div className="result-note">
                      Colonnes attendues : {exercise.columns.map((c) => <code key={c}>{c}</code>)}
                    </div>
                  )}
                  <div className="result-block">
                    <div className="result-label">Résultat attendu</div>
                    <ResultTable columns={exercise.columns} rows={exercise.expected} />
                  </div>
                </>
              )}
            </>
          )}
        </div>
      )}

      {res && !res.error && !submitted && (
        <div className="validate-row">
          <div className="validate-copy">
            <strong>{res.ok ? 'Résultat correct.' : 'Le résultat ne correspond pas encore.'}</strong>
            <span>
              {res.ok
                ? 'Tu peux valider ta réponse pour l’enregistrer.'
                : 'Corrige ta requête et relance-la, ou valide quand même pour découvrir la correction.'}
            </span>
          </div>
          <button type="button" className="btn btn-dark" onClick={validate} disabled={running}>
            Valider ma réponse
          </button>
        </div>
      )}

      {submitted && !correct && !isExam && (
        <div className="solution-block">
          <div className="solution-label">Une solution possible</div>
          <CodeBlock code={exercise.solution} lang="sql" compact />
        </div>
      )}
    </>
  );
}

/* ------------------------------- Cas pratique ----------------------------- */

export function OpenBody({ exercise, submitted, onSubmit }: BodyProps<OpenExercise>) {
  const [text, setText] = useState('');
  const [revealed, setRevealed] = useState(false);
  const canReveal = text.trim().length >= 5;
  const showCompare = revealed || submitted;

  return (
    <>
      {!showCompare ? (
        <>
          <textarea
            className="open-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Rédige ta réponse ici. Structure-la : idée principale, arguments, exemple…"
            rows={6}
            disabled={submitted}
            aria-label="Ta réponse"
          />
          <div className="ex-actions ex-actions-split">
            <span className="ex-hint-inline">
              {canReveal ? 'Compare ensuite ta réponse avec la correction.' : 'Écris quelques lignes pour débloquer la correction.'}
            </span>
            <button type="button" className="btn btn-dark" disabled={!canReveal || submitted} onClick={() => setRevealed(true)}>
              Voir la correction
            </button>
          </div>
        </>
      ) : (
        <>
          {text.trim() && (
            <div className="open-compare">
              <div className="open-compare-label">Ta réponse</div>
              <div className="open-compare-text is-mine">
                <InlineText text={text} />
              </div>
            </div>
          )}
          <div className="open-compare">
            <div className="open-compare-label">Réponse modèle</div>
            <div className="open-compare-text">
              <InlineText text={exercise.modelAnswer} />
            </div>
          </div>
          {!submitted && (
            <div className="self-eval">
              <div className="self-eval-label">Avec honnêteté, ta réponse contenait-elle l’essentiel ?</div>
              <div className="self-eval-buttons">
                <button type="button" className="btn btn-success" onClick={() => onSubmit(true)}>
                  <Check size={16} /> Oui, j’avais l’essentiel
                </button>
                <button type="button" className="btn btn-outline" onClick={() => onSubmit(false)}>
                  Pas encore
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
}

