import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ExternalLink, ArrowUpDown, Star } from 'lucide-react';
import { papers } from './references-data';

type SortField = 'year' | 'citations' | null;
type SortDir = 'asc' | 'desc';
type FilterCategory = 'all' | 'hardware' | 'application' | 'frontier';

const categoryLabels: Record<FilterCategory, string> = {
  all: '全部',
  hardware: '硬件发展',
  application: '应用场景',
  frontier: '前沿技术',
};

export default function PapersTable() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [sortField, setSortField] = useState<SortField>(null);
  const [sortDir, setSortDir] = useState<SortDir>('desc');

  const filtered = useMemo(() => {
    let result = [...papers];

    if (filter !== 'all') {
      result = result.filter((p) => p.category === filter);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.authors.toLowerCase().includes(q) ||
          p.journal.toLowerCase().includes(q)
      );
    }

    if (sortField) {
      result.sort((a, b) => {
        const av = sortField === 'year' ? a.year : (a.citations ?? 0);
        const bv = sortField === 'year' ? b.year : (b.citations ?? 0);
        return sortDir === 'asc' ? (av as number) - (bv as number) : (bv as number) - (av as number);
      });
    }

    return result;
  }, [search, filter, sortField, sortDir]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('desc');
    }
  };

  return (
    <div>
      {/* Search + Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9A9389]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索标题、作者、期刊..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#F5F1EB] border border-[#E5E0D8] rounded-lg text-sm text-[#1A1816] placeholder:text-[#9A9389] focus:outline-none focus:ring-2 focus:ring-[#2A5A52]/30 focus:border-[#2A5A52] transition-all"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9A9389] hover:text-[#1A1816]"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {(Object.keys(categoryLabels) as FilterCategory[]).map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
              filter === cat
                ? 'bg-[#2A5A52] text-white'
                : 'bg-[#F5F1EB] text-[#5C5650] hover:bg-[#EDE8E0]'
            }`}
          >
            {categoryLabels[cat]}
            <span className={`ml-1.5 text-[10px] ${filter === cat ? 'text-white/70' : 'text-[#9A9389]'}`}>
              {cat === 'all'
                ? papers.length
                : papers.filter((p) => p.category === cat).length}
            </span>
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-[#E5E0D8]">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#EDE8E0]">
              <th className="text-left px-3 py-3 font-semibold text-[#1A1816] whitespace-nowrap">#</th>
              <th className="text-left px-3 py-3 font-semibold text-[#1A1816] min-w-[280px]">标题</th>
              <th className="text-left px-3 py-3 font-semibold text-[#1A1816]">作者</th>
              <th
                className="text-left px-3 py-3 font-semibold text-[#1A1816] cursor-pointer hover:text-[#2A5A52] transition-colors whitespace-nowrap"
                onClick={() => handleSort('year')}
              >
                <span className="flex items-center gap-1">
                  年份
                  <ArrowUpDown className="w-3 h-3" />
                </span>
              </th>
              <th className="text-left px-3 py-3 font-semibold text-[#1A1816]">期刊</th>
              <th
                className="text-left px-3 py-3 font-semibold text-[#1A1816] cursor-pointer hover:text-[#2A5A52] transition-colors whitespace-nowrap"
                onClick={() => handleSort('citations')}
              >
                <span className="flex items-center gap-1">
                  引用
                  <ArrowUpDown className="w-3 h-3" />
                </span>
              </th>
              <th className="text-left px-3 py-3 font-semibold text-[#1A1816] whitespace-nowrap">链接</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence mode="popLayout">
              {filtered.map((paper, index) => (
                <motion.tr
                  key={paper.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, delay: index * 0.02 }}
                  className={`border-t border-[#E5E0D8] transition-colors duration-150 ${
                    paper.starred
                      ? 'bg-[#F5ECD8]/30 border-l-[3px] border-l-[#C4793A]'
                      : index % 2 === 0
                        ? 'bg-[#FAF8F5]'
                        : 'bg-[#F5F1EB]'
                  } hover:bg-[#F5ECD8]/40`}
                >
                  <td className="px-3 py-3 text-[#9A9389] whitespace-nowrap">{paper.id}</td>
                  <td className="px-3 py-3">
                    <div className="flex items-start gap-2">
                      {paper.starred && (
                        <Star className="w-3.5 h-3.5 text-[#C4793A] mt-0.5 flex-shrink-0 fill-[#C4793A]" />
                      )}
                      <span className="font-medium text-[#1A1816] hover:text-[#2A5A52] transition-colors leading-snug">
                        {paper.title}
                      </span>
                      {paper.starred && (
                        <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-[#C4793A]/12 text-[#C4793A] flex-shrink-0">
                          高被引
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-3 py-3 text-[#5C5650] whitespace-nowrap">{paper.authors}</td>
                  <td className="px-3 py-3 text-[#5C5650] whitespace-nowrap">{paper.year}</td>
                  <td className="px-3 py-3 text-[#5C5650] italic whitespace-nowrap">{paper.journal}</td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    {paper.citations !== null ? (
                      <span
                        className={`font-medium ${
                          (paper.citations ?? 0) > 100 ? 'text-[#C4793A] font-bold' : 'text-[#5C5650]'
                        }`}
                      >
                        {paper.citations}
                      </span>
                    ) : (
                      <span className="text-[#9A9389]">--</span>
                    )}
                  </td>
                  <td className="px-3 py-3">
                    {paper.link ? (
                      <a
                        href={paper.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#F5F1EB] text-[#2A5A52] hover:bg-[#2A5A52] hover:text-white transition-all"
                        title="打开链接"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="text-[#9A9389]">--</span>
                    )}
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-12 text-center text-[#9A9389]">未找到匹配的文献</div>
        )}
      </div>
    </div>
  );
}
