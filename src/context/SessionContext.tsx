import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

export type SessionMode = 'practice' | 'exam';

export interface SessionConfig {
  title: string;
  subtitle?: string;
  exerciseIds: string[];
  mode: SessionMode;
  /** Durée limite en secondes (mode examen). */
  durationSec?: number;
}

interface SessionContextValue {
  session: SessionConfig | null;
  startSession: (config: SessionConfig) => void;
  clearSession: () => void;
}

const SESSION_KEY = 'boucle:v1:session';
const SessionContext = createContext<SessionContextValue | null>(null);

function loadSession(): SessionConfig | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SessionConfig;
    if (!parsed || !Array.isArray(parsed.exerciseIds) || parsed.exerciseIds.length === 0) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function SessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<SessionConfig | null>(() => loadSession());

  const startSession = useCallback((config: SessionConfig) => {
    setSession(config);
    try {
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(config));
    } catch {
      /* noop */
    }
  }, []);

  const clearSession = useCallback(() => {
    setSession(null);
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
      /* noop */
    }
  }, []);

  const value = useMemo(() => ({ session, startSession, clearSession }), [session, startSession, clearSession]);
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionContextValue {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession doit être utilisé dans SessionProvider');
  return ctx;
}
