import { motion } from 'framer-motion'

interface FrontierCardProps {
  tag: string
  title: string
  subtitle: string
  children: React.ReactNode
  index: number
}

export default function FrontierCard({ tag, title, subtitle, children, index }: FrontierCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
        ease: [0.4, 0, 0.2, 1] as [number, number, number, number],
      }}
      className="rounded-2xl p-6 md:p-8 mb-8 transition-all duration-300 hover:-translate-y-0.5"
      style={{
        backgroundColor: '#F5F1EB',
        border: '1px solid #E5E0D8',
        boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
      }}
    >
      <div className="flex flex-wrap items-center gap-3 mb-3">
        <span
          className="inline-block px-3 py-1 rounded-md text-xs font-medium"
          style={{ backgroundColor: '#D4E4E0', color: '#2A5A52' }}
        >
          {tag}
        </span>
      </div>
      <h3
        className="font-semibold mb-2"
        style={{
          fontSize: 'clamp(1.25rem, 2vw, 1.75rem)',
          lineHeight: 1.3,
          color: '#1A1816',
          fontFamily: '"Noto Serif SC", "Source Han Serif SC", serif',
        }}
      >
        {title}
      </h3>
      <p className="mb-5" style={{ fontSize: '0.9375rem', color: '#5C5650', lineHeight: 1.6 }}>
        {subtitle}
      </p>
      <div style={{ color: '#5C5650', fontSize: '0.9375rem', lineHeight: 1.75 }}>
        {children}
      </div>
    </motion.div>
  )
}
