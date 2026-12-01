import { motion } from 'framer-motion'

interface DataTableProps {
  headers: string[]
  rows: (string | React.ReactNode)[][]
  caption?: string
}

export default function DataTable({ headers, rows, caption }: DataTableProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
      className="my-6 overflow-x-auto"
    >
      {caption && (
        <p
          className="mb-3 font-medium"
          style={{ fontSize: '0.9375rem', color: '#1A1816' }}
        >
          {caption}
        </p>
      )}
      <table className="w-full text-left border-collapse" style={{ fontSize: '0.875rem' }}>
        <thead>
          <tr style={{ backgroundColor: '#F5F1EB' }}>
            {headers.map((h, i) => (
              <th
                key={i}
                className="font-semibold"
                style={{
                  padding: '12px 16px',
                  border: '1px solid #E5E0D8',
                  color: '#1A1816',
                }}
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
              style={{ backgroundColor: ri % 2 === 0 ? '#FAF8F5' : '#F5F1EB' }}
              className="transition-colors duration-150 hover:!bg-[#F5ECD8]"
            >
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  style={{
                    padding: '12px 16px',
                    border: '1px solid #E5E0D8',
                    color: '#5C5650',
                    lineHeight: 1.5,
                  }}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  )
}
