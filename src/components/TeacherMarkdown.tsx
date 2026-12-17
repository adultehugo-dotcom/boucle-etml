import { useMemo, type ReactNode } from 'react';
import { CodeBlock, InlineText } from './ui';

type FencePart = { type: 'text'; text: string } | { type: 'code'; lang: string; code: string };

function splitFences(text: string): FencePart[] {
  const parts: FencePart[] = [];
  const regex = /```([a-zA-Z0-9+#._-]*)[ \t]*\n?([\s\S]*?)(```|$)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) {
      const before = text.slice(last, match.index);
      if (before.trim()) parts.push({ type: 'text', text: before });
    }
    const code = match[2].replace(/\n+$/, '');
    if (code.trim()) parts.push({ type: 'code', lang: match[1] || 'text', code });
    last = regex.lastIndex;
    if (match[3] === '') break;
  }
  if (last < text.length) {
    const after = text.slice(last);
    if (after.trim()) parts.push({ type: 'text', text: after });
  }
  return parts;
}

function TeacherProse({ text }: { text: string }) {
  const lines = text.replace(/\r\n?/g, '\n').split('\n');
  const nodes: ReactNode[] = [];
  let index = 0;
  let key = 0;

  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) {
      index += 1;
      continue;
    }

    const heading = /^#{1,4}\s+(.*)$/.exec(line.trim());
    if (heading) {
      nodes.push(
        <p className="teacher-rich-h" key={`h-${key++}`}>
          <InlineText text={heading[1]} />
        </p>,
      );
      index += 1;
      continue;
    }

    if (/^\s*[-*•]\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length) {
        const item = /^\s*[-*•]\s+(.*)$/.exec(lines[index]);
        if (!item) break;
        items.push(item[1]);
        index += 1;
      }
      nodes.push(
        <ul key={`ul-${key++}`}>
          {items.map((item, i) => (
            <li key={i}>
              <InlineText text={item} />
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    if (/^\s*\d+[.)]\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length) {
        const item = /^\s*\d+[.)]\s+(.*)$/.exec(lines[index]);
        if (!item) break;
        items.push(item[1]);
        index += 1;
      }
      nodes.push(
        <ol key={`ol-${key++}`}>
          {items.map((item, i) => (
            <li key={i}>
              <InlineText text={item} />
            </li>
          ))}
        </ol>,
      );
      continue;
    }

    const paragraph: string[] = [line.trim()];
    index += 1;
    while (
      index < lines.length &&
      lines[index].trim() &&
      !/^\s*([-*•]\s+|\d+[.)]\s+|#{1,4}\s+)/.test(lines[index])
    ) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    nodes.push(
      <p key={`p-${key++}`}>
        <InlineText text={paragraph.join(' ')} />
      </p>,
    );
  }

  return <>{nodes}</>;
}

/** Rendu Markdown léger et sûr (sans dangerouslySetInnerHTML) des réponses de Prof IA. */
export function TeacherRichText({ text }: { text: string }) {
  const parts = useMemo(() => splitFences(text), [text]);
  return (
    <div className="teacher-rich">
      {parts.map((part, i) =>
        part.type === 'code' ? (
          <CodeBlock key={`c-${i}`} code={part.code} lang={part.lang} compact />
        ) : (
          <TeacherProse key={`t-${i}`} text={part.text} />
        ),
      )}
    </div>
  );
}
