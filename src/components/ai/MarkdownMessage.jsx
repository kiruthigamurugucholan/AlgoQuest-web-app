import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

function renderInlineMarkdown(text) {
  const tokens = String(text).split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith('**') && tok.endsWith('**')) {
      return <strong key={i} style={{ color: '#fff', fontWeight: 700 }}>{tok.slice(2, -2)}</strong>;
    }
    if (tok.startsWith('`') && tok.endsWith('`')) {
      return (
        <code
          key={i}
          style={{
            fontFamily: 'var(--aq-font-mono)',
            fontSize: '0.84em',
            background: 'rgba(0, 210, 255, 0.12)',
            color: 'var(--aq-cyan)',
            padding: '2px 6px',
            borderRadius: 5,
          }}
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    if (tok.startsWith('*') && tok.endsWith('*') && tok.length > 2) {
      return <em key={i}>{tok.slice(1, -1)}</em>;
    }
    return tok;
  });
}

function renderMarkdownText(block) {
  const lines = block.split('\n');
  const elements = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();
    if (!trimmed) {
      i++;
      continue;
    }
    const headingMatch = trimmed.match(/^(#{1,6})\s+(.*)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const content = renderInlineMarkdown(headingMatch[2]);
      const sizes = { 1: '1.18rem', 2: '1.08rem', 3: '0.98rem', 4: '0.94rem', 5: '0.9rem', 6: '0.86rem' };
      const HeadingTag = `h${level}`;
      elements.push(
        <HeadingTag
          key={i}
          style={{
            fontSize: sizes[level] || '0.95rem',
            fontWeight: 700,
            color: level === 1 ? '#fff' : 'var(--aq-cyan)',
            marginTop: 4,
            marginBottom: 0,
          }}
        >
          {content}
        </HeadingTag>
      );
      i++;
    } else if (/^[-*]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(<li key={i}>{renderInlineMarkdown(lines[i].trim().replace(/^[-*]\s+/, ''))}</li>);
        i++;
      }
      elements.push(
        <ul key={`ul-${i}`} style={{ paddingLeft: 20, margin: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
          {items}
        </ul>
      );
    } else if (/^\d+[.)]\s+/.test(trimmed)) {
      const firstNum = Number(trimmed.match(/^(\d+)[.)]/)[1]);
      const items = [];
      while (i < lines.length && /^\d+[.)]\s+/.test(lines[i].trim())) {
        const itemText = lines[i].trim().replace(/^\d+[.)]\s+/, '');
        i++;
        const subBullets = [];
        while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
          subBullets.push(<li key={`sub-${i}`}>{renderInlineMarkdown(lines[i].trim().replace(/^[-*]\s+/, ''))}</li>);
          i++;
        }
        items.push(
          <li key={`ol-li-${i}`}>
            <span>{renderInlineMarkdown(itemText)}</span>
            {subBullets.length > 0 && (
              <ul style={{ paddingLeft: 20, marginTop: 4, display: 'flex', flexDirection: 'column', gap: 3 }}>
                {subBullets}
              </ul>
            )}
          </li>
        );
      }
      elements.push(
        <ol key={`ol-${i}`} start={firstNum} style={{ paddingLeft: 20, margin: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {items}
        </ol>
      );
    } else {
      elements.push(<p key={i} style={{ margin: 0 }}>{renderInlineMarkdown(trimmed)}</p>);
      i++;
    }
  }
  return elements;
}

export default function MarkdownMessage({ content }) {
  const [copiedIdx, setCopiedIdx] = useState(null);
  const sanitized = String(content || '')
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .replace(/<think>[\s\S]*$/gi, '')
    .trim();
  const parts = sanitized.split(/(```[\s\S]*?```)/g);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.9rem', lineHeight: 1.55 }}>
      {parts.map((part, idx) => {
        if (part.startsWith('```') && part.endsWith('```')) {
          const code = part.replace(/^```[a-zA-Z]*\n?/, '').replace(/```$/, '');
          return (
            <div
              key={idx}
              style={{
                position: 'relative',
                background: 'rgba(11, 15, 25, 0.9)',
                borderRadius: 10,
                padding: 12,
                border: '1px solid var(--aq-border)',
              }}
            >
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(code);
                  setCopiedIdx(idx);
                  setTimeout(() => setCopiedIdx(null), 1500);
                }}
                style={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid var(--aq-border)',
                  borderRadius: 6,
                  padding: '4px 8px',
                  color: 'var(--aq-text-secondary)',
                  fontSize: '0.72rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  cursor: 'pointer',
                }}
              >
                {copiedIdx === idx ? <><Check size={12} /> Copied</> : <><Copy size={12} /> Copy</>}
              </button>
              <pre style={{ overflowX: 'auto', fontFamily: 'var(--aq-font-mono)', fontSize: '0.8rem', margin: 0 }}>
                <code>{code}</code>
              </pre>
            </div>
          );
        }
        return <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>{renderMarkdownText(part)}</div>;
      })}
    </div>
  );
}

