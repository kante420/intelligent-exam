import React from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

function renderLatex(latex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(latex.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: true,
    });
  } catch {
    return latex;
  }
}

export const DisplayFormula: React.FC<{ latex: string; className?: string }> = ({
  latex,
  className = '',
}) => {
  const html = renderLatex(latex, true);
  return (
    <div
      className={`katex-display-wrap ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

// Parse inline tokens: $$...$$, $...$, **bold**, *italic*, `code`
function renderInline(line: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  // Match display math $$...$$, inline math $...$, bold **...**, italic *...* (not A* or U*), inline code `...`
  const tokenRegex =
    /(\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\n])+?\$|\*\*[^*]+?\*\*|(?<![A-Za-z0-9])\*[^*\s](?:[^*]*?[^*\s])?\*(?![A-Za-z0-9])|`[^`]+?`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    const key = `${keyPrefix}-${idx++}`;

    if (token.startsWith('$$') && token.endsWith('$$')) {
      const inner = token.slice(2, -2);
      nodes.push(
        <span
          key={key}
          className="inline-block-math"
          dangerouslySetInnerHTML={{ __html: renderLatex(inner, true) }}
        />
      );
    } else if (token.startsWith('$') && token.endsWith('$')) {
      const inner = token.slice(1, -1);
      nodes.push(
        <span
          key={key}
          className="inline-math"
          dangerouslySetInnerHTML={{ __html: renderLatex(inner, false) }}
        />
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(<strong key={key}>{renderInline(token.slice(2, -2), key)}</strong>);
    } else if (token.startsWith('*') && token.endsWith('*')) {
      nodes.push(<em key={key}>{renderInline(token.slice(1, -1), key)}</em>);
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code key={key} className="inline-code">
          {token.slice(1, -1)}
        </code>
      );
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }
  return nodes;
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  if (!text) return null;

  // Split first by explicit display math blocks $$\n...\n$$
  const blocks = text.split(/(\$\$[\s\S]+?\$\$)/g);

  return (
    <div className={`math-text ${className}`}>
      {blocks.map((block, bIdx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith('$$') && trimmed.endsWith('$$')) {
          const inner = trimmed.slice(2, -2);
          return <DisplayFormula key={`b-${bIdx}`} latex={inner} />;
        }

        // Split into paragraphs / bullet lists
        const lines = block.split('\n');
        const elements: React.ReactNode[] = [];
        let listItems: string[] = [];
        let listOrdered = false;

        const flushList = (keyBase: string) => {
          if (listItems.length === 0) return;
          if (listOrdered) {
            elements.push(
              <ol key={`ol-${keyBase}`} className="md-list md-ol">
                {listItems.map((item, i) => (
                  <li key={i}>{renderInline(item, `${keyBase}-li-${i}`)}</li>
                ))}
              </ol>
            );
          } else {
            elements.push(
              <ul key={`ul-${keyBase}`} className="md-list md-ul">
                {listItems.map((item, i) => (
                  <li key={i}>{renderInline(item, `${keyBase}-li-${i}`)}</li>
                ))}
              </ul>
            );
          }
          listItems = [];
        };

        lines.forEach((rawLine, lIdx) => {
          const line = rawLine.trim();
          if (!line) {
            flushList(`${bIdx}-${lIdx}`);
            return;
          }
          const ulMatch = line.match(/^[-•*]\s+(.*)$/);
          const olMatch = line.match(/^\d+\.\s+(.*)$/);

          if (ulMatch) {
            if (listItems.length > 0 && listOrdered) flushList(`${bIdx}-${lIdx}`);
            listOrdered = false;
            listItems.push(ulMatch[1]);
          } else if (olMatch) {
            if (listItems.length > 0 && !listOrdered) flushList(`${bIdx}-${lIdx}`);
            listOrdered = true;
            listItems.push(olMatch[1]);
          } else {
            flushList(`${bIdx}-${lIdx}`);
            elements.push(
              <p key={`p-${bIdx}-${lIdx}`} className="md-para">
                {renderInline(line, `${bIdx}-${lIdx}`)}
              </p>
            );
          }
        });

        flushList(`${bIdx}-end`);
        return <React.Fragment key={`frag-${bIdx}`}>{elements}</React.Fragment>;
      })}
    </div>
  );
};
