import { motion } from 'framer-motion'

export default function MissingWedge() {
  return (
    <motion.div
      initial={{ opacity: 0, rotate: -10 }}
      whileInView={{ opacity: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
      className="my-8 flex flex-col items-center"
    >
      <p className="font-medium mb-4 self-start" style={{ fontSize: '0.9375rem', color: '#1A1816' }}>
        缺失楔示意
      </p>
      <svg width="200" height="200" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="80" fill="#F5F1EB" stroke="#D5CFC6" strokeWidth="2" />
        <path
          d="M100,100 L100,20 A80,80 0 0,1 161.28,38.72 Z"
          fill="#EDE8E0"
          stroke="#C4793A"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <text x="130" y="55" fontSize="11" fill="#C4793A" textAnchor="middle">Missing</text>
        <text x="130" y="68" fontSize="11" fill="#C4793A" textAnchor="middle">Wedge 40°</text>
        <line x1="100" y1="100" x2="100" y2="20" stroke="#9A9389" strokeWidth="1" />
        <line x1="100" y1="100" x2="161.28" y2="38.72" stroke="#9A9389" strokeWidth="1" />
        <text x="75" y="35" fontSize="11" fill="#5C5650" textAnchor="middle">+70°</text>
        <text x="175" y="55" fontSize="11" fill="#5C5650" textAnchor="middle">-70°</text>
        <circle cx="100" cy="100" r="3" fill="#2A5A52" />
      </svg>
      <p className="mt-2" style={{ fontSize: '0.75rem', color: '#9A9389' }}>
        典型双倾台 ±70° 限制下缺失楔约 40°
      </p>
    </motion.div>
  )
}
