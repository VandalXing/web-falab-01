import { motion } from 'framer-motion'
import { BookOpen } from 'lucide-react'

interface KeyPaperCardProps {
  title: string
  authors: string
  journal: string
  year: number
  citations: number
}

export default function KeyPaperCard({ title, authors, journal, year, citations }: KeyPaperCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -15 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
      className="my-5 rounded-lg p-4 flex gap-3"
      style={{ backgroundColor: '#FAF8F5', borderLeft: '3px solid #C4793A' }}
    >
      <BookOpen size={18} style={{ color: '#C4793A', flexShrink: 0, marginTop: '2px' }} />
      <div>
        <p className="font-semibold" style={{ fontSize: '0.9375rem', color: '#1A1816', lineHeight: 1.5 }}>
          {title}
        </p>
        <p className="mt-1" style={{ fontSize: '0.875rem', color: '#5C5650', lineHeight: 1.5 }}>
          {authors} · <em>{journal}</em> · {year}
        </p>
        <p className="mt-1" style={{ fontSize: '0.75rem', color: '#9A9389' }}>
          被引 {citations} 次
        </p>
      </div>
    </motion.div>
  )
}
