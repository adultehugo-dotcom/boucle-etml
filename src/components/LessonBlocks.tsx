import { useMemo, useState, type ReactNode } from 'react';
import { AlertTriangle, Info, KeyRound, Lightbulb, Sparkles } from 'lucide-react';
import type { LessonBlock } from '../data/types';
import { cx, mulberry32 } from '../lib/utils';
import { bubbleSteps } from '../lib/algoSteps';
import { CodeBlock, InlineText } from './ui';
import { AlgoPlayer } from './AlgoPlayer';

/* ------------------------------ Binary widget ----------------------------- */

const PLACE_VALUES = [128, 64, 32, 16, 8, 4, 2, 1];

export function BinaryWidget({ title }: { title?: string }) {
  const [value, setValue] = useState(45);
  const [decText, setDecText] = useState('45');
  const [hexText, setHexText] = useState('2D');
  const bits = value.toString(2).padStart(8, '0').split('').map(Number);

  const applyValue = (next: number, source: 'dec' | 'hex' | 'bits') => {
    const clamped = Math.max(0, Math.min(255, next));
    setValue(clamped);
    if (source !== 'dec') setDecText(String(clamped));
    if (source !== 'hex') setHexText(clamped.toString(16).toUpperCase().padStart(2, '0'));
  };

  const onDec = (raw: string) => {
    const clean = raw.replace(/[^\d]/g, '').slice(0, 3);
    setDecText(clean);
    if (clean === '') return;
    const n = Number(clean);
    if (n >= 0 && n <= 255) applyValue(n, 'dec');
  };

  const onHex = (raw: string) => {
    const clean = raw.replace(/[^0-9a-fA-F]/g, '').slice(0, 2).toUpperCase();
    setHexText(clean);
    if (clean === '') return;
    applyValue(parseInt(clean, 16), 'hex');
  };

  const toggleBit = (bitIndex: number) => {
    const place = PLACE_VALUES[bitIndex];
    applyValue(bits[bitIndex] === 1 ? value - place : value + place, 'bits');
  };

  const activePlaces = PLACE_VALUES.filter((_, i) => bits[i] === 1);
  const binaryString = bits.join('');

  return (
    <section className="widget binary-widget" aria-label="Convertisseur binaire, décimal et hexadécimal">
      <div className="widget-head">
        <span className="widget-kicker">
          <Sparkles size={13} /> Outil interactif
        </span>
        <h4>{title ?? 'Convertisseur binaire ↔ décimal ↔ hexadécimal'}</h4>
        <p>Clique sur les bits ou saisis un nombre : les trois bases restent synchronisées.</p>
      </div>

      <div className="binary-inputs">
        <label className={cx('binary-field', decText !== '' && (Number(decText) > 255 || Number(decText) < 0) && 'is-invalid')}>
          <span>Décimal</span>
          <input
            value={decText}
            inputMode="numeric"
            onChange={(e) => onDec(e.target.value)}
            onBlur={() => setDecText(String(value))}
            aria-label="Valeur décimale entre 0 et 255"
          />
          <small>0 – 255</small>
        </label>
        <div className="binary-eq" aria-hidden="true">↔</div>
        <label className="binary-field">
          <span>Hexadécimal</span>
          <input
            value={hexText}
            inputMode="text"
            onChange={(e) => onHex(e.target.value)}
            onBlur={() => setHexText(value.toString(16).toUpperCase().padStart(2, '0'))}
            aria-label="Valeur hexadécimale sur deux chiffres"
          />
          <small>00 – FF</small>
        </label>
      </div>

      <div className="bits-grid" role="group" aria-label="Bits de poids fort à poids faible">
        {PLACE_VALUES.map((place, i) => (
          <button
            type="button"
            key={place}
            className={cx('bit-cell', bits[i] === 1 && 'is-on')}
            aria-pressed={bits[i] === 1}
            aria-label={`Bit de valeur ${place}, actuellement ${bits[i]}`}
            onClick={() => toggleBit(i)}
          >
            <span className="bit-place">{place}</span>
            <span className="bit-value">{bits[i]}</span>
          </button>
        ))}
      </div>

      <div className="binary-readout">
        <div>
          <span className="readout-label">Binaire</span>
          <code>{binaryString}</code>
          <span className="readout-sub">= {activePlaces.length ? activePlaces.join(' + ') : '0'}</span>
        </div>
        <div>
          <span className="readout-label">Résultat</span>
          <code>
            {value}₁₀ = {binaryString}₂ = 0x{value.toString(16).toUpperCase().padStart(2, '0')}
          </code>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- Sort widget ------------------------------ */

export function SortWidget({ title }: { title?: string }) {
  const [array, setArray] = useState<number[]>([5, 2, 8, 1, 9, 3]);
  const steps = useMemo(() => bubbleSteps(array), [array]);

  const shuffle = () => {
    const rng = mulberry32(Date.now() % 100000);
    const next: number[] = [];
    while (next.length < 6) {
      const n = 1 + Math.floor(rng() * 9);
      if (!next.includes(n)) next.push(n);
    }
    setArray(next);
  };

  return (
    <section className="widget sort-widget" aria-label="Visualiseur de tri à bulles">
      <div className="widget-head">
        <span className="widget-kicker">
          <Sparkles size={13} /> Outil interactif
        </span>
        <h4>{title ?? 'Visualise le tri à bulles pas à pas'}</h4>
        <p>Avance étape par étape pour voir quelles valeurs sont comparées, échangées, puis placées.</p>
      </div>
      <AlgoPlayer steps={steps} compact />
      <div className="sort-widget-foot">
        <button type="button" className="btn btn-outline btn-sm" onClick={shuffle}>
          Mélanger les valeurs
        </button>
        <span className="ex-hint-inline">Complexité : O(n²) comparaisons dans le pire cas.</span>
      </div>
    </section>
  );
}

/* ------------------------------ Bloc de leçon ----------------------------- */

const CALLOUT_ICONS: Record<string, ReactNode> = {
  key: <KeyRound size={17} />,
  tip: <Lightbulb size={17} />,
  warning: <AlertTriangle size={17} />,
  info: <Info size={17} />,
};

export function LessonBlocks({ blocks }: { blocks: LessonBlock[] }) {
  return (
    <div className="lesson-blocks">
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'p':
            return (
              <p className="lesson-p" key={index}>
                <InlineText text={block.text} />
              </p>
            );
          case 'h':
            return (
              <h2 className="lesson-h" key={index}>
                {block.text}
              </h2>
            );
          case 'list': {
            const ListTag = block.ordered ? 'ol' : 'ul';
            return (
              <ListTag className={cx('lesson-list', block.ordered && 'is-ordered')} key={index}>
                {block.items.map((item, i) => (
                  <li key={i}>
                    <InlineText text={item} />
                  </li>
                ))}
              </ListTag>
            );
          }
          case 'code':
            return (
              <div className="lesson-code" key={index}>
                <CodeBlock code={block.code} lang={block.lang} title={block.title} />
              </div>
            );
          case 'callout':
            return (
              <aside className={`callout callout-${block.variant}`} key={index}>
                <div className="callout-head">
                  <span className="callout-icon">{CALLOUT_ICONS[block.variant] ?? <Info size={17} />}</span>
                  <strong>{block.title}</strong>
                </div>
                <p>
                  <InlineText text={block.text} />
                </p>
              </aside>
            );
          case 'table':
            return (
              <div className="lesson-table-wrap" key={index}>
                <table className="lesson-table">
                  <thead>
                    <tr>
                      {block.headers.map((header, i) => (
                        <th key={i}>{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) => (
                          <td key={c}>
                            <InlineText text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case 'quote':
            return (
              <blockquote className="lesson-quote" key={index}>
                <InlineText text={block.text} />
                {block.source && <cite>— {block.source}</cite>}
              </blockquote>
            );
          case 'widget':
            return (
              <div className="lesson-widget" key={index}>
                {block.widget === 'binary' ? <BinaryWidget title={block.title} /> : <SortWidget title={block.title} />}
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
