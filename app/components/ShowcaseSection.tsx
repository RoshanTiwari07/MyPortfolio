'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Cloud, MapPin, Zap, Shield, Globe, Server, Database, Cpu } from 'lucide-react'

interface ShowcaseSectionProps {
  isActive: boolean
  onComplete: () => void
}

const deploymentRegions = [
  { id: 'aws-us-east', name: 'AWS US-East', x: 25, y: 40, status: 'active', services: 12 },
  { id: 'aws-eu-west', name: 'AWS EU-West', x: 50, y: 30, status: 'active', services: 8 },
  { id: 'gcp-asia', name: 'GCP Asia', x: 75, y: 45, status: 'active', services: 6 },
  { id: 'azure-us-west', name: 'Azure US-West', x: 15, y: 50, status: 'deploying', services: 4 },
  { id: 'local-dev', name: 'Local Dev', x: 60, y: 60, status: 'active', services: 15 }
]

const liveMetrics = [
  { label: 'Uptime', value: '99.9%', icon: Zap, color: 'cyber-green', styles: 'bg-emerald-500/20 border-emerald-500/50 text-emerald-500' },
  { label: 'Response Time', value: '< 100ms', icon: Cpu, color: 'cyber-blue', styles: 'bg-cyan-500/20 border-cyan-500/50 text-cyan-500' },
  { label: 'Active Services', value: '45', icon: Server, color: 'cyber-purple', styles: 'bg-violet-500/20 border-violet-500/50 text-violet-500' },
  { label: 'Data Processed', value: '2.4TB', icon: Database, color: 'yellow-400', styles: 'bg-yellow-400/20 border-yellow-400/50 text-yellow-400' }
]

export default function ShowcaseSection({ isActive, onComplete }: ShowcaseSectionProps) {
  const [activeRegion, setActiveRegion] = useState<string | null>(null)
  const [deploymentComplete, setDeploymentComplete] = useState(false)
  const [animatedMetrics, setAnimatedMetrics] = useState<number[]>([])

  useEffect(() => {
    if (isActive) {
      // Animate metrics one by one
      liveMetrics.forEach((_, index) => {
        setTimeout(() => {
          setAnimatedMetrics(prev => [...prev, index])
        }, index * 500)
      })

      // Complete deployment animation
      setTimeout(() => {
        setDeploymentComplete(true)
        setTimeout(onComplete, 2000)
      }, 3000)
    } else if (!isActive) {
      // Show completed state immediately when not active (navigating to completed stage)
      setAnimatedMetrics(liveMetrics.map((_, index) => index))
      setDeploymentComplete(true)
    }
  }, [isActive, onComplete])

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
            <span className="text-yellow-400">Stage 4:</span> Deploy to Cloud
          </h2>
          <p className="text-gray-400 text-lg">Orchestrating global deployment...</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Live Metrics */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-semibold text-cyber-blue mb-4">Live Metrics</h3>
            
            {liveMetrics.map((metric, index) => {
              const Icon = metric.icon
              const isAnimated = animatedMetrics.includes(index)
              
              return (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, x: -20, scale: 0.9 }}
                  animate={{ 
                    opacity: isAnimated ? 1 : 0.3,
                    x: 0,
                    scale: isAnimated ? 1 : 0.9
                  }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`
                    p-4 rounded-lg border transition-all duration-300
                    ${isAnimated 
                      ? metric.styles
                      : 'bg-gray-800/30 border-gray-700'
                    }
                  `}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${
                      isAnimated ? metric.styles.split(' ')[0] + ' ' + metric.styles.split(' ')[1] : 'bg-gray-700'
                    }`}>
                      <Icon 
                        size={20} 
                        className={isAnimated ? metric.styles.split(' ')[2] : 'text-gray-600'} 
                      />
                    </div>
                    <div>
                      <p className={`text-sm ${
                        isAnimated ? 'text-gray-300' : 'text-gray-600'
                      }`}>
                        {metric.label}
                      </p>
                      <p className={`text-lg font-bold ${
                        isAnimated ? metric.styles.split(' ')[2] : 'text-gray-600'
                      }`}>
                        {metric.value}
                      </p>
                    </div>
                  </div>
                  
                  {isAnimated && (
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className={`mt-3 h-1 rounded-full ${metric.styles.split(' ')[2].replace('text-', 'bg-')}`}
                    />
                  )}
                </motion.div>
              )
            })}

            {deploymentComplete && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-cyber-green/20 border border-cyber-green rounded-lg"
              >
                <div className="flex items-center space-x-2">
                  <Shield size={20} className="text-cyber-green" />
                  <span className="text-cyber-green font-semibold">
                    Deployment Successful - 100% uptime achieved
                  </span>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Global Deployment Map */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <div className="relative bg-gradient-to-br from-terminal-bg to-gray-900 border border-terminal-border rounded-xl p-8 h-96 overflow-hidden">
              {/* Background grid */}
              <div className="absolute inset-0 opacity-20">
                <div className="grid grid-cols-12 grid-rows-8 h-full w-full">
                  {[...Array(96)].map((_, i) => (
                    <div key={i} className="border border-cyber-blue/20" />
                  ))}
                </div>
              </div>

              {/* World map representation */}
              <div className="relative h-full w-full">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="absolute inset-0"
                >
                  {/* Continents (simplified shapes) */}
                  <div className="absolute top-8 left-8 w-16 h-12 bg-gray-700/50 rounded-lg" />
                  <div className="absolute top-12 left-32 w-20 h-16 bg-gray-700/50 rounded-lg" />
                  <div className="absolute top-16 right-16 w-18 h-14 bg-gray-700/50 rounded-lg" />
                  <div className="absolute bottom-16 left-12 w-14 h-10 bg-gray-700/50 rounded-lg" />
                </motion.div>

                {/* Deployment regions */}
                {deploymentRegions.map((region, index) => (
                  <motion.div
                    key={region.id}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      duration: 0.5, 
                      delay: 0.8 + index * 0.3,
                      type: "spring",
                      stiffness: 200
                    }}
                    className="absolute cursor-pointer"
                    style={{ 
                      left: `${region.x}%`, 
                      top: `${region.y}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                    onHoverStart={() => setActiveRegion(region.id)}
                    onHoverEnd={() => setActiveRegion(null)}
                  >
                    {/* Region indicator */}
                    <div className={`
                      relative w-4 h-4 rounded-full border-2 transition-all duration-300
                      ${region.status === 'active' 
                        ? 'bg-cyber-green border-cyber-green shadow-lg shadow-cyber-green/50' 
                        : 'bg-yellow-400 border-yellow-400 shadow-lg shadow-yellow-400/50'
                      }
                    `}>
                      {/* Pulse animation */}
                      <motion.div
                        animate={{ 
                          scale: [1, 1.5, 1],
                          opacity: [0.7, 0, 0.7]
                        }}
                        transition={{ 
                          duration: 2, 
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                        className={`
                          absolute inset-0 rounded-full
                          ${region.status === 'active' ? 'bg-cyber-green' : 'bg-yellow-400'}
                        `}
                      />
                    </div>

                    {/* Connection lines */}
                    {index > 0 && (
                      <motion.div
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.5 }}
                        transition={{ duration: 1, delay: 1 + index * 0.3 }}
                        className="absolute top-2 left-2"
                      >
                        <svg width="100" height="50" className="overflow-visible">
                          <motion.path
                            d={`M 0 0 Q 50 -25 ${(deploymentRegions[index-1].x - region.x) * 3} ${(deploymentRegions[index-1].y - region.y) * 2}`}
                            stroke="#00d4ff"
                            strokeWidth="1"
                            fill="none"
                            strokeDasharray="2,2"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 1, delay: 1.5 + index * 0.3 }}
                          />
                        </svg>
                      </motion.div>
                    )}

                    {/* Region info popup */}
                    {activeRegion === region.id && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-terminal-bg border border-cyber-blue rounded-lg p-3 shadow-xl z-10 whitespace-nowrap"
                      >
                        <div className="space-y-1">
                          <p className="text-sm font-semibold text-cyber-blue">{region.name}</p>
                          <p className="text-xs text-gray-400">
                            Status: <span className={region.status === 'active' ? 'text-cyber-green' : 'text-yellow-400'}>
                              {region.status.toUpperCase()}
                            </span>
                          </p>
                          <p className="text-xs text-gray-400">
                            Services: <span className="text-white">{region.services}</span>
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                ))}

                {/* Data flow animation */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 2 }}
                  className="absolute inset-0 pointer-events-none"
                >
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-cyber-blue rounded-full"
                      animate={{
                        x: [0, 300, 0],
                        y: [0, -100, 0],
                        opacity: [0, 1, 0]
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        delay: i * 0.5,
                        ease: "easeInOut"
                      }}
                      style={{
                        left: `${15 + i * 10}%`,
                        top: `${20 + i * 8}%`
                      }}
                    />
                  ))}
                </motion.div>
              </div>

              {/* Cloud icons floating */}
              <div className="absolute inset-0 pointer-events-none">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute"
                    animate={{
                      y: [0, -20, 0],
                      x: [0, 10, 0]
                    }}
                    transition={{
                      duration: 4 + i,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    style={{
                      left: `${20 + i * 15}%`,
                      top: `${10 + i * 10}%`
                    }}
                  >
                    <Cloud size={16} className="text-cyber-blue/30" />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Deployment status */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.5 }}
              className="mt-6 flex items-center justify-between"
            >
              <div className="flex items-center space-x-4">
                <Globe size={20} className="text-cyber-blue" />
                <span className="text-cyber-blue font-semibold">Global Infrastructure</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <div className="w-2 h-2 bg-cyber-green rounded-full animate-pulse" />
                <span>5 regions active</span>
                <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
                <span>1 deploying</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}