import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, CheckCircle2 } from 'lucide-react'

interface CheckItem {
  title: string
  detail: string
}

const items: CheckItem[] = [
  { title: '1. 束斑对中', detail: '确保电子束在倾转过程中始终照射目标区域，避免样品漂移导致跟踪失败。' },
  { title: '2. 焦点校准', detail: '在 tilt series 采集前完成 eucentric height 调整，保证所有投影处于同一焦面。' },
  { title: '3. 放大倍率标定', detail: '使用已知尺寸的标样校准像素尺寸，确保重建体积的物理尺度准确。' },
  { title: '4. 旋转轴确定', detail: '通过预倾转序列精确测定 tilt axis 在探测器上的投影位置。' },
  { title: '5. 剂量预算分配', detail: '根据样品耐辐照性分配总剂量，避免后期投影信噪比过低。' },
]

export default function CalibrationChecklist() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
      className="my-8"
    >
      <p className="font-medium mb-4" style={{ fontSize: '0.9375rem', color: '#1A1816' }}>
        采集前校准清单
      </p>
      <div className="space-y-2">
        {items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
            className="rounded-lg overflow-hidden"
            style={{ border: '1px solid #E5E0D8', backgroundColor: '#FAF8F5' }}
          >
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-[#F5F1EB]"
            >
              <CheckCircle2 size={18} style={{ color: '#2A5A52', flexShrink: 0 }} />
              <span className="flex-1 font-medium" style={{ fontSize: '0.9375rem', color: '#1A1816' }}>
                {item.title}
              </span>
              <motion.div animate={{ rotate: openIndex === i ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown size={16} style={{ color: '#9A9389' }} />
              </motion.div>
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-3 pl-11" style={{ fontSize: '0.875rem', color: '#5C5650', lineHeight: 1.7 }}>
                    {item.detail}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
