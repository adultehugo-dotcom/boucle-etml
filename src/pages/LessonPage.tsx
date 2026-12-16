import { useEffect, useState, type CSSProperties } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Dumbbell,
  Layers,
  Sparkles,
} from 'lucide-react';
import { BRANCH_MAP, LESSON_MAP, MODULE_MAP, getModuleDuration } from '../data';
import { getModuleProgress } from '../lib/progress';
import { useProgress } from '../context/ProgressContext';
import { cx } from '../lib/utils';
import { EmptyState, InlineText, ProgressBar } from '../components/ui';
import { LessonBlocks } from '../components/LessonBlocks';

export function LessonPage() {
  const { moduleId = '', lessonId = '' } = useParams();
  const { state, toggleLesson } = useProgress();
  const [lastEarned, setLastEarned] = useState(0);

  const module = MODULE_MAP[moduleId];
  const lesson = LESSON_MAP[lessonId];
  const lessonIndex = module ? module.lessons.findIndex((l) => l.id === lessonId) : -1;

  useEffect(() => {
    setLastEarned(0);
  }, [lessonId]);

  if (!module || !lesson || lesson.moduleId !== module.id || lessonIndex < 0) {
    return (
      <EmptyState
        icon={<BookOpen size={26} />}
        title="Cette leçon est introuvable"
        action={
          <Link to="/parcours" className="btn btn-dark">
            Retour au parcours
          </Link>
        }
      >
        La leçon demandée n’existe pas. Choisis un module dans le parcours pour reprendre.
      </EmptyState>
    );
  }

  const branch = BRANCH_MAP[module.branch];
  const style = { '--mcolor': branch.color, '--msoft': branch.soft } as CSSProperties;
  const done = Boolean(state.lessons[lesson.id]);
  const progress = getModuleProgress(module, state);
  const previous = lessonIndex > 0 ? module.lessons[lessonIndex - 1] : null;
  const next = lessonIndex < module.lessons.length - 1 ? module.lessons[lessonIndex + 1] : null;

  const handleToggle = () => {
    const res = toggleLesson(lesson.id);
    setLastEarned(res.added ? res.xpGained : 0);
  };

  return (
    <div className="lesson-page" style={style}>
      <div className="breadcrumb">
        <Link to="/parcours" className="breadcrumb-link">
          <ArrowLeft size={14} /> Parcours
        </Link>
        <span>/</span>
        <Link to={`/parcours/${module.id}`} className="breadcrumb-link">
          {module.code}
        </Link>
        <span>/</span>
        <span className="breadcrumb-current">Leçon {lessonIndex + 1}</span>
      </div>

      <div className="lesson-layout">
        <article className="lesson-main">
          <header className="lesson-head">
            <div className="lesson-head-tags">
              <Link to={`/parcours/${module.id}`} className="branch-chip">
                <i style={{ background: branch.color }} /> {module.code} · {module.title}
              </Link>
              <span className="kind-chip">Leçon {lessonIndex + 1} / {module.lessons.length}</span>
              <span className="kind-chip"><Clock size={13} /> {lesson.duration} min</span>
            </div>
            <h1>{lesson.title}</h1>
            <p className="lesson-summary">{lesson.summary}</p>
          </header>

          <LessonBlocks blocks={lesson.blocks} />

          <section className="takeaways">
            <div className="takeaways-head">
              <span className="takeaways-icon"><Sparkles size={17} /></span>
              <h2>À retenir</h2>
            </div>
            <ul>
              {lesson.takeaways.map((item, i) => (
                <li key={i}>
                  <span className="takeaway-num">{i + 1}</span>
                  <InlineText text={item} />
                </li>
              ))}
            </ul>
          </section>

          <section className={cx('lesson-complete', done && 'is-done')}>
            {done ? (
              <>
                <div className="lesson-complete-main">
                  <span className="lesson-complete-icon"><CheckCircle2 size={26} /></span>
                  <div>
                    <h3>Leçon lue, bien joué !</h3>
                    <p>
                      {lastEarned > 0 ? `+${lastEarned} XP ajoutés à ton objectif du jour. ` : ''}
                      Passe aux exercices pour transformer la théorie en réflexes.
                    </p>
                  </div>
                </div>
                <div className="lesson-complete-actions">
                  <Link
                    to={next ? `/parcours/${module.id}/lecon/${next.id}` : `/parcours/${module.id}?vue=entrainement`}
                    className="btn btn-dark"
                  >
                    {next ? 'Leçon suivante' : 'S’entraîner sur le module'} <ArrowRight size={16} />
                  </Link>
                  <button type="button" className="text-btn" onClick={handleToggle}>
                    Marquer comme non lue
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="lesson-complete-main">
                  <span className="lesson-complete-icon"><BookOpen size={25} /></span>
                  <div>
                    <h3>Tu as fini de lire ?</h3>
                    <p>Marque la leçon comme lue pour gagner 15 XP et avancer dans le module.</p>
                  </div>
                </div>
                <div className="lesson-complete-actions">
                  <button type="button" className="btn btn-dark btn-lg" onClick={handleToggle}>
                    <Check size={17} /> Marquer comme lue
                  </button>
                  <Link
                    to={next ? `/parcours/${module.id}/lecon/${next.id}` : `/parcours/${module.id}?vue=entrainement`}
                    className="btn btn-ghost"
                  >
                    {next ? 'Passer à la suite' : 'Aller aux exercices'}
                  </Link>
                </div>
              </>
            )}
          </section>

          <nav className="lesson-prevnext" aria-label="Navigation entre les leçons">
            {previous ? (
              <Link to={`/parcours/${module.id}/lecon/${previous.id}`} className="prevnext-card">
                <span className="prevnext-label"><ArrowLeft size={14} /> Leçon précédente</span>
                <strong>{previous.title}</strong>
              </Link>
            ) : (
              <Link to={`/parcours/${module.id}`} className="prevnext-card">
                <span className="prevnext-label"><ArrowLeft size={14} /> Retour au module</span>
                <strong>{module.title}</strong>
              </Link>
            )}
            {next ? (
              <Link to={`/parcours/${module.id}/lecon/${next.id}`} className="prevnext-card is-next">
                <span className="prevnext-label">Leçon suivante <ArrowRight size={14} /></span>
                <strong>{next.title}</strong>
              </Link>
            ) : (
              <Link to={`/parcours/${module.id}?vue=entrainement`} className="prevnext-card is-next">
                <span className="prevnext-label">Étape suivante <ArrowRight size={14} /></span>
                <strong>S’entraîner sur {module.code}</strong>
              </Link>
            )}
          </nav>
        </article>

        <aside className="lesson-aside">
          <div className="aside-card">
            <div className="aside-head">
              <span className="eyebrow-mini">Dans ce module</span>
              <strong>{progress.percent} %</strong>
            </div>
            <h3>{module.title}</h3>
            <ProgressBar value={progress.percent} color={branch.color} />
            <nav className="aside-lessons" aria-label="Leçons du module">
              {module.lessons.map((l, i) => {
                const lDone = Boolean(state.lessons[l.id]);
                const current = l.id === lesson.id;
                return (
                  <Link
                    key={l.id}
                    to={`/parcours/${module.id}/lecon/${l.id}`}
                    className={cx('aside-lesson', current && 'is-current', lDone && 'is-done')}
                  >
                    <span className="aside-lesson-num">
                      {lDone ? <Check size={12} strokeWidth={3} /> : String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{l.title}</span>
                  </Link>
                );
              })}
            </nav>
            <div className="aside-meta">
              <span><Clock size={13} /> {getModuleDuration(module)} min de lecture</span>
              <span><Dumbbell size={13} /> {module.exercises.length} exercices</span>
              <span><Layers size={13} /> {module.flashcards.length} cartes</span>
            </div>
            <Link to={`/parcours/${module.id}?vue=entrainement`} className="btn btn-outline btn-block btn-sm">
              <Dumbbell size={15} /> Exercices du module
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
