import { useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn } from 'lucide-react'

interface LightboxProps {
  isOpen: boolean
  src: string
  alt: string
  caption?: string
  onClose: () => void
}

export default function Lightbox({ isOpen, src, alt, caption, onClose }: LightboxProps) {
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose()
  }, [onClose])

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, handleKeyDown])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-[#1A1816]/90 backdrop-blur-sm" />
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="relative z-10 max-w-[90vw] max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute -top-12 right-0 p-2 rounded-full bg-[#2C2824]/80 text-[#FAF8F5] hover:bg-[#2C2824] transition-colors"
              aria-label="关闭"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={src}
              alt={alt}
              className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
            />
            {caption && (
              <p className="mt-4 text-sm text-[#FAF8F5]/70 text-center max-w-xl">
                {caption}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function ClickableImage({
  src,
  alt,
  caption,
  className = '',
}: {
  src: string
  alt: string
  caption?: string
  className?: string
}) {
  return (
    <figure className={`group ${className}`}>
      <div className="relative overflow-hidden rounded-lg cursor-pointer">
        <img
          src={src}
          alt={alt}
          className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <div className="absolute inset-0 bg-[#1A1816]/0 group-hover:bg-[#1A1816]/10 transition-colors duration-300 flex items-center justify-center">
          <ZoomIn className="w-8 h-8 text-[#FAF8F5] opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-lg" />
        </div>
      </div>
      {caption && (
        <figcaption className="mt-2 text-sm text-[#9A9389] text-center">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
