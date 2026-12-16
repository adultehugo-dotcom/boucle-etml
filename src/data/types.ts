/* Types partagés par tout le contenu pédagogique de Boucle. */

export type BranchId =
  | 'programmation'
  | 'web'
  | 'donnees'
  | 'systemes'
  | 'securite'
  | 'projet'
  | 'innovation'
  | 'general';

export type Difficulty = 'facile' | 'moyen' | 'difficile';

export type ExerciseType =
  | 'qcm'
  | 'multi'
  | 'truefalse'
  | 'match'
  | 'order'
  | 'fill'
  | 'code'
  | 'sql'
  | 'debug'
  | 'open';

export type WidgetId = 'binary' | 'sort';

export type LessonBlock =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'code'; lang: string; code: string; title?: string }
  | { type: 'callout'; variant: 'key' | 'tip' | 'warning' | 'info'; title: string; text: string }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'quote'; text: string; source?: string }
  | { type: 'widget'; widget: WidgetId; title?: string };

export interface Lesson {
  /** Format conseillé : `${module.id}-l1`, `-l2`, ... */
  id: string;
  title: string;
  /** Durée de lecture estimée, en minutes (6 à 12). */
  duration: number;
  summary: string;
  blocks: LessonBlock[];
  /** 3 points clés à retenir. */
  takeaways: string[];
}

export interface Flashcard {
  /** Format conseillé : `${module.id}-f1`, ... */
  id: string;
  moduleId: string;
  front: string;
  back: string;
}

interface ExerciseBase {
  /** Format conseillé : `${module.id}-e1`, `-e2`, ... */
  id: string;
  moduleId: string;
  type: ExerciseType;
  difficulty: Difficulty;
  title: string;
  /** Énoncé. Les backticks simples délimitent du code inline ; les retours à la ligne sont conservés. */
  prompt: string;
  hint?: string;
  /** Correction expliquée : pourquoi la réponse est juste, et pourquoi les pièges classiques sont faux. */
  explanation: string;
  tags?: string[];
}

export interface QcmExercise extends ExerciseBase {
  type: 'qcm';
  code?: string;
  lang?: string;
  options: string[];
  /** Index de la bonne réponse dans `options`. */
  correct: number;
}

export interface MultiExercise extends ExerciseBase {
  type: 'multi';
  code?: string;
  lang?: string;
  options: string[];
  /** Index (triés) de toutes les bonnes réponses. */
  correct: number[];
}

export interface TrueFalseExercise extends ExerciseBase {
  type: 'truefalse';
  code?: string;
  lang?: string;
  correct: boolean;
}

export interface MatchExercise extends ExerciseBase {
  type: 'match';
  pairs: { left: string; right: string }[];
}

export interface OrderExercise extends ExerciseBase {
  type: 'order';
  lang?: string;
  /** Éléments rangés DANS LE BON ORDRE. L'interface les mélange à l'affichage. */
  items: string[];
}

export interface FillExercise extends ExerciseBase {
  type: 'fill';
  /** Texte avec des emplacements `[[1]]`, `[[2]]`, ... (numérotés dans l'ordre). */
  text: string;
  lang?: string;
  blanks: {
    /** Toutes les réponses acceptées (minuscules, la casse et les espaces superflus sont ignorés à la correction). */
    accept: string[];
    width?: number;
    placeholder?: string;
  }[];
  /** Banque de mots optionnelle (réponses + distracteurs). */
  bank?: string[];
}

export interface CodeExercise extends ExerciseBase {
  type: 'code';
  language: 'javascript';
  /** Code de départ, avec la fonction à compléter. */
  starter: string;
  /** Nom de la fonction testée (doit être définie par le code de l'apprenant). */
  functionName: string;
  /** Tests déterministes, arguments et résultat attendu sérialisables en JSON. */
  tests: { args: unknown[]; expected: unknown; label?: string }[];
  solution: string;
}

export interface SqlExercise extends ExerciseBase {
  type: 'sql';
  /** Requêtes SQLite valides : CREATE TABLE ... ; (sans SELECT). */
  schema: string;
  /** Requêtes SQLite valides : INSERT INTO ... ; */
  seed: string;
  solution: string;
  /** Colonnes du résultat attendu, dans l'ordre. */
  columns: string[];
  /** Lignes attendues, dans l'ordre des colonnes. */
  expected: (string | number | null)[][];
  /** true si l'ordre des lignes compte (ex. exercice avec ORDER BY). */
  ordered?: boolean;
}

export interface DebugExercise extends ExerciseBase {
  type: 'debug';
  code: string;
  lang: string;
  /** Numéro de la ligne fautive, en commençant à 1. */
  buggyLine: number;
  /** Version corrigée du code. */
  fixedCode: string;
}

export interface OpenExercise extends ExerciseBase {
  type: 'open';
  /** Réponse modèle détaillée, affichée après que l'apprenant a rédigé sa réponse. */
  modelAnswer: string;
}

export type Exercise =
  | QcmExercise
  | MultiExercise
  | TrueFalseExercise
  | MatchExercise
  | OrderExercise
  | FillExercise
  | CodeExercise
  | SqlExercise
  | DebugExercise
  | OpenExercise;

export type ModuleKind = 'ecole' | 'cie' | 'option' | 'general';

export interface LearningModule {
  /** 'm319', 'cie294', 'opt110', 'gen-math', ... */
  id: string;
  /** Numéro officiel ou code court : '319', 'CIE 294', 'MATH'... */
  code: string;
  title: string;
  /** Accroche courte (une phrase, max ~90 caractères). */
  tagline: string;
  year: 1 | 2 | 3 | 4;
  branch: BranchId;
  kind: ModuleKind;
  /** Ex. '40 périodes'. */
  periods?: string;
  description: string;
  objectives: string[];
  lessons: Lesson[];
  flashcards: Flashcard[];
  exercises: Exercise[];
}
