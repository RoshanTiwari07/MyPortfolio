'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight, GitBranch, Package, TestTube, User, GraduationCap, FileText, Mail, RotateCcw, Play, BarChart3 } from 'lucide-react'
import { BuildCounter } from '../utils/buildCounter'

interface PipelineProgressProps {
  currentStage: number
  stages: string[]
  maxReachedStage: number
  pipelineStarted: boolean
  onStageClick: (stage: number) => void
  onRebuild: () => void
  onShowAnalytics: () => void
  buildCount?: number // Optional prop to force update build number
}

const stageIcons = [
  GitBranch,
  Package,
  TestTube,
  User,
  GraduationCap,
  FileText,
  Mail
]

const stageLabels = [
  'Source',
  'Build',
  'Projects',
  'Experience',
  'Education',
  'Resume',
  'Contact'
]

export default function PipelineProgress({ 
  currentStage, 
  stages, 
  maxReachedStage, 
  pipelineStarted, 
  onStageClick, 
  onRebuild,
  onShowAnalytics,
  buildCount 
}: PipelineProgressProps) {
  const [buildNumber, setBuildNumber] = useState<number>(1) // Start with build #1

  useEffect(() => {
    // Get real build count and increment visitor count
    const realBuildCount = BuildCounter.getBuildCount()
    setBuildNumber(realBuildCount)
    BuildCounter.incrementVisitor()
  }, [])

  // Update build number when buildCount prop changes
  useEffect(() => {
    if (buildCount !== undefined && buildCount !== buildNumber) {
      setBuildNumber(buildCount)
    }
  }, [buildCount, buildNumber])

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 bg-terminal-bg/95 backdrop-blur-sm border-b border-terminal-border"
    >
      <div className="px-2 sm:px-4 py-2">
        {/* Mobile Layout - Single Row with Horizontal Scroll */}
        <div className="block sm:hidden">
          <div className="flex items-center justify-between mb-2">
            {/* Status Indicator */}
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full animate-pulse ${
                pipelineStarted ? 'bg-cyber-green' : 'bg-gray-500'
              }`} />
              <span className={`text-xs font-semibold ${
                pipelineStarted ? 'text-cyber-green' : 'text-gray-400'
              }`}>
                {pipelineStarted 
                  ? `${stageLabels[currentStage]?.toUpperCase() || 'RUNNING'}` 
                  : 'READY'
                }
              </span>
            </div>
            
            {/* Build Counter & Actions */}
            <div className="flex items-center space-x-1.5">
              {pipelineStarted && (
                <>
                  <motion.button
                    onClick={onShowAnalytics}
                    className="flex items-center justify-center w-8 h-8 bg-cyber-purple/20 border border-cyber-purple/50 text-cyber-purple rounded-md transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    title="Analytics"
                  >
                    <BarChart3 size={14} />
                  </motion.button>
                  
                  <motion.button
                    onClick={onRebuild}
                    className="flex items-center justify-center w-8 h-8 bg-red-500/20 border border-red-500/50 text-red-400 rounded-md transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    title="Rebuild"
                  >
                    <RotateCcw size={14} />
                  </motion.button>
                </>
              )}
              
              <div 
                className="flex items-center justify-center h-8 text-xs text-gray-400 cursor-pointer hover:bg-gray-800/50 px-2 rounded transition-all duration-200" 
                onClick={onShowAnalytics} 
                title="Build Analytics"
              >
                <motion.span 
                  key={buildNumber}
                  initial={{ scale: 1.2, color: '#00d4ff' }}
                  animate={{ scale: 1, color: '#00ff88' }}
                  transition={{ duration: 0.3 }}
                  className="font-semibold"
                >
                  #{buildNumber}
                </motion.span>
              </div>
            </div>
          </div>
          
          {/* Mobile Pipeline - Horizontal Scroll */}
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex items-center space-x-2 pb-2 px-1" style={{ minWidth: 'max-content' }}>
              {stages.map((stage, index) => {
                const Icon = stageIcons[index]
                const isActive = index === currentStage && pipelineStarted
                const isCompleted = index < maxReachedStage && pipelineStarted
                const isReachable = index <= maxReachedStage && pipelineStarted
                const isClickable = (index === 0 && !pipelineStarted) || (pipelineStarted && isReachable)
                
                return (
                  <div key={stage} className="flex items-center flex-shrink-0">
                    <motion.button
                      onClick={() => isClickable && onStageClick(index)}
                      className={`
                        relative flex flex-col items-center justify-center w-16 h-14 rounded-lg transition-all duration-300 p-1
                        ${isActive 
                          ? 'bg-cyber-blue/20 border border-cyber-blue text-cyber-blue' 
                          : isCompleted 
                            ? 'bg-cyber-green/20 border border-cyber-green text-cyber-green' 
                            : isReachable
                              ? 'bg-yellow-400/20 border border-yellow-400 text-yellow-400'
                              : 'bg-gray-800/50 border border-gray-600 text-gray-400'
                        }
                        ${isClickable ? 'cursor-pointer' : 'cursor-not-allowed'}
                      `}
                      whileHover={isClickable ? { scale: 1.05 } : {}}
                      whileTap={isClickable ? { scale: 0.95 } : {}}
                    >
                      <Icon size={18} className="mb-1" />
                      <span className="text-xs font-medium leading-tight text-center">
                        {stageLabels[index]}
                      </span>
                      
                      {/* Status Indicators */}
                      {isCompleted && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute -top-1 -right-1 w-3 h-3 bg-cyber-green rounded-full border-2 border-terminal-bg"
                        />
                      )}
                      {isActive && (
                        <motion.div
                          animate={{ opacity: [1, 0.3, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          className="absolute -top-1 -right-1 w-3 h-3 bg-cyber-blue rounded-full border-2 border-terminal-bg"
                        />
                      )}
                    </motion.button>
                    
                    {index < stages.length - 1 && (
                      <ChevronRight 
                        size={16} 
                        className={`mx-1 flex-shrink-0 ${isCompleted ? 'text-cyber-green' : 'text-gray-600'}`} 
                      />
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Desktop Layout - Original Design */}
        <div className="hidden sm:flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 rounded-full animate-pulse ${
              pipelineStarted ? 'bg-cyber-green' : 'bg-gray-500'
            }`} />
            <span className={`text-sm font-semibold ${
              pipelineStarted ? 'text-cyber-green' : 'text-gray-400'
            }`}>
              {pipelineStarted 
                ? `${stageLabels[currentStage]?.toUpperCase() || 'RUNNING'}` 
                : 'READY'
              }
            </span>
          </div>
          
          <div className="flex items-center space-x-1">
            {stages.map((stage, index) => {
              const Icon = stageIcons[index]
              const isActive = index === currentStage && pipelineStarted
              const isCompleted = index < maxReachedStage && pipelineStarted
              const isReachable = index <= maxReachedStage && pipelineStarted
              const isClickable = (index === 0 && !pipelineStarted) || (pipelineStarted && isReachable)
              
              return (
                <div key={stage} className="flex items-center flex-shrink-0">
                  <motion.button
                    onClick={() => isClickable && onStageClick(index)}
                    className={`
                      flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300
                      ${isActive 
                        ? 'bg-cyber-blue/20 border border-cyber-blue text-cyber-blue' 
                        : isCompleted 
                          ? 'bg-cyber-green/20 border border-cyber-green text-cyber-green cursor-pointer hover:bg-cyber-green/30' 
                          : isReachable
                            ? 'bg-yellow-400/20 border border-yellow-400 text-yellow-400 cursor-pointer hover:bg-yellow-400/30'
                            : 'bg-gray-800/50 border border-gray-600 text-gray-400'
                      }
                      ${isClickable ? 'cursor-pointer' : 'cursor-not-allowed'}
                    `}
                    whileHover={isClickable ? { scale: 1.02 } : {}}
                    whileTap={isClickable ? { scale: 0.98 } : {}}
                  >
                    <Icon size={16} />
                    <span className="text-xs font-medium hidden md:inline">
                      {stageLabels[index]}
                    </span>
                    {isCompleted && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-2 h-2 bg-cyber-green rounded-full"
                      />
                    )}
                    {isActive && (
                      <motion.div
                        animate={{ opacity: [1, 0.3, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="w-2 h-2 bg-cyber-blue rounded-full"
                      />
                    )}
                  </motion.button>
                  
                  {index < stages.length - 1 && (
                    <ChevronRight 
                      size={16} 
                      className={`mx-1 ${isCompleted ? 'text-cyber-green' : 'text-gray-600'}`} 
                    />
                  )}
                </div>
              )
            })}
          </div>
          
          <div className="flex items-center space-x-4">
            {pipelineStarted && (
              <>
                <motion.button
                  onClick={onShowAnalytics}
                  className="flex items-center space-x-2 px-3 py-2 bg-cyber-purple/20 border border-cyber-purple/50 text-cyber-purple rounded-lg text-xs font-medium transition-all duration-300 hover:bg-cyber-purple/30 hover:border-cyber-purple"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  title="View Portfolio Analytics"
                >
                  <BarChart3 size={14} />
                  <span className="hidden lg:inline">Analytics</span>
                </motion.button>
                
                <motion.button
                  onClick={onRebuild}
                  className="flex items-center space-x-2 px-3 py-2 bg-red-500/20 border border-red-500/50 text-red-400 rounded-lg text-xs font-medium transition-all duration-300 hover:bg-red-500/30 hover:border-red-500"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  title="Rebuild Pipeline"
                >
                  <RotateCcw size={14} />
                  <span className="hidden lg:inline">Rebuild</span>
                </motion.button>
              </>
            )}
            
            <div 
              className="text-xs text-gray-400 cursor-pointer hover:bg-gray-800/50 px-2 py-1 rounded transition-all duration-200" 
              onClick={onShowAnalytics} 
              title="Click to view portfolio analytics"
            >
              <span className="hidden sm:inline">Build: </span>
              <motion.span 
                key={buildNumber}
                initial={{ scale: 1.2, color: '#00d4ff' }}
                animate={{ scale: 1, color: '#00ff88' }}
                transition={{ duration: 0.3 }}
                className="font-semibold hover:text-cyber-blue transition-colors"
              >
                #{buildNumber}
              </motion.span>
              <span className="ml-1 text-gray-600 text-xs">📊</span>
            </div>
          </div>
        </div>
        
        {/* Progress bar */}
        <div className="mt-2 w-full bg-gray-800 rounded-full h-0.5 sm:h-1">
          <motion.div
            className="bg-gradient-to-r from-cyber-blue to-cyber-purple h-0.5 sm:h-1 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${pipelineStarted ? (maxReachedStage / (stages.length - 1)) * 100 : 0}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </div>
      </div>
    </motion.div>
  )
}