import { useEffect, useState, useCallback } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';

interface MarkdownContentProps {
  path: string;
}

export default function MarkdownContent({ path }: MarkdownContentProps) {
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetch(path)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load ${path}`);
        return res.text();
      })
      .then((text) => {
        if (!cancelled) {
          setContent(text);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [path]);

  const components = useCallback(
    () => ({
      h1: ({ children }: { children?: React.ReactNode }) => (
        <h1
          className="font-serif text-[clamp(2rem,4vw,3rem)] font-bold text-text-primary mt-12 mb-6 leading-tight tracking-tight"
          id={String(children).replace(/\s+/g, '-').toLowerCase()}
        >
          {children}
        </h1>
      ),
      h2: ({ children }: { children?: React.ReactNode }) => {
        const id = String(children).replace(/\s+/g, '-').toLowerCase();
        return (
          <h2
            className="font-serif text-[clamp(1.5rem,2.5vw,2rem)] font-semibold text-text-primary mt-10 mb-4 leading-snug tracking-tight"
            id={id}
          >
            {children}
          </h2>
        );
      },
      h3: ({ children }: { children?: React.ReactNode }) => {
        const id = String(children).replace(/\s+/g, '-').toLowerCase();
        return (
          <h3
            className="font-sans text-[clamp(1.125rem,1.5vw,1.375rem)] font-semibold text-text-primary mt-8 mb-3 leading-snug"
            id={id}
          >
            {children}
          </h3>
        );
      },
      h4: ({ children }: { children?: React.ReactNode }) => (
        <h4 className="font-sans text-[1.0625rem] font-semibold text-text-primary mt-6 mb-2 leading-snug">
          {children}
        </h4>
      ),
      p: ({ children }: { children?: React.ReactNode }) => (
        <p className="text-[1rem] leading-[1.75] text-text-primary mb-4">
          {children}
        </p>
      ),
      a: ({ href, children }: { href?: string; children?: React.ReactNode }) => (
        <a
          href={href}
          className="text-text-accent hover:underline font-medium transition-colors"
          target={href?.startsWith('http') ? '_blank' : undefined}
          rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
        >
          {children}
        </a>
      ),
      img: ({ src, alt }: { src?: string; alt?: string }) => (
        <figure className="my-8 text-center">
          <img
            src={src}
            alt={alt || ''}
            className="mx-auto max-w-full rounded-lg border border-border-light"
            loading="lazy"
          />
          {alt && (
            <figcaption className="mt-3 text-[0.875rem] text-text-tertiary italic">
              {alt}
            </figcaption>
          )}
        </figure>
      ),
      table: ({ children }: { children?: React.ReactNode }) => (
        <div className="overflow-x-auto custom-scrollbar my-6 rounded-lg border border-border-light">
          <table className="w-full text-left border-collapse min-w-[600px]">
            {children}
          </table>
        </div>
      ),
      thead: ({ children }: { children?: React.ReactNode }) => (
        <thead className="bg-bg-secondary">{children}</thead>
      ),
      th: ({ children }: { children?: React.ReactNode }) => (
        <th className="px-4 py-3 text-[0.875rem] font-semibold text-text-primary border-b border-border-light">
          {children}
        </th>
      ),
      tbody: ({ children }: { children?: React.ReactNode }) => (
        <tbody>{children}</tbody>
      ),
      tr: ({ children }: { children?: React.ReactNode }) => (
        <tr className="border-b border-border-light transition-colors duration-150 hover:bg-highlight">
          {children}
        </tr>
      ),
      td: ({ children }: { children?: React.ReactNode }) => (
        <td className="px-4 py-3 text-[0.9375rem] text-text-primary">{children}</td>
      ),
      code: ({ children, className }: { children?: React.ReactNode; className?: string }) => {
        const isInline = !className;
        if (isInline) {
          return (
            <code className="px-1.5 py-0.5 text-[0.875rem] font-mono bg-bg-code rounded text-text-primary border border-border-light">
              {children}
            </code>
          );
        }
        return (
          <pre className="my-6 p-5 bg-bg-code border border-border-light rounded-lg overflow-x-auto custom-scrollbar">
            <code className={`${className} text-[0.9375rem] font-mono leading-relaxed`}>
              {children}
            </code>
          </pre>
        );
      },
      blockquote: ({ children }: { children?: React.ReactNode }) => (
        <blockquote className="my-6 pl-5 border-l-[3px] border-accent-primary text-text-secondary italic">
          {children}
        </blockquote>
      ),
      ul: ({ children }: { children?: React.ReactNode }) => (
        <ul className="my-4 pl-6 list-disc space-y-1.5 text-text-primary">{children}</ul>
      ),
      ol: ({ children }: { children?: React.ReactNode }) => (
        <ol className="my-4 pl-6 list-decimal space-y-1.5 text-text-primary">{children}</ol>
      ),
      li: ({ children }: { children?: React.ReactNode }) => (
        <li className="text-[1rem] leading-[1.75]">{children}</li>
      ),
      hr: () => <hr className="my-8 border-border-light" />,
      strong: ({ children }: { children?: React.ReactNode }) => (
        <strong className="font-semibold text-text-primary">{children}</strong>
      ),
    }),
    []
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-accent-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-20 text-center">
        <p className="text-text-secondary mb-2">加载内容失败</p>
        <p className="text-text-tertiary text-sm">{error}</p>
      </div>
    );
  }

  return (
    <div className="prose-custom max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={components()}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
