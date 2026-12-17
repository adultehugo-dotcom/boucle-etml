import { useEffect, useRef } from 'react';
import { BookOpen, Check, GraduationCap, RotateCcw, Send, X } from 'lucide-react';
import { ALL_EXERCISES, ALL_LESSONS, MODULE_MAP, MODULES } from '../data';
import { useTeacher, type TeacherMessage } from '../context/TeacherContext';
import { cx } from '../lib/utils';
import { TeacherRichText } from './TeacherMarkdown';

function MessageBubble({ message }: { message: TeacherMessage }) {
  const isUser = message.role === 'user';
  return (
    <div className={cx('teacher-msg', isUser ? 'is-user' : 'is-assistant')}>
      {!isUser && (
        <span className="teacher-msg-avatar" aria-hidden="true">
          <GraduationCap size={14} />
        </span>
      )}
      <div className="teacher-bubble">{isUser ? message.content : <TeacherRichText text={message.content} />}</div>
    </div>
  );
}

function ThinkingBubble() {
  return (
    <div className="teacher-msg is-assistant">
      <span className="teacher-msg-avatar" aria-hidden="true">
        <GraduationCap size={14} />
      </span>
      <div className="teacher-bubble">
        <span className="teacher-thinking" role="status" aria-label="Prof IA réfléchit">
          <i />
          <i />
          <i />
        </span>
      </div>
    </div>
  );
}

function WelcomeCard({
  targetKind,
  suggestions,
  onSuggestion,
}: {
  targetKind: 'exercise' | 'lesson' | 'module' | 'none';
  suggestions: string[];
  onSuggestion: (text: string) => void;
}) {
  const intro =
    targetKind === 'exercise'
      ? "On travaille sur cet exercice ensemble. Dis-moi ce que tu as déjà essayé ou ce qui te bloque : je te guide avec des questions et des indices, sans te donner la réponse."
      : targetKind === 'lesson'
        ? "On révise cette leçon ensemble. Pose-moi une question sur ce que tu ne comprends pas : je cherche dans le cours, je t'explique et je vérifie que c'est clair."
        : targetKind === 'module'
          ? "On travaille sur ce module. Pose-moi une question sur une leçon ou un exercice : je t'explique la notion et je vérifie ta compréhension."
          : "Pose-moi une question sur n'importe quel cours ou exercice (choisis-le dans « Contexte » ci-dessus). Je cherche dans les cours pour t'expliquer, te donner un exemple ou te poser une question — sans te donner la réponse.";
  return (
    <div className="teacher-welcome">
      <span className="teacher-welcome-icon" aria-hidden="true">
        <GraduationCap size={24} />
      </span>
      <h3>Salut, je suis Prof IA.</h3>
      <p>{intro}</p>
      <p className="teacher-welcome-note">
        Je suis un tuteur fait maison : un moteur de règles et de recherche écrit pour ce site, sans IA extérieure. Tout est calculé dans ton navigateur à partir des leçons du site.
      </p>
      <ul className="teacher-rules">
        <li>
          <Check size={13} aria-hidden="true" /> Je m'appuie sur les leçons et exercices du site
        </li>
        <li>
          <Check size={13} aria-hidden="true" /> Je te guide avec des indices progressifs
        </li>
        <li>
          <Check size={13} aria-hidden="true" /> Je vérifie que tu as compris
        </li>
        <li>
          <Check size={13} aria-hidden="true" /> Tout reste dans ton navigateur
        </li>
      </ul>
      <div className="teacher-suggestions">
        {suggestions.map((suggestion) => (
          <button key={suggestion} type="button" className="teacher-suggestion" onClick={() => onSuggestion(suggestion)}>
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}

export function TeacherPanel() {
  const {
    open,
    closePanel,
    messages,
    draft,
    setDraft,
    thinking,
    contextChoice,
    setContextChoice,
    target,
    autoContextLabel,
    contextLabel,
    send,
    clearConversation,
  } = useTeacher();

  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      const timer = window.setTimeout(() => inputRef.current?.focus(), 80);
      return () => window.clearTimeout(timer);
    }
    previousFocusRef.current?.focus?.();
    previousFocusRef.current = null;
    return undefined;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !document.querySelector('.palette-backdrop')) closePanel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, closePanel]);

  useEffect(() => {
    if (!open) return;
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [open, messages, thinking]);

  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(132, Math.max(42, el.scrollHeight))}px`;
  }, [draft, open]);

  if (!open) return null;

  const targetKind: 'exercise' | 'lesson' | 'module' | 'none' = target?.exerciseId
    ? 'exercise'
    : target?.lessonId
      ? 'lesson'
      : target
        ? 'module'
        : 'none';

  const suggestions =
    targetKind === 'exercise'
      ? ['Par où commencer ?', 'Un indice', 'Explique-moi le cours', 'Interroge-moi']
      : targetKind === 'lesson'
        ? ['Explique-moi', 'Un exemple', 'Interroge-moi', 'Aide-moi à reformuler']
        : targetKind === 'module'
          ? ['Explique-moi', 'Un exemple', 'Interroge-moi', 'Par quoi commencer ?']
          : ['Explique-moi les boucles', 'Interroge-moi', 'Sur quel module travailler ?', 'Comment réviser ?'];

  const submit = () => {
    const text = draft.trim();
    if (!text || thinking) return;
    setDraft('');
    send(text);
  };

  return (
    <>
      <div
        className="teacher-backdrop"
        aria-hidden="true"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) closePanel();
        }}
      />
      <aside id="teacher-panel" className="teacher-panel" role="dialog" aria-modal="false" aria-label="Prof IA — tuteur fait maison">
        <div className="teacher-sr" role="status" aria-live="polite">
          {thinking ? 'Prof IA réfléchit.' : ''}
        </div>

        <header className="teacher-head">
          <span className="teacher-avatar" aria-hidden="true">
            <GraduationCap size={20} />
          </span>
          <div className="teacher-head-text">
            <strong>
              Prof IA <span className="teacher-local-pill">maison</span>
            </strong>
            <small>
              <span className="teacher-dot is-online" aria-hidden="true" /> Tuteur fait maison · prêt
            </small>
          </div>
          <button
            type="button"
            className="teacher-icon-btn"
            onClick={clearConversation}
            disabled={messages.length === 0 && !thinking && !draft}
            aria-label="Nouvelle discussion"
            title="Nouvelle discussion"
          >
            <RotateCcw size={15} />
          </button>
          <button type="button" className="teacher-icon-btn" onClick={closePanel} aria-label="Fermer Prof IA" title="Fermer">
            <X size={17} />
          </button>
        </header>

        <div className="teacher-controls">
          <label className="teacher-field">
            <span>
              <BookOpen size={12} aria-hidden="true" /> Contexte
            </span>
            <select
              value={contextChoice}
              onChange={(event) => setContextChoice(event.target.value)}
              aria-label="Cours ou exercice dont parle Prof IA"
            >
              <option value="auto">Page actuelle · {autoContextLabel}</option>
              <optgroup label="Modules">
                {MODULES.map((module) => (
                  <option key={module.id} value={`module:${module.id}`}>
                    {module.code} · {module.title}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Leçons">
                {ALL_LESSONS.map((lesson) => (
                  <option key={lesson.id} value={`lesson:${lesson.id}`}>
                    {MODULE_MAP[lesson.moduleId]?.code ?? ''} · {lesson.title}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Exercices">
                {ALL_EXERCISES.map((exercise) => (
                  <option key={exercise.id} value={`exercise:${exercise.id}`}>
                    {MODULE_MAP[exercise.moduleId]?.code ?? ''} · {exercise.title}
                  </option>
                ))}
              </optgroup>
            </select>
          </label>
        </div>

        <div className="teacher-messages" ref={listRef}>
          {messages.length === 0 && !thinking && (
            <WelcomeCard targetKind={targetKind} suggestions={suggestions} onSuggestion={send} />
          )}

          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}

          {thinking && <ThinkingBubble />}
        </div>

        {messages.length > 0 && !thinking && (
          <div className="teacher-quick" aria-label="Actions rapides">
            {suggestions.map((suggestion) => (
              <button key={suggestion} type="button" className="teacher-quick-btn" onClick={() => send(suggestion)}>
                {suggestion}
              </button>
            ))}
          </div>
        )}

        <div className="teacher-composer-wrap">
          <form
            className="teacher-composer"
            onSubmit={(event) => {
              event.preventDefault();
              submit();
            }}
          >
            <textarea
              ref={inputRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                  event.preventDefault();
                  submit();
                }
              }}
              rows={1}
              placeholder={`Pose ta question sur « ${contextLabel} »…`}
              aria-label="Ta question à Prof IA"
            />
            <button
              type="submit"
              className="teacher-send-btn"
              disabled={!draft.trim() || thinking}
              aria-label="Envoyer la question"
              title="Envoyer (Entrée)"
            >
              <Send size={16} />
            </button>
          </form>
          <div className="teacher-foot">
            <span className="teacher-dot is-online" aria-hidden="true" /> Tuteur fait maison · 100 % local, sans IA extérieure.
          </div>
        </div>
      </aside>
    </>
  );
}
