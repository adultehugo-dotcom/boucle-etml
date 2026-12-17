import { useEffect, useMemo, useState, type ReactNode } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-markup';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-sql';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-java';
import 'prismjs/components/prism-csharp';
import 'prismjs/components/prism-powershell';
import 'prismjs/components/prism-php';
import 'prismjs/components/prism-yaml';
import 'prismjs/components/prism-docker';
import {
  ArrowUpDown,
  Bug,
  Check,
  CircleHelp,
  Code2,
  Copy,
  Database,
  Link2,
  ListChecks,
  PenLine,
  TextCursorInput,
  ToggleLeft,
  type LucideIcon,
} from 'lucide-react';
import type { ExerciseType } from '../data/types';
import { cx } from '../lib/utils';

/* ------------------------------ Texte enrichi ------------------------------ */

const INLINE_REGEX = /(`[^`]+`|\*\*[^*]+\*\*)/g;

export function InlineText({ text, className }: { text: string; className?: string }) {
  const nodes = useMemo(() => {
    const tokens = text.split(INLINE_REGEX);
    const out: ReactNode[] = [];
    tokens.forEach((token, tokenIndex) => {
      if (!token) return;
      if (token.startsWith('`') && token.endsWith('`') && token.length >= 2) {
        out.push(
          <code className="inline-code" key={`c-${tokenIndex}`}>
            {token.slice(1, -1)}
          </code>,
        );
        return;
      }
      if (token.startsWith('**') && token.endsWith('**') && token.length >= 4) {
        out.push(<strong key={`b-${tokenIndex}`}>{token.slice(2, -2)}</strong>);
        return;
      }
      const lines = token.split('\n');
      lines.forEach((line, lineIndex) => {
        if (lineIndex > 0) out.push(<br key={`br-${tokenIndex}-${lineIndex}`} />);
        if (line) out.push(<span key={`t-${tokenIndex}-${lineIndex}`}>{line}</span>);
      });
    });
    return out;
  }, [text]);

  return <span className={className}>{nodes}</span>;
}

/* ------------------------------- Bloc de code ------------------------------ */

const LANG_ALIASES: Record<string, string> = {
  js: 'javascript',
  jsx: 'javascript',
  ts: 'typescript',
  sh: 'bash',
  shell: 'bash',
  zsh: 'bash',
  html: 'markup',
  xml: 'markup',
  svg: 'markup',
  py: 'python',
  cs: 'csharp',
  ps1: 'powershell',
  pwsh: 'powershell',
  yml: 'yaml',
  dockerfile: 'docker',
  txt: 'plain',
  text: 'plain',
};

const LANG_LABEL: Record<string, string> = {
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  markup: 'HTML',
  css: 'CSS',
  sql: 'SQL',
  python: 'Python',
  bash: 'Terminal',
  json: 'JSON',
  java: 'Java',
  csharp: 'C#',
  powershell: 'PowerShell',
  php: 'PHP',
  yaml: 'YAML',
  docker: 'Dockerfile',
  plain: 'Texte',
};

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function highlightCode(code: string, lang: string): { html: string; label: string; grammar: string } {
  const normalized = (lang || 'text').toLowerCase();
  const isXaml = normalized === 'xaml';
  const grammar = isXaml ? 'markup' : (LANG_ALIASES[normalized] ?? normalized);
  const label = isXaml ? 'XAML' : (LANG_LABEL[grammar] ?? (lang ? lang.toUpperCase() : 'Texte'));
  if (grammar === 'plain' || !Prism.languages[grammar]) {
    return { html: escapeHtml(code), label, grammar: 'plain' };
  }
  try {
    return { html: Prism.highlight(code, Prism.languages[grammar], grammar), label, grammar };
  } catch {
    return { html: escapeHtml(code), label, grammar: 'plain' };
  }
}

interface CodeBlockProps {
  code: string;
  lang?: string;
  title?: string;
  className?: string;
  compact?: boolean;
  hideCopy?: boolean;
}

export function CodeBlock({ code, lang = 'text', title, className, compact = false, hideCopy = false }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const clean = useMemo(() => code.replace(/^\n+|\n+$/g, ''), [code]);
  const highlighted = useMemo(() => highlightCode(clean, lang), [clean, lang]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(clean);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={cx('codeblock', compact && 'is-compact', className)}>
      <div className="codeblock-head">
        <span className="codeblock-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="codeblock-title">{title || highlighted.label}</span>
        <span className="codeblock-lang">{highlighted.label}</span>
        {!hideCopy && (
          <button type="button" className="codeblock-copy" onClick={copy} aria-label="Copier le code">
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? 'Copié' : 'Copier'}</span>
          </button>
        )}
      </div>
      <pre className={cx('codeblock-body', `lang-${highlighted.grammar}`)} tabIndex={0}>
        <code dangerouslySetInnerHTML={{ __html: highlighted.html }} />
      </pre>
    </div>
  );
}

/* ----------------------------- Indicateurs UI ----------------------------- */

export function ProgressBar({
  value,
  color,
  height = 8,
  className,
  label,
}: {
  value: number;
  color?: string;
  height?: number;
  className?: string;
  label?: string;
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div
      className={cx('progress', className)}
      style={{ height }}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
      aria-label={label}
    >
      <span style={{ width: `${clamped}%`, background: color }} />
    </div>
  );
}

export function Ring({
  value,
  size = 72,
  stroke = 7,
  color = 'var(--orange)',
  track = 'rgba(19,32,26,.10)',
  children,
  className,
}: {
  value: number;
  size?: number;
  stroke?: number;
  color?: string;
  track?: string;
  children?: ReactNode;
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - clamped / 100);
  return (
    <div className={cx('ring', className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          className="ring-value"
        />
      </svg>
      <div className="ring-label">{children}</div>
    </div>
  );
}

const TYPE_ICONS: Record<ExerciseType, LucideIcon> = {
  qcm: CircleHelp,
  multi: ListChecks,
  truefalse: ToggleLeft,
  match: Link2,
  order: ArrowUpDown,
  fill: TextCursorInput,
  code: Code2,
  sql: Database,
  debug: Bug,
  open: PenLine,
};

export function ExerciseTypeIcon({ type, size = 15 }: { type: ExerciseType; size?: number }) {
  const Icon = TYPE_ICONS[type] ?? CircleHelp;
  return <Icon size={size} aria-hidden="true" />;
}

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="kbd">{children}</kbd>;
}

export function EmptyState({
  icon,
  title,
  children,
  action,
}: {
  icon?: ReactNode;
  title: string;
  children?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="empty-state">
      {icon && <div className="empty-state-icon">{icon}</div>}
      <h3>{title}</h3>
      {children && <div className="empty-state-text">{children}</div>}
      {action && <div className="empty-state-action">{action}</div>}
    </div>
  );
}
