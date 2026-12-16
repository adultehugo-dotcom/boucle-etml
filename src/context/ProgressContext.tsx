import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  addSessionRecord,
  applyCardReview,
  applyExerciseResult,
  applyLessonToggle,
  createEmptyState,
  DEFAULT_GOAL,
  loadStoredState,
  saveStoredState,
  type CardQuality,
  type ProgressState,
  type SessionRecord,
} from '../lib/progress';

interface ProgressContextValue {
  state: ProgressState;
  toggleLesson: (lessonId: string) => { added: boolean; xpGained: number };
  recordExercise: (exerciseId: string, correct: boolean) => { xpGained: number };
  reviewCard: (cardId: string, quality: CardQuality) => { xpGained: number; due: string; level: number };
  recordSession: (record: Omit<SessionRecord, 'id' | 'date'>) => void;
  setGoal: (goal: number) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(() => loadStoredState());
  const stateRef = useRef(state);

  const commit = useCallback((updater: (prev: ProgressState) => ProgressState): ProgressState => {
    const next = updater(stateRef.current);
    stateRef.current = next;
    setState(next);
    return next;
  }, []);

  useEffect(() => {
    saveStoredState(state);
  }, [state]);

  const toggleLesson = useCallback(
    (lessonId: string) => {
      let added = false;
      let xpGained = 0;
      commit((prev) => {
        const result = applyLessonToggle(prev, lessonId);
        added = result.added;
        xpGained = result.xpGained;
        return result.state;
      });
      return { added, xpGained };
    },
    [commit],
  );

  const recordExercise = useCallback(
    (exerciseId: string, correct: boolean) => {
      let xpGained = 0;
      commit((prev) => {
        const result = applyExerciseResult(prev, exerciseId, correct);
        xpGained = result.xpGained;
        return result.state;
      });
      return { xpGained };
    },
    [commit],
  );

  const reviewCard = useCallback(
    (cardId: string, quality: CardQuality) => {
      let xpGained = 0;
      let due = '';
      let level = 0;
      commit((prev) => {
        const result = applyCardReview(prev, cardId, quality);
        xpGained = result.xpGained;
        due = result.due;
        level = result.level;
        return result.state;
      });
      return { xpGained, due, level };
    },
    [commit],
  );

  const recordSession = useCallback(
    (record: Omit<SessionRecord, 'id' | 'date'>) => {
      commit((prev) => addSessionRecord(prev, record).state);
    },
    [commit],
  );

  const setGoal = useCallback(
    (goal: number) => {
      commit((prev) => ({ ...prev, goal }));
    },
    [commit],
  );

  const resetProgress = useCallback(() => {
    const fresh = { ...createEmptyState(), goal: DEFAULT_GOAL };
    stateRef.current = fresh;
    setState(fresh);
    try {
      window.localStorage.removeItem('boucle:v1:progress');
    } catch {
      /* noop */
    }
  }, []);

  const value = useMemo<ProgressContextValue>(
    () => ({ state, toggleLesson, recordExercise, reviewCard, recordSession, setGoal, resetProgress }),
    [state, toggleLesson, recordExercise, reviewCard, recordSession, setGoal, resetProgress],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress doit être utilisé dans ProgressProvider');
  return ctx;
}
