import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import PapersTable from '@/components/apps-refs/PapersTable';
import InternalDocs from '@/components/apps-refs/InternalDocs';
import Terminology from '@/components/apps-refs/Terminology';

type TabKey = 'papers' | 'docs' | 'terms';

const tabs: { key: TabKey; label: string; count: number }[] = [
  { key: 'papers', label: '学术文献', count: 66 },
  { key: 'docs', label: '内部资料', count: 24 },
  { key: 'terms', label: '术语对照', count: 70 },
];

export default function References() {
  const [activeTab, setActiveTab] = useState<TabKey>('papers');

  return (
    <div className="min-h-[100dvh] bg-[#FAF8F5]">
      {/* Hero Section */}
      <section className="relative bg-[#F5F1EB] min-h-[40vh] flex items-center">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: 'url(/references-hero.png)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#F5F1EB]/80" />

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-6 py-16 md:py-20 w-full">
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="mb-6"
          >
            <ol className="flex items-center gap-2 text-sm text-[#9A9389]">
              <li>
                <a href="#/tem" className="hover:text-[#2A5A52] transition-colors">首页</a>
              </li>
              <ChevronRight className="w-3 h-3" />
              <li className="text-[#5C5650]">参考资料</li>
            </ol>
          </motion.nav>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
          >
            <h1 className="font-serif text-[clamp(2.5rem,5vw,4rem)] font-bold text-[#1A1816] leading-tight tracking-tight">
              参考资料
            </h1>
            <p className="text-[clamp(1.25rem,2vw,1.75rem)] text-[#5C5650] mt-2 font-medium">
              References
            </p>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
            className="mt-6 max-w-[720px] text-[#5C5650] text-[0.9375rem] md:text-base leading-relaxed"
          >
            本站内容合并自硬件发展、应用场景与前沿技术三大研究简报，以及 G1-G7 七大主题的内部培训资料精读摘要。所有事实均标注来源。
          </motion.p>
        </div>
      </section>

      {/* Tab Navigation */}
      <div className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E5E0D8]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <div className="flex items-center gap-1 py-3">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === tab.key
                    ? 'bg-[#2A5A52] text-white'
                    : 'text-[#5C5650] hover:bg-[#F5F1EB]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                    activeTab === tab.key
                      ? 'bg-[#C4793A] text-white'
                      : 'bg-[#E4DCCF] text-[#7B6B5C]'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <section className="py-8 md:py-12 bg-[#FAF8F5]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <AnimatePresence mode="wait">
            {activeTab === 'papers' && (
              <motion.div
                key="papers"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <PapersTable />
              </motion.div>
            )}
            {activeTab === 'docs' && (
              <motion.div
                key="docs"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <InternalDocs />
              </motion.div>
            )}
            {activeTab === 'terms' && (
              <motion.div
                key="terms"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <Terminology />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Footer spacer */}
      <div className="h-16 bg-[#FAF8F5]" />
    </div>
  );
}
