import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Code2,
  Database,
  Dumbbell,
  FileText,
  FlaskConical,
  Home,
  Layers,
  Map,
  Search,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { ALL_EXERCISES, ALL_LESSONS, EXERCISE_TYPE_LABEL, MODULES, MODULE_MAP } from '../data';
import { BRANCH_MAP, YEAR_LABEL } from '../data/branches';
import { cx, normalizeText } from '../lib/utils';
import { Kbd } from './ui';

interface PaletteItem {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  to: string;
  icon: LucideIcon;
  haystack: string;
  rank: number;
}

const STATIC_ITEMS: Array<{ group: string; title: string; subtitle: string; to: string; icon: LucideIcon }> = [
  { group: 'Aller à', title: 'Accueil', subtitle: 'Tableau de bord et objectif du jour', to: '/', icon: Home },
  { group: 'Aller à', title: 'Parcours', subtitle: 'Tous les modules par année et par domaine', to: '/parcours', icon: Map },
  { group: 'Aller à', title: "S'entraîner", subtitle: 'Sessions, examen blanc et banque d’exercices', to: '/entrainement', icon: Dumbbell },
  { group: 'Aller à', title: 'Atelier', subtitle: 'Bac à sable JS, labo SQL et algorithmes', to: '/atelier', icon: FlaskConical },
  { group: 'Aller à', title: 'Révisions', subtitle: 'Cartes mémoire et erreurs à corriger', to: '/revisions', icon: Layers },
  { group: 'Aller à', title: 'Progrès', subtitle: 'Statistiques, badges et activité', to: '/progres', icon: BarChart3 },
  { group: 'Labos', title: 'Bac à sable JavaScript', subtitle: 'Écrire et exécuter du code librement', to: '/atelier?lab=js', icon: Code2 },
  { group: 'Labos', title: 'Labo SQL', subtitle: 'Interroger une base SQLite de démonstration', to: '/atelier?lab=sql', icon: Database },
  { group: 'Labos', title: 'Labo algorithmes', subtitle: 'Tri à bulles, insertion et recherche dichotomique', to: '/atelier?lab=algo', icon: Workflow },
];

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);

  const allItems = useMemo<PaletteItem[]>(() => {
    const items: PaletteItem[] = STATIC_ITEMS.map((item, i) => ({
      ...item,
      id: `static-${i}`,
      haystack: normalizeText(`${item.title} ${item.subtitle} ${item.group}`),
      rank: 0,
    }));
    for (const m of MODULES) {
      const branch = BRANCH_MAP[m.branch];
      items.push({
        id: `module-${m.id}`,
        group: 'Modules',
        title: `${m.code} · ${m.title}`,
        subtitle: `${branch.short} · ${YEAR_LABEL[m.year]}`,
        to: `/parcours/${m.id}`,
        icon: Map,
        haystack: normalizeText(`${m.code} ${m.title} ${m.tagline} ${m.description} ${branch.name} ${m.id}`),
        rank: 1,
      });
    }
    for (const l of ALL_LESSONS) {
      const m = MODULE_MAP[l.moduleId];
      items.push({
        id: `lesson-${l.id}`,
        group: 'Leçons',
        title: l.title,
        subtitle: `Leçon · ${m.code} ${m.title}`,
        to: `/parcours/${m.id}/lecon/${l.id}`,
        icon: FileText,
        haystack: normalizeText(`${l.title} ${l.summary} ${m.code} ${m.title}`),
        rank: 2,
      });
    }
    for (const e of ALL_EXERCISES) {
      const m = MODULE_MAP[e.moduleId];
      items.push({
        id: `exo-${e.id}`,
        group: 'Exercices',
        title: e.title,
        subtitle: `${EXERCISE_TYPE_LABEL[e.type]} · ${m.code}`,
        to: `/parcours/${m.id}?vue=entrainement&exo=${e.id}`,
        icon: Dumbbell,
        haystack: normalizeText(`${e.title} ${e.prompt} ${e.tags?.join(' ') ?? ''} ${EXERCISE_TYPE_LABEL[e.type]} ${m.code} ${m.title}`),
        rank: 3,
      });
    }
    return items;
  }, []);

  const results = useMemo(() => {
    const q = normalizeText(query.trim());
    if (!q) {
      return allItems.filter((item) => item.rank === 0 || ['m319', 'm293', 'm164', 'm320'].some((id) => item.id === `module-${id}`));
    }
    const words = q.split(/\s+/).filter(Boolean);
    const matches = allItems
      .map((item) => {
        if (!words.every((w) => item.haystack.includes(w))) return null;
        const titleNorm = normalizeText(item.title);
        const score = titleNorm.startsWith(words[0]) ? 0 : titleNorm.includes(words[0]) ? 1 : 2;
        return { item, score };
      })
      .filter((x): x is { item: PaletteItem; score: number } => x !== null)
      .sort((a, b) => a.score - b.score || a.item.rank - b.item.rank);
    return matches.slice(0, 16).map((m) => m.item);
  }, [allItems, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActive(0);
      const t = window.setTimeout(() => inputRef.current?.focus(), 30);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const el = listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [active, open]);

  if (!open) return null;

  const go = (item: PaletteItem) => {
    navigate(item.to);
    onClose();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (results[active]) go(results[active]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    }
  };

  const groups: Array<{ name: string; items: Array<{ item: PaletteItem; index: number }> }> = [];
  results.forEach((item, index) => {
    let group = groups.find((g) => g.name === item.group);
    if (!group) {
      group = { name: item.group, items: [] };
      groups.push(group);
    }
    group.items.push({ item, index });
  });

  return (
    <div
      className="palette-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="palette" role="dialog" aria-modal="true" aria-label="Recherche globale" onKeyDown={handleKeyDown}>
        <div className="palette-input-row">
          <Search size={19} aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Rechercher un module, une leçon, un exercice…"
            aria-label="Rechercher"
            autoComplete="off"
            spellCheck={false}
          />
          <Kbd>Échap</Kbd>
        </div>
        <div className="palette-results" ref={listRef} role="listbox">
          {results.length === 0 ? (
            <div className="palette-empty">
              Aucun résultat pour « {query} ». Essaie un numéro de module (319), un thème (SQL, Docker) ou un mot-clé.
            </div>
          ) : (
            groups.map((group) => (
              <div className="palette-group" key={group.name}>
                <div className="palette-group-label">{group.name}</div>
                {group.items.map(({ item, index }) => {
                  const Icon = item.icon;
                  return (
                    <button
                      type="button"
                      key={item.id}
                      data-index={index}
                      role="option"
                      aria-selected={index === active}
                      className={cx('palette-item', index === active && 'is-active')}
                      onMouseEnter={() => setActive(index)}
                      onClick={() => go(item)}
                    >
                      <span className="palette-item-icon">
                        <Icon size={17} />
                      </span>
                      <span className="palette-item-text">
                        <strong>{item.title}</strong>
                        <small>{item.subtitle}</small>
                      </span>
                      <ArrowRight size={15} className="palette-item-arrow" />
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>
        <div className="palette-foot">
          <span><Kbd>↑</Kbd> <Kbd>↓</Kbd> naviguer</span>
          <span><Kbd>Entrée</Kbd> ouvrir</span>
          <span><Kbd>Échap</Kbd> fermer</span>
        </div>
      </div>
    </div>
  );
}
