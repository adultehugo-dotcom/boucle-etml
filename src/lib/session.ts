import { ALL_EXERCISES, ALL_LESSONS, EXERCISE_TYPE_LABEL, MODULES, MODULE_MAP } from '../data';
import type { BranchId, Difficulty, Exercise, ExerciseType } from '../data/types';
import type { ProgressState } from './progress';
import { normalizeText, shuffleWithRng } from './utils';

export interface ExerciseFilter {
  moduleId?: string;
  branch?: BranchId | 'all';
  type?: ExerciseType | 'all';
  difficulty?: Difficulty | 'all';
  query?: string;
  autoGradableOnly?: boolean;
}

export function isAutoGradable(exercise: Exercise): boolean {
  return exercise.type !== 'open';
}

export function filterExercises(filters: ExerciseFilter): Exercise[] {
  const q = normalizeText((filters.query ?? '').trim());
  return ALL_EXERCISES.filter((exercise) => {
    if (filters.autoGradableOnly && !isAutoGradable(exercise)) return false;
    if (filters.moduleId && exercise.moduleId !== filters.moduleId) return false;
    if (filters.difficulty && filters.difficulty !== 'all' && exercise.difficulty !== filters.difficulty) return false;
    if (filters.type && filters.type !== 'all' && exercise.type !== filters.type) return false;
    if (filters.branch && filters.branch !== 'all') {
      const mod = MODULE_MAP[exercise.moduleId];
      if (!mod || mod.branch !== filters.branch) return false;
    }
    if (q) {
      const mod = MODULE_MAP[exercise.moduleId];
      const haystack = normalizeText(
        `${exercise.title} ${exercise.prompt} ${exercise.explanation} ${exercise.tags?.join(' ') ?? ''} ${
          EXERCISE_TYPE_LABEL[exercise.type]
        } ${mod?.code ?? ''} ${mod?.title ?? ''}`,
      );
      if (!q.split(/\s+/).every((word) => haystack.includes(word))) return false;
    }
    return true;
  });
}

/**
 * Choisit `count` exercices : d'abord ceux qui ne sont pas encore maîtrisés (mélangés),
 * puis les exercices déjà maîtrisés pour compléter la session.
 */
export function pickExercises(pool: Exercise[], state: ProgressState, count: number): Exercise[] {
  const unmastered = shuffleWithRng(pool.filter((e) => !state.exercises[e.id]?.lastCorrect));
  const mastered = shuffleWithRng(pool.filter((e) => state.exercises[e.id]?.lastCorrect));
  return [...unmastered, ...mastered].slice(0, Math.min(count, pool.length));
}

/** Sélection équilibrée pour l'examen blanc : priorité aux non-maîtrisés, sans open. */
export function pickExamExercises(state: ProgressState, count = 20): Exercise[] {
  const pool = ALL_EXERCISES.filter(isAutoGradable);
  const picked = pickExercises(pool, state, count);
  return picked;
}

export function getErrorExercises(state: ProgressState): Exercise[] {
  return ALL_EXERCISES.filter((e) => {
    const stat = state.exercises[e.id];
    return Boolean(stat && !stat.lastCorrect);
  });
}

export function getNextLesson(state: ProgressState): { moduleId: string; lessonId: string } | null {
  for (const module of MODULES) {
    for (const lesson of module.lessons) {
      if (!state.lessons[lesson.id]) return { moduleId: module.id, lessonId: lesson.id };
    }
  }
  return null;
}

export function countLessonsTotal(): number {
  return ALL_LESSONS.length;
}
