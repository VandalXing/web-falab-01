import { motion } from 'framer-motion'
import { AlertTriangle, Info } from 'lucide-react'

interface InfoBoxProps {
  type?: 'warning' | 'info'
  title?: string
  children: React.ReactNode
}

export default function InfoBox({ type = 'info', title, children }: InfoBoxProps) {
  const Icon = type === 'warning' ? AlertTriangle : Info
  const bgColor = type === 'warning' ? '#F5ECD8' : '#F0EDE6'
  const borderColor = type === 'warning' ? '#C4793A' : '#2A5A52'
  const iconColor = type === 'warning' ? '#C4793A' : '#2A5A52'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
      className="my-6 rounded-xl border-l-[3px] p-5"
      style={{ backgroundColor: bgColor, borderLeftColor: borderColor }}
    >
      <div className="flex items-start gap-3">
        <Icon size={20} style={{ color: iconColor, flexShrink: 0, marginTop: '2px' }} />
        <div>
          {title && (
            <p className="font-semibold mb-2" style={{ color: '#1A1816', fontSize: '0.9375rem' }}>
              {title}
            </p>
          )}
          <div style={{ color: '#5C5650', fontSize: '0.9375rem', lineHeight: 1.7 }}>
            {children}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
