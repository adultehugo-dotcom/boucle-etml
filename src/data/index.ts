import type { Exercise, ExerciseType, Flashcard, LearningModule, Lesson } from './types';
import { programmationModules } from './modules/programmation';
import { webModules } from './modules/web';
import { donneesModules } from './modules/donnees';
import { systemesModules } from './modules/systemes';
import { securiteModules } from './modules/securite';
import { projetModules } from './modules/projet';
import { generalModules } from './modules/general';

export { BRANCHES, BRANCH_MAP, KIND_LABEL, YEAR_LABEL } from './branches';
export type { Branch } from './branches';

/** Ordre pédagogique conseillé, du premier module aux modules de 4e année. */
export const RECOMMENDED_ORDER = [
  'm319',
  'm293',
  'm164',
  'cie106',
  'm162',
  'm122',
  'm117',
  'm231',
  'm431',
  'cie187',
  'gen-math',
  'gen-anglais',
  'gen-culture',
  'm320',
  'm322',
  'cie294',
  'cie295',
  'm165',
  'opt110',
  'm114',
  'm346',
  'm347',
  'm426',
  'm254',
  'm323',
  'm450',
  'm183',
  'm306',
  'cie335',
  'opt259',
  'm321',
  'm324',
  'm241',
  'm245',
];

const RAW_MODULES: LearningModule[] = [
  ...programmationModules,
  ...webModules,
  ...donneesModules,
  ...systemesModules,
  ...securiteModules,
  ...projetModules,
  ...generalModules,
];

const ORDER_INDEX = new Map(RECOMMENDED_ORDER.map((id, index) => [id, index]));

export const MODULES: LearningModule[] = [...RAW_MODULES].sort((a, b) => {
  const ai = ORDER_INDEX.get(a.id) ?? 999;
  const bi = ORDER_INDEX.get(b.id) ?? 999;
  return ai - bi;
});

export const MODULE_MAP: Record<string, LearningModule> = Object.fromEntries(
  MODULES.map((m) => [m.id, m]),
);

export interface LessonWithModule extends Lesson {
  moduleId: string;
}

export const ALL_LESSONS: LessonWithModule[] = MODULES.flatMap((m) =>
  m.lessons.map((lesson) => ({ ...lesson, moduleId: m.id })),
);

export const LESSON_MAP: Record<string, LessonWithModule> = Object.fromEntries(
  ALL_LESSONS.map((l) => [l.id, l]),
);

export const ALL_EXERCISES: Exercise[] = MODULES.flatMap((m) => m.exercises);

export const EXERCISE_MAP: Record<string, Exercise> = Object.fromEntries(
  ALL_EXERCISES.map((e) => [e.id, e]),
);

export const ALL_CARDS: Flashcard[] = MODULES.flatMap((m) => m.flashcards);

export const CARD_MAP: Record<string, Flashcard> = Object.fromEntries(
  ALL_CARDS.map((c) => [c.id, c]),
);

export const EXERCISE_TYPE_LABEL: Record<ExerciseType, string> = {
  qcm: 'QCM',
  multi: 'Choix multiples',
  truefalse: 'Vrai / Faux',
  match: 'Association',
  order: 'Remise en ordre',
  fill: 'Texte à trous',
  code: 'Code',
  sql: 'SQL',
  debug: 'Chasse au bug',
  open: 'Cas pratique',
};

export const DIFFICULTY_LABEL: Record<string, string> = {
  facile: 'Facile',
  moyen: 'Moyen',
  difficile: 'Difficile',
};

export const MODULE_STATS = {
  modules: MODULES.length,
  lessons: ALL_LESSONS.length,
  exercises: ALL_EXERCISES.length,
  cards: ALL_CARDS.length,
};

export function moduleOfExercise(exercise: Exercise): LearningModule {
  return MODULE_MAP[exercise.moduleId];
}

export function moduleOfLesson(lessonId: string): LearningModule | undefined {
  const lesson = LESSON_MAP[lessonId];
  return lesson ? MODULE_MAP[lesson.moduleId] : undefined;
}

export function getModuleDuration(module: LearningModule): number {
  return module.lessons.reduce((sum, l) => sum + l.duration, 0);
}
