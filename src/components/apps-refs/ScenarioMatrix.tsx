import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { matrixData, matrixScenarios } from './applications-data';
import type { MatrixRow } from './applications-data';

function MatrixCell({
  value,
  rowIndex,
  colIndex,
  technique,
  scenario,
  hoveredRow,
  hoveredCol,
  onHover,
}: {
  value: '' | 'O' | 'OO' | 'OOO';
  rowIndex: number;
  colIndex: number;
  technique: string;
  scenario: string;
  hoveredRow: number | null;
  hoveredCol: number | null;
  onHover: (row: number | null, col: number | null) => void;
}) {
  const [showTooltip, setShowTooltip] = useState(false);

  const getBgColor = () => {
    if (value === '') return 'bg-transparent';
    if (value === 'O') return 'bg-[#E4DCCF]';
    if (value === 'OO') return 'bg-[#C4793A]/30';
    return 'bg-[#C4793A]/70 text-white';
  };

  const getLabel = () => {
    if (value === '') return '不适用';
    if (value === 'O') return '常用';
    if (value === 'OO') return '核心';
    return '定义性技术';
  };

  const isHighlighted = hoveredRow === rowIndex || hoveredCol === colIndex;
  const isDimmed = (hoveredRow !== null && hoveredRow !== rowIndex) || (hoveredCol !== null && hoveredCol !== colIndex);

  return (
    <td
      className="relative p-0"
      onMouseEnter={() => {
        onHover(rowIndex, colIndex);
        setShowTooltip(true);
      }}
      onMouseLeave={() => {
        onHover(null, null);
        setShowTooltip(false);
      }}
    >
      <div
        className={`w-full min-w-[56px] h-10 flex items-center justify-center transition-all duration-200 ${getBgColor()} ${
          isHighlighted ? 'ring-2 ring-[#2A5A52] z-10' : ''
        } ${isDimmed ? 'opacity-40' : 'opacity-100'}`}
      >
        {value === 'OOO' ? (
          <span className="text-xs font-bold">OOO</span>
        ) : value === 'OO' ? (
          <span className="text-xs font-semibold text-[#7B6B5C]">OO</span>
        ) : value === 'O' ? (
          <span className="w-3 h-3 rounded-full bg-[#C4793A]/50" />
        ) : null}
      </div>
      {showTooltip && value !== '' && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 pointer-events-none">
          <div className="bg-[#2C2824] text-[#FAF8F5] text-xs rounded-lg px-3 py-2 shadow-xl whitespace-nowrap">
            <div className="font-semibold">{technique}</div>
            <div className="text-[#9A9389] mt-0.5">{scenario}</div>
            <div className="text-[#C4793A] mt-1 font-medium">{getLabel()}</div>
          </div>
          <div className="w-2 h-2 bg-[#2C2824] rotate-45 absolute left-1/2 -translate-x-1/2 -bottom-1" />
        </div>
      )}
    </td>
  );
}

export default function ScenarioMatrix() {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const [hoveredCol, setHoveredCol] = useState<number | null>(null);

  const handleHover = useCallback((row: number | null, col: number | null) => {
    setHoveredRow(row);
    setHoveredCol(col);
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
      className="py-16 md:py-24 bg-[#F5F1EB]"
    >
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        {/* Section Heading */}
        <div className="text-center mb-10">
          <span className="text-xs font-medium uppercase tracking-[0.1em] text-[#2A5A52]">MATRIX</span>
          <h2 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-semibold text-[#1A1816] mt-2 tracking-tight">
            场景 × 技术 对应矩阵
          </h2>
          <div className="w-10 h-[2px] bg-[#D5CFC6] mx-auto mt-4 mb-4" />
          <p className="text-[#5C5650] text-[0.9375rem] max-w-2xl mx-auto leading-relaxed">
            横向阅读一行，判断某项技术覆盖哪些场景；纵向阅读一列，获取某一场景的推荐技术组合。
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-6 text-xs text-[#5C5650]">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#E4DCCF] border border-[#D5CFC6]" />
            <span>O 常用</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#C4793A]/30 border border-[#C4793A]/50" />
            <span>OO 核心</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#C4793A]/70 border border-[#C4793A]" />
            <span>OOO 定义性技术</span>
          </div>
        </div>

        {/* Matrix Table */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
          className="overflow-x-auto rounded-xl border border-[#E5E0D8] shadow-sm"
        >
          <table className="w-full text-xs md:text-sm">
            <thead>
              <tr className="bg-[#EDE8E0]">
                <th className="sticky left-0 z-20 bg-[#EDE8E0] px-3 py-3 text-left font-semibold text-[#1A1816] border-r border-[#E5E0D8] whitespace-nowrap min-w-[140px]">
                  技术 \ 场景族
                </th>
                {matrixScenarios.map((s, i) => (
                  <th
                    key={i}
                    className={`px-2 py-3 text-center font-semibold text-[#1A1816] min-w-[80px] md:min-w-[100px] border-r border-[#E5E0D8] last:border-r-0 transition-colors duration-200 ${
                      hoveredCol === i ? 'bg-[#F5ECD8]' : ''
                    }`}
                  >
                    <span className="inline-block max-w-[100px] leading-tight">{s}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matrixData.map((row: MatrixRow, ri) => (
                <tr
                  key={ri}
                  className={`border-t border-[#E5E0D8] transition-colors duration-200 ${
                    hoveredRow === ri ? 'bg-[#F5ECD8]/50' : ri % 2 === 0 ? 'bg-[#FAF8F5]' : 'bg-[#F5F1EB]'
                  }`}
                >
                  <td className="sticky left-0 z-10 bg-inherit px-3 py-2.5 font-medium text-[#1A1816] border-r border-[#E5E0D8] whitespace-nowrap">
                    {row.technique}
                  </td>
                  {row.cells.map((cell, ci) => (
                    <MatrixCell
                      key={ci}
                      value={cell}
                      rowIndex={ri}
                      colIndex={ci}
                      technique={row.technique}
                      scenario={matrixScenarios[ci]}
                      hoveredRow={hoveredRow}
                      hoveredCol={hoveredCol}
                      onHover={handleHover}
                    />
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        <p className="text-xs text-[#9A9389] mt-4 text-center">
          提示：悬停单元格查看详细说明；同行/同列高亮辅助阅读
        </p>
      </div>
    </motion.section>
  );
}
