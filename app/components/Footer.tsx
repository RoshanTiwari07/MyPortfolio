'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, Activity, GitBranch, Clock } from 'lucide-react'
import { BuildCounter } from '../utils/buildCounter'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const [buildNumber, setBuildNumber] = useState<number>(1)
  const [lastDeploy, setLastDeploy] = useState('Today')

  useEffect(() => {
    // Get real build number and last deploy date
    const updateBuildInfo = () => {
      setBuildNumber(BuildCounter.getBuildCount())
      const lastBuildDate = new Date(BuildCounter.getLastBuildDate())
      const today = new Date()
      const isToday = lastBuildDate.toDateString() === today.toDateString()
      setLastDeploy(isToday ? 'Today' : lastBuildDate.toLocaleDateString())
    }

    // Initial load
    updateBuildInfo()

    // Listen for build count changes
    const handleBuildCountChange = (newCount: number) => {
      setBuildNumber(newCount)
      setLastDeploy('Today') // New build means today
    }

    BuildCounter.addListener(handleBuildCountChange)

    // Cleanup listener on unmount
    return () => {
      BuildCounter.removeListener(handleBuildCountChange)
    }
  }, [])

  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative mt-20 border-t border-terminal-border bg-terminal-bg/50 backdrop-blur-sm"
    >
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Terminal-style footer */}
        <div className="bg-terminal-bg border border-terminal-border rounded-lg p-6">
          <div className="font-mono text-sm space-y-2">
            {/* Pipeline status line */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center space-x-4 text-cyber-green"
            >
              <div className="flex items-center space-x-2">
                <CheckCircle size={16} />
                <span>Pipeline Health:</span>
                <span className="font-semibold">✅ Operational</span>
              </div>
              <div className="text-gray-400">|</div>
              <div className="flex items-center space-x-2">
                <Activity size={16} />
                <span>Build:</span>
                <span className="font-semibold">Stable</span>
              </div>
            </motion.div>

            {/* Build info line */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center space-x-4 text-cyber-blue"
            >
              <div className="flex items-center space-x-2">
                <GitBranch size={16} />
                <span>Build:</span>
                <span className="font-semibold">#{buildNumber}</span>
              </div>
              <div className="text-gray-400">|</div>
              <div className="flex items-center space-x-2">
                <Clock size={16} />
                <span>Last Deploy:</span>
                <span className="font-semibold">{lastDeploy}</span>
              </div>
            </motion.div>

            {/* Copyright line */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex items-center space-x-4 text-gray-400"
            >
              <span>© {currentYear} Roshan Tiwari</span>
              <div>|</div>
              <span>DevOps & Cloud Engineer</span>
              <div>|</div>
              <span>Built with Next.js & ❤️</span>
            </motion.div>

            {/* System status line */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="pt-2 border-t border-gray-700 flex items-center justify-between"
            >
              <div className="flex items-center space-x-4 text-xs text-gray-500">
                <span>System Uptime: 99.9%</span>
                <span>•</span>
                <span>Response Time: &lt; 100ms</span>
                <span>•</span>
                <span>SSL: Enabled</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-cyber-green rounded-full animate-pulse" />
                <span className="text-xs text-cyber-green">All systems operational</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Additional footer content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="mt-6 text-center"
        >
          <div className="flex items-center justify-center space-x-6 text-sm text-gray-400">
            <motion.a
              href="#"
              className="hover:text-cyber-blue transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
            >
              Privacy Policy
            </motion.a>
            <div className="w-1 h-1 bg-gray-600 rounded-full" />
            <motion.a
              href="#"
              className="hover:text-cyber-blue transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
            >
              Terms of Service
            </motion.a>
            <div className="w-1 h-1 bg-gray-600 rounded-full" />
            <motion.a
              href="#"
              className="hover:text-cyber-blue transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
            >
              API Documentation
            </motion.a>
          </div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            className="mt-4 text-xs text-gray-500"
          >
            This portfolio is a living deployment - continuously integrated, continuously delivered.
          </motion.p>
        </motion.div>
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyber-blue rounded-full opacity-30"
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
              opacity: [0, 0.3, 0]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 1.5,
              ease: "easeInOut"
            }}
            style={{
              left: `${20 + i * 30}%`,
              top: `${50}%`
            }}
          />
        ))}
      </div>
    </motion.footer>
  )
}