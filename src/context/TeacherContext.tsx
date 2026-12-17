import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useLocation } from 'react-router-dom';
import { EXERCISE_MAP, LESSON_MAP, MODULE_MAP } from '../data';
import {
  createTeacherEngineState,
  describeTeacherTarget,
  respondAsTeacher,
  type TeacherEngineState,
  type TeacherTarget,
} from '../lib/teacherEngine';

export type { TeacherTarget } from '../lib/teacherEngine';

/** Petit délai avant la réponse pour laisser le temps de lire la question. */
const THINKING_DELAY = 260;

let messageSeq = 0;
const nextMessageId = () => `teacher-${Date.now()}-${(messageSeq += 1)}`;

export interface TeacherMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface ExerciseFocus {
  moduleId: string;
  exerciseId: string;
  token: number;
}

interface TeacherContextValue {
  open: boolean;
  closePanel: () => void;
  togglePanel: () => void;
  messages: TeacherMessage[];
  draft: string;
  setDraft: (value: string) => void;
  thinking: boolean;
  send: (text: string) => void;
  clearConversation: () => void;
  contextChoice: string;
  setContextChoice: (choice: string) => void;
  target: TeacherTarget | null;
  autoContextLabel: string;
  contextLabel: string;
  registerExerciseFocus: (moduleId: string, exerciseId: string) => () => void;
}

const TeacherContext = createContext<TeacherContextValue | null>(null);

export function TeacherProvider({ children }: { children: ReactNode }) {
  const location = useLocation();

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<TeacherMessage[]>([]);
  const messagesRef = useRef<TeacherMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [thinking, setThinking] = useState(false);
  const thinkingRef = useRef(false);
  const engineRef = useRef<TeacherEngineState>(createTeacherEngineState());
  const timerRef = useRef<number | null>(null);

  const [contextChoice, setContextChoice] = useState('auto');
  const [exerciseFocus, setExerciseFocus] = useState<ExerciseFocus | null>(null);
  const focusSeq = useRef(0);

  useEffect(() => {
    setContextChoice('auto');
  }, [location.pathname, location.search]);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const registerExerciseFocus = useCallback((moduleId: string, exerciseId: string) => {
    const token = (focusSeq.current += 1);
    setExerciseFocus({ moduleId, exerciseId, token });
    return () => {
      setExerciseFocus((current) => (current && current.token === token ? null : current));
    };
  }, []);

  const routeTarget = useMemo<TeacherTarget | null>(() => {
    const match = location.pathname.match(/^\/parcours\/([^/]+)(?:\/lecon\/([^/]+))?\/?$/);
    if (!match) return null;
    const moduleId = decodeURIComponent(match[1]);
    if (!MODULE_MAP[moduleId]) return null;
    if (match[2]) {
      const lessonId = decodeURIComponent(match[2]);
      const lesson = LESSON_MAP[lessonId];
      if (lesson && lesson.moduleId === moduleId) return { moduleId, lessonId };
    }
    return { moduleId };
  }, [location.pathname]);

  const autoTarget = useMemo<TeacherTarget | null>(() => {
    if (exerciseFocus && EXERCISE_MAP[exerciseFocus.exerciseId]) {
      return { moduleId: exerciseFocus.moduleId, exerciseId: exerciseFocus.exerciseId };
    }
    return routeTarget;
  }, [exerciseFocus, routeTarget]);

  const target = useMemo<TeacherTarget | null>(() => {
    if (contextChoice === 'auto') return autoTarget;
    const sep = contextChoice.indexOf(':');
    if (sep < 0) return autoTarget;
    const kind = contextChoice.slice(0, sep);
    const id = contextChoice.slice(sep + 1);
    if (kind === 'module' && MODULE_MAP[id]) return { moduleId: id };
    if (kind === 'lesson' && LESSON_MAP[id]) return { moduleId: LESSON_MAP[id].moduleId, lessonId: id };
    if (kind === 'exercise' && EXERCISE_MAP[id]) return { moduleId: EXERCISE_MAP[id].moduleId, exerciseId: id };
    return autoTarget;
  }, [contextChoice, autoTarget]);

  const autoContextLabel = useMemo(() => describeTeacherTarget(autoTarget), [autoTarget]);
  const contextLabel = useMemo(() => describeTeacherTarget(target), [target]);

  const targetKey = target
    ? target.exerciseId
      ? `exercise:${target.exerciseId}`
      : target.lessonId
        ? `lesson:${target.lessonId}`
        : `module:${target.moduleId}`
    : 'general';

  // Changer de contexte abandonne la question de contrôle en cours.
  useEffect(() => {
    engineRef.current.pendingCheck = null;
    engineRef.current.lastPassageKey = null;
  }, [targetKey]);

  const closePanel = useCallback(() => setOpen(false), []);
  const togglePanel = useCallback(() => setOpen((current) => !current), []);

  const send = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text || thinkingRef.current) return;
      const userMessage: TeacherMessage = { id: nextMessageId(), role: 'user', content: text };
      const history = [...messagesRef.current, userMessage];
      messagesRef.current = history;
      setMessages(history);
      const assistantId = nextMessageId();
      thinkingRef.current = true;
      setThinking(true);
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        const result = respondAsTeacher({ message: text, target, state: engineRef.current });
        engineRef.current = result.state;
        const next = [...messagesRef.current, { id: assistantId, role: 'assistant' as const, content: result.reply }];
        messagesRef.current = next;
        setMessages(next);
        thinkingRef.current = false;
        setThinking(false);
      }, THINKING_DELAY);
    },
    [target],
  );

  const clearConversation = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    thinkingRef.current = false;
    setThinking(false);
    engineRef.current = createTeacherEngineState();
    messagesRef.current = [];
    setMessages([]);
    setDraft('');
  }, []);

  const value = useMemo<TeacherContextValue>(
    () => ({
      open,
      closePanel,
      togglePanel,
      messages,
      draft,
      setDraft,
      thinking,
      send,
      clearConversation,
      contextChoice,
      setContextChoice,
      target,
      autoContextLabel,
      contextLabel,
      registerExerciseFocus,
    }),
    [
      open,
      closePanel,
      togglePanel,
      messages,
      draft,
      thinking,
      send,
      clearConversation,
      contextChoice,
      target,
      autoContextLabel,
      contextLabel,
      registerExerciseFocus,
    ],
  );

  return <TeacherContext.Provider value={value}>{children}</TeacherContext.Provider>;
}

export function useTeacher(): TeacherContextValue {
  const context = useContext(TeacherContext);
  if (!context) throw new Error('useTeacher doit être utilisé dans un TeacherProvider.');
  return context;
}
