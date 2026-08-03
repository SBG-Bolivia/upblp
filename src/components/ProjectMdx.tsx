import type { ReactNode } from 'react';

function inline(value: string): ReactNode[] {
  return value
    .split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g)
    .filter(Boolean)
    .map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong
            key={index}
            className="font-semibold text-ink-900 dark:text-ink-050"
          >
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code
            key={index}
            className="rounded bg-ink-100 px-1.5 py-0.5 font-mono text-[0.85em] text-navy-700 dark:bg-ink-800 dark:text-signal-300"
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) {
        const href = link[2];
        const isSafeHref = /^(https?:|mailto:|#)/.test(href);
        return isSafeHref ? (
          <a
            key={index}
            href={href}
            className="font-medium text-navy-700 underline decoration-navy-300 underline-offset-4 transition-colors hover:text-navy-500 dark:text-signal-300 dark:decoration-signal-700 dark:hover:text-signal-100"
            {...(href.startsWith('http')
              ? { target: '_blank', rel: 'noopener noreferrer' }
              : {})}
          >
            {link[1]}
          </a>
        ) : (
          link[1]
        );
      }
      return part;
    });
}

/** Renders the Markdown portion of local MDX files without evaluating JSX. */
export default function ProjectMdx({ source }: { source: string }) {
  const body = source.replace(/^---[\s\S]*?---\s*/, '');
  const lines = body.split('\n');
  const blocks: ReactNode[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];
  let listType: 'ol' | 'ul' = 'ul';

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push(
        <p
          key={`p-${blocks.length}`}
          className="text-[15px] leading-7 text-ink-600 dark:text-ink-300"
        >
          {inline(paragraph.join(' '))}
        </p>
      );
      paragraph = [];
    }
  };
  const flushList = () => {
    if (list.length) {
      const List = listType;
      blocks.push(
        <List
          key={`ul-${blocks.length}`}
          className="space-y-2 pl-5 text-[15px] leading-7 text-ink-600 marker:text-signal-600 dark:text-ink-300"
        >
          {list.map((item, index) => (
            <li key={index}>{inline(item)}</li>
          ))}
        </List>
      );
      list = [];
    }
  };

  for (const line of lines) {
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    const bullet = line.match(/^([-*]|\d+\.)\s+(.+)$/);
    if (heading) {
      flushParagraph();
      flushList();
      const Tag =
        heading[1].length === 1 ? 'h1' : heading[1].length === 2 ? 'h2' : 'h3';
      blocks.push(
        <Tag
          key={`h-${blocks.length}`}
          className={
            Tag === 'h1'
              ? 'pt-3 text-3xl font-semibold tracking-[-0.03em] text-ink-900 dark:text-ink-050'
              : Tag === 'h2'
                ? 'pt-3 text-2xl font-semibold tracking-[-0.02em] text-ink-900 dark:text-ink-050'
                : 'pt-2 text-lg font-semibold text-ink-900 dark:text-ink-050'
          }
        >
          {inline(heading[2])}
        </Tag>
      );
    } else if (bullet) {
      flushParagraph();
      const nextListType = /\d+\./.test(bullet[1]) ? 'ol' : 'ul';
      if (list.length && listType !== nextListType) flushList();
      listType = nextListType;
      list.push(bullet[2]);
    } else if (/^---+$/.test(line.trim())) {
      flushParagraph();
      flushList();
      blocks.push(
        <hr
          key={`hr-${blocks.length}`}
          className="border-0 border-t border-ink-200 dark:border-ink-800"
        />
      );
    } else if (!line.trim()) {
      flushParagraph();
      flushList();
    } else {
      paragraph.push(line.trim());
    }
  }
  flushParagraph();
  flushList();
  return <div className="space-y-5">{blocks}</div>;
}
