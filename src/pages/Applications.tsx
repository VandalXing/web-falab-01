import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { scenarioFamilies, overviewTableData } from '@/components/apps-refs/applications-data';
import ScenarioCard from '@/components/apps-refs/ScenarioCard';
import ScenarioMatrix from '@/components/apps-refs/ScenarioMatrix';

export default function Applications() {
  return (
    <div className="min-h-[100dvh] bg-[#FAF8F5]">
      {/* Hero Section */}
      <section className="relative bg-[#F5F1EB] min-h-[45vh] flex items-center">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: 'url(/applications-hero.png)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#F5F1EB]/80" />

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-6 py-16 md:py-24 w-full">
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
              <li className="text-[#5C5650]">应用场景</li>
            </ol>
          </motion.nav>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
          >
            <h1 className="font-serif text-[clamp(2.5rem,5vw,4rem)] font-bold text-[#1A1816] leading-tight tracking-tight">
              应用场景
            </h1>
            <p className="text-[clamp(1.25rem,2vw,1.75rem)] text-[#5C5650] mt-2 font-medium">
              Applications
            </p>
          </motion.div>

          {/* Core Principle Quote */}
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
            className="mt-8 max-w-3xl"
          >
            <p className="font-serif text-[clamp(1.25rem,2.5vw,1.75rem)] text-[#1A1816] italic leading-relaxed">
              "应用场景决定技术组合，而非反过来。"
            </p>
            <p className="text-[#5C5650] mt-3 text-[0.9375rem] md:text-base leading-relaxed">
              同一个物理信号通道在半导体应变计量、电池界面分析和二维材料缺陷识别中承担着完全不同的角色。
            </p>
          </motion.blockquote>

          {/* Quick Overview Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
            className="mt-10 overflow-x-auto"
          >
            <table className="w-full text-xs md:text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#D5CFC6]">
                  <th className="text-left py-2 pr-4 font-semibold text-[#1A1816] whitespace-nowrap">场景族</th>
                  <th className="text-left py-2 pr-4 font-semibold text-[#1A1816]">核心特征</th>
                  <th className="text-left py-2 pr-4 font-semibold text-[#1A1816]">代表性技术组合</th>
                  <th className="text-left py-2 font-semibold text-[#1A1816]">关键硬件</th>
                </tr>
              </thead>
              <tbody>
                {overviewTableData.map((row, i) => (
                  <tr key={i} className="border-b border-[#E5E0D8] hover:bg-[#FAF8F5]/50 transition-colors">
                    <td className="py-2.5 pr-4 font-medium text-[#1A1816] whitespace-nowrap">{row.scenario}</td>
                    <td className="py-2.5 pr-4 text-[#5C5650]">{row.feature}</td>
                    <td className="py-2.5 pr-4 text-[#5C5650]">{row.tech}</td>
                    <td className="py-2.5 text-[#5C5650]">{row.hardware}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* Scenario Family Cards */}
      <section className="py-16 md:py-24 bg-[#FAF8F5]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          {/* Section heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
            className="text-center mb-12"
          >
            <span className="text-xs font-medium uppercase tracking-[0.1em] text-[#2A5A52]">SCENARIOS</span>
            <h2 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-semibold text-[#1A1816] mt-2 tracking-tight">
              六大场景族
            </h2>
            <div className="w-10 h-[2px] bg-[#D5CFC6] mx-auto mt-4" />
          </motion.div>

          {scenarioFamilies.map((scenario, index) => (
            <ScenarioCard key={scenario.number} scenario={scenario} index={index} />
          ))}
        </div>
      </section>

      {/* Scenario × Technique Matrix */}
      <ScenarioMatrix />

      {/* Footer spacer */}
      <div className="h-16 bg-[#FAF8F5]" />
    </div>
  );
}
