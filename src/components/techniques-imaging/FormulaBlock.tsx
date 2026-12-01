import { motion } from 'framer-motion'

interface FormulaBlockProps {
  formula: string
  label?: string
  index?: number
}

export default function FormulaBlock({ formula, label, index = 0 }: FormulaBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.4, 0, 0.2, 1] as [number, number, number, number],
      }}
      className="bg-[#F0EDE6] border border-[#E5E0D8] rounded-lg px-6 py-5 my-6 overflow-x-auto"
    >
      {label && (
        <span className="block text-xs text-[#9A9389] mb-2 tracking-wide">{label}</span>
      )}
      <code className="font-['JetBrains_Mono','Fira_Code',monospace] text-[0.9375rem] leading-[1.6] text-[#1A1816] whitespace-nowrap">
        {formula}
      </code>
    </motion.div>
  )
}
