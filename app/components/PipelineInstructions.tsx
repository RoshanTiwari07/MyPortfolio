'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Rocket, X, Mouse, RotateCcw, Coffee, Zap, Target, GitBranch } from 'lucide-react'

interface PipelineInstructionsProps {
  pipelineStarted: boolean
  onDismiss: () => void
}

export default function PipelineInstructions({ pipelineStarted, onDismiss }: PipelineInstructionsProps) {
  const [showInstructions, setShowInstructions] = useState(true)
  const [currentStep, setCurrentStep] = useState(0)

  const welcomeSteps = [
    {
      icon: Rocket,
      title: "Welcome to the DevOps Pipeline! 🚀",
      content: "Buckle up! You're about to experience a portfolio like no other. Think of this as a CI/CD pipeline, but instead of deploying code, we're deploying... well, me!",
      color: "cyber-blue"
    },
    {
      icon: Coffee,
      title: "Grab Your Coffee ☕",
      content: "This isn't your typical boring resume. We've got 7 stages of pure DevOps goodness ahead. Each stage unlocks the next - just like a real pipeline (but with less debugging, I promise).",
      color: "cyber-green"
    },
    {
      icon: Target,
      title: "How to Navigate Like a Pro 🎯",
      content: "Click the colorful buttons above to jump between stages. Green = completed (you're a rockstar!), Blue = current stage, Yellow = ready to go. It's like a video game, but for careers!",
      color: "cyber-purple"
    },
    {
      icon: Zap,
      title: "Pro Tips from a DevOps Engineer ⚡",
      content: "Hit the 'Rebuild' button if you want to start over (we've all been there). Check out the Analytics for some fun stats. And remember - in DevOps, everything is code, including this portfolio!",
      color: "yellow-400"
    }
  ]

  const handleNext = () => {
    if (currentStep < welcomeSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      handleClose()
    }
  }

  const handleClose = () => {
    setShowInstructions(false)
    onDismiss()
  }

  const currentStepData = welcomeSteps[currentStep]

  return (
    <AnimatePresence>
      {showInstructions && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            className="bg-terminal-bg border-2 border-cyber-blue/50 rounded-xl p-8 max-w-lg w-full relative overflow-hidden"
          >
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-cyber-blue rounded-full opacity-30"
                  animate={{
                    x: [0, 100, 0],
                    y: [0, -50, 0],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 1,
                    ease: "easeInOut"
                  }}
                  style={{
                    left: `${20 + i * 30}%`,
                    top: `${30 + i * 20}%`
                  }}
                />
              ))}
            </div>

            {/* Close button */}
            <motion.button
              onClick={handleClose}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-gray-800/50"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X size={20} />
            </motion.button>

            {/* Content */}
            <div className="relative z-10">
              {/* Header with animated icon */}
              <div className="text-center mb-6">
                <motion.div
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
                    currentStepData.color === 'cyber-blue' ? 'bg-cyber-blue/20 text-cyber-blue' :
                    currentStepData.color === 'cyber-green' ? 'bg-cyber-green/20 text-cyber-green' :
                    currentStepData.color === 'cyber-purple' ? 'bg-cyber-purple/20 text-cyber-purple' :
                    'bg-yellow-400/20 text-yellow-400'
                  }`}
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <currentStepData.icon size={32} />
                </motion.div>
                
                <motion.h2
                  key={currentStep}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-2xl font-bold text-white mb-2"
                >
                  {currentStepData.title}
                </motion.h2>
              </div>

              {/* Content */}
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="mb-8"
              >
                <p className="text-gray-300 leading-relaxed text-center">
                  {currentStepData.content}
                </p>
              </motion.div>

              {/* Progress indicators */}
              <div className="flex justify-center space-x-2 mb-6">
                {welcomeSteps.map((_, index) => (
                  <motion.div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentStep ? 'bg-cyber-blue' :
                      index < currentStep ? 'bg-cyber-green' : 'bg-gray-600'
                    }`}
                    animate={index === currentStep ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                ))}
              </div>

              {/* Action buttons */}
              <div className="flex justify-between items-center">
                <motion.button
                  onClick={handleClose}
                  className="px-4 py-2 text-gray-400 hover:text-white transition-colors text-sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Skip Tour
                </motion.button>

                <div className="flex space-x-3">
                  {currentStep > 0 && (
                    <motion.button
                      onClick={() => setCurrentStep(currentStep - 1)}
                      className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg text-sm transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Back
                    </motion.button>
                  )}
                  
                  <motion.button
                    onClick={handleNext}
                    className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                      currentStep === welcomeSteps.length - 1
                        ? 'bg-cyber-green/20 border border-cyber-green text-cyber-green hover:bg-cyber-green/30'
                        : 'bg-cyber-blue/20 border border-cyber-blue text-cyber-blue hover:bg-cyber-blue/30'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {currentStep === welcomeSteps.length - 1 ? (
                      <span className="flex items-center space-x-2">
                        <span>Let's Deploy! 🚀</span>
                      </span>
                    ) : (
                      'Next'
                    )}
                  </motion.button>
                </div>
              </div>

              {/* Fun footer */}
              <div className="mt-6 pt-4 border-t border-gray-700 text-center">
                <p className="text-xs text-gray-500">
                  {currentStep === 0 && "🤖 Initializing awesome portfolio experience..."}
                  {currentStep === 1 && "☕ Loading caffeine-powered DevOps magic..."}
                  {currentStep === 2 && "🎮 Activating interactive navigation system..."}
                  {currentStep === 3 && "⚡ Ready to deploy some career awesomeness!"}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}