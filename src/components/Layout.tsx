import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import {
  BarChart3,
  CalendarDays,
  Dumbbell,
  Flame,
  FlaskConical,
  GraduationCap,
  Home,
  Layers,
  Map,
  Search,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { LESSON_MAP, MODULE_MAP } from '../data';
import { useProgress } from '../context/ProgressContext';
import { useTeacher } from '../context/TeacherContext';
import { getLevelInfo, getStreakInfo, getTodayActivity, getTotalXp } from '../lib/progress';
import { cx, dayKey, formatDayLong } from '../lib/utils';
import { CommandPalette } from './CommandPalette';
import { TeacherPanel } from './TeacherPanel';
import { Ring } from './ui';

interface NavItem {
  to: string;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
  code: string;
  match: (pathname: string) => boolean;
}

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Accueil', shortLabel: 'Accueil', icon: Home, code: '01', match: (p) => p === '/' },
  { to: '/parcours', label: 'Parcours', shortLabel: 'Parcours', icon: Map, code: '02', match: (p) => p.startsWith('/parcours') },
  {
    to: '/entrainement',
    label: "S'entraîner",
    shortLabel: 'Exos',
    icon: Dumbbell,
    code: '03',
    match: (p) => p.startsWith('/entrainement') || p.startsWith('/session'),
  },
  { to: '/atelier', label: 'Atelier', shortLabel: 'Atelier', icon: FlaskConical, code: '04', match: (p) => p.startsWith('/atelier') },
  { to: '/revisions', label: 'Révisions', shortLabel: 'Réviser', icon: Layers, code: '05', match: (p) => p.startsWith('/revisions') },
  { to: '/progres', label: 'Progrès', shortLabel: 'Progrès', icon: BarChart3, code: '06', match: (p) => p.startsWith('/progres') },
];

function getPageTitle(pathname: string): string {
  const parts = pathname.split('/').filter(Boolean);
  if (parts[0] === 'parcours' && parts[1]) {
    const mod = MODULE_MAP[parts[1]];
    if (mod) {
      if (parts[2] === 'lecon' && parts[3]) {
        const lesson = LESSON_MAP[parts[3]];
        if (lesson) return `${lesson.title} · ${mod.code} — Boucle`;
      }
      return `${mod.code} · ${mod.title} — Boucle`;
    }
  }
  if (pathname.startsWith('/parcours')) return 'Parcours — Boucle';
  if (pathname.startsWith('/session')) return 'Session — Boucle';
  const match = NAV_ITEMS.find((item) => item.match(pathname));
  if (!match) return 'Boucle — Réviser l’informatique de développement';
  return `${match.label} — Boucle`;
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className={cx('brand', compact && 'is-compact')} aria-label="Boucle — Accueil">
      <span className="logo-mark" aria-hidden="true">
        <svg viewBox="0 0 36 36" width="36" height="36">
          <rect width="36" height="36" rx="11" fill="#C9F26B" />
          <path
            d="M10.5 19.6a7.6 7.6 0 1 1 2.2 5.2"
            fill="none"
            stroke="#13201A"
            strokeWidth="2.9"
            strokeLinecap="round"
          />
          <path
            d="M10.5 14.6v5.3h5.3"
            fill="none"
            stroke="#13201A"
            strokeWidth="2.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="24.6" cy="12.4" r="2.1" fill="#EE5A2A" />
        </svg>
      </span>
      <span className="brand-text">
        <span className="brand-name">
          boucle<span className="brand-dot">.</span>
        </span>
        {!compact && <span className="brand-sub">Atelier ETML · Développement</span>}
      </span>
    </Link>
  );
}

export function Layout() {
  const location = useLocation();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { state } = useProgress();
  const teacher = useTeacher();

  const today = dayKey();
  const todayActivity = getTodayActivity(state, today);
  const { streak } = getStreakInfo(state);
  const totalXp = getTotalXp(state);
  const level = getLevelInfo(totalXp);
  const goalPct = Math.min(100, Math.round((todayActivity.xp / state.goal) * 100));
  const goalReached = todayActivity.xp >= state.goal;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.title = getPageTitle(location.pathname);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const focusMain = () => {
    const main = document.getElementById('contenu');
    main?.focus();
    main?.scrollIntoView({ block: 'start' });
  };

  return (
    <div className="app-shell">
      <button type="button" className="skip-link" onClick={focusMain}>
        Aller au contenu
      </button>
      <aside className="sidebar">
        <div className="sidebar-top">
          <Logo />
          <nav className="side-nav" aria-label="Navigation principale">
            {NAV_ITEMS.map((item) => {
              const active = item.match(location.pathname);
              const Icon = item.icon;
              return (
                <Link key={item.to} to={item.to} className={cx('side-link', active && 'is-active')} aria-current={active ? 'page' : undefined}>
                  <span className="side-link-icon">
                    <Icon size={18} strokeWidth={2.1} />
                  </span>
                  <span className="side-link-label">{item.label}</span>
                  <span className="side-link-code">{item.code}</span>
                </Link>
              );
            })}
            <button
              type="button"
              className={cx('side-link', 'side-link-teacher', teacher.open && 'is-active')}
              onClick={teacher.togglePanel}
              aria-haspopup="dialog"
              aria-expanded={teacher.open}
              aria-controls="teacher-panel"
            >
              <span className="side-link-icon">
                <GraduationCap size={18} strokeWidth={2.1} />
              </span>
              <span className="side-link-label">Prof IA</span>
              <span className="side-link-code">IA</span>
            </button>
          </nav>
        </div>

        <div className="sidebar-bottom">
          <div className={cx('goal-card', goalReached && 'is-reached')}>
            <div className="goal-card-top">
              <span>Objectif du jour</span>
              <Sparkles size={15} />
            </div>
            <div className="goal-card-main">
              <Ring value={goalPct} size={60} stroke={6} color={goalReached ? '#C9F26B' : '#EE5A2A'} track="rgba(255,255,255,.13)">
                <span className="goal-ring-text">
                  {todayActivity.xp}
                  <small>/{state.goal}</small>
                </span>
              </Ring>
              <div className="goal-card-text">
                <strong>{goalReached ? 'Objectif atteint' : `${state.goal - todayActivity.xp} XP restants`}</strong>
                <span>
                  <Flame size={13} /> Série de {streak} jour{streak > 1 ? 's' : ''}
                </span>
              </div>
            </div>
          </div>
          <Link to="/progres" className="side-level">
            <span className="side-avatar">{level.name.charAt(0)}</span>
            <span className="side-level-text">
              <strong>Niveau {level.index + 1} · {level.name}</strong>
              <small>{totalXp} XP au total</small>
            </span>
          </Link>
        </div>
      </aside>

      <div className="app-main">
        <header className="topbar">
          <div className="topbar-date">
            <CalendarDays size={16} />
            <span>{formatDayLong(today)}</span>
          </div>
          <div className="topbar-actions">
            <button
              type="button"
              className={cx('teacher-trigger', teacher.open && 'is-active')}
              onClick={teacher.togglePanel}
              aria-haspopup="dialog"
              aria-expanded={teacher.open}
              aria-controls="teacher-panel"
            >
              <GraduationCap size={16} />
              <span className="teacher-trigger-label">Prof IA</span>
              <span className="teacher-dot is-online" aria-hidden="true" />
            </button>
            <button type="button" className="search-trigger" aria-haspopup="dialog" aria-expanded={paletteOpen} onClick={() => setPaletteOpen(true)}>
              <Search size={16} />
              <span>Rechercher un cours, un exercice…</span>
              <kbd className="kbd">Ctrl K</kbd>
            </button>
            <span className="stat-chip" title="Série de révision">
              <Flame size={15} /> {streak} j
            </span>
            <span className="stat-chip stat-chip-xp" title="Points d'expérience">
              <Sparkles size={15} /> {totalXp} XP
            </span>
            <Link to="/progres" className="topbar-avatar" aria-label="Voir mes progrès">
              {level.index + 1}
            </Link>
          </div>
        </header>

        <header className="mobile-top">
          <Logo compact />
          <div className="mobile-top-actions">
            <span className="stat-chip">
              <Flame size={15} /> {streak} j
            </span>
            <span className="stat-chip stat-chip-xp">
              <Sparkles size={15} /> {totalXp} XP
            </span>
            <button
              type="button"
              className="mobile-search-btn mobile-teacher-btn"
              aria-haspopup="dialog"
              aria-expanded={teacher.open}
              aria-controls="teacher-panel"
              onClick={teacher.togglePanel}
              aria-label="Ouvrir Prof IA"
            >
              <GraduationCap size={19} />
            </button>
            <button type="button" className="mobile-search-btn" aria-haspopup="dialog" aria-expanded={paletteOpen} onClick={() => setPaletteOpen(true)} aria-label="Rechercher">
              <Search size={19} />
            </button>
          </div>
        </header>

        <main className="page" id="contenu" tabIndex={-1}>
          <Outlet />
        </main>

        <nav className="mobile-nav" aria-label="Navigation mobile">
          {NAV_ITEMS.map((item) => {
            const active = item.match(location.pathname);
            const Icon = item.icon;
            return (
              <Link key={item.to} to={item.to} className={cx('mobile-link', active && 'is-active')} aria-current={active ? 'page' : undefined}>
                <Icon size={20} strokeWidth={active ? 2.4 : 1.9} />
                <span>{item.shortLabel}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <TeacherPanel />
    </div>
  );
}
