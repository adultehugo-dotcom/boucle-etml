import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  BarChart3,
  BookOpen,
  CalendarCheck,
  Check,
  Compass,
  Crosshair,
  Flame,
  Footprints,
  Layers,
  Rocket,
  Sparkles,
  Target,
  Trash2,
  TrendingUp,
  X,
} from 'lucide-react';
import { MODULES } from '../data';
import { BRANCH_MAP } from '../data/branches';
import {
  LEVELS,
  getBadges,
  getBranchProgress,
  getLevelInfo,
  getModuleProgress,
  getOverallProgress,
  getStreakInfo,
  getTotalXp,
  getWeekActivity,
  type Badge,
} from '../lib/progress';
import { useProgress } from '../context/ProgressContext';
import { cx, formatDateShort, formatDayShort, parseDayKey } from '../lib/utils';
import { Ring } from '../components/ui';

const BADGE_ICONS: Record<string, typeof Award> = {
  footprints: Footprints,
  target: Target,
  layers: Layers,
  flame: Flame,
  compass: Compass,
  award: Award,
  rocket: Rocket,
  calendar: CalendarCheck,
};

const WEEKDAY_INITIALS = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];

export function ProgressPage() {
  const { state, setGoal, resetProgress } = useProgress();
  const [confirmReset, setConfirmReset] = useState(false);
  const [onlyStarted, setOnlyStarted] = useState(false);

  const overall = getOverallProgress(state);
  const totalXp = getTotalXp(state);
  const level = getLevelInfo(totalXp);
  const { streak, activeToday } = getStreakInfo(state);
  const week = useMemo(() => getWeekActivity(state, 14), [state]);
  const branchProgress = useMemo(() => getBranchProgress(state), [state]);
  const badges = useMemo(() => getBadges(state), [state]);

  const weekMax = Math.max(state.goal, ...week.map((d) => d.xp), 1);
  const weekTotalXp = week.reduce((sum, d) => sum + d.xp, 0);
  const activeDays = week.filter((d) => d.xp > 0).length;
  const nextLevel = level.nextThreshold ? LEVELS[level.index + 1] : null;
  const earnedBadges = badges.filter((b) => b.earned).length;
  const shownModules = onlyStarted ? MODULES.filter((m) => getModuleProgress(m, state).started) : MODULES;

  useEffect(() => {
    if (!confirmReset) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setConfirmReset(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [confirmReset]);

  return (
    <div className="progress-page">
      <header className="page-head">
        <div>
          <span className="eyebrow">Progrès</span>
          <h1 className="page-title">
            Vois le chemin <em>parcouru.</em>
          </h1>
          <p className="page-lead">
            Chaque leçon lue, chaque exercice maîtrisé et chaque carte révisée compte. Ici, tu vois où tu en es, ce qui
            résiste encore et ce que tu as déjà conquis.
          </p>
        </div>
        <div className="level-chip-card">
          <span className="level-chip-badge">{level.index + 1}</span>
          <div>
            <span>Niveau {level.index + 1} · {level.name}</span>
            <strong>{totalXp} XP</strong>
          </div>
        </div>
      </header>

      {/* Vue d'ensemble */}
      <section className="progress-overview">
        <article className="overview-card overview-card-main">
          <Ring value={overall.percent} size={130} stroke={11} color="var(--lime)" track="rgba(255,255,255,.12)">
            <div className="overview-ring-label">
              <strong>{overall.percent}%</strong>
              <span>du parcours</span>
            </div>
          </Ring>
          <div className="overview-main-text">
            <span className="eyebrow eyebrow-light">Vue d’ensemble</span>
            <h2>{overall.modulesStarted} module{overall.modulesStarted > 1 ? 's' : ''} entamé{overall.modulesStarted > 1 ? 's' : ''} sur {MODULES.length}</h2>
            <p>
              {overall.percent === 0
                ? 'Ton parcours commence ici. Ouvre une première leçon : chaque étape compte.'
                : overall.modulesCompleted > 0
                  ? `${overall.modulesCompleted} module${overall.modulesCompleted > 1 ? 's' : ''} terminé${overall.modulesCompleted > 1 ? 's' : ''}. Continue sur ce rythme !`
                  : 'Les fondations se posent. Une leçon, quelques exercices, et la boucle tourne.'}
            </p>
            <div className="overview-level-row">
              <div className="overview-level-head">
                <span>Niveau {level.index + 1} · {level.name}</span>
                <strong>{nextLevel ? `${nextLevel.threshold - totalXp} XP avant « ${nextLevel.name} »` : 'Niveau maximal atteint'}</strong>
              </div>
              <div className="overview-level-bar">
                <span style={{ width: `${level.progress}%` }} />
              </div>
            </div>
          </div>
        </article>

        <div className="overview-stats">
          <article className="stat-tile">
            <span className="stat-tile-icon"><BookOpen size={18} /></span>
            <strong>{overall.lessonsDone}<small> / {overall.lessonsTotal}</small></strong>
            <span>Leçons lues</span>
            <div className="stat-tile-bar"><span style={{ width: `${(overall.lessonsDone / overall.lessonsTotal) * 100}%`, background: 'var(--blue)' }} /></div>
          </article>
          <article className="stat-tile">
            <span className="stat-tile-icon"><Target size={18} /></span>
            <strong>{overall.exercisesMastered}<small> / {overall.exercisesTotal}</small></strong>
            <span>Exercices maîtrisés</span>
            <div className="stat-tile-bar"><span style={{ width: `${(overall.exercisesMastered / overall.exercisesTotal) * 100}%`, background: 'var(--orange)' }} /></div>
          </article>
          <article className="stat-tile">
            <span className="stat-tile-icon"><Layers size={18} /></span>
            <strong>{overall.cardsReviewed}<small> / {overall.cardsTotal}</small></strong>
            <span>Cartes révisées</span>
            <div className="stat-tile-bar"><span style={{ width: `${(overall.cardsReviewed / overall.cardsTotal) * 100}%`, background: 'var(--branch-donnees)' }} /></div>
          </article>
          <article className="stat-tile">
            <span className="stat-tile-icon"><Crosshair size={18} /></span>
            <strong>{overall.accuracy}<small> %</small></strong>
            <span>Précision aux exercices</span>
            <div className="stat-tile-bar"><span style={{ width: `${overall.accuracy}%`, background: 'var(--ink)' }} /></div>
          </article>
        </div>
      </section>

      {/* Activité + sessions */}
      <section className="progress-two-col">
        <article className="panel activity-panel">
          <div className="panel-head">
            <div>
              <span className="eyebrow-mini">14 derniers jours</span>
              <h2>Ton activité</h2>
            </div>
            <div className="activity-head-stats">
              <span><Sparkles size={14} /> {weekTotalXp} XP</span>
              <span><TrendingUp size={14} /> {activeDays}/14 jours actifs</span>
            </div>
          </div>
          <div className="activity-chart" role="img" aria-label={`Activité des 14 derniers jours : ${weekTotalXp} XP au total`}>
            <div className="activity-goal-line" style={{ bottom: `calc(28px + (100% - 28px) * ${state.goal / weekMax})` }}>
              <span>Objectif {state.goal} XP</span>
            </div>
            {week.map((day) => {
              const d = parseDayKey(day.date);
              const isToday = day.date === week[week.length - 1]?.date;
              const heightPct = Math.max(0, Math.min(100, (day.xp / weekMax) * 100));
              return (
                <div className="activity-col" key={day.date}>
                  <div
                    className="activity-bar-zone"
                    title={`${formatDayShort(day.date)} : ${day.xp} XP · ${day.exercises} exos · ${day.lessons} leçons · ${day.cards} cartes`}
                  >
                    {day.xp > 0 && <span className="activity-value">{day.xp}</span>}
                    <span
                      className={cx('activity-bar', isToday && 'is-today', day.xp === 0 && 'is-zero', day.xp >= state.goal && 'is-goal')}
                      style={{ height: `${day.xp === 0 ? 3 : Math.max(6, heightPct)}%` }}
                    />
                  </div>
                  <span className={cx('activity-day', isToday && 'is-today')}>
                    {WEEKDAY_INITIALS[d.getDay()]} {d.getDate()}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="activity-legend">
            <span><i className="lg-today" /> Aujourd’hui</span>
            <span><i className="lg-goal" /> Objectif atteint</span>
            <span className="activity-legend-note">XP gagnés par jour (leçons, exercices, cartes)</span>
          </div>
        </article>

        <article className="panel sessions-panel">
          <div className="panel-head">
            <div>
              <span className="eyebrow-mini">Historique</span>
              <h2>Dernières sessions</h2>
            </div>
            <span className="pill-count">{state.sessions.length}</span>
          </div>
          {state.sessions.length === 0 ? (
            <div className="sessions-empty">
              <BarChart3 size={26} />
              <p>Tes sessions d’entraînement et examens blancs apparaîtront ici avec leur score.</p>
              <Link to="/entrainement" className="btn btn-outline btn-sm">Lancer une session</Link>
            </div>
          ) : (
            <ul className="session-history">
              {state.sessions.slice(0, 6).map((session) => {
                const pct = session.total ? Math.round((session.score / session.total) * 100) : 0;
                return (
                  <li key={session.id}>
                    <span className={cx('session-history-score', pct >= 75 ? 'is-good' : pct >= 50 ? 'is-mid' : 'is-low')}>
                      {session.score}/{session.total}
                    </span>
                    <div className="session-history-main">
                      <strong>{session.title}</strong>
                      <small>{formatDateShort(session.date)} · +{session.xp} XP</small>
                    </div>
                    <span className="session-history-pct">{pct} %</span>
                  </li>
                );
              })}
            </ul>
          )}
          <div className="sessions-foot">
            <Flame size={15} /> Série de {streak} jour{streak > 1 ? 's' : ''} {activeToday ? '· validée aujourd’hui' : '· à relancer aujourd’hui'}
          </div>
        </article>
      </section>

      {/* Domaines + badges */}
      <section className="progress-two-col">
        <article className="panel domains-progress-panel">
          <div className="panel-head">
            <div>
              <span className="eyebrow-mini">Par domaine</span>
              <h2>Maîtrise des 8 domaines</h2>
            </div>
            <Link to="/parcours" className="link-arrow">Voir les modules</Link>
          </div>
          <div className="branch-progress-list">
            {branchProgress.map((bp) => {
              const branch = BRANCH_MAP[bp.id as keyof typeof BRANCH_MAP];
              if (!branch) return null;
              return (
                <Link
                  key={bp.id}
                  to={`/parcours?branch=${bp.id}`}
                  className="branch-progress-row"
                  style={{ '--bcolor': branch.color } as CSSProperties}
                >
                  <span className="branch-progress-dot" style={{ background: branch.color }} />
                  <div className="branch-progress-main">
                    <div className="branch-progress-head">
                      <strong>{branch.name}</strong>
                      <span>{bp.percent} %</span>
                    </div>
                    <div className="branch-progress-bar"><span style={{ width: `${bp.percent}%`, background: branch.color }} /></div>
                    <small>
                      {bp.modulesStarted}/{bp.modulesTotal} modules entamés · {bp.lessonsDone}/{bp.lessonsTotal} leçons · {bp.exercisesMastered}/{bp.exercisesTotal} exos
                    </small>
                  </div>
                </Link>
              );
            })}
          </div>
        </article>

        <article className="panel badges-panel">
          <div className="panel-head">
            <div>
              <span className="eyebrow-mini">Récompenses</span>
              <h2>Badges <span className="panel-head-count">{earnedBadges}/{badges.length}</span></h2>
            </div>
          </div>
          <div className="badge-grid">
            {badges.map((badge) => (
              <BadgeTile key={badge.id} badge={badge} />
            ))}
          </div>
        </article>
      </section>

      {/* Détail par module */}
      <section className="panel modules-progress-panel">
        <div className="panel-head">
          <div>
            <span className="eyebrow-mini">Vue détaillée</span>
            <h2>Module par module</h2>
          </div>
          <label className="switch-row switch-row-inline">
            <input type="checkbox" checked={onlyStarted} onChange={(e) => setOnlyStarted(e.target.checked)} />
            <span className="switch-ui" aria-hidden="true" />
            <span>Seulement les modules commencés</span>
          </label>
        </div>
        {shownModules.length === 0 ? (
          <div className="modules-progress-empty">
            Aucun module commencé pour l’instant. <Link to="/parcours" className="link-arrow">Choisir un premier module</Link>
          </div>
        ) : (
          <div className="modules-progress-table">
            <div className="mp-row mp-head">
              <span>Module</span>
              <span>Leçons</span>
              <span>Exercices</span>
              <span>Cartes</span>
              <span>Progression</span>
              <span />
            </div>
            {shownModules.map((module) => {
              const p = getModuleProgress(module, state);
              const branch = BRANCH_MAP[module.branch];
              return (
                <Link key={module.id} to={`/parcours/${module.id}`} className="mp-row">
                  <span className="mp-module">
                    <i style={{ background: branch.color }} />
                    <span className="mp-code">{module.code}</span>
                    <span className="mp-title">{module.title}</span>
                  </span>
                  <span className="mp-num">{p.lessonsDone}<small>/{p.lessonsTotal}</small></span>
                  <span className="mp-num">{p.exercisesMastered}<small>/{p.exercisesTotal}</small></span>
                  <span className="mp-num">{p.cardsReviewed}<small>/{p.cardsTotal}</small></span>
                  <span className="mp-bar-cell">
                    <span className="mp-bar"><span style={{ width: `${p.percent}%`, background: branch.color }} /></span>
                    <small>{p.percent} %</small>
                  </span>
                  <span className={cx('mp-status', p.completed && 'is-done', p.started && !p.completed && 'is-progress')}>
                    {p.completed ? 'Terminé' : p.started ? 'En cours' : '—'}
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* Objectif + réinitialisation */}
      <section className="panel settings-panel">
        <div className="settings-block">
          <div>
            <span className="eyebrow-mini">Objectif quotidien</span>
            <h3>Choisis ton rythme</h3>
            <p>50 XP correspondent environ à une leçon lue et trois exercices. Reste régulier plutôt que parfait.</p>
          </div>
          <div className="segmented segmented-goal">
            {[30, 50, 80].map((g) => (
              <button
                type="button"
                key={g}
                className={cx('segmented-btn', state.goal === g && 'is-active')}
                onClick={() => setGoal(g)}
              >
                {g} XP
              </button>
            ))}
          </div>
        </div>
        <div className="settings-divider" />
        <div className="settings-block">
          <div>
            <span className="eyebrow-mini">Données locales</span>
            <h3>Repartir de zéro</h3>
            <p>Ta progression est stockée uniquement dans ce navigateur. La réinitialisation efface leçons, exercices, cartes, XP et badges.</p>
          </div>
          <button type="button" className="btn btn-danger-outline" onClick={() => setConfirmReset(true)}>
            <Trash2 size={16} /> Réinitialiser ma progression
          </button>
        </div>
      </section>

      {confirmReset && (
        <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setConfirmReset(false); }}>
          <div className="modal-card" role="dialog" aria-modal="true" aria-label="Confirmer la réinitialisation">
            <button type="button" className="modal-close" onClick={() => setConfirmReset(false)} aria-label="Fermer">
              <X size={18} />
            </button>
            <span className="modal-icon"><Trash2 size={22} /></span>
            <h3>Tout réinitialiser ?</h3>
            <p>
              Toutes tes leçons lues, tes exercices maîtrisés, tes cartes, ton XP et tes badges seront effacés. Cette
              action est définitive.
            </p>
            <div className="modal-actions">
              <button type="button" className="btn btn-outline" autoFocus onClick={() => setConfirmReset(false)}>
                Annuler
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => {
                  resetProgress();
                  setConfirmReset(false);
                }}
              >
                <Trash2 size={16} /> Oui, tout effacer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function BadgeTile({ badge }: { badge: Badge }) {
  const Icon = BADGE_ICONS[badge.icon] ?? Award;
  return (
    <div className={cx('badge-tile', badge.earned && 'is-earned')}>
      <span className="badge-icon">
        {badge.earned ? <Icon size={19} /> : <span className="badge-lock">·</span>}
      </span>
      <div className="badge-text">
        <strong>{badge.name}</strong>
        <p>{badge.description}</p>
        <div className="badge-progress">
          {badge.earned ? (
            <span className="badge-earned"><Check size={12} /> Débloqué</span>
          ) : (
            <>
              <span className="badge-bar"><span style={{ width: `${Math.round((badge.current / badge.target) * 100)}%` }} /></span>
              <small>{badge.current}/{badge.target}</small>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
