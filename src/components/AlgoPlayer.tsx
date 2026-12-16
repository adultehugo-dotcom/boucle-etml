import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import type { AlgoStep } from '../lib/algoSteps';
import { cx } from '../lib/utils';

interface AlgoPlayerProps {
  steps: AlgoStep[];
  hideSwaps?: boolean;
  compact?: boolean;
}

export function AlgoPlayer({ steps, hideSwaps = false, compact = false }: AlgoPlayerProps) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(700);

  useEffect(() => {
    setIndex(0);
    setPlaying(false);
  }, [steps]);

  useEffect(() => {
    if (!playing) return;
    if (index >= steps.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setIndex((i) => Math.min(i + 1, steps.length - 1));
    }, speed);
    return () => window.clearTimeout(timer);
  }, [playing, index, speed, steps.length]);

  const step = steps[Math.min(index, steps.length - 1)] ?? {
    array: [],
    compare: [],
    swapped: [],
    sorted: [],
    message: '',
    comparisons: 0,
    swaps: 0,
  };
  const max = Math.max(...step.array, 1);
  const isFirst = index === 0;
  const isLast = index >= steps.length - 1;

  return (
    <div className={cx('algo-player', compact && 'is-compact')}>
      <div className="algo-stage" aria-hidden="true">
        {step.array.map((value, i) => {
          const classes = cx(
            'algo-bar-wrap',
            step.found === i && 'is-found',
            step.swapped.includes(i) && step.found !== i && 'is-swapped',
            step.compare.includes(i) && 'is-compare',
            step.sorted.includes(i) && 'is-sorted',
            step.activeRange && (i < step.activeRange[0] || i > step.activeRange[1]) && 'is-dimmed',
          );
          return (
            <div className={classes} key={i}>
              <span className="algo-bar-value">{value}</span>
              <div className="algo-bar" style={{ height: `${Math.max(16, Math.round((value / max) * 100))}%` }} />
            </div>
          );
        })}
      </div>

      <div className="algo-message" aria-live="polite">
        <span className="algo-step-count">
          Étape {index + 1} / {steps.length}
        </span>
        <span>{step.message}</span>
      </div>

      <div className="algo-controls">
        <div className="algo-buttons">
          <button type="button" className="icon-btn" aria-label="Revenir au début" disabled={isFirst} onClick={() => { setPlaying(false); setIndex(0); }}>
            <RotateCcw size={15} />
          </button>
          <button type="button" className="icon-btn" aria-label="Étape précédente" disabled={isFirst} onClick={() => { setPlaying(false); setIndex((i) => Math.max(0, i - 1)); }}>
            <ChevronLeft size={17} />
          </button>
          <button
            type="button"
            className="btn btn-dark btn-sm"
            onClick={() => {
              if (isLast) {
                setIndex(0);
                setPlaying(true);
              } else {
                setPlaying((p) => !p);
              }
            }}
          >
            {playing ? <Pause size={15} /> : <Play size={15} />}
            {playing ? 'Pause' : isLast ? 'Rejouer' : 'Lecture'}
          </button>
          <button type="button" className="icon-btn" aria-label="Étape suivante" disabled={isLast} onClick={() => { setPlaying(false); setIndex((i) => Math.min(steps.length - 1, i + 1)); }}>
            <ChevronRight size={17} />
          </button>
        </div>
        <label className="algo-speed">
          Vitesse
          <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
            <option value={1100}>Lente</option>
            <option value={700}>Normale</option>
            <option value={320}>Rapide</option>
          </select>
        </label>
      </div>

      <div className="algo-slider-row">
        <input
          type="range"
          min={0}
          max={Math.max(0, steps.length - 1)}
          value={index}
          onChange={(e) => { setPlaying(false); setIndex(Number(e.target.value)); }}
          aria-label="Choisir l’étape"
        />
      </div>

      <div className="algo-counters">
        <span className="algo-counter">
          <b>{step.comparisons}</b> comparaison{step.comparisons > 1 ? 's' : ''}
        </span>
        {!hideSwaps && (
          <span className="algo-counter">
            <b>{step.swaps}</b> échange{step.swaps > 1 ? 's' : ''}
          </span>
        )}
        <span className="algo-legend">
          <i className="lg-compare" /> comparé
          {!hideSwaps && <><i className="lg-swap" /> échangé</>}
          <i className="lg-sorted" /> placé
        </span>
      </div>
    </div>
  );
}
