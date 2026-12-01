import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'

interface TechniqueSectionProps {
  tag: string
  tagColor?: string
  titleCn: string
  titleEn: string
  children: React.ReactNode
  id: string
}

export default function TechniqueSection({
  tag,
  tagColor = '#D4E4E0',
  titleCn,
  titleEn,
  children,
  id,
}: TechniqueSectionProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
      className="py-12 border-b border-[#E5E0D8] last:border-b-0"
    >
      <div className="mb-8">
        <Badge
          className="mb-3 text-xs font-medium tracking-wide"
          style={{ backgroundColor: tagColor, color: '#1A1816' }}
        >
          {tag}
        </Badge>
        <h3 className="font-['Noto_Serif_SC',serif] text-[clamp(1.5rem,2.5vw,2rem)] font-semibold leading-[1.2] tracking-[-0.01em] text-[#1A1816] mb-2">
          {titleCn}
        </h3>
        <p className="text-lg text-[#5C5650] font-medium">{titleEn}</p>
        <div className="w-10 h-px bg-[#D5CFC6] mt-4" />
      </div>
      <div className="space-y-4">{children}</div>
    </motion.section>
  )
}
