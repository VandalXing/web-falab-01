import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, BookOpen, Cpu, FlaskConical } from 'lucide-react';
import type { ScenarioFamily } from './applications-data';

interface ScenarioCardProps {
  scenario: ScenarioFamily;
  index: number;
}

export default function ScenarioCard({ scenario, index }: ScenarioCardProps) {
  const [expandedCase, setExpandedCase] = useState<number | null>(null);

  return (
    <motion.section
      id={`scenario-${index + 1}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
      className="relative rounded-xl border border-[#E5E0D8] bg-[#F5F1EB] p-6 md:p-8 mb-8 overflow-hidden"
    >
      {/* Large background number */}
      <div
        className="absolute top-4 right-6 md:right-10 font-serif text-[clamp(3rem,6vw,5rem)] font-bold leading-none select-none pointer-events-none"
        style={{ color: scenario.accentColor, opacity: 0.15 }}
      >
        {scenario.number}
      </div>

      {/* Card Header */}
      <div className="relative z-10 mb-6">
        <span
          className="inline-block px-3 py-1 rounded-md text-xs font-medium tracking-wide mb-3"
          style={{ backgroundColor: `${scenario.accentColor}18`, color: scenario.accentColor }}
        >
          场景族 {scenario.number}
        </span>
        <h2 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-semibold text-[#1A1816] leading-tight tracking-tight">
          {scenario.title}
        </h2>
        <p className="text-[#5C5650] text-lg mt-1 font-medium">{scenario.titleEn}</p>
        <div
          className="w-10 h-[2px] mt-4"
          style={{ backgroundColor: scenario.accentColor }}
        />
      </div>

      {/* Core Problem */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
        className="bg-[#FAF8F5] rounded-xl p-5 md:p-6 mb-6 border border-[#E5E0D8]"
      >
        <div className="flex items-center gap-2 mb-3">
          <BookOpen className="w-4 h-4 text-[#2A5A52]" />
          <span className="text-xs font-medium uppercase tracking-widest text-[#2A5A52]">核心问题</span>
        </div>
        <p className="text-[#1A1816] leading-relaxed text-[0.9375rem] md:text-base">{scenario.coreProblem}</p>
      </motion.div>

      {/* Technique Combination Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
        className="mb-6"
      >
        <div className="flex items-center gap-2 mb-3">
          <FlaskConical className="w-4 h-4 text-[#2A5A52]" />
          <span className="text-xs font-medium uppercase tracking-widest text-[#2A5A52]">常用技术组合</span>
        </div>
        <div className="overflow-x-auto rounded-lg border border-[#E5E0D8]">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#EDE8E0]">
                <th className="text-left px-4 py-3 font-semibold text-[#1A1816] whitespace-nowrap">技术</th>
                <th className="text-left px-4 py-3 font-semibold text-[#1A1816]">在该场景中的作用</th>
              </tr>
            </thead>
            <tbody>
              {scenario.techniques.map((tech, i) => (
                <tr
                  key={i}
                  className={`${i % 2 === 0 ? 'bg-[#FAF8F5]' : 'bg-[#F5F1EB]'} hover:bg-[#F5ECD8] transition-colors duration-150`}
                >
                  <td className="px-4 py-3 font-medium text-[#1A1816] whitespace-nowrap">
                    {tech.link ? (
                      <a
                        href={tech.link}
                        className="inline-flex items-center gap-1 text-[#2A5A52] hover:underline"
                      >
                        {tech.name}
                        <ChevronRight className="w-3 h-3" />
                      </a>
                    ) : (
                      tech.name
                    )}
                  </td>
                  <td className="px-4 py-3 text-[#5C5650]">{tech.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Hardware Requirements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
        className="mb-6"
      >
        <div className="flex items-center gap-2 mb-3">
          <Cpu className="w-4 h-4 text-[#2A5A52]" />
          <span className="text-xs font-medium uppercase tracking-widest text-[#2A5A52]">关键硬件</span>
        </div>
        <ul className="space-y-2">
          {scenario.hardware.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <span
                className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: scenario.accentColor }}
              />
              <span className="text-[#1A1816] text-[0.9375rem] leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Case Studies */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, delay: 0.25, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
        className="mb-6"
      >
        <div className="flex items-center gap-2 mb-3">
          <BookOpen className="w-4 h-4 text-[#2A5A52]" />
          <span className="text-xs font-medium uppercase tracking-widest text-[#2A5A52]">典型案例</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {scenario.cases.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className={`bg-[#FAF8F5] rounded-lg p-4 border border-[#E5E0D8] cursor-pointer transition-all duration-200 ${
                expandedCase === i ? 'ring-1 ring-[#2A5A52]' : 'hover:shadow-md'
              }`}
              onClick={() => setExpandedCase(expandedCase === i ? null : i)}
            >
              <div className="flex items-start justify-between">
                <span className="text-xs font-medium text-[#9A9389] mr-2">{String(i + 1).padStart(2, '0')}</span>
                <h4 className="text-sm font-semibold text-[#1A1816] flex-1 leading-snug">{c.title}</h4>
              </div>
              <p className="text-xs text-[#5C5650] mt-2 leading-relaxed">{c.description}</p>
              {c.citation && (
                <span className="inline-block mt-2 text-[10px] text-[#9A9389] bg-[#EDE8E0] px-2 py-0.5 rounded">
                  {c.citation}
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Learning Path */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, delay: 0.3, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
      >
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="w-4 h-4 text-[#2A5A52]" />
          <span className="text-xs font-medium uppercase tracking-widest text-[#2A5A52]">学习路径建议</span>
        </div>
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-[11px] top-6 bottom-6 w-[2px] bg-[#E5E0D8]" />
          <div className="space-y-4">
            {scenario.learningPath.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.12 * i }}
                className="flex items-start gap-4 relative"
              >
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0 mt-0.5 z-10"
                  style={{ backgroundColor: scenario.accentColor }}
                >
                  {step.number}
                </div>
                <div className="flex-1 pb-2">
                  <span className="text-sm font-semibold text-[#1A1816]">{step.title}</span>
                  <p className="text-sm text-[#5C5650] mt-0.5 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
}
