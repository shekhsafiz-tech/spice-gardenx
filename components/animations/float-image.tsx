'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface FloatImageProps {
  children: ReactNode
  delay?: number
  duration?: number
  amplitude?: number
  className?: string
}

export function FloatImage({
  children,
  delay = 0,
  duration = 3,
  amplitude = 10,
  className = ''
}: FloatImageProps) {
  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{
        y: [0, -amplitude, 0, amplitude, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}