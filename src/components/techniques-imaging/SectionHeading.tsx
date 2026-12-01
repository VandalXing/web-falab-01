import { motion } from 'framer-motion'

interface SectionHeadingProps {
  label: string
  heading: string
  description?: string
  light?: boolean
  id?: string
}

export default function SectionHeading({ label, heading, description, light = false, id }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
      className="mb-12"
    >
      <span className="block text-xs font-medium tracking-[0.1em] uppercase text-[#2A5A52] mb-3">
        {label}
      </span>
      <h2
        id={id}
        className="font-['Noto_Serif_SC',serif] text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.2] tracking-[-0.01em] text-[#1A1816] mb-4"
      >
        {heading}
      </h2>
      <div className="w-10 h-px bg-[#D5CFC6] mb-4" />
      {description && (
        <p className={`text-[0.9375rem] leading-[1.7] tracking-[0.01em] max-w-[640px] ${light ? 'text-[#5C5650]' : 'text-[#5C5650]'}`}>
          {description}
        </p>
      )}
    </motion.div>
  )
}
