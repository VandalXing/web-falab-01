import { useState, useCallback } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import { motion } from 'framer-motion';
import { ZoomIn } from 'lucide-react';
import Lightbox from './Lightbox';
import FigureCard from './FigureCard';
import { mapImageSrc } from './markdownUtils';

interface MarkdownRendererProps {
  content: string;
  cardImages?: boolean;
}

let globalImageIndex = 0;

export default function MarkdownRenderer({ content, cardImages = false }: MarkdownRendererProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState('');
  const [lightboxAlt, setLightboxAlt] = useState('');
  const [lightboxCaption, setLightboxCaption] = useState('');

  const openLightbox = useCallback((src: string, alt: string, caption: string) => {
    setLightboxSrc(src);
    setLightboxAlt(alt);
    setLightboxCaption(caption);
    setLightboxOpen(true);
  }, []);

  const ImgComponent = useCallback(({ src, alt }: { src?: string; alt?: string }) => {
    const mappedSrc = mapImageSrc(src || '');
    if (cardImages) {
      const idx = globalImageIndex++;
      return (
        <FigureCard
          src={mappedSrc}
          alt={alt || ''}
          caption={alt || ''}
          index={idx}
        />
      );
    }
    return (
      <figure className="my-8 text-center">
        <div
          className="relative overflow-hidden rounded-lg cursor-pointer inline-block"
          onClick={() => openLightbox(mappedSrc, alt || '', alt || '')}
        >
          <img
            src={mappedSrc}
            alt={alt || ''}
            className="mx-auto max-w-full rounded-lg border border-border-light transition-transform duration-500 hover:scale-[1.02]"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-text-primary/0 hover:bg-text-primary/10 transition-colors duration-300 flex items-center justify-center">
            <ZoomIn className="w-8 h-8 text-text-inverse opacity-0 hover:opacity-100 transition-opacity duration-300 drop-shadow-lg" />
          </div>
        </div>
        {alt && (
          <figcaption className="mt-3 text-[0.875rem] text-text-tertiary text-center">
            {alt}
          </figcaption>
        )}
      </figure>
    );
  }, [cardImages, openLightbox]);

  const components = {
    h1: ({ children }: { children?: React.ReactNode }) => {
      const text = String(children ?? '');
      const id = text.replace(/\s+/g, '-').toLowerCase();
      return (
        <h1
          id={id}
          className="font-serif text-[clamp(2rem,4vw,3rem)] font-bold text-text-primary mt-12 mb-6 leading-tight tracking-tight"
        >
          {children}
        </h1>
      );
    },
    h2: ({ children }: { children?: React.ReactNode }) => {
      const text = String(children ?? '');
      const id = text.replace(/\s+/g, '-').toLowerCase();
      return (
        <motion.h2
          id={id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
          className="font-serif text-[clamp(1.5rem,2.5vw,2rem)] font-semibold text-text-primary mt-10 mb-4 leading-snug tracking-tight"
        >
          {children}
        </motion.h2>
      );
    },
    h3: ({ children }: { children?: React.ReactNode }) => {
      const text = String(children ?? '');
      const id = text.replace(/\s+/g, '-').toLowerCase();
      return (
        <motion.h3
          id={id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
          className="font-sans text-[clamp(1.125rem,1.5vw,1.375rem)] font-semibold text-text-primary mt-8 mb-3 leading-snug"
        >
          {children}
        </motion.h3>
      );
    },
    h4: ({ children }: { children?: React.ReactNode }) => (
      <h4 className="font-sans text-[1.0625rem] font-semibold text-text-primary mt-6 mb-2 leading-snug">
        {children}
      </h4>
    ),
    p: ({ children }: { children?: React.ReactNode }) => (
      <p className="text-[1rem] leading-[1.75] text-text-primary mb-4">{children}</p>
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
    img: ImgComponent,
    table: ({ children }: { children?: React.ReactNode }) => (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
        className="overflow-x-auto my-6"
      >
        <table className="w-full border-collapse border border-border-light rounded-lg overflow-hidden">
          {children}
        </table>
      </motion.div>
    ),
    thead: ({ children }: { children?: React.ReactNode }) => (
      <thead className="bg-bg-secondary">{children}</thead>
    ),
    th: ({ children }: { children?: React.ReactNode }) => (
      <th className="border border-border-light text-left text-text-primary font-semibold text-sm px-4 py-3">
        {children}
      </th>
    ),
    tbody: ({ children }: { children?: React.ReactNode }) => (
      <tbody>{children}</tbody>
    ),
    tr: ({ children }: { children?: React.ReactNode }) => (
      <tr className="border-b border-border-light transition-colors duration-150 hover:bg-highlight even:bg-bg-secondary odd:bg-bg-primary">
        {children}
      </tr>
    ),
    td: ({ children }: { children?: React.ReactNode }) => (
      <td className="border border-border-light text-text-primary text-sm px-4 py-3">
        {children}
      </td>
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
      <motion.blockquote
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
        className="bg-bg-secondary border-l-4 border-accent-primary rounded-r-lg px-6 py-5 my-6"
      >
        <div className="text-[1rem] leading-[1.75] tracking-[0.01em] text-text-secondary">
          {children}
        </div>
      </motion.blockquote>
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
  };

  return (
    <div className="prose-custom max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={components}
      >
        {content}
      </ReactMarkdown>
      <Lightbox
        isOpen={lightboxOpen}
        src={lightboxSrc}
        alt={lightboxAlt}
        caption={lightboxCaption}
        onClose={() => setLightboxOpen(false)}
      />
    </div>
  );
}
