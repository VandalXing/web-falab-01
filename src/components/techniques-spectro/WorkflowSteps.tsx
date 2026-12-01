import { motion } from 'framer-motion'

interface Step {
  number: number
  title: string
  description: string
}

interface WorkflowStepsProps {
  steps: Step[]
  title?: string
}

export default function WorkflowSteps({ steps, title }: WorkflowStepsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
      className="my-8"
    >
      {title && (
        <p className="font-medium mb-5" style={{ fontSize: '0.9375rem', color: '#1A1816' }}>
          {title}
        </p>
      )}
      <div className="flex flex-wrap gap-4">
        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
            className="flex-1 min-w-[180px] rounded-xl p-5 relative"
            style={{ backgroundColor: '#F5F1EB', border: '1px solid #E5E0D8' }}
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold mb-3"
              style={{ backgroundColor: '#2A5A52' }}
            >
              {step.number}
            </div>
            <p className="font-semibold mb-1" style={{ fontSize: '0.9375rem', color: '#1A1816' }}>
              {step.title}
            </p>
            <p style={{ fontSize: '0.875rem', color: '#5C5650', lineHeight: 1.6 }}>
              {step.description}
            </p>
            {i < steps.length - 1 && (
              <div
                className="hidden md:block absolute top-8 -right-3 w-6 h-[1px]"
                style={{ backgroundColor: '#D5CFC6' }}
              />
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
