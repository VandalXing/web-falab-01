import { motion } from 'framer-motion'

interface TableRow {
  [key: string]: string
}

interface ComparisonTableProps {
  headers: string[]
  rows: TableRow[]
  highlightRows?: number[]
  highlightCols?: number[]
  caption?: string
  compact?: boolean
}

export default function ComparisonTable({
  headers,
  rows,
  highlightRows = [],
  highlightCols = [],
  caption,
  compact = false,
}: ComparisonTableProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
      className="overflow-x-auto"
    >
      <table className="w-full border-collapse border border-[#E5E0D8] rounded-lg overflow-hidden">
        <thead>
          <tr className="bg-[#F5F1EB]">
            {headers.map((h, i) => (
              <th
                key={i}
                className={`border border-[#E5E0D8] text-left text-[#1A1816] font-semibold ${compact ? 'text-xs px-3 py-2' : 'text-sm px-4 py-3'}`}
                style={highlightCols.includes(i) ? { backgroundColor: '#F5ECD8' } : undefined}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr
              key={ri}
              className={`transition-colors duration-150 hover:bg-[#F5ECD8] ${ri % 2 === 0 ? 'bg-[#FAF8F5]' : 'bg-[#F5F1EB]'}`}
              style={highlightRows.includes(ri) ? { backgroundColor: '#F5ECD8' } : undefined}
            >
              {headers.map((h, ci) => (
                <td
                  key={ci}
                  className={`border border-[#E5E0D8] text-[#1A1816] ${compact ? 'text-xs px-3 py-2' : 'text-sm px-4 py-3'}`}
                >
                  {row[h]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {caption && (
        <p className="mt-2 text-xs text-[#9A9389] text-center">{caption}</p>
      )}
    </motion.div>
  )
}
