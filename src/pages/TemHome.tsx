import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] },
  },
};

/* ---------- Hero ---------- */
function HeroSection() {
  const titleWords = 'TEM 学习站'.split('');

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="relative flex flex-col items-center justify-center text-center px-6"
      style={{
        minHeight: '100dvh',
        background: 'radial-gradient(ellipse at 30% 50%, rgba(42,90,82,0.04) 0%, transparent 60%)',
      }}
    >
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-[0.75rem] font-medium uppercase tracking-[0.15em] text-text-tertiary mb-6"
      >
        TRANSMISSION ELECTRON MICROSCOPE
      </motion.p>

      <h1 className="font-serif font-bold text-text-primary mb-4" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.15, letterSpacing: '-0.02em' }}>
        {titleWords.map((char, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 + i * 0.06, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
            className="inline-block"
          >
            {char}
          </motion.span>
        ))}
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="text-[clamp(1.25rem,2vw,1.75rem)] font-normal text-text-secondary mb-8"
        style={{ fontFamily: '"Noto Sans SC", sans-serif' }}
      >
        从光路原理到工业实践
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.8 }}
        className="text-[1rem] leading-[1.75] text-text-secondary max-w-[640px] mb-10"
      >
        一套面向电镜使用者与学习者的结构化知识库：以"问题驱动技术组合"为核心理念，覆盖硬件演进、技术详解、应用场景与参考资料四大板块，帮助你在真实科研与工业场景中快速定位所需的 TEM 技术路径。
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.0 }}
        className="flex flex-wrap items-center justify-center gap-4"
      >
        <button
          onClick={() => scrollTo('sections')}
          className="inline-flex items-center px-7 py-3 rounded-lg font-medium text-text-inverse transition-all duration-200 hover:scale-[1.02]"
          style={{
            backgroundColor: '#2A5A52',
            boxShadow: '0 4px 16px rgba(42,90,82,0.25)',
          }}
        >
          开始探索
        </button>
        <button
          onClick={() => scrollTo('about')}
          className="inline-flex items-center px-7 py-3 rounded-lg font-medium border transition-all duration-200 hover:bg-accent-glow"
          style={{
            color: '#2A5A52',
            borderColor: '#D5CFC6',
          }}
        >
          了解更多
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.5 }}
        className="absolute bottom-8"
      >
        <ChevronDown className="w-6 h-6 text-text-tertiary animate-bounce-slow" />
      </motion.div>
    </section>
  );
}

/* ---------- What is TEM ---------- */
function AboutSection() {
  return (
    <section id="about" className="bg-bg-secondary py-32">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-16 items-center">
          <div>
            <SectionHeadingBlock
              label="什么是 TEM"
              heading="透射电子显微镜"
              description="利用高能电子束穿透超薄样品，在纳米甚至亚埃尺度观察材料内部结构的终极表征工具。"
            />

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUp}
              custom={0.1}
              className="text-[1rem] leading-[1.75] text-text-primary mb-6"
            >
              透射电子显微镜（Transmission Electron Microscope, TEM）利用高能电子束（通常 60-300 kV）穿透超薄样品，通过电磁透镜聚焦成像，从而在纳米甚至亚埃尺度观察材料的内部结构。由于电子的德布罗意波长（200 kV 时约 0.0025 nm）远小于可见光波长（400-700 nm），TEM 的空间分辨率可比光学显微镜高出约 1000 倍。
            </motion.p>

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUp}
              custom={0.25}
              className="text-[1rem] leading-[1.75] text-text-primary"
            >
              TEM 不仅能"看见"原子排列，还能通过电子衍射获取晶体取向、通过 EDS/EELS 获取元素与化学态、通过电子全息获取电磁场分布、通过原位杆观察材料在热/电/力/化学刺激下的动态演化。它既是材料科学、半导体工业、能源化学的"终极表征工具"，也是结构生物学中 Cryo-EM 分辨率革命的核心平台。
            </motion.p>
          </div>

          <div className="hidden lg:flex items-center justify-center">
            <DecorativeCircles />
          </div>
        </div>
      </div>
    </section>
  );
}

function DecorativeCircles() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="relative w-[400px] h-[400px]"
    >
      {[280, 220, 160, 100, 40].map((size, i) => (
        <div
          key={i}
          className="absolute rounded-full border"
          style={{
            width: size,
            height: size,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            borderColor: i === 4 ? 'rgba(196,121,58,0.3)' : 'rgba(42,90,82,0.15)',
            borderWidth: i === 4 ? 6 : 2,
            animation: `pulse-ring ${3 + i * 0.5}s ease-in-out infinite alternate`,
            animationDelay: `${i * 0.3}s`,
          }}
        />
      ))}
      <style>{`
        @keyframes pulse-ring {
          0% { transform: translate(-50%, -50%) scale(0.98); }
          100% { transform: translate(-50%, -50%) scale(1.02); }
        }
      `}</style>
    </motion.div>
  );
}

/* ---------- Four Section Cards ---------- */
const cards = [
  {
    icon: '/icon-electron-source.svg',
    title: '硬件发展',
    subtitle: 'Hardware',
    description: '从 1931 年 Ruska 首台电子显微镜到 2026 年 AI 自主实验，梳理电子源、像差校正器、单色器、探测器与样品杆的演进脉络。',
    tag: '22 个里程碑 · 8 大模块',
    link: '/tem/hardware',
    accent: '#C4793A',
  },
  {
    icon: null,
    customIcon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    title: '技术详解',
    subtitle: 'Techniques',
    description: '从成像、衍射、谱学到相位/三维与前沿技术，每个技术独立成页：原理、硬件要求、操作要点、典型误区与对比表。',
    tag: '20+ 技术专题',
    link: '/tem/techniques-imaging',
    accent: '#2A5A52',
  },
  {
    icon: null,
    customIcon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2l10.4 6v12L12 26 1.6 20V8z" transform="scale(0.9) translate(1.2,1.2)" />
        <path d="M12 2v12" transform="scale(0.9) translate(1.2,1.2)" />
        <path d="M12 14l10.4-6" transform="scale(0.9) translate(1.2,1.2)" />
        <path d="M12 14L1.6 8" transform="scale(0.9) translate(1.2,1.2)" />
      </svg>
    ),
    title: '应用场景',
    subtitle: 'Applications',
    description: '按六大场景族组织——半导体、硬材料、能源化学、低维量子、软物质生物、前沿交叉。每族给出核心问题、技术组合与学习路径。',
    tag: '6 大场景族 · 技术矩阵',
    link: '/tem/applications',
    accent: '#7B8B6E',
  },
  {
    icon: null,
    customIcon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="4" y="4" width="16" height="20" rx="2" />
        <rect x="4" y="8" width="16" height="1" />
        <path d="M8 4V2" />
        <path d="M16 4V2" />
      </svg>
    ),
    title: '参考资料',
    subtitle: 'References',
    description: '70+ 篇学术文献、24 份内部培训资料精要、60+ 条术语中英对照表，以及光路图等核心资产。',
    tag: '66 篇文献 · 70 条术语',
    link: '/tem/references',
    accent: '#8B7B6B',
  },
];

function SectionCards() {
  return (
    <section id="sections" className="bg-bg-primary py-32">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeadingBlock
          label="四大板块"
          heading="系统化的 TEM 知识架构"
          description="从硬件原理到工业实践，每个板块都是独立而互联的知识单元。"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12"
        >
          {cards.map((card) => (
            <motion.div key={card.title} variants={cardVariant}>
              <Link
                to={card.link}
                className="group block h-full bg-bg-secondary border border-border-light rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  boxShadow: '0 0 0 rgba(0,0,0,0)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(0,0,0,0.06)';
                  (e.currentTarget as HTMLElement).style.borderColor = '#D5CFC6';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 0 0 rgba(0,0,0,0)';
                  (e.currentTarget as HTMLElement).style.borderColor = '#E5E0D8';
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: `${card.accent}14` }}
                >
                  {card.customIcon ? (
                    <span style={{ color: card.accent }}>{card.customIcon}</span>
                  ) : (
                    <img src={card.icon!} alt="" className="w-6 h-6" style={{ color: card.accent }} />
                  )}
                </div>

                <h4 className="text-[1.125rem] font-semibold text-text-primary mb-0.5">{card.title}</h4>
                <p className="text-[0.875rem] text-text-tertiary mb-3">{card.subtitle}</p>
                <p className="text-[0.9375rem] leading-[1.7] text-text-secondary mb-4 line-clamp-3">
                  {card.description}
                </p>

                <span
                  className="inline-block text-[0.75rem] font-medium px-2.5 py-1 rounded-md mb-4"
                  style={{
                    backgroundColor: `${card.accent}22`,
                    color: card.accent,
                  }}
                >
                  {card.tag}
                </span>

                <p className="text-[0.875rem] font-medium text-text-accent group-hover:underline">
                  进入板块 &rarr;
                </p>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- CTA ---------- */
function CTASection() {
  return (
    <section className="bg-bg-primary py-32">
      <div className="max-w-[800px] mx-auto px-6 text-center">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          custom={0}
          className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-semibold text-text-primary mb-6"
        >
          开始你的 TEM 学习之旅
        </motion.h2>

        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          custom={0.1}
          className="text-[1rem] leading-[1.75] text-text-secondary mb-10"
        >
          无论你是刚接触电镜的研究生，还是寻求技术突破的半导体工程师，这里都有你需要的技术路径。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          <Link
            to="/tem/hardware"
            className="inline-flex items-center px-8 py-3.5 rounded-lg font-medium text-text-inverse transition-all duration-200 hover:scale-[1.02]"
            style={{
              backgroundColor: '#2A5A52',
              boxShadow: '0 4px 16px rgba(42,90,82,0.25)',
            }}
          >
            浏览全部内容
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Reusable Section Heading Block ---------- */
function SectionHeadingBlock({ label, heading, description }: { label: string; heading: string; description: string }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={fadeUp}
      custom={0}
      className="mb-10"
    >
      <p className="text-[0.75rem] font-medium uppercase tracking-[0.1em] text-text-accent mb-3">
        {label}
      </p>
      <h2 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-semibold text-text-primary mb-4 leading-snug">
        {heading}
      </h2>
      <div className="w-10 h-[1px] bg-border-medium mb-4" />
      <p className="text-[0.9375rem] leading-[1.7] text-text-secondary max-w-[640px]">
        {description}
      </p>
    </motion.div>
  );
}

/* ---------- Page Export ---------- */
export default function TemHome() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SectionCards />
      <CTASection />
    </>
  );
}
