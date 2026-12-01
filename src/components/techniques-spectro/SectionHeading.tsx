import { motion } from 'framer-motion'

interface SectionHeadingProps {
  label: string
  title: string
  description?: string
  dark?: boolean
}

export default function SectionHeading({ label, title, description, dark = false }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
      className="mb-12"
    >
      <span
        className="block text-[0.75rem] font-medium tracking-[0.1em] uppercase mb-3"
        style={{ color: '#2A5A52' }}
      >
        {label}
      </span>
      <h2
        className="font-serif font-semibold tracking-tight mb-4"
        style={{
          fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
          lineHeight: 1.2,
          letterSpacing: '-0.01em',
          color: dark ? '#FAF8F5' : '#1A1816',
          fontFamily: '"Noto Serif SC", "Source Han Serif SC", serif',
        }}
      >
        {title}
      </h2>
      <div
        className="mb-4"
        style={{ width: '40px', height: '1px', backgroundColor: '#D5CFC6' }}
      />
      {description && (
        <p
          className="max-w-[640px]"
          style={{
            fontSize: '0.9375rem',
            lineHeight: 1.7,
            letterSpacing: '0.01em',
            color: dark ? 'rgba(250,248,245,0.7)' : '#5C5650',
          }}
        >
          {description}
        </p>
      )}
    </motion.div>
  )
}
