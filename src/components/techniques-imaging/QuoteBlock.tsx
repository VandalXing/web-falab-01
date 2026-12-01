import { motion } from 'framer-motion'

interface QuoteBlockProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'highlight'
  index?: number
}

export default function QuoteBlock({ children, variant = 'primary', index = 0 }: QuoteBlockProps) {
  const borderColors = {
    primary: 'border-l-[#2A5A52]',
    secondary: 'border-l-[#C4793A]',
    highlight: 'border-l-[#7B6B5C]',
  }

  const bgColors = {
    primary: 'bg-[#F5F1EB]',
    secondary: 'bg-[#FAF8F5]',
    highlight: 'bg-[#F5ECD8]',
  }

  return (
    <motion.blockquote
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.4, 0, 0.2, 1] as [number, number, number, number],
      }}
      className={`${bgColors[variant]} border-l-4 ${borderColors[variant]} rounded-r-lg px-6 py-5 my-6`}
    >
      <div className="text-[1rem] leading-[1.75] tracking-[0.01em] text-[#5C5650]">
        {children}
      </div>
    </motion.blockquote>
  )
}
