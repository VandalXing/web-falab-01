import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, LayoutGrid, Table2, X } from 'lucide-react';
import { terminology } from './references-data';

const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export default function Terminology() {
  const [search, setSearch] = useState('');
  const [activeLetter, setActiveLetter] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'table' | 'card'>('table');

  const filtered = useMemo(() => {
    let result = [...terminology];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (t) =>
          t.chinese.toLowerCase().includes(q) ||
          t.english.toLowerCase().includes(q) ||
          t.abbreviation.toLowerCase().includes(q)
      );
    }

    if (activeLetter) {
      result = result.filter((t) =>
        t.english.toUpperCase().startsWith(activeLetter)
      );
    }

    return result;
  }, [search, activeLetter]);

  const highlightMatch = (text: string, query: string) => {
    if (!query.trim()) return text;
    const q = query.toLowerCase();
    const idx = text.toLowerCase().indexOf(q);
    if (idx === -1) return text;
    return (
      <>
        {text.slice(0, idx)}
        <mark className="bg-[#F5ECD8] text-[#1A1816] px-0.5 rounded">{text.slice(idx, idx + q.length)}</mark>
        {text.slice(idx + q.length)}
      </>
    );
  };

  return (
    <div>
      {/* Search + Controls */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9A9389]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索术语..."
            className="w-full pl-10 pr-10 py-2.5 bg-[#F5F1EB] border border-[#E5E0D8] rounded-lg text-sm text-[#1A1816] placeholder:text-[#9A9389] focus:outline-none focus:ring-2 focus:ring-[#2A5A52]/30 focus:border-[#2A5A52] transition-all"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9A9389] hover:text-[#1A1816]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('table')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium transition-all ${
              viewMode === 'table'
                ? 'bg-[#2A5A52] text-white'
                : 'bg-[#F5F1EB] text-[#5C5650] hover:bg-[#EDE8E0]'
            }`}
          >
            <Table2 className="w-3.5 h-3.5" />
            表格视图
          </button>
          <button
            onClick={() => setViewMode('card')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium transition-all ${
              viewMode === 'card'
                ? 'bg-[#2A5A52] text-white'
                : 'bg-[#F5F1EB] text-[#5C5650] hover:bg-[#EDE8E0]'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            卡片视图
          </button>
        </div>
      </div>

      {/* Letter Index */}
      <div className="flex flex-wrap gap-1 mb-6">
        <button
          onClick={() => setActiveLetter(null)}
          className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
            activeLetter === null
              ? 'bg-[#2A5A52] text-white'
              : 'bg-[#F5F1EB] text-[#5C5650] hover:bg-[#EDE8E0]'
          }`}
        >
          全部
        </button>
        {letters.map((letter) => {
          const hasMatch = terminology.some((t) =>
            t.english.toUpperCase().startsWith(letter)
          );
          return (
            <button
              key={letter}
              onClick={() => setActiveLetter(activeLetter === letter ? null : letter)}
              disabled={!hasMatch}
              className={`px-2 py-1 rounded-md text-xs font-medium transition-all ${
                activeLetter === letter
                  ? 'bg-[#2A5A52] text-white'
                  : hasMatch
                    ? 'bg-[#F5F1EB] text-[#5C5650] hover:bg-[#EDE8E0]'
                    : 'bg-[#F5F1EB]/50 text-[#9A9389]/50 cursor-not-allowed'
              }`}
            >
              {letter}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {viewMode === 'table' ? (
          <motion.div
            key="table"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-x-auto rounded-xl border border-[#E5E0D8]"
          >
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#EDE8E0]">
                  <th className="text-left px-4 py-3 font-semibold text-[#1A1816]">中文术语</th>
                  <th className="text-left px-4 py-3 font-semibold text-[#1A1816]">English Term</th>
                  <th className="text-left px-4 py-3 font-semibold text-[#1A1816]">缩写/备注</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {filtered.map((term, i) => (
                    <motion.tr
                      key={`${term.chinese}-${term.english}`}
                      layout
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.2, delay: i * 0.01 }}
                      className={`border-t border-[#E5E0D8] ${
                        i % 2 === 0 ? 'bg-[#FAF8F5]' : 'bg-[#F5F1EB]'
                      } hover:bg-[#F5ECD8]/30 transition-colors`}
                    >
                      <td className="px-4 py-3 font-medium text-[#1A1816]">
                        {highlightMatch(term.chinese, search)}
                      </td>
                      <td className="px-4 py-3 text-[#5C5650]">
                        {highlightMatch(term.english, search)}
                      </td>
                      <td className="px-4 py-3">
                        <code className="text-xs bg-[#F0EDE6] text-[#5C5650] px-2 py-0.5 rounded font-mono">
                          {highlightMatch(term.abbreviation, search)}
                        </code>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="py-12 text-center text-[#9A9389]">未找到匹配的术语</div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="card"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
          >
            <AnimatePresence>
              {filtered.map((term, i) => (
                <motion.div
                  key={`${term.chinese}-${term.english}`}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: i * 0.01 }}
                  className="bg-[#F5F1EB] rounded-lg p-4 border border-[#E5E0D8] hover:shadow-md transition-shadow"
                >
                  <h4 className="text-base font-semibold text-[#1A1816] mb-1">
                    {highlightMatch(term.chinese, search)}
                  </h4>
                  <p className="text-sm text-[#5C5650] mb-2">
                    {highlightMatch(term.english, search)}
                  </p>
                  <code className="inline-block text-xs bg-[#F0EDE6] text-[#5C5650] px-2 py-0.5 rounded font-mono">
                    {highlightMatch(term.abbreviation, search)}
                  </code>
                </motion.div>
              ))}
            </AnimatePresence>
            {filtered.length === 0 && (
              <div className="col-span-full py-12 text-center text-[#9A9389]">未找到匹配的术语</div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
