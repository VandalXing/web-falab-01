import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, FileText } from 'lucide-react';
import { docGroups } from './references-data';

export default function InternalDocs() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ G1: true });

  const toggleGroup = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-4">
      {docGroups.map((group, index) => (
        <motion.div
          key={group.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.08, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
          className="rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] overflow-hidden"
        >
          {/* Group Header */}
          <button
            onClick={() => toggleGroup(group.id)}
            className="w-full flex items-center justify-between px-5 py-4 hover:bg-[#F5F1EB] transition-colors duration-200"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-[#2A5A52] text-white">
                {group.id}
              </span>
              <h3 className="text-base font-semibold text-[#1A1816]">{group.title}</h3>
              <span className="text-xs text-[#9A9389]">{group.docs.length} 份文档</span>
            </div>
            <motion.div
              animate={{ rotate: expanded[group.id] ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="w-5 h-5 text-[#5C5650]" />
            </motion.div>
          </button>

          {/* Expanded Content */}
          <AnimatePresence>
            {expanded[group.id] && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
                className="overflow-hidden"
              >
                <div className="px-5 pb-4">
                  <div className="overflow-x-auto rounded-lg border border-[#E5E0D8]">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-[#EDE8E0]">
                          <th className="text-left px-3 py-2.5 font-semibold text-[#1A1816] whitespace-nowrap">#</th>
                          <th className="text-left px-3 py-2.5 font-semibold text-[#1A1816] min-w-[240px]">文件名</th>
                          <th className="text-left px-3 py-2.5 font-semibold text-[#1A1816]">内容描述</th>
                        </tr>
                      </thead>
                      <tbody>
                        {group.docs.map((doc, i) => (
                          <tr
                            key={doc.id}
                            className={`border-t border-[#E5E0D8] ${
                              i % 2 === 0 ? 'bg-[#FAF8F5]' : 'bg-[#F5F1EB]'
                            } hover:bg-[#F5ECD8]/30 transition-colors`}
                          >
                            <td className="px-3 py-3 text-[#9A9389] whitespace-nowrap">{doc.id}</td>
                            <td className="px-3 py-3">
                              <div className="flex items-center gap-2">
                                <FileText className="w-3.5 h-3.5 text-[#2A5A52] flex-shrink-0" />
                                <span className="font-medium text-[#1A1816] text-sm">{doc.filename}</span>
                              </div>
                            </td>
                            <td className="px-3 py-3 text-[#5C5650] text-sm leading-relaxed">{doc.description}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
}
