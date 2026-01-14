'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Activity, Cpu, HardDrive, Wifi, AlertTriangle, CheckCircle, TrendingUp, Zap } from 'lucide-react'

interface MonitoringSectionProps {
  isActive: boolean
  onComplete: () => void
}

const metrics = [
  {
    id: 'cpu',
    name: 'CPU Usage',
    value: 23.4,
    unit: '%',
    icon: Cpu,
    color: 'cyber-blue',
    styles: {
      container: 'bg-cyan-500/10 border-cyan-500/30',
      icon: 'bg-cyan-500/20 text-cyan-500',
      progress: 'bg-gradient-to-r from-cyan-500 to-cyan-500/60',
      dot: 'bg-cyan-500'
    },
    data: [20, 25, 30, 28, 23, 26, 24, 22, 25, 23],
    threshold: 80,
    status: 'healthy'
  },
  {
    id: 'memory',
    name: 'Memory Usage',
    value: 67.8,
    unit: '%',
    icon: HardDrive,
    color: 'cyber-green',
    styles: {
      container: 'bg-emerald-500/10 border-emerald-500/30',
      icon: 'bg-emerald-500/20 text-emerald-500',
      progress: 'bg-gradient-to-r from-emerald-500 to-emerald-500/60',
      dot: 'bg-emerald-500'
    },
    data: [60, 65, 70, 68, 72, 69, 67, 66, 68, 67],
    threshold: 85,
    status: 'healthy'
  },
  {
    id: 'network',
    name: 'Network I/O',
    value: 45.2,
    unit: 'MB/s',
    icon: Wifi,
    color: 'cyber-purple',
    styles: {
      container: 'bg-violet-500/10 border-violet-500/30',
      icon: 'bg-violet-500/20 text-violet-500',
      progress: 'bg-gradient-to-r from-violet-500 to-violet-500/60',
      dot: 'bg-violet-500'
    },
    data: [40, 42, 48, 45, 50, 47, 44, 46, 43, 45],
    threshold: 100,
    status: 'healthy'
  },
  {
    id: 'latency',
    name: 'Response Time',
    value: 89,
    unit: 'ms',
    icon: Zap,
    color: 'yellow-400',
    styles: {
      container: 'bg-yellow-400/10 border-yellow-400/30',
      icon: 'bg-yellow-400/20 text-yellow-400',
      progress: 'bg-gradient-to-r from-yellow-400 to-yellow-400/60',
      dot: 'bg-yellow-400'
    },
    data: [95, 87, 92, 85, 88, 90, 86, 91, 87, 89],
    threshold: 200,
    status: 'healthy'
  }
]

const alerts = [
  { id: 1, type: 'info', message: 'Deployment completed successfully', time: '2 min ago', resolved: true },
  { id: 2, type: 'warning', message: 'High memory usage detected in prod-web-3', time: '5 min ago', resolved: true },
  { id: 3, type: 'success', message: 'Auto-scaling triggered: +2 instances', time: '8 min ago', resolved: true }
]

export default function MonitoringSection({ isActive, onComplete }: MonitoringSectionProps) {
  const [animatedMetrics, setAnimatedMetrics] = useState<string[]>([])
  const [currentValues, setCurrentValues] = useState<{[key: string]: number}>({})
  const [showAlerts, setShowAlerts] = useState(false)

  useEffect(() => {
    if (isActive) {
      // Initialize current values
      const initialValues: {[key: string]: number} = {}
      metrics.forEach(metric => {
        initialValues[metric.id] = metric.value
      })
      setCurrentValues(initialValues)

      // Animate metrics one by one
      metrics.forEach((metric, index) => {
        setTimeout(() => {
          setAnimatedMetrics(prev => [...prev, metric.id])
        }, index * 500)
      })

      // Show alerts
      setTimeout(() => {
        setShowAlerts(true)
      }, 2000)

      // Start real-time updates with reduced frequency to prevent lag
      const interval = setInterval(() => {
        setCurrentValues(prev => {
          const newValues = { ...prev }
          metrics.forEach(metric => {
            const variation = (Math.random() - 0.5) * 5 // Reduced variation
            const newValue = Math.max(0, Math.min(100, metric.value + variation))
            newValues[metric.id] = newValue
          })
          return newValues
        })
      }, 3000) // Increased interval to reduce CPU usage

      setTimeout(() => {
        clearInterval(interval)
        onComplete()
      }, 8000)

      return () => clearInterval(interval)
    } else if (!isActive) {
      // Show completed state immediately when not active (navigating to completed stage)
      const initialValues: {[key: string]: number} = {}
      metrics.forEach(metric => {
        initialValues[metric.id] = metric.value
      })
      setCurrentValues(initialValues)
      setAnimatedMetrics(metrics.map(metric => metric.id))
      setShowAlerts(true)
    }
  }, [isActive, onComplete])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'cyber-green'
      case 'warning': return 'yellow-400'
      case 'critical': return 'red-500'
      default: return 'gray-400'
    }
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-4 pt-24 sm:pt-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">
            <span className="text-cyber-purple">Stage 5:</span> Monitor & Scale
          </h2>
          <p className="text-gray-400 text-lg">Real-time system observability dashboard</p>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-6 mb-8">
          {/* System Status Overview */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="bg-terminal-bg border border-terminal-border rounded-lg p-6 h-fit">
              <div className="flex items-center space-x-2 mb-6">
                <Activity size={20} className="text-cyber-green" />
                <h3 className="text-lg font-semibold text-cyber-green">System Status</h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Overall Health</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-cyber-green rounded-full animate-pulse" />
                    <span className="text-cyber-green text-sm font-semibold">Stable</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">SLO</span>
                  <span className="text-cyber-green text-sm font-semibold">99.9%</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Active Alerts</span>
                  <span className="text-gray-400 text-sm">None</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Uptime</span>
                  <span className="text-cyber-green text-sm font-semibold">847d 12h</span>
                </div>

                <div className="pt-4 border-t border-gray-700">
                  <div className="flex items-center space-x-2 mb-2">
                    <TrendingUp size={16} className="text-cyber-blue" />
                    <span className="text-sm text-cyber-blue">Performance Trends</span>
                  </div>
                  <div className="text-xs text-gray-400">
                    <p>• Response time: ↓ 15% this week</p>
                    <p>• Error rate: ↓ 23% this month</p>
                    <p>• Throughput: ↑ 8% this week</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Metrics Dashboard */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-3"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {metrics.map((metric, index) => {
                const Icon = metric.icon
                const isAnimated = animatedMetrics.includes(metric.id)
                const currentValue = currentValues[metric.id] || metric.value
                
                return (
                  <motion.div
                    key={metric.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ 
                      opacity: isAnimated ? 1 : 0.3,
                      scale: isAnimated ? 1 : 0.9
                    }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`
                      relative p-6 rounded-lg border transition-all duration-300
                      ${isAnimated 
                        ? metric.styles.container
                        : 'bg-gray-800/30 border-gray-700'
                      }
                    `}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${
                          isAnimated ? metric.styles.icon.split(' ')[0] + ' ' + metric.styles.icon.split(' ')[1] : 'bg-gray-700'
                        }`}>
                          <Icon 
                            size={20} 
                            className={isAnimated ? metric.styles.icon.split(' ')[2] : 'text-gray-600'} 
                          />
                        </div>
                        <div>
                          <h4 className={`font-semibold ${
                            isAnimated ? 'text-white' : 'text-gray-600'
                          }`}>
                            {metric.name}
                          </h4>
                          <div className="flex items-center space-x-2">
                            <CheckCircle size={12} className={`text-${getStatusColor(metric.status)}`} />
                            <span className={`text-xs text-${getStatusColor(metric.status)}`}>
                              {metric.status.toUpperCase()}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <motion.p
                          key={currentValue}
                          initial={{ scale: 1.2, color: '#00d4ff' }}
                          animate={{ scale: 1, color: '#ffffff' }}
                          transition={{ duration: 0.3 }}
                          className={`text-2xl font-bold ${
                            isAnimated ? 'text-white' : 'text-gray-600'
                          }`}
                        >
                          {currentValue.toFixed(1)}
                        </motion.p>
                        <p className={`text-sm ${
                          isAnimated ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          {metric.unit}
                        </p>
                      </div>
                    </div>

                    {/* Mini chart */}
                    {isAnimated && (
                      <div className="relative h-16 mb-4">
                        <svg className="w-full h-full" viewBox="0 0 200 60">
                          <motion.polyline
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            fill="none"
                            stroke={metric.styles.icon.split(' ')[2] === 'text-cyan-500' ? '#06b6d4' : 
                                   metric.styles.icon.split(' ')[2] === 'text-emerald-500' ? '#10b981' :
                                   metric.styles.icon.split(' ')[2] === 'text-violet-500' ? '#8b5cf6' : '#fbbf24'}
                            strokeWidth="2"
                            points={metric.data.map((value, i) => 
                              `${(i / (metric.data.length - 1)) * 200},${60 - (value / 100) * 60}`
                            ).join(' ')}
                          />
                          {metric.data.map((value, i) => (
                            <motion.circle
                              key={i}
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ duration: 0.2, delay: 0.3 + i * 0.05 }}
                              cx={(i / (metric.data.length - 1)) * 200}
                              cy={60 - (value / 100) * 60}
                              r="2"
                              fill={metric.styles.icon.split(' ')[2] === 'text-cyan-500' ? '#06b6d4' : 
                                   metric.styles.icon.split(' ')[2] === 'text-emerald-500' ? '#10b981' :
                                   metric.styles.icon.split(' ')[2] === 'text-violet-500' ? '#8b5cf6' : '#fbbf24'}
                            />
                          ))}
                        </svg>
                      </div>
                    )}

                    {/* Progress bar */}
                    {isAnimated && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs text-gray-400">
                          <span>Current</span>
                          <span>Threshold: {metric.threshold}{metric.unit}</span>
                        </div>
                        <div className="w-full bg-gray-800 rounded-full h-2">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${(currentValue / metric.threshold) * 100}%` }}
                            transition={{ duration: 1, delay: 0.8 }}
                            className={`h-2 rounded-full ${metric.styles.progress}`}
                          />
                        </div>
                      </div>
                    )}

                    {/* Real-time indicator */}
                    {isAnimated && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 1 }}
                        className="absolute top-2 right-2"
                      >
                        <div className={`w-2 h-2 rounded-full animate-pulse ${metric.styles.dot}`} />
                      </motion.div>
                    )}
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* Alerts Panel */}
        {showAlerts && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-terminal-bg border border-terminal-border rounded-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <AlertTriangle size={20} className="text-yellow-400" />
                <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <div className="w-2 h-2 bg-cyber-green rounded-full" />
                <span>All systems operational</span>
              </div>
            </div>

            <div className="space-y-3">
              {alerts.map((alert, index) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.2 }}
                  className={`
                    flex items-center space-x-3 p-3 rounded border
                    ${alert.type === 'success' ? 'bg-cyber-green/10 border-cyber-green/30' :
                      alert.type === 'warning' ? 'bg-yellow-400/10 border-yellow-400/30' :
                      'bg-cyber-blue/10 border-cyber-blue/30'
                    }
                  `}
                >
                  <CheckCircle 
                    size={16} 
                    className={
                      alert.type === 'success' ? 'text-cyber-green' :
                      alert.type === 'warning' ? 'text-yellow-400' :
                      'text-cyber-blue'
                    } 
                  />
                  <div className="flex-1">
                    <p className="text-sm text-white">{alert.message}</p>
                    <p className="text-xs text-gray-400">{alert.time}</p>
                  </div>
                  {alert.resolved && (
                    <span className="text-xs text-cyber-green bg-cyber-green/20 px-2 py-1 rounded">
                      RESOLVED
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}