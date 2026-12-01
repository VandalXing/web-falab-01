import { motion } from 'framer-motion'

export default function InterferencePattern() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8 }}
      className="my-8 flex flex-col items-center"
    >
      <p className="font-medium mb-4 self-start" style={{ fontSize: '0.9375rem', color: '#1A1816' }}>
        离轴电子全息干涉条纹
      </p>
      <svg width="300" height="200" viewBox="0 0 300 200" className="rounded-lg" style={{ backgroundColor: '#F5F1EB', border: '1px solid #E5E0D8' }}>
        {[...Array(12)].map((_, i) => {
          const cx = 80 + (i % 4) * 50
          const cy = 50 + Math.floor(i / 4) * 50
          return (
            <g key={i}>
              {[...Array(5)].map((_, j) => (
                <motion.circle
                  key={j}
                  cx={cx}
                  cy={cy}
                  r={4 + j * 8}
                  fill="none"
                  stroke="#2A5A52"
                  strokeWidth="1"
                  opacity={0.8 - j * 0.15}
                  initial={{ scale: 0.8, opacity: 0.3 }}
                  animate={{ scale: [0.8, 1.05, 0.8], opacity: [0.3, 0.8, 0.3] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.2 + j * 0.1,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </g>
          )
        })}
      </svg>
      <p className="mt-2" style={{ fontSize: '0.75rem', color: '#9A9389' }}>
        参考波与物波叠加形成的同心干涉条纹（示意动画）
      </p>
    </motion.div>
  )
}
