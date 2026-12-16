import { useEffect, useState, type ReactNode } from 'react';
import { ArrowRight, Check, Eye, RotateCcw, Sparkles } from 'lucide-react';
import type { Flashcard } from '../data/types';
import { CARD_MAP, MODULE_MAP } from '../data';
import { useProgress } from '../context/ProgressContext';
import { scheduleCard, type CardQuality } from '../lib/progress';
import { cx, dayKey, seededShuffle } from '../lib/utils';
import { InlineText, ProgressBar } from './ui';

interface FlashcardRunnerProps {
  cards: Flashcard[];
  allowReplay?: boolean;
  emptyState?: ReactNode;
  onFinished?: () => void;
  shuffleSeed?: string;
}

const QUALITY_META: Array<{ quality: CardQuality; label: string; key: string; className: string }> = [
  { quality: 'again', label: 'À revoir', key: '1', className: 'rate-again' },
  { quality: 'hard', label: 'Difficile', key: '2', className: 'rate-hard' },
  { quality: 'good', label: 'Correct', key: '3', className: 'rate-good' },
  { quality: 'easy', label: 'Facile', key: '4', className: 'rate-easy' },
];

function intervalHint(intervalDays: number): string {
  if (intervalDays <= 0) return "Aujourd'hui";
  if (intervalDays === 1) return 'Dans 1 jour';
  return `Dans ${intervalDays} jours`;
}

function shuffledIds(ids: string[], nonce: number, seedPrefix: string): string[] {
  return seededShuffle(ids, `${seedPrefix}-${ids.join(',')}-${dayKey()}-${nonce}`);
}

export function FlashcardRunner({ cards, allowReplay = false, emptyState, onFinished, shuffleSeed = '' }: FlashcardRunnerProps) {
  const { state, reviewCard } = useProgress();
  // Le paquet est figé au montage : les cartes notées pendant la session ne disparaissent pas en cours de route.
  const [deckIds] = useState<string[]>(() => cards.map((c) => c.id));
  const [nonce, setNonce] = useState(0);
  const [orderedIds, setOrderedIds] = useState<string[]>(() => shuffledIds(deckIds, 0, `cards-${shuffleSeed}`));
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);
  const [counts, setCounts] = useState<Record<CardQuality, number>>({ again: 0, hard: 0, good: 0, easy: 0 });
  const [xpEarned, setXpEarned] = useState(0);

  const total = orderedIds.length;
  const currentId = orderedIds[index];
  const card = currentId ? CARD_MAP[currentId] : undefined;
  const cardStat = card ? state.cards[card.id] : undefined;
  const currentLevel = cardStat?.level ?? 0;

  useEffect(() => {
    if (finished) onFinished?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished]);

  const rate = (quality: CardQuality) => {
    if (!card || !revealed || finished) return;
    const res = reviewCard(card.id, quality);
    setCounts((prev) => ({ ...prev, [quality]: prev[quality] + 1 }));
    setXpEarned((x) => x + res.xpGained);
    if (index + 1 >= total) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setRevealed(false);
    }
  };

  const replay = () => {
    const nextNonce = nonce + 1;
    setNonce(nextNonce);
    setOrderedIds(shuffledIds(deckIds, nextNonce, `cards-${shuffleSeed}`));
    setIndex(0);
    setRevealed(false);
    setFinished(false);
    setCounts({ again: 0, hard: 0, good: 0, easy: 0 });
    setXpEarned(0);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (finished) return;
      if (!revealed && (event.code === 'Space' || event.key === 'Enter')) {
        if (target?.tagName === 'BUTTON' || target?.tagName === 'A' || target?.getAttribute('role') === 'button') return;
        event.preventDefault();
        setRevealed(true);
      } else if (revealed && ['1', '2', '3', '4'].includes(event.key)) {
        event.preventDefault();
        const found = QUALITY_META.find((q) => q.key === event.key);
        if (found) rate(found.quality);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (total === 0) {
    return <>{emptyState}</>;
  }

  if (finished) {
    const totalRated = counts.again + counts.hard + counts.good + counts.easy;
    return (
      <div className="flash-done">
        <div className="flash-done-icon">
          <Check size={30} />
        </div>
        <span className="eyebrow">Paquet terminé</span>
        <h3>{totalRated} carte{totalRated > 1 ? 's' : ''} révisée{totalRated > 1 ? 's' : ''}</h3>
        <p>Les cartes reviennent automatiquement au bon moment. Les cartes « À revoir » restent dans la file d’aujourd’hui.</p>
        <div className="flash-done-stats">
          <div className="flash-done-stat is-again">
            <strong>{counts.again}</strong>
            <span>À revoir</span>
          </div>
          <div className="flash-done-stat">
            <strong>{counts.hard}</strong>
            <span>Difficile</span>
          </div>
          <div className="flash-done-stat is-good">
            <strong>{counts.good}</strong>
            <span>Correct</span>
          </div>
          <div className="flash-done-stat is-easy">
            <strong>{counts.easy}</strong>
            <span>Facile</span>
          </div>
        </div>
        {xpEarned > 0 && (
          <div className="flash-done-xp">
            <Sparkles size={15} /> +{xpEarned} XP gagnés
          </div>
        )}
        {allowReplay && (
          <button type="button" className="btn btn-dark" onClick={replay}>
            <RotateCcw size={16} /> Rejouer ce paquet
          </button>
        )}
      </div>
    );
  }

  const mod = card ? MODULE_MAP[card.moduleId] : undefined;
  const pct = total ? (index / total) * 100 : 0;

  return (
    <div className="flash-runner">
      <div className="flash-top">
        <div className="flash-progress-info">
          <span className="mono-label">
            Carte {index + 1} / {total}
          </span>
          {mod && (
            <span className="flash-module-tag">
              <i /> {mod.code} · {mod.title}
            </span>
          )}
        </div>
        <ProgressBar value={pct} height={6} color="var(--orange)" />
      </div>

      <div className={cx('flashcard', revealed && 'is-revealed')}>
        <div className="flashcard-side-label">
          <span>Question</span>
          {cardStat && cardStat.reps > 0 && <span className="flash-level">Niveau {cardStat.level + 1}/6</span>}
        </div>
        <div className="flashcard-front">
          <InlineText text={card?.front ?? ''} />
        </div>
        {revealed ? (
          <>
            <div className="flashcard-divider">
              <span>Réponse</span>
            </div>
            <div className="flashcard-back">
              <InlineText text={card?.back ?? ''} />
            </div>
          </>
        ) : (
          <div className="flashcard-hidden">
            <button type="button" className="btn btn-dark btn-lg" onClick={() => setRevealed(true)}>
              <Eye size={17} /> Afficher la réponse
            </button>
            <span className="flash-key-hint">ou appuie sur Espace</span>
          </div>
        )}
      </div>

      {revealed && (
        <div className="rate-row">
          <div className="rate-label">Tu connaissais ? Choisis pour planifier la suite :</div>
          <div className="rate-buttons">
            {QUALITY_META.map((q) => {
              const sched = scheduleCard(currentLevel, q.quality);
              return (
                <button
                  type="button"
                  key={q.quality}
                  className={cx('rate-btn', q.className)}
                  onClick={() => rate(q.quality)}
                  title={`Raccourci : ${q.key}`}
                >
                  <span className="rate-btn-label">
                    <kbd>{q.key}</kbd> {q.label}
                  </span>
                  <span className="rate-btn-hint">{intervalHint(sched.intervalDays)}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {!revealed && (
        <div className="flash-foot-hint">
          <ArrowRight size={14} /> Prends quelques secondes pour te souvenir avant de révéler.
        </div>
      )}
    </div>
  );
}
