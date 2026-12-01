import { useEffect, useState, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router';
import MarkdownRenderer from '@/components/techniques-imaging/MarkdownRenderer';
import { mapImagePaths } from '@/components/techniques-imaging/markdownUtils';
import SectionHeading from '@/components/techniques-imaging/SectionHeading';
import TOC from '@/components/TOC';

interface Section {
  id: string;
  title: string;
  content: string;
  bgClass: string;
  label: string;
  description?: string;
}

const SECTION_BG_MAP: Record<string, string> = {
  '光路基础': 'bg-bg-primary',
  '成像类': 'bg-bg-secondary',
  '衍射类': 'bg-bg-primary',
  '跨技术综合对比表': 'bg-bg-secondary',
  '来源标注汇总': 'bg-bg-primary',
};

const SECTION_META: Record<string, { label: string; description?: string }> = {
  '光路基础': {
    label: 'OPTICS FUNDAMENTALS',
    description: '理解 TEM 和 STEM 的光路几何是掌握一切技术的前提。',
  },
  '成像类': {
    label: 'IMAGING TECHNIQUES',
    description: '五种核心成像技术，从最基本的衍射衬度到最前沿的差分相位衬度。',
  },
  '衍射类': {
    label: 'DIFFRACTION TECHNIQUES',
    description: '从经典选区衍射到前沿四维扫描透射，电子衍射技术的完整谱系。',
  },
  '跨技术综合对比表': {
    label: 'COMPARISON',
    description: '成像技术与衍射技术快速参考。',
  },
};

const TAB_SECTIONS = [
  { label: '光路基础', target: '光路基础' },
  { label: '成像类技术', target: '成像类' },
  { label: '衍射类技术', target: '衍射类' },
  { label: '综合对比', target: '跨技术综合对比表' },
];

function slugify(text: string): string {
  return text.replace(/\s+/g, '-').toLowerCase();
}

function splitIntoSections(md: string): Section[] {
  const lines = md.split('\n');
  const sections: Section[] = [];
  let current: { title: string; lines: string[] } | null = null;

  for (const line of lines) {
    if (line.startsWith('## ')) {
      if (current) {
        const meta = SECTION_META[current.title] || { label: '' };
        sections.push({
          id: slugify(current.title),
          title: current.title,
          content: current.lines.slice(1).join('\n').trim(),
          bgClass: SECTION_BG_MAP[current.title] || 'bg-bg-primary',
          label: meta.label,
          description: meta.description,
        });
      }
      current = { title: line.replace('## ', '').trim(), lines: [line] };
    } else if (current) {
      current.lines.push(line);
    }
  }

  if (current) {
    const meta = SECTION_META[current.title] || { label: '' };
    sections.push({
      id: slugify(current.title),
      title: current.title,
      content: current.lines.slice(1).join('\n').trim(),
      bgClass: SECTION_BG_MAP[current.title] || 'bg-bg-primary',
      label: meta.label,
      description: meta.description,
    });
  }

  return sections;
}

export default function TechniquesImaging() {
  const [sections, setSections] = useState<Section[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>('');
  const tabsRef = useRef<HTMLDivElement>(null);
  const [tabsSticky, setTabsSticky] = useState(false);

  // Fetch markdown content
  useEffect(() => {
    let cancelled = false;
    fetch('/content/techniques_imaging_diffraction.md')
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load content: ${res.status}`);
        return res.text();
      })
      .then((text) => {
        if (cancelled) return;
        const mapped = mapImagePaths(text);
        const parsed = splitIntoSections(mapped);
        setSections(parsed);
        if (parsed.length > 0) setActiveTab(parsed[0].id);
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message);
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Scroll spy for tabs
  useEffect(() => {
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveTab(visible[0].target.id);
        }
      },
      { rootMargin: '-100px 0px -60% 0px', threshold: 0 }
    );

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  // Tabs sticky detection
  useEffect(() => {
    const onScroll = () => {
      if (tabsRef.current) {
        const rect = tabsRef.current.getBoundingClientRect();
        setTabsSticky(rect.top <= 64);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 120;
    window.scrollTo({ top, behavior: 'smooth' });
  }, []);

  if (loading) {
    return (
      <div className="min-h-[60dvh] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-accent-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[60dvh] flex flex-col items-center justify-center px-6">
        <p className="text-text-secondary mb-2">加载内容失败</p>
        <p className="text-text-tertiary text-sm">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh]">
      {/* ===== Hero Section ===== */}
      <section className="relative min-h-[45dvh] flex items-center bg-bg-secondary overflow-hidden">
        <img
          src="/techniques-hero.png"
          alt="技术详解·成像与衍射"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bg-secondary/60 to-bg-secondary/90" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 py-16 w-full">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <nav className="text-[0.875rem] text-text-tertiary mb-6">
              <Link to="/tem" className="hover:text-text-accent transition-colors">首页</Link>
              <span className="mx-2">/</span>
              <span className="text-text-secondary">技术详解</span>
              <span className="mx-2">/</span>
              <span className="text-text-accent">成像与衍射</span>
            </nav>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
            className="font-serif text-[clamp(2.5rem,5vw,4rem)] font-bold text-text-primary leading-[1.15] tracking-[-0.02em] mb-3"
          >
            技术详解（上）
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
            className="font-serif text-[clamp(1.25rem,2vw,1.75rem)] font-semibold text-text-secondary leading-[1.3] tracking-[-0.005em] mb-6"
          >
            光路基础 · 成像 · 衍射
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
            className="text-[1rem] leading-[1.75] text-text-secondary max-w-[720px]"
          >
            从 TEM/STEM 光路几何出发，系统讲解成像类技术（衍射衬度、相位衬度、Z-衬度、差分相位衬度、洛伦兹）与衍射类技术（选区衍射、纳米束衍射、会聚束衍射、旋进衍射、四维扫描透射）的原理、操作与应用。
          </motion.p>
        </div>
      </section>

      {/* ===== Sticky Tab Navigation ===== */}
      <div
        ref={tabsRef}
        className={`sticky top-16 z-40 border-b border-border-light transition-all duration-300 ${
          tabsSticky ? 'bg-bg-primary/95 backdrop-blur-md shadow-sm' : 'bg-bg-primary'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-6 py-4">
          <div className="flex gap-2 overflow-x-auto custom-scrollbar pb-1">
            {TAB_SECTIONS.map((tab) => {
              const tabId = slugify(tab.target);
              const isActive = activeTab === tabId;
              return (
                <button
                  key={tabId}
                  onClick={() => scrollToSection(tabId)}
                  className={`shrink-0 px-4 py-2 rounded-full text-[0.875rem] font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-accent-primary text-text-inverse'
                      : 'bg-bg-secondary text-text-primary hover:bg-bg-tertiary'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ===== Content + TOC Sidebar ===== */}
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex gap-12">
          {/* Main Content */}
          <main className="flex-1 min-w-0 py-12">
            {sections.map((section) => (
              <section
                key={section.id}
                className={`${section.bgClass} -mx-6 px-6 py-12 first:pt-8 last:pb-16`}
              >
                {section.label && (
                  <SectionHeading
                    id={section.id}
                    label={section.label}
                    heading={section.title}
                    description={section.description}
                  />
                )}
                <MarkdownRenderer content={section.content} cardImages={section.id === '光路基础'} />
              </section>
            ))}
          </main>

          {/* TOC Sidebar */}
          <TOC containerSelector="#main-content" className="pt-12" />
        </div>
      </div>
    </div>
  );
}
