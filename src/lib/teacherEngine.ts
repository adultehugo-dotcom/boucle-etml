/**
 * Prof IA — moteur de tuteur fait maison.
 *
 * Aucun modèle d'IA pré-entraîné, aucun appel réseau : ce fichier contient
 * toutes les règles du professeur (analyse de la question, recherche dans les
 * cours, indices progressifs, questions de contrôle et vérification des
 * réponses). Il tourne entièrement dans le navigateur.
 */
import { EXERCISE_MAP, EXERCISE_TYPE_LABEL, LESSON_MAP, MODULE_MAP, MODULES } from '../data';
import type { Exercise, Flashcard, LearningModule, Lesson, LessonBlock } from '../data/types';
import { normalizeText } from './utils';

export interface TeacherTarget {
  moduleId: string;
  lessonId?: string;
  exerciseId?: string;
}

export type PendingCheck =
  | { kind: 'flashcard'; cardId: string; attempts: number }
  | { kind: 'concept'; question: string; keywords: string[]; reminder: string; attempts: number };

export interface TeacherEngineState {
  /** Nombre d'indices déjà donnés, par clé de contexte. */
  hints: Record<string, number>;
  pendingCheck: PendingCheck | null;
  lastCardId: string | null;
  lastPassageKey: string | null;
  /** Compteur utilisé pour varier les formulations et les cartes. */
  next: number;
}

export interface TeacherEngineInput {
  message: string;
  target: TeacherTarget | null;
  state: TeacherEngineState;
}

export interface TeacherEngineOutput {
  reply: string;
  state: TeacherEngineState;
}

interface ResolvedTarget {
  key: string;
  module: LearningModule;
  lesson?: Lesson;
  exercise?: Exercise;
}

export function createTeacherEngineState(): TeacherEngineState {
  return { hints: {}, pendingCheck: null, lastCardId: null, lastPassageKey: null, next: 0 };
}

function cloneState(state: TeacherEngineState): TeacherEngineState {
  return {
    hints: { ...state.hints },
    pendingCheck: state.pendingCheck ? { ...state.pendingCheck } : null,
    lastCardId: state.lastCardId,
    lastPassageKey: state.lastPassageKey,
    next: state.next,
  };
}

function resolveTarget(target: TeacherTarget | null): ResolvedTarget | null {
  if (!target) return null;
  const module = MODULE_MAP[target.moduleId];
  if (!module) return null;
  if (target.exerciseId) {
    const exercise = EXERCISE_MAP[target.exerciseId];
    if (exercise && exercise.moduleId === module.id) {
      return { key: `exercise:${exercise.id}`, module, exercise };
    }
  }
  if (target.lessonId) {
    const lesson = LESSON_MAP[target.lessonId];
    if (lesson && lesson.moduleId === module.id) {
      return { key: `lesson:${lesson.id}`, module, lesson };
    }
  }
  return { key: `module:${module.id}`, module };
}

export function describeTeacherTarget(target: TeacherTarget | null): string {
  if (!target) return 'Tous les cours';
  const module = MODULE_MAP[target.moduleId];
  if (!module) return 'Tous les cours';
  if (target.exerciseId) {
    const exercise = EXERCISE_MAP[target.exerciseId];
    if (exercise) return `Exercice ${module.code} · ${exercise.title}`;
  }
  if (target.lessonId) {
    const lesson = LESSON_MAP[target.lessonId];
    if (lesson) return `Leçon ${module.code} · ${lesson.title}`;
  }
  return `Module ${module.code} · ${module.title}`;
}

/* --------------------------- Texte et mots-clés --------------------------- */

const STOPWORDS = new Set(
  `le la les un une des de du d et ou a au aux en dans sur pour par avec sans ce cet cette ces c ca cela ceci
  je tu il elle on nous vous ils elles me te se moi toi lui ne pas plus que qui quoi dont ou est sont es suis ai as
  avons avez ont etre avoir faire fait mon ma mes ton ta tes son sa ses notre votre leur leurs mais donc car si
  comme comment pourquoi quand quel quelle quels quelles j l m n s t qu bien tres trop peu encore deja tout tous
  toute toutes meme aussi alors svp stp merci bonjour salut coucou hello hey remercie
  explique expliques expliquer explication comprendre comprends comprend comprenne rien capte ces koi keske
  definition definis definir difference entre veut dire signification indice indices aide aider aidez bloqué bloque
  autrement compris comprise capte reformule reformuler reformulation
  bloquee bloquer commence commencer debut debutant perdu galere seche trouve trouver reponse reponses solution
  corrige correction resultat exercice exercices question questions interroge interroger teste tester quiz qcm
  vrai faux exemple exemples montre montrer donne donner dis dire veux voudrais peux peut pourrais faut falloir
  autrement autre encore toujours vraiment simple simplement clair clairement cours lecon module page prof
  professeur tuteur ia machine chose truc genre voila bon ben euh bah ok oui non`
    .split(/\s+/)
    .filter(Boolean),
);

function stem(word: string): string {
  let w = word;
  if (w.length > 4) {
    if (w.endsWith('aux')) w = `${w.slice(0, -3)}al`;
    else if (w.endsWith('s') || w.endsWith('x')) w = w.slice(0, -1);
    if (w.endsWith('e') && w.length > 4) w = w.slice(0, -1);
  }
  return w;
}

function tokenize(text: string): string[] {
  const normalized = normalizeText(text).replace(/[’']/g, ' ');
  const raw = normalized.split(/[^a-z0-9#+_-]+/g);
  const out: string[] = [];
  for (const part of raw) {
    const cleaned = part.replace(/^[-_]+|[-_]+$/g, '');
    if (!cleaned || cleaned.length < 2 || STOPWORDS.has(cleaned)) continue;
    const shortened = stem(cleaned);
    if (!shortened || STOPWORDS.has(shortened)) continue;
    out.push(shortened);
  }
  return out;
}

function unique<T>(items: T[]): T[] {
  return [...new Set(items)];
}

function extractKeywords(text: string): string[] {
  return unique(tokenize(text));
}

/** Minuscules, sans accents, apostrophes remplacées par des espaces. */
function normalizeForMatch(text: string): string {
  return normalizeText(text)
    .replace(/[’'\-–—]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/* ---------------------- Passages du cours et recherche --------------------- */

interface Passage {
  key: string;
  moduleId: string;
  lessonId: string;
  heading: string;
  text: string;
  code?: { lang: string; code: string; title?: string };
  tokens: Set<string>;
  titleTokens: Set<string>;
}

let ALL_PASSAGES: Passage[] | null = null;
let PASSAGES_BY_LESSON: Map<string, Passage[]> | null = null;
let PASSAGES_BY_MODULE: Map<string, Passage[]> | null = null;
let PASSAGE_ORDER = new Map<string, number>();
let CARD_INDEX: Map<string, { card: Flashcard; module: LearningModule }> | null = null;

function plainBlockText(block: LessonBlock): string {
  switch (block.type) {
    case 'p':
      return block.text;
    case 'callout':
      return `**${block.title}** — ${block.text}`;
    case 'list':
      return block.items.map((item, index) => `${block.ordered ? `${index + 1}.` : '•'} ${item}`).join('\n');
    case 'table':
      return block.rows.map((row) => `• **${row[0]}** : ${row.slice(1).join(' — ')}`).join('\n');
    case 'quote':
      return `« ${block.text} »${block.source ? ` — ${block.source}` : ''}`;
    default:
      return '';
  }
}

function buildPassages() {
  const all: Passage[] = [];
  const byLesson = new Map<string, Passage[]>();
  const byModule = new Map<string, Passage[]>();
  for (const module of MODULES) {
    const moduleList: Passage[] = [];
    for (const lesson of module.lessons) {
      const lessonList: Passage[] = [];
      let heading = lesson.title;
      const add = (suffix: string, passageHeading: string, text: string, code?: Passage['code'], extraTitle = '') => {
        const titleText = `${lesson.title} ${passageHeading} ${extraTitle}`;
        const search = `${titleText} ${lesson.summary} ${text} ${code ? `${code.title ?? ''} ${code.code}` : ''}`;
        const passage: Passage = {
          key: `${lesson.id}#${suffix}`,
          moduleId: module.id,
          lessonId: lesson.id,
          heading: passageHeading,
          text,
          code,
          tokens: new Set(tokenize(search)),
          titleTokens: new Set(tokenize(titleText)),
        };
        lessonList.push(passage);
        all.push(passage);
      };
      add('summary', 'Résumé', lesson.summary);
      lesson.blocks.forEach((block, index) => {
        if (block.type === 'h') {
          heading = block.text;
          return;
        }
        if (block.type === 'widget') return;
        if (block.type === 'code') {
          add(`b${index}`, heading, '', { lang: block.lang, code: block.code, title: block.title }, block.title ?? '');
          return;
        }
        const text = plainBlockText(block).trim();
        if (text) add(`b${index}`, heading, text);
      });
      add('takeaways', 'À retenir', lesson.takeaways.map((item) => `• ${item}`).join('\n'));
      byLesson.set(lesson.id, lessonList);
      moduleList.push(...lessonList);
    }
    byModule.set(module.id, moduleList);
  }
  PASSAGE_ORDER = new Map(all.map((passage, index) => [passage.key, index]));
  ALL_PASSAGES = all;
  PASSAGES_BY_LESSON = byLesson;
  PASSAGES_BY_MODULE = byModule;
}

function ensurePassages() {
  if (!ALL_PASSAGES || !PASSAGES_BY_LESSON || !PASSAGES_BY_MODULE) buildPassages();
  return { all: ALL_PASSAGES as Passage[], byLesson: PASSAGES_BY_LESSON as Map<string, Passage[]>, byModule: PASSAGES_BY_MODULE as Map<string, Passage[]> };
}

function ensureCardIndex(): Map<string, { card: Flashcard; module: LearningModule }> {
  if (!CARD_INDEX) {
    CARD_INDEX = new Map();
    for (const module of MODULES) {
      for (const card of module.flashcards) CARD_INDEX.set(card.id, { card, module });
    }
  }
  return CARD_INDEX;
}

function rankPassages(
  queryTokens: string[],
  candidates: Passage[],
): { passage: Passage; score: number; matched: number; titleHits: number }[] {
  const query = unique(queryTokens).filter(Boolean);
  if (!query.length || !candidates.length) return [];
  const df = new Map<string, number>();
  for (const passage of candidates) {
    for (const token of query) {
      if (passage.tokens.has(token)) df.set(token, (df.get(token) ?? 0) + 1);
    }
  }
  const total = candidates.length;
  const scored: { passage: Passage; score: number; matched: number; titleHits: number }[] = [];
  for (const passage of candidates) {
    let score = 0;
    let matched = 0;
    let titleHits = 0;
    for (const token of query) {
      if (!passage.tokens.has(token)) continue;
      matched += 1;
      const idf = Math.log(1 + total / (1 + (df.get(token) ?? 0)));
      score += idf;
      if (passage.titleTokens.has(token)) {
        score += idf * 0.9;
        titleHits += 1;
      }
    }
    if (score > 0) scored.push({ passage, score, matched, titleHits });
  }
  scored.sort(
    (a, b) =>
      b.score - a.score ||
      b.titleHits - a.titleHits ||
      (PASSAGE_ORDER.get(a.passage.key) ?? 0) - (PASSAGE_ORDER.get(b.passage.key) ?? 0),
  );
  return scored;
}

function trimText(text: string, max = 680): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastStop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('.\n'), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  if (lastStop > max * 0.45) return cut.slice(0, lastStop + 1);
  return `${cut.trimEnd()}…`;
}

function trimCode(code: string, max = 900): string {
  const clean = code.trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max)}\n// … (extrait)`;
}

function formatPassage(passage: Passage): string {
  if (!passage.code) return trimText(passage.text);
  const lang = (passage.code.lang || 'text').replace(/[^a-zA-Z0-9+#._-]/g, '');
  const titleLine = passage.code.title ? `**${passage.code.title}**\n\n` : '';
  return `${titleLine}\`\`\`${lang}\n${trimCode(passage.code.code)}\n\`\`\``;
}

/* ----------------------------- Intentions ------------------------------ */

function isGreeting(n: string): boolean {
  return /^(bonjour|salut|coucou|bonsoir|hello|hey|yo|good (morning|afternoon|evening))( (prof|professeur|ia|ca va|comment ca va|tu vas bien|comment vas tu))?[!. ]*$/.test(
    n,
  );
}

function isThanks(n: string): boolean {
  return (
    /^(merci( beaucoup| bien)?|thanks|super|genial|parfait|ok merci|merci prof|top|nickel|ca marche|d accord|ok)[!. ]*$/.test(n) ||
    /\b(merci beaucoup|merci prof|j ai compris merci|merci c est clair)\b/.test(n)
  );
}

function hasProposalCue(n: string, resolved: ResolvedTarget | null): boolean {
  if (
    /^(je pense|je crois|je dirais|je mettrais|je mise|je choisis|je selectionne|pour moi|selon moi|ma reponse|mon choix|j ai choisi|j ai repondu|reponse|la reponse est|la solution est|reponse ?:)/.test(
      n,
    )
  ) {
    return true;
  }
  if (/\b(je pense que|je crois que|j ai choisi|j ai repondu|ma reponse est|mon choix est|selon moi c est|pour moi c est)\b/.test(n)) return true;
  if (/^[a-d][.)]?$/.test(n)) return true;
  if (/^(vrai|faux|vrai ou faux|plutot vrai|plutot faux|c est vrai|c est faux|ces vrai|ces faux)$/.test(n)) return true;
  if (resolved?.exercise?.type === 'debug') {
    if (/^(ligne\s*)?\d{1,4}[.)]?$/.test(n) || /\bligne\s+\d{1,4}\b/.test(n)) return true;
  }
  return false;
}

function wantsFullAnswer(n: string): boolean {
  if (
    /\b(donne|donnes|donner|dis|dire|file|filer|balance|montre|montrer|revele|reveler|indique|indiquer|ecris|ecrire|fournis|fournir|envoie|envoyer)\b.*\b(reponse|reponses|solution|solutions|corrige|correction|resultat|resultats|code final|code corrige|ligne fautive|ligne d erreur|ordre correct)\b/.test(
      n,
    )
  ) {
    return true;
  }
  if (/^(c est quoi|ces quoi|c est koi|keske c est|quelle est|kelle est)\b.*\b(reponse|solution|corrige|correction|resultat)\b/.test(n)) return true;
  if (/\b(je veux|je voudrais|j aimerais|j ai besoin de|besoin de|je dois avoir|fais moi|fais|resous|resoudre|solve)\b.*\b(reponse|solution|corrige|correction)\b/.test(n)) {
    return true;
  }
  if (/\b(reponds|repond|donne|dis)\b.*\b(direct|directement|sans explication|sans expliquer|juste la reponse|seulement la reponse)\b/.test(n)) return true;
  if (/\b(ligne (fautive|d erreur|du bug|avec l erreur|qui contient l erreur)|ou est (le bug|l erreur|la faute)|quelle ligne)\b/.test(n)) return true;
  if (/^(code corrige|code complet|solution complete|reponse finale|la bonne reponse|quelle est la bonne reponse)$/.test(n)) return true;
  return false;
}

function wantsQuiz(n: string): boolean {
  return /\b(interroge|interroges|interroger|questionne|questionnes|pose moi une question|pose une question|teste moi|testes moi|me tester|me teste|quiz|qcm|verifie si j ai compris|verifie que j ai compris|ai je compris|j ai bien compris|controle moi|evalue moi|entraine moi)\b/.test(
    n,
  );
}

function wantsReformulate(n: string): boolean {
  return /\b(reformule|reformuler|reformulation|avec mes mots|redis le avec mes mots)\b/.test(n);
}

function asksExample(n: string): boolean {
  return /\b(exemple|exemples|illustration|illustre|analogie|comparaison|concret|concretement)\b/.test(n);
}

function asksStartingHelp(n: string): boolean {
  return /\b(par ou commencer|par quoi commencer|comment commencer|comment demarrer|comment m y prendre|je ne sais pas par ou commencer)\b/.test(
    n,
  );
}

function asksExplicitHint(n: string): boolean {
  return (
    /\b(indice|indices|un peu d aide|aide moi|aidez moi|au secours|je suis bloque|je bloque|bloque|je suis perdu|je suis coince|coince|je n y arrive pas|j y arrive pas|je galere|je seche|debloque|encore un indice|autre indice|plus d indice|piste)\b/.test(
      n,
    ) || /^(aide|help|de l aide|un coup de main)[!. ]*$/.test(n)
  );
}

function wantsExplanation(n: string): boolean {
  return /\b(explique|expliques|expliquer|explication|re explique|reexplique|je ne comprends pas|je comprends pas|je n ai pas compris|j ai pas compris|je ne comprend rien|je comprends rien|je capte rien|c est quoi|ces quoi|c est koi|keske|qu est ce que|qu est ce qu|definition|definis|definir|difference entre|pourquoi|comment ca marche|comment ca fonctionne|comment fonctionne|comment on fait|comment faire pour|developpe|detaille|plus de details|approfondis|clarifie|eclaircis)\b/.test(
    n,
  );
}

function asksAdvice(n: string): boolean {
  return /\b(par quoi commencer|par ou commencer|comment reviser|comment apprendre|comment travailler|methode de travail|sur quel module|quel module|que reviser|quoi reviser|conseil|conseils|comment m organiser|organiser mes revisions)\b/.test(
    n,
  );
}

function isDontKnow(n: string): boolean {
  return /^(je ne sais pas|je sais pas|jsp|j en sais rien|aucune idee|je n ai aucune idee|pas d idee|je ne sais pas du tout|je ne comprends pas|je comprends pas|je ne comprend rien|je comprends rien|je n ai pas compris|j ai pas compris|je n ai toujours pas compris|je ne comprends toujours pas|je comprends toujours pas|je seche|je bloque|je n y arrive pas|j y arrive pas)[!. ]*$/.test(
    n,
  );
}

/* ------------------------ Recherche et vérifications ---------------------- */

function normalizeLoose(text: string): string {
  return normalizeText(text).replace(/\s+/g, ' ').trim();
}

function passageLeaksExercise(passage: Passage, exercise: Exercise): boolean {
  if (exercise.type !== 'qcm' && exercise.type !== 'multi') return false;
  const text = normalizeLoose(`${passage.text} ${passage.code?.title ?? ''} ${passage.code?.code ?? ''}`);
  const correctIndexes = exercise.type === 'qcm' ? [exercise.correct] : exercise.correct;
  return correctIndexes.some((index) => {
    const option = normalizeLoose(exercise.options[index] ?? '');
    return option.length >= 4 && text.includes(option);
  });
}

function cardLeaksExercise(card: Flashcard, exercise: Exercise): boolean {
  if (exercise.type !== 'qcm' && exercise.type !== 'multi') return false;
  const back = normalizeLoose(card.back);
  const correctIndexes = exercise.type === 'qcm' ? [exercise.correct] : exercise.correct;
  return correctIndexes.some((index) => {
    const option = normalizeLoose(exercise.options[index] ?? '');
    return option.length >= 4 && back.includes(option);
  });
}

interface FindPassageOptions {
  excludeKey?: string | null;
}

function findPassage(
  keywords: string[],
  resolved: ResolvedTarget | null,
  options: FindPassageOptions = {},
): Passage | null {
  const { all, byLesson, byModule } = ensurePassages();
  const exercise = resolved?.exercise;
  const filter = (items: Passage[]) =>
    items.filter(
      (p) =>
        (!options.excludeKey || p.key !== options.excludeKey) && (!exercise || !passageLeaksExercise(p, exercise)),
    );
  const attempts: { candidates: Passage[] }[] = [];
  if (resolved?.exercise) {
    attempts.push({ candidates: filter(byModule.get(resolved.module.id) ?? []) });
  } else if (resolved?.lesson) {
    attempts.push({ candidates: filter(byLesson.get(resolved.lesson.id) ?? []) });
    attempts.push({ candidates: filter(byModule.get(resolved.module.id) ?? []) });
  } else if (resolved) {
    attempts.push({ candidates: filter(byModule.get(resolved.module.id) ?? []) });
  }
  attempts.push({ candidates: filter(all) });

  const seen = new Set<string>();
  const minScore = keywords.length <= 1 ? 0.9 : 1.2;
  for (const attempt of attempts) {
    const candidates = attempt.candidates.filter((p) => {
      if (seen.has(p.key)) return false;
      seen.add(p.key);
      return true;
    });
    const ranked = rankPassages(keywords, candidates);
    const queryLength = unique(keywords).length;
    const required = queryLength <= 1 ? 1 : Math.min(2, Math.ceil(queryLength * 0.5));
    const best = ranked.find((entry) => entry.matched >= required);
    if (best && best.score >= minScore) return best.passage;
  }
  return null;
}

function pickAlternativePassage(resolved: ResolvedTarget | null, excludeKey: string | null): Passage | null {
  const { byLesson, byModule, all } = ensurePassages();
  const pool = resolved?.lesson
    ? byLesson.get(resolved.lesson.id) ?? []
    : resolved
      ? byModule.get(resolved.module.id) ?? []
      : all;
  const content = pool.filter((p) => !p.key.endsWith('#summary') && !p.key.endsWith('#takeaways') && p.key !== excludeKey);
  if (content.length) return content[0];
  return pool.find((p) => p.key !== excludeKey) ?? null;
}

function exerciseSearchTokens(exercise: Exercise): string[] {
  return unique(tokenize([exercise.title, exercise.prompt, ...(exercise.tags ?? [])].join(' ')));
}

function findExercisePassage(exercise: Exercise, module: LearningModule, excludeKey: string | null): Passage | null {
  const { byModule } = ensurePassages();
  const pool = (byModule.get(module.id) ?? []).filter(
    (p) => p.key !== excludeKey && !passageLeaksExercise(p, exercise),
  );
  const ranked = rankPassages(exerciseSearchTokens(exercise), pool);
  return ranked[0]?.passage ?? null;
}

function pickReminder(lesson: Lesson, passage: Passage): string {
  let best = lesson.takeaways[0] ?? lesson.summary;
  let bestOverlap = -1;
  for (const takeaway of lesson.takeaways) {
    const overlap = tokenize(takeaway).filter((token) => passage.tokens.has(token)).length;
    if (overlap > bestOverlap) {
      bestOverlap = overlap;
      best = takeaway;
    }
  }
  return best;
}

function makeConceptCheck(lesson: Lesson, passage: Passage, state: TeacherEngineState, kind: 'explain' | 'example'): string {
  const keywords = unique([
    ...tokenize(passage.text),
    ...(passage.code ? tokenize(`${passage.code.title ?? ''} ${passage.code.code}`) : []),
  ]).slice(0, 12);
  const fallbackKeywords = unique([...tokenize(passage.heading), ...tokenize(lesson.title)]).slice(0, 10);
  const reminder = pickReminder(lesson, passage);
  const topic = passage.heading || lesson.title;
  const variants =
    kind === 'example'
      ? [`À ton tour : que retiens-tu de cet exemple ?`, `Qu'est-ce que cet exemple illustre, avec tes mots ?`]
      : [
          `Question de contrôle : avec tes mots, qu'est-ce que « ${topic} » ?`,
          `Pour vérifier : explique-moi en une phrase l'idée de « ${topic} ».`,
          `Mini-vérification : comment résumerais-tu « ${topic} » ?`,
        ];
  const question = variants[state.next % variants.length];
  state.pendingCheck = {
    kind: 'concept',
    question,
    keywords: keywords.length ? keywords : fallbackKeywords,
    reminder,
    attempts: 0,
  };
  return question;
}

/* --------------------- Réponses pédagogiques (cours) ---------------------- */

function startQuestion(exercise: Exercise): string {
  switch (exercise.type) {
    case 'qcm':
    case 'multi':
      return `Relis l'énoncé : que doit-on te demander de choisir, et quels mots de l'énoncé te semblent importants ?`;
    case 'truefalse':
      return `Quelle affirmation dois-tu vérifier ? Cite-la avec tes mots, puis donne un argument pour ou contre.`;
    case 'fill':
      return `Regarde le premier trou : relis la phrase juste avant et propose un mot qui a du sens à cet endroit.`;
    case 'code':
      return `Quelles sont les entrées, le traitement et le résultat attendu de la fonction \`${exercise.functionName}\` ?`;
    case 'sql':
      return `Quelles tables et quelles colonnes te faut-il, et quelles conditions dois-tu appliquer ?`;
    case 'debug':
      return `Choisis deux lignes du code et explique-moi ce qu'elles font. Où une valeur pourrait-elle sortir des limites ?`;
    case 'match':
      return `Prends le premier élément de gauche et explique-moi ce qu'il fait, sans regarder les choix.`;
    case 'order':
      return `Prends un élément au hasard : est-ce une étape de début, de milieu ou de fin ? Pourquoi ?`;
    case 'open':
      return `Liste d'abord les idées principales que ta réponse doit contenir, puis classe-les.`;
    default:
      return `Reformule l'énoncé avec tes mots : que dois-tu faire ?`;
  }
}

function hintFromType(exercise: Exercise): string {
  switch (exercise.type) {
    case 'qcm':
    case 'multi':
      return `Relis chaque option et demande-toi si elle contredit une règle du cours. Élimine d'abord celles dont tu es sûr·e qu'elles sont fausses.`;
    case 'truefalse':
      return `Cherche une règle du cours ou un contre-exemple qui confirme ou contredit l'affirmation.`;
    case 'fill':
      return `Relis la phrase complète : le mot manquant doit respecter le sens et la syntaxe.`;
    case 'order':
      return `Repère l'étape qui doit forcément venir en premier et celle qui doit finir.`;
    case 'match':
      return `Commence par l'élément de gauche que tu connais le mieux, et demande-toi à quoi il sert.`;
    case 'debug':
      return `Compte les tours de boucle et regarde ce qui se passe au dernier tour, ou vérifie les conditions.`;
    case 'code':
      return `Écris d'abord les étapes en français (entrées, calcul, retour), puis traduis-les en code.`;
    case 'sql':
      return `Écris les colonnes voulues, la table utile, puis la condition de filtrage.`;
    case 'open':
      return `Fais un plan en trois parties : idée principale, arguments, exemple.`;
    default:
      return `Relis l'énoncé et repère ce qui est demandé.`;
  }
}

function exerciseKickoff(exercise: Exercise): string {
  return [
    `**${exercise.title}** (${EXERCISE_TYPE_LABEL[exercise.type]})`,
    `L'énoncé : ${trimText(exercise.prompt.split('\n')[0], 240)}`,
    startQuestion(exercise),
    `Écris-moi ta première idée, même si tu n'es pas sûr·e.`,
  ].join('\n\n');
}

function explainPassage(passage: Passage, resolved: ResolvedTarget | null, state: TeacherEngineState, prefix?: string): string {
  const lesson = LESSON_MAP[passage.lessonId];
  const module = MODULE_MAP[passage.moduleId];
  const lines: string[] = [];
  if (prefix) lines.push(prefix);
  if (!resolved || resolved.module.id !== passage.moduleId) {
    lines.push(`Dans le **module ${module.code} — ${module.title}**, leçon « ${lesson.title} » :`);
  } else if (resolved.exercise) {
    lines.push(`Pour cet exercice, la notion utile est dans la leçon « ${lesson.title} » :`);
  } else if (!resolved.lesson || resolved.lesson.id !== passage.lessonId) {
    lines.push(`On retrouve cette idée dans la leçon « ${lesson.title} » :`);
  }
  if (passage.heading && passage.heading !== lesson.title) lines.push(`**${passage.heading}**`);
  lines.push(formatPassage(passage));
  const question = makeConceptCheck(lesson, passage, state, 'explain');
  state.lastPassageKey = passage.key;
  state.next += 1;
  lines.push(question);
  return lines.join('\n\n');
}

function explainLessonSummary(resolved: ResolvedTarget, state: TeacherEngineState): string {
  const lesson = resolved.lesson as Lesson;
  const reminder = lesson.takeaways[0] ?? lesson.summary;
  const keywords = unique([...tokenize(lesson.title), ...tokenize(reminder)]).slice(0, 12);
  const question = `Question de contrôle : avec tes mots, que retiens-tu de « ${lesson.title} » ?`;
  state.pendingCheck = { kind: 'concept', question, keywords, reminder, attempts: 0 };
  state.lastPassageKey = `${lesson.id}#summary`;
  state.next += 1;
  return [
    `**${lesson.title}**`,
    lesson.summary,
    `À retenir :\n${lesson.takeaways.map((item) => `• ${item}`).join('\n')}`,
    question,
  ].join('\n\n');
}

function moduleOverview(resolved: ResolvedTarget, state: TeacherEngineState): string {
  const module = resolved.module;
  const lessons = module.lessons.map((lesson) => `• ${lesson.title} — ${lesson.summary}`).join('\n');
  state.pendingCheck = null;
  return [
    `**Module ${module.code} — ${module.title}**`,
    module.tagline,
    `Leçons du module :\n${lessons}`,
    `Par quelle leçon veux-tu commencer ? Dis-moi par exemple « Explique-moi ${module.lessons[0]?.title ?? 'la première leçon'} » ou « Interroge-moi ».`,
  ].join('\n\n');
}

function buildExplanation(resolved: ResolvedTarget | null, raw: string, keywords: string[], state: TeacherEngineState): string {
  const n = normalizeForMatch(raw);
  const wantsAgain = /\b(autrement|encore|re explique|reexplique|different|autre angle|pas compris|comprends pas|comprend rien|comprends rien|toujours pas)\b/.test(
    n,
  );
  const excludeKey = wantsAgain ? state.lastPassageKey : null;

  if (resolved?.exercise) {
    const exercise = resolved.exercise as Exercise;
    const query = keywords.length ? keywords : exerciseSearchTokens(exercise);
    const found =
      findPassage(query, resolved, { excludeKey }) ?? findExercisePassage(exercise, resolved.module, excludeKey);
    if (found) return explainPassage(found, resolved, state, wantsAgain ? 'Autre angle :' : undefined);
    return exerciseKickoff(exercise);
  }

  if (resolved?.lesson) {
    if (keywords.length) {
      const found = findPassage(keywords, resolved, { excludeKey });
      if (found) return explainPassage(found, resolved, state, wantsAgain ? 'Autre angle :' : undefined);
    }
    if (wantsAgain) {
      const alt = pickAlternativePassage(resolved, state.lastPassageKey);
      if (alt) return explainPassage(alt, resolved, state, 'Autre angle :');
    }
    return explainLessonSummary(resolved, state);
  }

  if (resolved) {
    if (keywords.length) {
      const found = findPassage(keywords, resolved, { excludeKey });
      if (found) return explainPassage(found, resolved, state, wantsAgain ? 'Autre angle :' : undefined);
    }
    return moduleOverview(resolved, state);
  }

  if (keywords.length) {
    const found = findPassage(keywords, null, { excludeKey });
    if (found) return explainPassage(found, null, state, wantsAgain ? 'Autre angle :' : undefined);
    return noMatch();
  }
  return clarify(null);
}

function selectExamplePassage(resolved: ResolvedTarget | null, keywords: string[], state: TeacherEngineState): Passage | null {
  const { all, byLesson, byModule } = ensurePassages();
  const ex = resolved?.exercise;
  const isAllowed = (p: Passage) => !ex || !passageLeaksExercise(p, ex);
  const pool = (
    resolved?.exercise
      ? byModule.get(resolved.module.id) ?? []
      : resolved?.lesson
        ? byLesson.get(resolved.lesson.id) ?? []
        : resolved
          ? byModule.get(resolved.module.id) ?? []
          : all
  ).filter(isAllowed);
  const withoutLast = pool.filter((p) => p.key !== state.lastPassageKey);
  const usable = withoutLast.length ? withoutLast : pool;
  if (keywords.length) {
    const ranked = rankPassages(keywords, usable);
    const rankedAll = rankPassages(
      keywords,
      all.filter((p) => p.key !== state.lastPassageKey && isAllowed(p)),
    );
    const code = ranked.find((entry) => entry.passage.code) ?? rankedAll.find((entry) => entry.passage.code);
    if (code) return code.passage;
    const textExample =
      ranked.find((entry) => normalizeText(entry.passage.text).includes('exemple')) ??
      rankedAll.find((entry) => normalizeText(entry.passage.text).includes('exemple'));
    if (textExample) return textExample.passage;
    if (ranked.length) return ranked[0].passage;
    if (rankedAll.length) return rankedAll[0].passage;
  }
  return usable.find((p) => p.code) ?? usable.find((p) => normalizeText(p.text).includes('exemple')) ?? usable.find((p) => p.text) ?? null;
}

function buildExample(resolved: ResolvedTarget | null, keywords: string[], state: TeacherEngineState): string {
  const query = keywords.length ? keywords : resolved?.exercise ? exerciseSearchTokens(resolved.exercise) : [];
  const passage = selectExamplePassage(resolved, query, state);
  if (!passage) return clarify(resolved);
  const lesson = LESSON_MAP[passage.lessonId];
  const module = MODULE_MAP[passage.moduleId];
  const lines: string[] = [];
  if (!resolved || resolved.module.id !== passage.moduleId) {
    lines.push(`**Exemple du cours** — module ${module.code}, leçon « ${lesson.title} » :`);
  } else {
    lines.push(`**Exemple** — leçon « ${lesson.title} » :`);
  }
  lines.push(formatPassage(passage));
  const question = makeConceptCheck(lesson, passage, state, 'example');
  state.lastPassageKey = passage.key;
  state.next += 1;
  lines.push(question);
  return lines.join('\n\n');
}

function buildGreeting(resolved: ResolvedTarget | null): string {
  const hello = 'Bonjour ! Je suis Prof IA, ton tuteur fait maison.';
  if (resolved?.exercise) {
    return `${hello}\n\nOn travaille sur l'exercice « ${resolved.exercise.title} ». Tu veux qu'on commence par le début, un indice, ou une explication du cours ?`;
  }
  if (resolved?.lesson) {
    return `${hello}\n\nOn révise « ${resolved.lesson.title} ». Pose-moi une question, demande un exemple, ou dis-moi « Interroge-moi ».`;
  }
  if (resolved) {
    return `${hello}\n\nOn est sur le module ${resolved.module.code} — ${resolved.module.title}. Choisis une leçon ou pose-moi une question.`;
  }
  return `${hello}\n\nChoisis un cours ou un exercice dans « Contexte » (ou ouvre une page), puis pose-moi ta question.`;
}

function buildRefusal(resolved: ResolvedTarget | null): string {
  const intro = "Je ne donne pas la réponse toute faite : mon rôle est de t'aider à la trouver et à comprendre.";
  if (resolved?.exercise) {
    const ex = resolved.exercise;
    const specific =
      ex.type === 'debug'
        ? "Je ne vais pas te désigner la ligne fautive."
        : ex.type === 'fill'
          ? "Je ne vais pas te souffler les mots des trous."
          : "Je ne vais pas te donner la bonne option ni la solution.";
    return `${intro} ${specific}\n\nOn commence ensemble :\n\n${startQuestion(ex)}\n\nDis-moi ce que tu as déjà essayé, même si c'est incomplet.`;
  }
  return `${intro}\n\nEn revanche, je peux t'expliquer la notion, te donner un exemple, ou te poser une question de contrôle. Dis-moi ce qui te bloque.`;
}

function buildHint(resolved: ResolvedTarget | null, raw: string, keywords: string[], state: TeacherEngineState): string {
  if (!resolved?.exercise) {
    if (resolved?.lesson && !keywords.length) return buildExplanation(resolved, raw, [], state);
    if (keywords.length && !asksStartingHelp(normalizeForMatch(raw))) return buildExplanation(resolved, raw, keywords, state);
    if (resolved?.lesson) return buildExplanation(resolved, raw, keywords, state);
    return clarify(resolved);
  }

  const ex = resolved.exercise;
  const key = resolved.key;
  const level = state.hints[key] ?? 0;
  state.pendingCheck = null;
  state.next += 1;

  if (level === 0) {
    state.hints[key] = 1;
    return [
      `On y va étape par étape.`,
      `**L'énoncé :** ${trimText(ex.prompt.split('\n')[0], 240)}`,
      startQuestion(ex),
      `Écris-moi ta première idée, même si tu n'es pas sûr·e.`,
    ].join('\n\n');
  }

  const passage = findExercisePassage(ex, resolved.module, null);
  if (level === 1) {
    state.hints[key] = 2;
    const hint = ex.hint?.trim() || hintFromType(ex);
    return [`**Indice :** ${hint}`, `Essaie maintenant le premier pas, puis dis-moi ce que tu obtiens ou ce qui te bloque.`].join('\n\n');
  }

  if (level === 2) {
    state.hints[key] = 3;
    if (passage) {
      const lesson = LESSON_MAP[passage.lessonId];
      return [
        `**Rappel du cours** (leçon « ${lesson.title} ») :`,
        formatPassage(passage),
        `À toi : essaie une réponse, même imparfaite. Je te dirai si tu es sur la bonne piste.`,
      ].join('\n\n');
    }
  }

  state.hints[key] = Math.min(level + 1, 4);
  const lesson = passage ? LESSON_MAP[passage.lessonId] : null;
  const takeaway = lesson?.takeaways[0];
  const lines = [takeaway ? `**Dernier coup de pouce :** ${takeaway}` : `**Dernier coup de pouce :** ${hintFromType(ex)}`];
  lines.push(
    `Propose-moi maintenant une réponse, même imparfaite : je ne te donne pas la solution, mais je te dirai si tu es sur la bonne piste et ce qu'il faut revoir.`,
  );
  return lines.join('\n\n');
}

function buildQuiz(resolved: ResolvedTarget | null, state: TeacherEngineState): string {
  const module = resolved?.module ?? null;
  const cards = module ? module.flashcards : MODULES.flatMap((m) => m.flashcards);
  state.pendingCheck = null;
  let card: Flashcard | null = null;
  if (cards.length) {
    let pool = cards.filter((c) => c.id !== state.lastCardId);
    if (!pool.length) pool = cards;
    const exercise = resolved?.exercise ?? null;
    if (exercise) {
      const safePool = pool.filter((c) => !cardLeaksExercise(c, exercise));
      const effectivePool = safePool.length ? safePool : pool;
      const query = exerciseSearchTokens(exercise);
      const scored = effectivePool
        .map((c) => {
          const tokens = new Set(tokenize(`${c.front} ${c.back}`));
          return { card: c, score: query.filter((token) => tokens.has(token)).length };
        })
        .sort((a, b) => b.score - a.score);
      card = scored[0].score > 0 ? scored[0].card : effectivePool[state.next % effectivePool.length];
    } else {
      const start = state.next % cards.length;
      for (let offset = 0; offset < cards.length; offset += 1) {
        const candidate = cards[(start + offset) % cards.length];
        if (candidate.id !== state.lastCardId) {
          card = candidate;
          break;
        }
      }
    }
  }
  state.next += 1;
  if (card) {
    state.lastCardId = card.id;
    state.pendingCheck = { kind: 'flashcard', cardId: card.id, attempts: 0 };
    const owner = ensureCardIndex().get(card.id);
    const source = owner ? ` — module ${owner.module.code}` : '';
    return `**Question de contrôle${source}**\n\n${card.front}\n\nRéponds avec tes mots, sans regarder le cours.`;
  }
  if (resolved?.lesson) {
    const lesson = resolved.lesson;
    const reminder = lesson.takeaways[0] ?? lesson.summary;
    const question = `Avec tes mots, que retiens-tu de « ${lesson.title} » ?`;
    state.pendingCheck = {
      kind: 'concept',
      question,
      keywords: unique([...tokenize(lesson.title), ...tokenize(reminder)]).slice(0, 10),
      reminder,
      attempts: 0,
    };
    return `**Question de contrôle**\n\n${question}`;
  }
  return clarify(resolved);
}

/* ------------------- Conseils, reformulation et suivi --------------------- */

function buildReformulate(resolved: ResolvedTarget | null, state: TeacherEngineState): string {
  if (resolved?.exercise) {
    const ex = resolved.exercise;
    const reminder = ex.prompt.split('\n')[0].slice(0, 220);
    state.pendingCheck = {
      kind: 'concept',
      question: '',
      keywords: exerciseSearchTokens(ex).slice(0, 12),
      reminder,
      attempts: 0,
    };
    state.next += 1;
    return `Sans me donner la réponse, explique-moi avec tes mots ce que l'exercice « ${ex.title} » te demande de faire.\n\n${ex.hint ? `Tu peux t'aider de cet indice : ${ex.hint}` : "Commence par reformuler l'objectif en une phrase."}`;
  }
  if (resolved?.lesson) {
    const lesson = resolved.lesson;
    const reminder = lesson.takeaways[0] ?? lesson.summary;
    state.pendingCheck = {
      kind: 'concept',
      question: '',
      keywords: unique([...tokenize(lesson.title), ...tokenize(reminder), ...lesson.takeaways.flatMap(tokenize)]).slice(0, 12),
      reminder,
      attempts: 0,
    };
    state.next += 1;
    return `Essaie de reformuler avec tes mots l'idée principale de la leçon « ${lesson.title} ». Qu'est-ce que tu retiens ?`;
  }
  if (resolved) {
    const module = resolved.module;
    const reminder = module.objectives[0] ?? module.description;
    state.pendingCheck = {
      kind: 'concept',
      question: '',
      keywords: unique([...tokenize(module.title), ...tokenize(reminder)]).slice(0, 12),
      reminder,
      attempts: 0,
    };
    state.next += 1;
    return `Avec tes mots, quel est l'objectif principal du module ${module.code} — ${module.title} ?`;
  }
  return `Choisis d'abord un cours ou un exercice dans « Contexte », puis demande-moi de te faire reformuler.`;
}

function buildAdvice(resolved: ResolvedTarget | null, state: TeacherEngineState): string {
  if (resolved?.module) {
    const module = resolved.module;
    const first = module.lessons[0];
    const parts = [
      `**Conseil de méthode pour le module ${module.code} — ${module.title}**`,
      `1. Lis une leçon, puis explique-la avec tes mots.\n2. Fais les exercices sans regarder la correction, et demande-moi un indice seulement si tu bloques.\n3. Termine par une question de contrôle : dis-moi « Interroge-moi ».`,
    ];
    if (first) {
      parts.push(`Pour commencer : « ${first.title} » — ${first.summary}`);
      const reminder = first.takeaways[0] ?? first.summary;
      state.pendingCheck = {
        kind: 'concept',
        question: `Avec tes mots, que retiens-tu de « ${first.title} » ?`,
        keywords: unique([...tokenize(first.title), ...tokenize(reminder)]).slice(0, 10),
        reminder,
        attempts: 0,
      };
      parts.push(`Question pour démarrer : avec tes mots, que retiens-tu de « ${first.title} » ?`);
    }
    return parts.join('\n\n');
  }
  const starters: string[] = [];
  const m319 = MODULE_MAP['m319'];
  const m293 = MODULE_MAP['m293'];
  if (m319) starters.push(`• **${m319.code} — ${m319.title}** pour les bases de la programmation.`);
  if (m293) starters.push(`• **${m293.code} — ${m293.title}** pour le web.`);
  return [
    'Pour bien réviser :',
    `1. Choisis un module dans « Parcours » (ou dans « Contexte » ci-dessus).\n2. Lis une leçon, puis raconte-la avec tes mots.\n3. Fais les exercices du module, puis demande-moi de te poser une question de contrôle.`,
    starters.length ? `Quelques points de départ :\n${starters.join('\n')}` : '',
    `Tu peux aussi me demander directement : « Explique-moi les boucles » ou « Interroge-moi ».`,
  ]
    .filter(Boolean)
    .join('\n\n');
}

function buildThanks(resolved: ResolvedTarget | null): string {
  if (resolved?.exercise) {
    return `Avec plaisir ! Tu veux continuer sur cet exercice (un indice, une explication) ou que je te pose une question de contrôle ?`;
  }
  return `Avec plaisir ! Tu veux qu'on continue avec un exemple, une question de contrôle, ou une autre notion ?`;
}

function noMatch(): string {
  return "Je n'ai pas trouvé de passage du cours qui corresponde à ta question. Reformule avec d'autres mots, ou choisis le bon module dans « Contexte ». Tu peux par exemple me demander : « Explique-moi les boucles », « Explique-moi les jointures SQL » ou « Interroge-moi ».";
}

function clarify(resolved: ResolvedTarget | null): string {
  if (resolved?.exercise) {
    return `Dis-moi ce qui te bloque sur « ${resolved.exercise.title} » : on commence par le début, un indice, une explication du cours, ou une question de contrôle ?`;
  }
  if (resolved?.lesson) {
    return `Pose-moi une question sur « ${resolved.lesson.title} », ou dis-moi « Explique-moi », « Un exemple » ou « Interroge-moi ».`;
  }
  if (resolved) {
    return `Pose-moi une question sur une leçon du module ${resolved.module.code}, ou dis-moi « Explique-moi » ou « Interroge-moi ».`;
  }
  return "Choisis un cours ou un exercice dans « Contexte » ci-dessus (ou ouvre une page), puis pose-moi ta question. Tu peux aussi me demander « Explique-moi les boucles ».";
}

function flashcardClue(card: Flashcard): string {
  const words = card.back.trim().split(/\s+/);
  if (words.length <= 1) return 'La réponse est un mot ou un symbole court.';
  return `La réponse commence par « ${words.slice(0, Math.min(4, words.length)).join(' ')}… ».`;
}

function evaluatePending(
  state: TeacherEngineState,
  raw: string,
  n: string,
  keywords: string[],
  resolved: ResolvedTarget | null,
): string {
  const pending = state.pendingCheck;
  if (!pending) return buildExplanation(resolved, raw, keywords, state);

  if (pending.kind === 'flashcard') {
    const owner = ensureCardIndex().get(pending.cardId);
    if (!owner) {
      state.pendingCheck = null;
      return clarify(resolved);
    }
    const { card } = owner;
    if (isThanks(n)) {
      state.pendingCheck = null;
      return `Avec plaisir ! Tu veux une autre question de contrôle ou une explication ?`;
    }
    if (isDontKnow(n)) {
      pending.attempts += 1;
      if (pending.attempts >= 2) {
        state.pendingCheck = null;
        return `Pas grave, voici la réponse de la fiche : **${card.back}**\n\nRelis-la, puis reformule-la avec tes mots. Tu peux aussi me demander un exemple ou une autre question.`;
      }
      return `Pas de souci, on va y arriver. Indice : ${flashcardClue(card)}\n\nRéessaie avec tes mots.`;
    }
    const expected = unique(tokenize(card.back));
    const primaryText = card.back.replace(/\([^)]*\)/g, ' ');
    const primary = unique(tokenize(primaryText));
    const primaryExpected = primary.length ? primary : expected;
    const answerTokens = new Set(tokenize(raw));
    const matched = expected.filter((token) => answerTokens.has(token)).length;
    const primaryMatched = primaryExpected.filter((token) => answerTokens.has(token)).length;
    const coverage = expected.length ? matched / expected.length : 0;
    const wordCount = raw.trim().split(/\s+/).length;
    const success =
      matched >= 2 ||
      (expected.length <= 2 && matched >= 1) ||
      coverage >= 0.34 ||
      primaryMatched >= Math.max(1, Math.ceil(primaryExpected.length * 0.5)) ||
      (matched >= 1 && wordCount >= 5);
    if (success) {
      state.pendingCheck = null;
      return `Bien vu ! ${card.back}\n\nTu veux une autre question de contrôle ou un exemple ?`;
    }
    pending.attempts += 1;
    if (pending.attempts >= 2) {
      state.pendingCheck = null;
      return `Ce n'est pas encore ça. La réponse attendue était : **${card.back}**\n\nRelis-la et reformule-la avec tes mots. Tu peux me demander une autre question ou un exemple.`;
    }
    return `Ce n'est pas encore tout à fait ça. Indice : ${flashcardClue(card)}\n\nRéessaie avec tes mots, ou dis-moi « je ne sais pas ».`;
  }

  if (isThanks(n)) {
    state.pendingCheck = null;
    return `Avec plaisir ! Tu veux un exemple, un autre angle, ou une question de contrôle ?`;
  }
  if (isDontKnow(n)) {
    if (pending.attempts >= 1) {
      state.pendingCheck = null;
      if (resolved) return buildExplanation(resolved, `${raw} autrement`, keywords, state);
      return `Pas de souci. À retenir : ${pending.reminder}\n\nTu peux me demander un exemple ou une autre notion.`;
    }
    pending.attempts += 1;
    return `Pas de souci, on reprend.\n\nÀ retenir : ${pending.reminder}\n\nEssaie de me le redire avec tes mots : ${pending.question || "quelle est l'idée principale ?"}`;
  }
  if (/^(j ai compris|j ai bien compris|compris|ok|d accord|ca y est|oui|super)[!. ]*$/.test(n)) {
    return `Parfait ! Prouve-le-moi en une phrase : ${pending.question || "reformule l'idée avec tes mots."}`;
  }
  const answerTokens = unique(tokenize(raw));
  const matched = pending.keywords.filter((token) => answerTokens.includes(token)).length;
  const wordCount = raw.trim().split(/\s+/).length;
  if (wordCount < 4 && matched === 0) {
    return `Développe un peu : dis-moi ce que tu as compris avec une phrase complète.${pending.question ? `\n\n${pending.question}` : ''}`;
  }
  state.pendingCheck = null;
  if (matched >= 1) {
    return `Oui, c'est l'idée : ${pending.reminder}\n\nTu veux un exemple, un autre angle, ou une nouvelle question de contrôle ?`;
  }
  return `Merci pour ta réponse. Compare avec l'essentiel du cours : ${pending.reminder}\n\nEst-ce que ça correspond à ce que tu voulais dire ? Tu peux me demander un exemple ou une autre question.`;
}

/* ---------------------- Vérification des propositions -------------------- */

function extractLetters(raw: string, normalized: string, count: number): number[] {
  const found = new Set<number>();
  const add = (letter: string) => {
    const index = letter.charCodeAt(0) - 97;
    if (index >= 0 && index < count) found.add(index);
  };
  const patterns = [
    /\b(?:reponse|reponses|choix|option|options)\s*(?:est|serait|sont|:|-)\s*([a-e])\b/g,
    /\b(?:reponse|choix|option)\s+([a-e])\s*[.!?]*$/g,
    /\bc est\s+(?:la\s+|l\s+|l'|option\s+|reponse\s+)?([a-e])\b/g,
    /^(?:je pense que c est|je crois que c est|je dirais|je choisis|je selectionne|pour moi|selon moi)\s+(?:la\s+|l\s+|l'|option\s+|reponse\s+)?([a-e])\b/g,
  ];
  for (const regex of patterns) {
    for (const match of normalized.matchAll(regex)) add(match[1]);
  }
  const rawTokens = raw.toLowerCase().match(/[a-zà-ÿ]+(?:['’][a-zà-ÿ]+)*/g) ?? [];
  if (rawTokens.length <= 9) {
    for (let i = 0; i < rawTokens.length; i += 1) {
      const token = rawTokens[i];
      if (token.length !== 1 || token < 'a' || token > 'e') continue;
      const next = rawTokens[i + 1];
      if (token === 'c' && next === 'est') continue;
      if (token === 'a' && next && next !== 'et' && next !== 'ou' && !(next.length === 1 && next >= 'a' && next <= 'e')) {
        continue;
      }
      add(token);
    }
  }
  return [...found].sort((a, b) => a - b);
}

function matchOptionsByText(raw: string, options: string[], multi: boolean): number[] {
  const answerTokens = new Set(tokenize(raw));
  const wordCount = raw.trim().split(/\s+/).filter(Boolean).length;
  const scored = options.map((option, index) => {
    const optionTokens = unique(tokenize(option));
    if (!optionTokens.length) return { index, matched: 0, coverage: 0 };
    const matched = optionTokens.filter((token) => answerTokens.has(token)).length;
    return { index, matched, coverage: matched / optionTokens.length };
  });
  if (multi) return scored.filter((item) => item.matched >= 2 && item.coverage >= 0.6).map((item) => item.index);
  const best = [...scored].sort((a, b) => b.coverage - a.coverage || b.matched - a.matched)[0];
  const minCoverage = wordCount <= 8 ? 0.33 : 0.5;
  if (best && best.matched >= 1 && best.coverage >= minCoverage) return [best.index];
  return [];
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function parseTrueFalse(n: string): boolean | null {
  if (/\b(pas vrai|pas vraie|faux|fausse|incorrect|incorrecte|c est faux|ces faux)\b/.test(n)) return false;
  if (/\b(vrai|vraie|correct|correcte|exact|exacte|c est vrai|ces vrai|oui)\b/.test(n)) return true;
  return null;
}

function handleProposal(exercise: Exercise, raw: string, n: string, state: TeacherEngineState): string | null {
  const finish = (text: string) => {
    state.pendingCheck = null;
    state.next += 1;
    return text;
  };
  const wrong = (): string => {
    const hint = exercise.hint?.trim();
    return hint ? `Indice : ${hint}\n\nQue peux-tu éliminer ou vérifier maintenant ?` : `${hintFromType(exercise)}\n\nQue peux-tu éliminer ou vérifier maintenant ?`;
  };

  if (exercise.type === 'qcm') {
    let letters = extractLetters(raw, n, exercise.options.length);
    if (!letters.length && !isCommandMessage(n)) letters = matchOptionsByText(raw, exercise.options, false);
    if (!letters.length) return null;
    if (letters.length > 1) {
      return finish(`Tu proposes plusieurs options à la fois. Pour un QCM, une seule est correcte : laquelle choisis-tu en premier, et pourquoi ?`);
    }
    const index = letters[0];
    const letter = String.fromCharCode(65 + index);
    if (index === exercise.correct) {
      return finish(`C'est bien l'option ${letter}. Pour vérifier que c'est compris : explique-moi pourquoi c'est la bonne, et pourquoi une autre option ne convient pas.`);
    }
    return finish(`Ce n'est pas l'option ${letter}.\n\n${wrong()}`);
  }

  if (exercise.type === 'multi') {
    const letters = new Set(extractLetters(raw, n, exercise.options.length));
    if (!isCommandMessage(n)) {
      for (const index of matchOptionsByText(raw, exercise.options, true)) letters.add(index);
    }
    if (!letters.size) return null;
    const selected = [...letters].sort((a, b) => a - b);
    const correct = new Set(exercise.correct);
    const hasWrong = selected.some((index) => !correct.has(index));
    const missing = [...correct].some((index) => !letters.has(index));
    const labels = selected.map((index) => String.fromCharCode(65 + index)).join(', ');
    if (!hasWrong && !missing) {
      return finish(`C'est bien : toutes les options que tu as choisies sont les bonnes. Explique-moi maintenant pourquoi chacune est correcte et pourquoi les autres ne le sont pas.`);
    }
    if (!hasWrong && missing) {
      return finish(`Tu as trouvé une partie des bonnes réponses (${labels}), mais il en manque. Relis les options que tu n'as pas choisies et demande-toi lesquelles soutiennent la même idée.`);
    }
    if (hasWrong && !missing) {
      return finish(`Il y a une ou plusieurs options en trop dans ta sélection (${labels}). Réexamine-les par rapport à l'énoncé.\n\n${wrong()}`);
    }
    return finish(`Ta sélection (${labels}) contient à la fois des options à retirer et des options à ajouter. Reprends chaque option une par une avec l'énoncé.\n\n${wrong()}`);
  }

  if (exercise.type === 'truefalse') {
    if (n.includes('vrai ou faux')) return null;
    const answer = parseTrueFalse(n);
    if (answer === null) return null;
    if (answer === exercise.correct) {
      return finish(`C'est exact. Pour vérifier : justifie ta réponse en une phrase, avec une règle du cours ou un exemple.`);
    }
    return finish(`Ce n'est pas la bonne réponse.\n\n${wrong()}`);
  }

  if (exercise.type === 'fill') {
    const normalized = normalizeText(raw);
    const found: number[] = [];
    exercise.blanks.forEach((blank, index) => {
      const hit = blank.accept.some((accepted) => {
        const value = normalizeText(accepted).trim();
        if (!value) return false;
        const escaped = value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        return new RegExp(`(^|[^a-z0-9])${escaped}($|[^a-z0-9])`).test(normalized);
      });
      if (hit) found.push(index);
    });
    const wordCount = raw.trim().split(/\s+/).length;
    if (!found.length) {
      if (wordCount > 4 || isCommandMessage(n)) return null;
      return finish(`Ce mot ne semble pas convenir.\n\n${wrong()}`);
    }
    if (found.length === exercise.blanks.length) {
      return finish(`Tous les mots que tu proposes correspondent aux trous ${found.map((index) => index + 1).join(', ')}. Vérifie l'orthographe et relis la phrase complète pour voir si elle a du sens.`);
    }
    return finish(`Tu as trouvé le mot du trou ${found.map((index) => index + 1).join(' et ')}. Continue avec les autres trous.`);
  }

  if (exercise.type === 'order') {
    const normalized = normalizeText(raw);
    const located: { item: string; position: number }[] = [];
    const occupied: [number, number][] = [];
    const byLength = [...exercise.items].sort(
      (a, b) => normalizeText(b).trim().length - normalizeText(a).trim().length,
    );
    for (const item of byLength) {
      const needle = escapeRegex(normalizeText(item).trim()).replace(/\s+/g, '\\s+');
      if (!needle) continue;
      const regex = new RegExp(`(^|[^a-z0-9])(${needle})(?=$|[^a-z0-9])`, 'g');
      for (const match of normalized.matchAll(regex)) {
        const start = (match.index ?? 0) + match[1].length;
        const end = start + match[2].length;
        if (occupied.some(([from, to]) => start < to && end > from)) continue;
        occupied.push([start, end]);
        located.push({ item, position: start });
        break;
      }
    }
    if (located.length < 2) return null;
    located.sort((a, b) => a.position - b.position);
    const proposed = [...located].sort((a, b) => a.position - b.position).map((entry) => entry.item);
    if (proposed.length === exercise.items.length && proposed.every((item, index) => item === exercise.items[index])) {
      return finish(`C'est le bon ordre ! Explique-moi maintenant pourquoi chaque étape doit venir à cette place.`);
    }
    const expectedSubset = exercise.items.filter((item) => proposed.includes(item));
    if (proposed.every((item, index) => item === expectedSubset[index])) {
      return finish(`L'ordre de ce que tu as écrit est logique, mais il manque ${exercise.items.length - proposed.length} étape(s). Complète la suite.`);
    }
    return finish(`Cet ordre n'est pas encore le bon.\n\n${wrong()}`);
  }

  if (exercise.type === 'match') {
    const lines = raw
      .split(/\n|;|\|/)
      .map((line) => line.trim())
      .filter((line) => line.length > 3);
    let judged = 0;
    let wrongCount = 0;
    for (const line of lines) {
      const separator = /^(.{2,90}?)(?:\s*:\s*|\s*->\s*|\s*=>\s*|\s*=\s*|\s*[—–]\s*|\s+-\s+)(.+)$/.exec(line);
      const leftPart = normalizeText(separator ? separator[1] : line);
      const rightPart = normalizeText(separator ? separator[2] : line);
      let left: string | null = null;
      let right: string | null = null;
      for (const pair of exercise.pairs) {
        const leftNorm = normalizeText(pair.left).trim();
        const rightNorm = normalizeText(pair.right).trim();
        const leftHaystack = separator ? leftPart : normalizeText(line);
        const rightHaystack = separator ? rightPart : normalizeText(line);
        if (leftNorm && leftHaystack.includes(leftNorm) && (!left || leftNorm.length > normalizeText(left).length)) {
          left = pair.left;
        }
        if (rightNorm && rightHaystack.includes(rightNorm) && (!right || rightNorm.length > normalizeText(right).length)) {
          right = pair.right;
        }
      }
      if (left && right) {
        judged += 1;
        const pair = exercise.pairs.find((item) => item.left === left);
        if (pair?.right !== right) wrongCount += 1;
      }
    }
    if (!judged) return null;
    if (!wrongCount) {
      if (judged >= exercise.pairs.length) {
        return finish(`Toutes tes associations sont justes. Explique-moi maintenant le rôle de chacune avec tes mots.`);
      }
      return finish(`Ce que tu as associé est juste. Continue avec les éléments restants (${exercise.pairs.length - judged}).`);
    }
    return finish(`Une ou plusieurs de tes associations ne sont pas justes.\n\n${wrong()}`);
  }

  if (exercise.type === 'debug') {
    const lineMatch = /\bligne\s*(\d{1,4})\b/.exec(n) ?? /^\s*(\d{1,4})\s*[.)]?\s*$/.exec(n);
    if (!lineMatch) return null;
    const line = Number(lineMatch[1]);
    if (line === exercise.buggyLine) {
      return finish(`C'est bien la ligne ${line}. Explique-moi maintenant en une phrase pourquoi elle pose problème, et comment la corriger.`);
    }
    const hint = exercise.hint?.trim();
    return finish(
      `Ce n'est pas la ligne ${line}. Relis ce qu'elle fait et compare-le à ce que la méthode doit renvoyer.\n\n${hint ? `Indice : ${hint}` : hintFromType(exercise)}`,
    );
  }

  if (isCommandMessage(n)) return null;

  if (exercise.type === 'code') {
    return finish(
      `Je ne corrige pas le code à ta place. Décompose : quelles sont les entrées, les étapes, et que doit renvoyer \`${exercise.functionName}\` sur un petit exemple ? Écris-moi ta démarche et je te dirai si tu es sur la bonne piste.`,
    );
  }

  if (exercise.type === 'sql') {
    return finish(
      `Je ne donne pas la requête toute prête. Commence par : quelles colonnes afficher, dans quelle table, avec quelle condition ? Écris ta requête ou ta démarche et je te dirai si tu es sur la bonne piste.`,
    );
  }

  const wordCount = raw.trim().split(/\s+/).length;
  if (wordCount < 12) {
    return finish(`Développe un peu ta réponse : donne au moins ton idée principale et un argument ou un exemple.${exercise.hint ? `\n\nIndice : ${exercise.hint}` : ''}`);
  }
  return finish(
    `Merci pour ta réponse. Pour vérifier qu'elle est solide : as-tu défini les termes clés, donné un argument, et illustré avec un exemple ? Relis aussi le cours pour comparer.${exercise.hint ? `\n\nIndice : ${exercise.hint}` : ''}`,
  );
}

/* ------------------------------ Point d'entrée ----------------------------- */

const COMMAND_START =
  /^(?:explique|expliques|expliquer|re explique|reexplique|un exemple|exemple|montre|montre moi|donne moi|donne un|donne le|donne la|donne des|interroge|interroges|pose moi|pose une|pose un|teste|testes|questionne|quiz|qcm|un indice|indice|encore un indice|autre indice|plus d indice|aide moi|aide|de l aide|debloque|au secours|par ou commencer|par quoi commencer|comment|pourquoi|qu est ce que|qu est ce qu|c est quoi|ces quoi|c est koi|keske|quelle est|quel est|quels sont|definis|definition|reformule|reformuler|reformulation|je veux comprendre|je dois comprendre|j ai besoin d aide|sur quel module|quel module|que reviser|quoi reviser|conseil|conseils|je ne sais pas|je sais pas|jsp|j en sais rien|aucune idee|pas d idee|merci|bonjour|salut|coucou|bonsoir|hello|hey|je bloque|je suis bloque|je suis perdu|je suis perdue|je suis coince|je galere|je seche|je n y arrive pas|j y arrive pas|je ne comprends pas|je comprends pas|je ne comprend rien|je comprends rien|je n ai pas compris|j ai pas compris|je capte rien|ok|okay|super|parfait|d accord|compris|j ai compris|oui|non|stop|attends|attendre)(?=[\s!.?,;:'’-]|$)/;

/** Vrai si le message commence comme une commande ou une formule de politesse. */
function isCommandMessage(n: string): boolean {
  return COMMAND_START.test(n);
}

/** Vrai si le message ressemble à une demande (question ou verbe de demande). */
function looksLikeRequest(n: string): boolean {
  return (
    n.includes('?') ||
    /^(?:explique|expliques|re explique|reexplique|explique moi|montre|montre moi|donne|donne moi|dis moi|peux tu|pourrais tu|tu peux|je voudrais|je veux|un exemple|exemple|interroge|pose moi|teste|questionne|un indice|indice|encore un indice|aide moi|par ou commencer|par quoi commencer)(?=[\s!.?,;:'’-]|$)/.test(
      n,
    )
  );
}

export function respondAsTeacher(input: TeacherEngineInput): TeacherEngineOutput {
  const raw = input.message.trim();
  const state = cloneState(input.state);
  const resolved = resolveTarget(input.target);
  const n = normalizeForMatch(raw);
  const keywords = extractKeywords(raw);
  const done = (reply: string): TeacherEngineOutput => ({ reply: reply.replace(/\n{3,}/g, '\n\n').trim(), state });

  if (!raw) return done(clarify(resolved));
  if (isGreeting(n)) return done(buildGreeting(resolved));

  const exercise = resolved?.exercise ?? null;
  const proposalCue = hasProposalCue(n, resolved);
  const command = isCommandMessage(n);
  const request = looksLikeRequest(n);
  const exerciseStarting = Boolean(exercise) && asksStartingHelp(n);
  const wantsHint = asksExplicitHint(n) || exerciseStarting;

  // 1. Une vérification est en attente : la réponse de l'élève passe avant
  //    les mots-clés qu'elle peut contenir (« exemple », « indice »…).
  if (state.pendingCheck) {
    if (wantsFullAnswer(n) && request && !proposalCue) return done(buildRefusal(resolved));
    if (wantsQuiz(n)) return done(buildQuiz(resolved, state));
    if (wantsReformulate(n) && request && !proposalCue) return done(buildReformulate(resolved, state));
    if (asksAdvice(n) && !exerciseStarting) return done(buildAdvice(resolved, state));
    if (wantsHint && command) {
      if (exercise) {
        state.pendingCheck = null;
        return done(buildHint(resolved, raw, keywords, state));
      }
      return done(evaluatePending(state, 'je ne sais pas', 'je ne sais pas', [], resolved));
    }
    if (exercise && proposalCue) {
      const feedback = handleProposal(exercise, raw, n, state);
      if (feedback) return done(feedback);
    }
    if (request && asksExample(n)) return done(buildExample(resolved, keywords, state));
    if (request && wantsExplanation(n)) return done(buildExplanation(resolved, raw, keywords, state));
    return done(evaluatePending(state, raw, n, keywords, resolved));
  }

  // 2. Exercice en cours : une réponse (lettre, mot, ligne, ordre…) est
  //    évaluée avant les intentions, sauf demande explicite (« explique »,
  //    « indice », « interroge-moi »…).
  const structuredAnswer =
    exercise !== null &&
    (exercise.type === 'order' || exercise.type === 'match' || exercise.type === 'fill' || exercise.type === 'debug');
  if (exercise && (structuredAnswer || !(raw.includes('?') && !proposalCue))) {
    const feedback = handleProposal(exercise, raw, n, state);
    if (feedback) return done(feedback);
  }

  if (wantsQuiz(n)) return done(buildQuiz(resolved, state));
  if (wantsReformulate(n)) return done(buildReformulate(resolved, state));
  if (asksAdvice(n) && !exerciseStarting) return done(buildAdvice(resolved, state));
  if (!proposalCue && wantsFullAnswer(n)) return done(buildRefusal(resolved));
  if (asksExample(n) && !proposalCue) return done(buildExample(resolved, keywords, state));
  if (wantsHint && !(wantsExplanation(n) && keywords.length > 0 && !exerciseStarting)) {
    return done(buildHint(resolved, raw, keywords, state));
  }
  if (wantsExplanation(n) && keywords.length > 0) return done(buildExplanation(resolved, raw, keywords, state));
  if (isDontKnow(n)) {
    if (exercise) return done(buildHint(resolved, raw, keywords, state));
    return done(buildExplanation(resolved, raw, keywords, state));
  }
  if (wantsExplanation(n)) return done(buildExplanation(resolved, raw, keywords, state));
  if (isThanks(n)) return done(buildThanks(resolved));

  if (keywords.length) {
    const passage = findPassage(keywords, resolved, {});
    if (passage) return done(explainPassage(passage, resolved, state));
    return done(noMatch());
  }

  return done(clarify(resolved));
}

