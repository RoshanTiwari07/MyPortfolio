'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { BarChart3, TrendingUp, Users, Zap, Coffee, Rocket, X, Eye, GitBranch, Clock } from 'lucide-react'
import { BuildCounter } from '../utils/buildCounter'

interface PortfolioAnalyticsProps {
  show: boolean
  onClose: () => void
}

// Helper function to get stat styles (prevents dynamic class generation)
const getStatStyles = (color: string, type: string) => {
  const styles = {
    'cyber-blue': {
      container: 'bg-cyan-500/10 border-cyan-500/30',
      icon: 'text-cyan-500',
      background: 'bg-cyan-500'
    },
    'cyber-green': {
      container: 'bg-emerald-500/10 border-emerald-500/30',
      icon: 'text-emerald-500',
      background: 'bg-emerald-500'
    },
    'cyber-purple': {
      container: 'bg-violet-500/10 border-violet-500/30',
      icon: 'text-violet-500',
      background: 'bg-violet-500'
    },
    'yellow-400': {
      container: 'bg-yellow-400/10 border-yellow-400/30',
      icon: 'text-yellow-400',
      background: 'bg-yellow-400'
    },
    'amber-600': {
      container: 'bg-amber-600/10 border-amber-600/30',
      icon: 'text-amber-600',
      background: 'bg-amber-600'
    },
    'emerald-500': {
      container: 'bg-emerald-500/10 border-emerald-500/30',
      icon: 'text-emerald-500',
      background: 'bg-emerald-500'
    }
  }
  return styles[color as keyof typeof styles]?.[type as keyof typeof styles['cyber-blue']] || ''
}

export default function PortfolioAnalytics({ show, onClose }: PortfolioAnalyticsProps) {
  const [buildCount, setBuildCount] = useState(0)
  const [visitorCount, setVisitorCount] = useState(0)
  const [lastBuild, setLastBuild] = useState('')
  const [buildFrequency, setBuildFrequency] = useState('0')
  const [funFact, setFunFact] = useState('')
  const [animatedStats, setAnimatedStats] = useState<number[]>([])

  useEffect(() => {
    if (show) {
      // Load analytics data
      setBuildCount(BuildCounter.getBuildCount())
      setVisitorCount(BuildCounter.getVisitorCount())
      setLastBuild(BuildCounter.getLastBuildDate())
      setBuildFrequency(BuildCounter.getBuildFrequency())
      setFunFact(BuildCounter.getRandomFunFact())

      // Animate stats one by one
      const stats = [0, 1, 2, 3, 4, 5]
      stats.forEach((index) => {
        setTimeout(() => {
          setAnimatedStats(prev => [...prev, index])
        }, index * 200)
      })

      // Auto close after 3 minutes
      const timer = setTimeout(() => {
        onClose()
      }, 180000) // 3 minutes

      return () => clearTimeout(timer)
    }
  }, [show, onClose])

  const stats = [
    {
      id: 'builds',
      label: 'Total Deployments',
      value: buildCount.toString(),
      icon: Rocket,
      color: 'cyber-blue',
      description: 'Pipeline executions'
    },
    {
      id: 'visitors',
      label: 'Portfolio Views',
      value: visitorCount.toString(),
      icon: Users,
      color: 'cyber-green',
      description: 'Unique visitors'
    },
    {
      id: 'frequency',
      label: 'Builds/Day',
      value: buildFrequency,
      icon: TrendingUp,
      color: 'cyber-purple',
      description: 'Deployment frequency'
    },
    {
      id: 'uptime',
      label: 'Uptime',
      value: '99.9%',
      icon: Zap,
      color: 'yellow-400',
      description: 'System availability'
    },
    {
      id: 'coffee',
      label: 'Coffee Consumed',
      value: Math.floor(buildCount * 2.3).toString(),
      icon: Coffee,
      color: 'amber-600',
      description: 'Cups of fuel'
    },
    {
      id: 'commits',
      label: 'Git Commits',
      value: Math.floor(buildCount * 4.7).toString(),
      icon: GitBranch,
      color: 'emerald-500',
      description: 'Code changes'
    }
  ]

  if (!show) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 50 }}
        className="bg-terminal-bg border border-cyber-blue/50 rounded-xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <BarChart3 size={28} className="text-cyber-blue" />
            <div>
              <h2 className="text-2xl font-bold text-white">Portfolio Analytics</h2>
              <p className="text-gray-400">Real-time deployment statistics</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-gray-800"
          >
            <X size={24} />
          </button>
        </div>

        {/* Fun Fact Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8 p-4 bg-gradient-to-r from-cyber-blue/10 to-cyber-purple/10 border border-cyber-blue/30 rounded-lg"
        >
          <div className="flex items-center space-x-2 mb-2">
            <Eye size={16} className="text-cyber-blue" />
            <span className="text-cyber-blue font-semibold text-sm">DevOps Insight</span>
          </div>
          <p className="text-white">{funFact}</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            const isAnimated = animatedStats.includes(index)
            
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ 
                  opacity: isAnimated ? 1 : 0.3,
                  scale: isAnimated ? 1 : 0.9
                }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`
                  relative p-6 rounded-lg border transition-all duration-300 hover:scale-105
                  ${isAnimated 
                    ? getStatStyles(stat.color, 'container')
                    : 'bg-gray-800/30 border-gray-700'
                  }
                `}
              >
                <div className="flex items-center space-x-3 mb-3">
                  <Icon 
                    size={24} 
                    className={isAnimated 
                      ? getStatStyles(stat.color, 'icon')
                      : 'text-gray-600'
                    } 
                  />
                  <div>
                    <p className={`text-sm ${isAnimated ? 'text-gray-300' : 'text-gray-600'}`}>
                      {stat.label}
                    </p>
                    <p className={`text-xs ${isAnimated ? 'text-gray-400' : 'text-gray-600'}`}>
                      {stat.description}
                    </p>
                  </div>
                </div>
                
                <motion.p
                  key={stat.value}
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className={`text-3xl font-bold ${
                    isAnimated ? 'text-white' : 'text-gray-600'
                  }`}
                >
                  {stat.value}
                </motion.p>

                {/* Animated background effect */}
                {isAnimated && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className={`absolute inset-0 rounded-lg ${getStatStyles(stat.color, 'background')}`}
                  />
                )}
              </motion.div>
            )
          })}
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="bg-gray-800/50 rounded-lg p-6 border border-gray-700"
        >
          <div className="flex items-center space-x-2 mb-4">
            <Clock size={20} className="text-cyber-purple" />
            <h3 className="text-lg font-semibold text-white">Deployment Timeline</h3>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">First Deployment:</span>
              <span className="text-white">
                {new Date(BuildCounter.getFirstBuildDate()).toLocaleDateString()}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Latest Deployment:</span>
              <span className="text-cyber-green">
                {new Date(lastBuild).toLocaleDateString()} at {new Date(lastBuild).toLocaleTimeString()}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Average Build Time:</span>
              <span className="text-cyber-blue">2.34 seconds</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Success Rate:</span>
              <span className="text-cyber-green">100% ✅</span>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="mt-6 text-center"
        >
          <p className="text-xs text-gray-500">
            This analytics panel will auto-close in 3 minutes • 
            Data persisted locally • 
            Built with ❤️ and lots of ☕
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}