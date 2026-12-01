import { useState } from 'react'
import { motion } from 'framer-motion'
import { ZoomIn } from 'lucide-react'
import Lightbox from './Lightbox'

interface FigureCardProps {
  src: string
  alt: string
  caption: string
  index?: number
}

export default function FigureCard({ src, alt, caption, index = 0 }: FigureCardProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.7,
          delay: index * 0.15,
          ease: [0.4, 0, 0.2, 1] as [number, number, number, number],
        }}
        className="bg-[#F5F1EB] border border-[#E5E0D8] rounded-xl p-4 hover:-translate-y-0.5 hover:shadow-md hover:border-[#D5CFC6] transition-all duration-300 cursor-pointer"
        onClick={() => setIsOpen(true)}
      >
        <div className="relative overflow-hidden rounded-lg">
          <img
            src={src}
            alt={alt}
            className="w-full h-auto object-cover rounded-lg transition-transform duration-500 hover:scale-[1.02]"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[#1A1816]/0 hover:bg-[#1A1816]/10 transition-colors duration-300 flex items-center justify-center">
            <ZoomIn className="w-8 h-8 text-[#FAF8F5] opacity-0 hover:opacity-100 transition-opacity duration-300 drop-shadow-lg" />
          </div>
        </div>
        <p className="mt-3 text-sm text-[#9A9389] text-center leading-[1.5] tracking-[0.02em]">
          {caption}
        </p>
      </motion.div>
      <Lightbox
        isOpen={isOpen}
        src={src}
        alt={alt}
        caption={caption}
        onClose={() => setIsOpen(false)}
      />
    </>
  )
}
