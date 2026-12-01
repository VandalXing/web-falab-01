import { useEffect, useState, useCallback } from 'react';

interface Heading {
  id: string;
  text: string;
  level: number;
}

interface TOCProps {
  containerSelector?: string;
  className?: string;
}

export default function TOC({ containerSelector = '#main-content', className = '' }: TOCProps) {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState<string>('');

  // Extract headings from the container
  useEffect(() => {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    const h2s = Array.from(container.querySelectorAll('h2'));
    const h3s = Array.from(container.querySelectorAll('h3'));

    const all = [...h2s, ...h3s]
      .map((el) => {
        const id = el.id || el.textContent?.replace(/\s+/g, '-').toLowerCase() || '';
        if (!el.id) el.id = id;
        return {
          id,
          text: el.textContent || '',
          level: el.tagName === 'H2' ? 2 : 3,
        };
      })
      .sort((a, b) => {
        const aEl = document.getElementById(a.id);
        const bEl = document.getElementById(b.id);
        if (!aEl || !bEl) return 0;
        return aEl.compareDocumentPosition(bEl) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
      });

    setHeadings(all);
  }, [containerSelector]);

  // Scroll spy
  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-80px 0px -60% 0px', threshold: 0 }
    );

    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top, behavior: 'smooth' });
  }, []);

  if (headings.length === 0) return null;

  return (
    <aside className={`hidden xl:block w-[240px] shrink-0 ${className}`}>
      <div className="sticky top-24 max-h-[calc(100dvh-120px)] overflow-y-auto custom-scrollbar">
        <p className="text-[0.75rem] font-medium uppercase tracking-wider text-text-tertiary mb-4">
          目录
        </p>
        <nav className="flex flex-col gap-0.5">
          {headings.map((h) => (
            <button
              key={h.id}
              onClick={() => scrollTo(h.id)}
              className="text-left text-[0.8125rem] leading-snug py-1.5 pr-2 rounded transition-colors duration-150 border-l-2"
              style={{
                paddingLeft: h.level === 2 ? '12px' : '24px',
                color: activeId === h.id ? '#2A5A52' : '#9A9389',
                borderLeftColor: activeId === h.id ? '#2A5A52' : 'transparent',
                fontWeight: activeId === h.id ? 500 : 400,
              }}
            >
              {h.text}
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
}
