'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BarChart3, X, TrendingUp } from 'lucide-react'

interface AnalyticsNotificationProps {
  show: boolean
  onView: () => void
  onDismiss: () => void
}

export default function AnalyticsNotification({ show, onView, onDismiss }: AnalyticsNotificationProps) {
  const [timeLeft, setTimeLeft] = useState(10)

  useEffect(() => {
    if (show && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(prev => prev - 1)
      }, 1000)

      return () => clearTimeout(timer)
    } else if (timeLeft === 0) {
      onDismiss()
    }
  }, [show, timeLeft, onDismiss])

  useEffect(() => {
    if (show) {
      setTimeLeft(10) // Reset timer when notification shows
    }
  }, [show])

  if (!show) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 50, scale: 0.9 }}
        className="fixed bottom-6 left-6 z-40 max-w-sm"
      >
        <div className="bg-terminal-bg border border-cyber-purple/50 rounded-lg p-4 shadow-xl">
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-cyber-purple/20 rounded-lg">
              <BarChart3 size={20} className="text-cyber-purple" />
            </div>
            
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-semibold text-white">Portfolio Analytics Ready!</h4>
                <button
                  onClick={onDismiss}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
              
              <p className="text-xs text-gray-400 mb-3">
                Check out your deployment stats and fun metrics!
              </p>
              
              <div className="flex items-center justify-between">
                <button
                  onClick={onView}
                  className="flex items-center space-x-2 px-3 py-1 bg-cyber-purple/20 border border-cyber-purple/50 text-cyber-purple rounded text-xs font-medium transition-all duration-300 hover:bg-cyber-purple/30"
                >
                  <TrendingUp size={12} />
                  <span>View Analytics</span>
                </button>
                
                <span className="text-xs text-gray-500">
                  Auto-close in {timeLeft}s
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}