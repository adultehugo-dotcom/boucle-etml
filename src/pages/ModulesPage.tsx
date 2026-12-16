import { useMemo, type CSSProperties } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Dumbbell, Layers, Search, SlidersHorizontal, X } from 'lucide-react';
import { BRANCHES, BRANCH_MAP, KIND_LABEL, MODULES, YEAR_LABEL } from '../data';
import type { LearningModule } from '../data/types';
import { getModuleProgress } from '../lib/progress';
import { useProgress } from '../context/ProgressContext';
import { cx, normalizeText } from '../lib/utils';
import { EmptyState, ProgressBar } from '../components/ui';

const YEAR_TABS: Array<{ value: string; label: string }> = [
  { value: 'all', label: 'Toutes' },
  { value: '1', label: '1re année' },
  { value: '2', label: '2e année' },
  { value: '3', label: '3e année' },
  { value: '4', label: '4e année' },
  { value: 'cie', label: 'CIE & options' },
  { value: 'general', label: 'Générales' },
];

function matchesYear(module: LearningModule, year: string): boolean {
  if (year === 'all') return true;
  if (year === 'cie') return module.kind === 'cie' || module.kind === 'option';
  if (year === 'general') return module.kind === 'general';
  return module.year === Number(year);
}

export function ModuleCard({ module }: { module: LearningModule }) {
  const { state } = useProgress();
  const progress = getModuleProgress(module, state);
  const branch = BRANCH_MAP[module.branch];
  const style = { '--mcolor': branch.color, '--msoft': branch.soft } as CSSProperties;
  const status = progress.completed ? 'Terminé' : progress.started ? 'En cours' : 'À découvrir';
  const showStartBadge = module.id === 'm319' && !progress.started;

  return (
    <Link to={`/parcours/${module.id}`} className={cx('module-card', progress.completed && 'is-complete')} style={style}>
      <div className="module-card-top">
        <span className="branch-chip">
          <i style={{ background: branch.color }} />
          {branch.short}
        </span>
        <span className="module-card-code">{module.code}</span>
      </div>
      <div className="module-card-body">
        {showStartBadge && <span className="start-badge">Point de départ conseillé</span>}
        <span className="module-kind">{KIND_LABEL[module.kind]} · {YEAR_LABEL[module.year]}</span>
        <h3>{module.title}</h3>
        <p className="module-tagline">{module.tagline}</p>
      </div>
      <div className="module-card-meta">
        <span><BookOpen size={14} /> {module.lessons.length} leçon{module.lessons.length > 1 ? 's' : ''}</span>
        <span><Dumbbell size={14} /> {module.exercises.length} exos</span>
        <span><Layers size={14} /> {module.flashcards.length} cartes</span>
        {module.periods && <span><Clock size={14} /> {module.periods}</span>}
      </div>
      <div className="module-card-progress">
        <div className="module-progress-head">
          <span className={cx('status-dot-label', progress.completed && 'is-done', progress.started && !progress.completed && 'is-progress')}>
            <i /> {status}
          </span>
          <strong>{progress.percent} %</strong>
        </div>
        <ProgressBar value={progress.percent} color={branch.color} height={6} />
      </div>
      <div className="module-card-foot">
        <span>Ouvrir le module</span>
        <span className="module-card-arrow"><ArrowRight size={16} /></span>
      </div>
    </Link>
  );
}

export function ModulesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const year = searchParams.get('year') ?? 'all';
  const branch = searchParams.get('branch') ?? 'all';
  const query = searchParams.get('q') ?? '';

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all') next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const q = normalizeText(query.trim());
    return MODULES.filter((module) => {
      if (!matchesYear(module, year)) return false;
      if (branch !== 'all' && module.branch !== branch) return false;
      if (q) {
        const b = BRANCH_MAP[module.branch];
        const haystack = normalizeText(
          `${module.code} ${module.title} ${module.tagline} ${module.description} ${b.name} ${module.lessons.map((l) => l.title).join(' ')}`,
        );
        if (!q.split(/\s+/).every((word) => haystack.includes(word))) return false;
      }
      return true;
    });
  }, [branch, query, year]);

  const groupedByYear = useMemo(() => {
    const years = [1, 2, 3, 4];
    return years
      .map((y) => ({ year: y, modules: filtered.filter((m) => m.year === y) }))
      .filter((g) => g.modules.length > 0);
  }, [filtered]);

  const lessonsCount = filtered.reduce((sum, m) => sum + m.lessons.length, 0);
  const exercisesCount = filtered.reduce((sum, m) => sum + m.exercises.length, 0);
  const hasFilters = year !== 'all' || branch !== 'all' || query.trim() !== '';

  const reset = () => setSearchParams({}, { replace: true });
  const singleYear = ['1', '2', '3', '4'].includes(year) && branch === 'all' && !query.trim();

  return (
    <div className="modules-page">
      <header className="page-head">
        <div>
          <span className="eyebrow">Parcours</span>
          <h1 className="page-title">
            Tous tes modules, <em>un seul cap.</em>
          </h1>
          <p className="page-lead">
            Les 24 modules école, les modules CIE, les options et les branches générales du cursus d’informaticien·ne en
            développement. Chaque module contient ses fiches, ses exercices et ses cartes.
          </p>
        </div>
        <div className="page-head-note">
          <span className="note-pin" />
          <strong>Plan de formation SEFRI 2020</strong>
          <span>+ modules CIE vaudois. Adaptable à tes cours et à ton entreprise formatrice.</span>
        </div>
      </header>

      <div className="filter-panel">
        <div className="filter-search">
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setParam('q', e.target.value)}
            placeholder="Chercher un module, un thème (SQL, Docker, Git…)"
            aria-label="Rechercher un module"
          />
          {query && (
            <button type="button" className="input-clear" onClick={() => setParam('q', '')} aria-label="Effacer la recherche">
              <X size={15} />
            </button>
          )}
        </div>
        <div className="filter-row">
          <span className="filter-label">Année</span>
          <div className="pill-row" role="group" aria-label="Filtrer par année">
            {YEAR_TABS.map((tab) => (
              <button
                type="button"
                key={tab.value}
                className={cx('pill', year === tab.value && 'is-active')}
                onClick={() => setParam('year', tab.value)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        <div className="filter-row">
          <span className="filter-label">Domaine</span>
          <div className="pill-row" role="group" aria-label="Filtrer par domaine">
            <button type="button" className={cx('pill', branch === 'all' && 'is-active')} onClick={() => setParam('branch', 'all')}>
              Tous
            </button>
            {BRANCHES.map((b) => (
              <button
                type="button"
                key={b.id}
                className={cx('pill pill-branch', branch === b.id && 'is-active')}
                onClick={() => setParam('branch', b.id)}
                style={{ '--bcolor': b.color } as CSSProperties}
              >
                <i style={{ background: b.color }} />
                {b.short}
              </button>
            ))}
          </div>
        </div>
        <div className="filter-foot">
          <span className="filter-count">
            <SlidersHorizontal size={14} /> {filtered.length} module{filtered.length > 1 ? 's' : ''} · {lessonsCount} leçon{lessonsCount > 1 ? 's' : ''} · {exercisesCount} exercice{exercisesCount > 1 ? 's' : ''}
          </span>
          {hasFilters && (
            <button type="button" className="text-btn" onClick={reset}>
              <X size={14} /> Réinitialiser les filtres
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Search size={24} />}
          title="Aucun module ne correspond à ces filtres"
          action={
            <button type="button" className="btn btn-dark" onClick={reset}>
              Voir tous les modules
            </button>
          }
        >
          Essaie un autre mot-clé ou retire un filtre. Tu peux aussi chercher « 319 », « SQL », « Docker » ou « agile ».
        </EmptyState>
      ) : singleYear ? (
        <div className="module-grid">
          {filtered.map((module) => (
            <ModuleCard key={module.id} module={module} />
          ))}
        </div>
      ) : (
        groupedByYear.map((group) => (
          <section className="year-section" key={group.year}>
            <div className="year-section-head">
              <h2>
                <span className="year-section-num">0{group.year}</span> {YEAR_LABEL[group.year]}
              </h2>
              <span>{group.modules.length} module{group.modules.length > 1 ? 's' : ''}</span>
            </div>
            <div className="module-grid">
              {group.modules.map((module) => (
                <ModuleCard key={module.id} module={module} />
              ))}
            </div>
          </section>
        ))
      )}

      <section className="program-note">
        <div className="program-note-col">
          <span className="program-note-num">24</span>
          <div>
            <strong>Modules école</strong>
            <p>8 en 1re et 2e année, 4 en 3e et 4e. Chaque module dure 40 périodes et se termine par une évaluation.</p>
          </div>
        </div>
        <div className="program-note-col">
          <span className="program-note-num">5</span>
          <div>
            <strong>Modules CIE</strong>
            <p>Les cours interentreprises complètent la pratique : poste de travail, bases de données, front-end, back-end et mobile.</p>
          </div>
        </div>
        <div className="program-note-col">
          <span className="program-note-num">5</span>
          <div>
            <strong>Options & branches générales</strong>
            <p>Data visualisation, machine learning, maths, anglais technique et culture générale pour compléter le profil.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
