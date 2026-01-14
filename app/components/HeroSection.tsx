'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Terminal, Play } from 'lucide-react'

interface HeroSectionProps {
  onStartPipeline: () => void
}

const terminalCommands = [
  '$ git status',
  'On branch main',
  'Your branch is up to date with \'origin/main\'.',
  '',
  '$ git add .',
  '$ git commit -m "feat: deploy roshan.cloud portfolio"',
  '[main 7f8a9b2] feat: deploy roshan.cloud portfolio',
  ' 42 files changed, 2847 insertions(+), 0 deletions(-)',
  '',
  '$ git push origin main',
  'Enumerating objects: 156, done.',
  'Counting objects: 100% (156/156), done.',
  'Delta compression using up to 8 threads',
  'Compressing objects: 100% (89/89), done.',
  'Writing objects: 100% (156/156), 847.23 KiB | 12.45 MiB/s, done.',
  'Total 156 (delta 45), reused 0 (delta 0), pack-reused 0',
  '',
  '$ initializing deployment to roshan.cloud...',
  'Building Docker image... ✅',
  'Running security scans... ✅',
  'Deploying to Kubernetes cluster... ✅',
  'Configuring load balancer... ✅',
  'Setting up monitoring... ✅',
  '',
  '🚀 Deployment successful!',
  '📊 Pipeline ready for execution...'
]

export default function HeroSection({ onStartPipeline }: HeroSectionProps) {
  const [displayedCommands, setDisplayedCommands] = useState<string[]>([])
  const [currentCommandIndex, setCurrentCommandIndex] = useState(0)
  const [showCursor, setShowCursor] = useState(true)
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    if (currentCommandIndex < terminalCommands.length) {
      const timer = setTimeout(() => {
        setDisplayedCommands(prev => [...prev, terminalCommands[currentCommandIndex]])
        setCurrentCommandIndex(prev => prev + 1)
      }, currentCommandIndex === 0 ? 1000 : 150)

      return () => clearTimeout(timer)
    } else {
      setIsComplete(true)
    }
  }, [currentCommandIndex])

  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setShowCursor(prev => !prev)
    }, 500)

    return () => clearInterval(cursorTimer)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center px-3 sm:px-4 md:px-6 lg:px-8 pt-12 sm:pt-16 md:pt-20">
      <div className="max-w-7xl mx-auto w-full">
        {/* Mobile-first responsive grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
          
          {/* Terminal Window - Responsive sizing */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative order-2 xl:order-1"
          >
            <div className="bg-terminal-bg border border-terminal-border rounded-lg overflow-hidden shadow-2xl">
              {/* Terminal Header - Responsive */}
              <div className="bg-gray-800 px-3 sm:px-4 py-2 sm:py-3 flex items-center space-x-2">
                <div className="flex space-x-1.5 sm:space-x-2">
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-red-500 rounded-full"></div>
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-500 rounded-full"></div>
                </div>
                <div className="flex items-center space-x-2 ml-2 sm:ml-4">
                  <Terminal size={14} className="text-gray-400 sm:w-4 sm:h-4" />
                  <span className="text-gray-400 text-xs sm:text-sm hidden sm:inline">roshan@devops-pipeline</span>
                  <span className="text-gray-400 text-xs sm:hidden">terminal</span>
                </div>
              </div>
              
              {/* Terminal Content - Responsive height and text */}
              <div className="p-3 sm:p-4 md:p-6 h-64 sm:h-80 md:h-96 overflow-y-auto font-mono text-xs sm:text-sm">
                {displayedCommands.map((command, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.1 }}
                    className={`leading-relaxed break-all sm:break-normal
                      ${command.startsWith('$') ? 'text-cyber-blue' : 
                        command.includes('✅') ? 'text-cyber-green' : 
                        command.includes('🚀') ? 'text-cyber-purple' :
                        command.includes('📊') ? 'text-yellow-400' :
                        'text-gray-300'}
                    `}
                  >
                    {command}
                  </motion.div>
                ))}
                {showCursor && (
                  <span className="text-cyber-blue animate-pulse">|</span>
                )}
              </div>
            </div>
          </motion.div>

          {/* Hero Content - Responsive typography and spacing */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 sm:space-y-8 order-1 xl:order-2 text-center xl:text-left"
          >
            <div className="space-y-3 sm:space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight"
              >
                <span className="text-white">Deploying</span>{' '}
                <span className="neon-blue">Reliable</span>{' '}
                <span className="text-white block sm:inline">Cloud Systems,</span>{' '}
                <span className="neon-purple block sm:inline">One Commit</span>{' '}
                <span className="text-white">at a Time</span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto xl:mx-0"
              >
                Hi, I'm <span className="text-cyber-green font-semibold">Roshan Tiwari</span> — 
                a Backend Engineer and DevOps Specialist passionate about building scalable 
                REST APIs with FastAPI and deploying resilient cloud systems.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 items-center justify-center xl:justify-start"
            >
              {isComplete && (
                <motion.button
                  onClick={onStartPipeline}
                  className="group relative px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-cyber-blue to-cyber-purple rounded-lg font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105 w-full sm:w-auto"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-cyber-purple to-cyber-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative flex items-center justify-center space-x-2">
                    <Play size={18} className="sm:w-5 sm:h-5" />
                    <span className="text-sm sm:text-base">Execute Pipeline</span>
                  </div>
                </motion.button>
              )}
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 text-xs sm:text-sm text-gray-400"
              >
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-cyber-green rounded-full animate-pulse" />
                  <span>System Status: Online</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-cyber-blue rounded-full animate-pulse" />
                  <span>Ready for Deployment</span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}