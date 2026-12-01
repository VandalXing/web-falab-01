import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const regions = [
  { id: 'zlp', label: 'ZLP', name: '零损峰', desc: '弹性散射电子，用于能量校准和厚度测量。', color: '#2A5A52', width: '8%' },
  { id: 'low', label: '低能损区', name: 'Low-loss', desc: '等离子体激元、带间跃迁，反映介电响应。', color: '#7B6B5C', width: '22%' },
  { id: 'core', label: '芯能损区', name: 'Core-loss', desc: '内壳层电离边，用于元素定性与化学态分析。', color: '#C4793A', width: '70%' },
]

export default function SpectralRegionBar() {
  const [activeId, setActiveId] = useState<string | null>(null)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8 }}
      className="my-8"
    >
      <p className="font-medium mb-4" style={{ fontSize: '0.9375rem', color: '#1A1816' }}>
        EELS 谱学区域划分
      </p>
      <div className="flex rounded-lg overflow-hidden h-10 cursor-pointer" style={{ border: '1px solid #E5E0D8' }}>
        {regions.map((r) => (
          <motion.div
            key={r.id}
            className="flex items-center justify-center text-white text-xs font-medium relative"
            style={{ backgroundColor: r.color, width: r.width }}
            whileHover={{ filter: 'brightness(1.1)' }}
            onClick={() => setActiveId(activeId === r.id ? null : r.id)}
          >
            {r.label}
          </motion.div>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {activeId && (
          <motion.div
            key={activeId}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-3 p-4 rounded-lg"
            style={{ backgroundColor: '#F5F1EB', border: '1px solid #E5E0D8' }}
          >
            <p className="font-semibold" style={{ color: '#1A1816', fontSize: '0.9375rem' }}>
              {regions.find(r => r.id === activeId)?.name}
            </p>
            <p className="mt-1" style={{ color: '#5C5650', fontSize: '0.875rem', lineHeight: 1.6 }}>
              {regions.find(r => r.id === activeId)?.desc}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
      <p className="mt-2" style={{ fontSize: '0.75rem', color: '#9A9389' }}>
        点击区域查看详情
      </p>
    </motion.div>
  )
}
