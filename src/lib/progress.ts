import { ALL_CARDS, ALL_EXERCISES, ALL_LESSONS, MODULES } from '../data';
import type { Flashcard, LearningModule } from '../data/types';
import { BRANCHES } from '../data/branches';
import { addDaysKey, dayKey, percent } from './utils';

export type CardQuality = 'again' | 'hard' | 'good' | 'easy';

export interface ExerciseStat {
  attempts: number;
  correctCount: number;
  lastCorrect: boolean;
  lastAt: string;
}

export interface CardStat {
  level: number;
  due: string;
  reps: number;
  lapses: number;
  lastReview: string;
}

export interface ActivityDay {
  xp: number;
  exercises: number;
  lessons: number;
  cards: number;
}

export interface SessionRecord {
  id: string;
  date: string;
  title: string;
  score: number;
  total: number;
  xp: number;
}

export interface ProgressState {
  version: 1;
  lessons: Record<string, string>;
  /** Leçons ayant déjà accordé leur XP (évite de regagner 15 XP en relisant). */
  lessonRewards: Record<string, boolean>;
  exercises: Record<string, ExerciseStat>;
  cards: Record<string, CardStat>;
  days: Record<string, ActivityDay>;
  sessions: SessionRecord[];
  goal: number;
}

export const DEFAULT_GOAL = 50;
export const STORAGE_KEY = 'boucle:v1:progress';

export function createEmptyState(): ProgressState {
  return {
    version: 1,
    lessons: {},
    lessonRewards: {},
    exercises: {},
    cards: {},
    days: {},
    sessions: [],
    goal: DEFAULT_GOAL,
  };
}

export function loadStoredState(): ProgressState {
  if (typeof window === 'undefined') return createEmptyState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyState();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    if (!parsed || parsed.version !== 1) return createEmptyState();
    return {
      ...createEmptyState(),
      ...parsed,
      lessons: parsed.lessons ?? {},
      lessonRewards: parsed.lessonRewards ?? {},
      exercises: parsed.exercises ?? {},
      cards: parsed.cards ?? {},
      days: parsed.days ?? {},
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions.slice(0, 40) : [],
      goal: typeof parsed.goal === 'number' && parsed.goal > 0 ? parsed.goal : DEFAULT_GOAL,
    };
  } catch {
    return createEmptyState();
  }
}

export function saveStoredState(state: ProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* stockage indisponible : on continue sans persistance */
  }
}

function withActivity(state: ProgressState, date: string, patch: Partial<ActivityDay>): ProgressState {
  const current = state.days[date] ?? { xp: 0, exercises: 0, lessons: 0, cards: 0 };
  return {
    ...state,
    days: {
      ...state.days,
      [date]: {
        xp: current.xp + (patch.xp ?? 0),
        exercises: current.exercises + (patch.exercises ?? 0),
        lessons: current.lessons + (patch.lessons ?? 0),
        cards: current.cards + (patch.cards ?? 0),
      },
    },
  };
}

export function applyLessonToggle(
  state: ProgressState,
  lessonId: string,
  date: string = dayKey(),
): { state: ProgressState; added: boolean; xpGained: number } {
  if (state.lessons[lessonId]) {
    const lessons = { ...state.lessons };
    delete lessons[lessonId];
    return { state: { ...state, lessons }, added: false, xpGained: 0 };
  }
  const alreadyRewarded = Boolean(state.lessonRewards[lessonId]);
  const xpGained = alreadyRewarded ? 0 : 15;
  const next = withActivity(
    {
      ...state,
      lessons: { ...state.lessons, [lessonId]: new Date().toISOString() },
      lessonRewards: alreadyRewarded ? state.lessonRewards : { ...state.lessonRewards, [lessonId]: true },
    },
    date,
    { xp: xpGained, lessons: 1 },
  );
  return { state: next, added: true, xpGained };
}

export function applyExerciseResult(
  state: ProgressState,
  exerciseId: string,
  correct: boolean,
  date: string = dayKey(),
): { state: ProgressState; xpGained: number; mastered: boolean } {
  const prev = state.exercises[exerciseId];
  const firstCorrect = correct && (!prev || !prev.lastCorrect);
  const alreadyMastered = Boolean(prev?.lastCorrect);
  const xpGained = correct ? (firstCorrect ? 10 : alreadyMastered ? 2 : 10) : 0;
  const nextStat: ExerciseStat = {
    attempts: (prev?.attempts ?? 0) + 1,
    correctCount: (prev?.correctCount ?? 0) + (correct ? 1 : 0),
    lastCorrect: correct,
    lastAt: new Date().toISOString(),
  };
  let next: ProgressState = {
    ...state,
    exercises: { ...state.exercises, [exerciseId]: nextStat },
  };
  next = withActivity(next, date, { xp: xpGained, exercises: 1 });
  return { state: next, xpGained, mastered: correct };
}

/** Intervalles (en jours) associés aux niveaux 0 à 5. */
export const CARD_INTERVALS = [0, 1, 3, 7, 14, 30];

export function scheduleCard(level: number, quality: CardQuality): { level: number; intervalDays: number } {
  const lvl = Math.max(0, Math.min(5, level));
  if (quality === 'again') return { level: 0, intervalDays: 0 };
  if (quality === 'hard') {
    const nextLevel = Math.max(0, lvl - 1);
    return { level: nextLevel, intervalDays: Math.max(1, CARD_INTERVALS[nextLevel]) };
  }
  if (quality === 'good') {
    const nextLevel = Math.min(5, lvl + 1);
    return { level: nextLevel, intervalDays: CARD_INTERVALS[nextLevel] };
  }
  const nextLevel = Math.min(5, lvl + 2);
  return { level: nextLevel, intervalDays: CARD_INTERVALS[nextLevel] + 2 };
}

export function applyCardReview(
  state: ProgressState,
  cardId: string,
  quality: CardQuality,
  date: string = dayKey(),
): { state: ProgressState; xpGained: number; due: string; level: number } {
  const prev = state.cards[cardId];
  const prevLevel = prev?.level ?? 0;
  const schedule = scheduleCard(prevLevel, quality);
  const due = addDaysKey(date, schedule.intervalDays);
  const firstReviewToday = prev?.lastReview !== date;
  const xpGained = firstReviewToday ? 5 : 0;
  const stat: CardStat = {
    level: schedule.level,
    due,
    reps: (prev?.reps ?? 0) + 1,
    lapses: (prev?.lapses ?? 0) + (quality === 'again' ? 1 : 0),
    lastReview: date,
  };
  let next: ProgressState = {
    ...state,
    cards: { ...state.cards, [cardId]: stat },
  };
  next = withActivity(next, date, { xp: xpGained, cards: 1 });
  return { state: next, xpGained, due, level: schedule.level };
}

export function addSessionRecord(
  state: ProgressState,
  record: Omit<SessionRecord, 'id' | 'date'>,
): { state: ProgressState; record: SessionRecord } {
  const full: SessionRecord = {
    ...record,
    id: `${Date.now()}-${Math.floor(Math.random() * 10000)}`,
    date: new Date().toISOString(),
  };
  return {
    state: { ...state, sessions: [full, ...state.sessions].slice(0, 40) },
    record: full,
  };
}

/* ------------------------------- Sélecteurs ------------------------------- */

export function getTodayActivity(state: ProgressState, date: string = dayKey()): ActivityDay {
  return state.days[date] ?? { xp: 0, exercises: 0, lessons: 0, cards: 0 };
}

export function getTotalXp(state: ProgressState): number {
  return Object.values(state.days).reduce((sum, day) => sum + day.xp, 0);
}

export function getStreakInfo(state: ProgressState): { streak: number; activeToday: boolean } {
  const today = dayKey();
  const activeToday = (state.days[today]?.xp ?? 0) > 0;
  let cursor = activeToday ? today : addDaysKey(today, -1);
  let streak = 0;
  while (streak < 366 && (state.days[cursor]?.xp ?? 0) > 0) {
    streak++;
    cursor = addDaysKey(cursor, -1);
  }
  return { streak, activeToday };
}

export interface LevelInfo {
  index: number;
  name: string;
  xp: number;
  currentThreshold: number;
  nextThreshold: number | null;
  progress: number;
}

export const LEVELS = [
  { threshold: 0, name: 'Curieux·se' },
  { threshold: 100, name: 'Apprenti·e' },
  { threshold: 250, name: 'Bricoleur·euse' },
  { threshold: 500, name: 'Développeur·euse' },
  { threshold: 900, name: 'Bâtisseur·euse' },
  { threshold: 1400, name: 'Architecte' },
  { threshold: 2000, name: 'Légende' },
];

export function getLevelInfo(xp: number): LevelInfo {
  let index = 0;
  for (let i = 0; i < LEVELS.length; i++) {
    if (xp >= LEVELS[i].threshold) index = i;
  }
  const current = LEVELS[index];
  const next = LEVELS[index + 1] ?? null;
  return {
    index,
    name: current.name,
    xp,
    currentThreshold: current.threshold,
    nextThreshold: next ? next.threshold : null,
    progress: next ? Math.round(((xp - current.threshold) / (next.threshold - current.threshold)) * 100) : 100,
  };
}

export interface ModuleProgress {
  lessonsDone: number;
  lessonsTotal: number;
  exercisesMastered: number;
  exercisesTried: number;
  exercisesTotal: number;
  cardsReviewed: number;
  cardsTotal: number;
  percent: number;
  started: boolean;
  completed: boolean;
}

export function getModuleProgress(module: LearningModule, state: ProgressState): ModuleProgress {
  const lessonsTotal = module.lessons.length;
  const exercisesTotal = module.exercises.length;
  const cardsTotal = module.flashcards.length;
  const lessonsDone = module.lessons.filter((l) => Boolean(state.lessons[l.id])).length;
  const exercisesMastered = module.exercises.filter((e) => state.exercises[e.id]?.lastCorrect).length;
  const exercisesTried = module.exercises.filter((e) => state.exercises[e.id]).length;
  const cardsReviewed = module.flashcards.filter((c) => (state.cards[c.id]?.reps ?? 0) > 0).length;
  const raw =
    (lessonsTotal ? (lessonsDone / lessonsTotal) * 45 : 45) +
    (exercisesTotal ? (exercisesMastered / exercisesTotal) * 45 : 45) +
    (cardsTotal ? (cardsReviewed / cardsTotal) * 10 : 10);
  const rounded = Math.round(raw);
  const completed = lessonsDone === lessonsTotal && exercisesMastered === exercisesTotal && cardsReviewed === cardsTotal;
  return {
    lessonsDone,
    lessonsTotal,
    exercisesMastered,
    exercisesTried,
    exercisesTotal,
    cardsReviewed,
    cardsTotal,
    percent: completed ? 100 : Math.min(99, rounded),
    started: lessonsDone + exercisesTried + cardsReviewed > 0,
    completed,
  };
}

export interface OverallProgress {
  lessonsDone: number;
  lessonsTotal: number;
  exercisesMastered: number;
  exercisesTried: number;
  exercisesTotal: number;
  cardsReviewed: number;
  cardsTotal: number;
  percent: number;
  modulesStarted: number;
  modulesCompleted: number;
  accuracy: number;
}

export function getOverallProgress(state: ProgressState): OverallProgress {
  const lessonsDone = ALL_LESSONS.filter((l) => Boolean(state.lessons[l.id])).length;
  const exercisesMastered = ALL_EXERCISES.filter((e) => state.exercises[e.id]?.lastCorrect).length;
  const exercisesTried = ALL_EXERCISES.filter((e) => state.exercises[e.id]).length;
  const cardsReviewed = ALL_CARDS.filter((c) => (state.cards[c.id]?.reps ?? 0) > 0).length;
  let modulesStarted = 0;
  let modulesCompleted = 0;
  for (const module of MODULES) {
    const p = getModuleProgress(module, state);
    if (p.started) modulesStarted++;
    if (p.completed) modulesCompleted++;
  }
  const allStats = Object.values(state.exercises);
  const attempts = allStats.reduce((sum, s) => sum + s.attempts, 0);
  const correct = allStats.reduce((sum, s) => sum + s.correctCount, 0);
  const raw =
    (ALL_LESSONS.length ? (lessonsDone / ALL_LESSONS.length) * 45 : 0) +
    (ALL_EXERCISES.length ? (exercisesMastered / ALL_EXERCISES.length) * 45 : 0) +
    (ALL_CARDS.length ? (cardsReviewed / ALL_CARDS.length) * 10 : 0);
  return {
    lessonsDone,
    lessonsTotal: ALL_LESSONS.length,
    exercisesMastered,
    exercisesTried,
    exercisesTotal: ALL_EXERCISES.length,
    cardsReviewed,
    cardsTotal: ALL_CARDS.length,
    percent: Math.round(raw),
    modulesStarted,
    modulesCompleted,
    accuracy: attempts ? Math.round((correct / attempts) * 100) : 0,
  };
}

export interface BranchProgress {
  id: string;
  modulesTotal: number;
  modulesStarted: number;
  lessonsDone: number;
  lessonsTotal: number;
  exercisesMastered: number;
  exercisesTotal: number;
  percent: number;
}

export function getBranchProgress(state: ProgressState): BranchProgress[] {
  return BRANCHES.map((branch) => {
    const modules = MODULES.filter((m) => m.branch === branch.id);
    let lessonsDone = 0;
    let lessonsTotal = 0;
    let exercisesMastered = 0;
    let exercisesTotal = 0;
    let cardsReviewed = 0;
    let cardsTotal = 0;
    let modulesStarted = 0;
    for (const module of modules) {
      const p = getModuleProgress(module, state);
      lessonsDone += p.lessonsDone;
      lessonsTotal += p.lessonsTotal;
      exercisesMastered += p.exercisesMastered;
      exercisesTotal += p.exercisesTotal;
      cardsReviewed += p.cardsReviewed;
      cardsTotal += p.cardsTotal;
      if (p.started) modulesStarted++;
    }
    const raw =
      (lessonsTotal ? (lessonsDone / lessonsTotal) * 45 : 0) +
      (exercisesTotal ? (exercisesMastered / exercisesTotal) * 45 : 0) +
      (cardsTotal ? (cardsReviewed / cardsTotal) * 10 : 0);
    return {
      id: branch.id,
      modulesTotal: modules.length,
      modulesStarted,
      lessonsDone,
      lessonsTotal,
      exercisesMastered,
      exercisesTotal,
      percent: Math.round(raw),
    };
  });
}

export function getDueCards(state: ProgressState, cards: Flashcard[] = ALL_CARDS): Flashcard[] {
  const today = dayKey();
  return cards.filter((card) => {
    const stat = state.cards[card.id];
    return !stat || stat.due <= today;
  });
}

export function getNextDueDate(state: ProgressState): string | null {
  const today = dayKey();
  const future = Object.values(state.cards)
    .map((c) => c.due)
    .filter((due) => due > today)
    .sort();
  return future[0] ?? null;
}

export function getWeekActivity(state: ProgressState, days = 14): Array<{ date: string; xp: number; exercises: number; lessons: number; cards: number }> {
  const today = dayKey();
  const out: Array<{ date: string; xp: number; exercises: number; lessons: number; cards: number }> = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = addDaysKey(today, -i);
    const day = state.days[date] ?? { xp: 0, exercises: 0, lessons: 0, cards: 0 };
    out.push({ date, ...day });
  }
  return out;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  current: number;
  target: number;
}

export function getBadges(state: ProgressState): Badge[] {
  const overall = getOverallProgress(state);
  const { streak } = getStreakInfo(state);
  const bestSession = state.sessions.reduce((best, s) => (s.total >= 5 && s.score === s.total ? Math.max(best, s.total) : best), 0);
  const branchesStarted = getBranchProgress(state).filter((b) => b.modulesStarted > 0).length;
  return [
    {
      id: 'premier-pas',
      name: 'Premier pas',
      description: 'Lire une première leçon en entier.',
      icon: 'footprints',
      earned: overall.lessonsDone >= 1,
      current: Math.min(overall.lessonsDone, 1),
      target: 1,
    },
    {
      id: 'dix-exos',
      name: 'Dix sur dix',
      description: 'Maîtriser 10 exercices.',
      icon: 'target',
      earned: overall.exercisesMastered >= 10,
      current: Math.min(overall.exercisesMastered, 10),
      target: 10,
    },
    {
      id: 'cartes-20',
      name: 'Cartes en main',
      description: 'Réviser 20 cartes mémoire.',
      icon: 'layers',
      earned: overall.cardsReviewed >= 20,
      current: Math.min(overall.cardsReviewed, 20),
      target: 20,
    },
    {
      id: 'serie-3',
      name: 'En boucle',
      description: 'Réviser 3 jours de suite.',
      icon: 'flame',
      earned: streak >= 3,
      current: Math.min(streak, 3),
      target: 3,
    },
    {
      id: 'trois-domaines',
      name: 'Explorateur',
      description: 'Commencer un module dans 3 domaines différents.',
      icon: 'compass',
      earned: branchesStarted >= 3,
      current: Math.min(branchesStarted, 3),
      target: 3,
    },
    {
      id: 'score-parfait',
      name: 'Sans faute',
      description: 'Réussir une session de 5 questions ou plus sans erreur.',
      icon: 'award',
      earned: bestSession >= 5,
      current: bestSession >= 5 ? 1 : 0,
      target: 1,
    },
    {
      id: 'cinquante-exos',
      name: 'Machine lancée',
      description: 'Maîtriser 50 exercices.',
      icon: 'rocket',
      earned: overall.exercisesMastered >= 50,
      current: Math.min(overall.exercisesMastered, 50),
      target: 50,
    },
    {
      id: 'serie-7',
      name: 'Semaine pleine',
      description: 'Réviser 7 jours de suite.',
      icon: 'calendar',
      earned: streak >= 7,
      current: Math.min(streak, 7),
      target: 7,
    },
  ];
}

export { percent };
