import { motion } from 'framer-motion'

interface Metric {
  label: string
  edsValue: number
  eelsValue: number
  unit: string
  max: number
}

const metrics: Metric[] = [
  { label: '能量分辨率', edsValue: 130, eelsValue: 0.3, unit: 'eV', max: 150 },
  { label: '收集效率', edsValue: 0.3, eelsValue: 50, unit: '%', max: 60 },
  { label: '检测限', edsValue: 0.1, eelsValue: 0.01, unit: 'at.%', max: 0.15 },
]

export default function ComparisonBars() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
      className="my-8 p-6 rounded-xl"
      style={{ backgroundColor: '#F5F1EB', border: '1px solid #E5E0D8' }}
    >
      <p className="font-medium mb-5" style={{ fontSize: '0.9375rem', color: '#1A1816' }}>
        定量指标对比
      </p>
      {metrics.map((m, i) => (
        <div key={i} className="mb-5 last:mb-0">
          <div className="flex justify-between mb-2">
            <span style={{ fontSize: '0.875rem', color: '#5C5650' }}>{m.label}</span>
            <span style={{ fontSize: '0.75rem', color: '#9A9389' }}>
              EDS: {m.edsValue}{m.unit} / EELS: {m.eelsValue}{m.unit}
            </span>
          </div>
          <div className="flex gap-3">
            <div className="flex-1">
              <div className="h-3 rounded-full overflow-hidden" style={{ backgroundColor: '#E5E0D8' }}>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.1, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
                  className="h-full rounded-full origin-left"
                  style={{ width: `${(m.edsValue / m.max) * 100}%`, backgroundColor: '#E8D5C4' }}
                />
              </div>
              <span className="block mt-1 text-xs" style={{ color: '#9A9389' }}>EDS</span>
            </div>
            <div className="flex-1">
              <div className="h-3 rounded-full overflow-hidden" style={{ backgroundColor: '#E5E0D8' }}>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.1 + 0.15, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
                  className="h-full rounded-full origin-left"
                  style={{ width: `${(m.eelsValue / m.max) * 100}%`, backgroundColor: '#D4E4E0' }}
                />
              </div>
              <span className="block mt-1 text-xs" style={{ color: '#9A9389' }}>EELS</span>
            </div>
          </div>
        </div>
      ))}
    </motion.div>
  )
}
