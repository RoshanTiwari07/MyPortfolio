'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

interface TypewriterTextProps {
  text: string
  delay?: number
  speed?: number
  className?: string
  onComplete?: () => void
  isVisible?: boolean
}

export default function TypewriterText({ 
  text, 
  delay = 0, 
  speed = 50, 
  className = '', 
  onComplete,
  isVisible = true 
}: TypewriterTextProps) {
  const [displayedText, setDisplayedText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    if (!isVisible) {
      setDisplayedText('')
      setCurrentIndex(0)
      return
    }

    const startTimer = setTimeout(() => {
      if (currentIndex < text.length) {
        const timer = setTimeout(() => {
          setDisplayedText(prev => prev + text[currentIndex])
          setCurrentIndex(prev => prev + 1)
        }, speed)

        return () => clearTimeout(timer)
      } else if (currentIndex === text.length && onComplete) {
        onComplete()
      }
    }, delay)

    return () => clearTimeout(startTimer)
  }, [currentIndex, text, speed, delay, onComplete, isVisible])

  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setShowCursor(prev => !prev)
    }, 500)

    return () => clearInterval(cursorTimer)
  }, [])

  if (!isVisible) return null

  return (
    <span className={className}>
      {displayedText}
      {currentIndex < text.length && showCursor && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
          className="text-cyber-blue"
        >
          |
        </motion.span>
      )}
    </span>
  )
}