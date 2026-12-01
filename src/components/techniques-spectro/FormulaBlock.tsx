import { motion } from 'framer-motion'

interface FormulaBlockProps {
  formula: string
  caption?: string
}

export default function FormulaBlock({ formula, caption }: FormulaBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
      className="my-6 rounded-lg border overflow-x-auto"
      style={{
        backgroundColor: '#F0EDE6',
        borderColor: '#E5E0D8',
        padding: '16px 20px',
      }}
    >
      <div
        className="font-mono text-center whitespace-nowrap"
        style={{
          fontFamily: '"JetBrains Mono", "Fira Code", "SF Mono", monospace',
          fontSize: '0.9375rem',
          lineHeight: 1.6,
          color: '#1A1816',
        }}
        dangerouslySetInnerHTML={{ __html: formula }}
      />
      {caption && (
        <p
          className="text-center mt-3"
          style={{
            fontSize: '0.875rem',
            color: '#9A9389',
            lineHeight: 1.5,
          }}
        >
          {caption}
        </p>
      )}
    </motion.div>
  )
}
