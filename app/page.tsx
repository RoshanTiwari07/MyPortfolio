'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PipelineProgress from './components/PipelineProgress'
import PipelineInstructions from './components/PipelineInstructions'
import PortfolioAnalytics from './components/PortfolioAnalytics'
import AnalyticsNotification from './components/AnalyticsNotification'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import SkillsSection from './components/SkillsSection'
import ProjectsSection from './components/ProjectsSection'
import ExperienceSection from './components/ExperienceSection'
import EducationSection from './components/EducationSection'
import ResumeSection from './components/ResumeSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import { BuildCounter } from './utils/buildCounter'



export default function Home() {
  const [currentStage, setCurrentStage] = useState(0)
  const [pipelineStarted, setPipelineStarted] = useState(false)
  const [maxReachedStage, setMaxReachedStage] = useState(0)
  const [completedStages, setCompletedStages] = useState<Set<number>>(new Set())
  const [isNavigating, setIsNavigating] = useState(false)
  const [showAnalytics, setShowAnalytics] = useState(false)
  const [showAnalyticsNotification, setShowAnalyticsNotification] = useState(false)
  const [currentBuildCount, setCurrentBuildCount] = useState<number>(1)
  const [instructionsDismissed, setInstructionsDismissed] = useState(false)

  // Initialize build counter on first load
  useEffect(() => {
    // This will ensure we always have at least build #1
    const buildCount = BuildCounter.getBuildCount()
    setCurrentBuildCount(buildCount)
  }, [])

  // Show analytics automatically sometimes
  useEffect(() => {
    const shouldShowAnalytics = () => {
      const buildCount = BuildCounter.getBuildCount()
      const visitorCount = BuildCounter.getVisitorCount()
      
      // Show analytics if:
      // - Every 10th build
      // - Every 25th visitor
      // - Random 5% chance after pipeline completion
      return (
        buildCount > 0 && (
          buildCount % 10 === 0 ||
          visitorCount % 25 === 0 ||
          Math.random() < 0.05
        )
      )
    }

    if (pipelineStarted && currentStage >= 5 && !showAnalytics && !showAnalyticsNotification) {
      const timer = setTimeout(() => {
        if (shouldShowAnalytics()) {
          setShowAnalyticsNotification(true)
        }
      }, 3000) // Show 3 seconds after reaching final stages

      return () => clearTimeout(timer)
    }
  }, [pipelineStarted, currentStage, showAnalytics])

  const stages = useMemo(() => [
    'source',
    'build',
    'projects',
    'experience',
    'monitor',
    'resume',
    'contact'
  ], [])

  const handleStageChange = useCallback((stage: number) => {
    if (pipelineStarted && stage <= maxReachedStage) {
      setIsNavigating(true)
      setCurrentStage(stage)
    }
  }, [pipelineStarted, maxReachedStage])

  const startPipeline = useCallback(() => {
    if (!instructionsDismissed) return // Don't start until instructions are dismissed
    setPipelineStarted(true)
    setMaxReachedStage(0)
    // Increment build count when pipeline starts
    const newBuildCount = BuildCounter.incrementBuild()
    setCurrentBuildCount(newBuildCount)
    setTimeout(() => setCurrentStage(0), 1000)
  }, [instructionsDismissed])

  const rebuildPipeline = useCallback(() => {
    setCurrentStage(0)
    setPipelineStarted(false)
    setMaxReachedStage(0)
    setCompletedStages(new Set())
    setIsNavigating(false)
    // Increment build count on rebuild
    const newBuildCount = BuildCounter.incrementBuild()
    setCurrentBuildCount(newBuildCount)
  }, [])

  const showAnalyticsPanel = useCallback(() => {
    setShowAnalytics(true)
  }, [])

  const hideAnalyticsPanel = useCallback(() => {
    setShowAnalytics(false)
  }, [])

  const showAnalyticsFromNotification = useCallback(() => {
    setShowAnalyticsNotification(false)
    setShowAnalytics(true)
  }, [])

  const dismissAnalyticsNotification = useCallback(() => {
    setShowAnalyticsNotification(false)
  }, [])

  // Define all stage completion callbacks at the top level
  const completeAboutSection = useCallback(() => {
    setCompletedStages(prev => {
      const newSet = new Set(prev)
      newSet.add(0)
      return newSet
    })
    setCurrentStage(1)
    setMaxReachedStage(prev => Math.max(prev, 1))
    setIsNavigating(false)
  }, [])
  
  const completeSkillsSection = useCallback(() => {
    setCompletedStages(prev => {
      const newSet = new Set(prev)
      newSet.add(1)
      return newSet
    })
    setCurrentStage(2)
    setMaxReachedStage(prev => Math.max(prev, 2))
    setIsNavigating(false)
  }, [])
  
  const completeProjectsSection = useCallback(() => {
    setCompletedStages(prev => {
      const newSet = new Set(prev)
      newSet.add(2)
      return newSet
    })
    setCurrentStage(3)
    setMaxReachedStage(prev => Math.max(prev, 3))
    setIsNavigating(false)
  }, [])
  
  const completeExperienceSection = useCallback(() => {
    setCompletedStages(prev => {
      const newSet = new Set(prev)
      newSet.add(3)
      return newSet
    })
    setCurrentStage(4)
    setMaxReachedStage(prev => Math.max(prev, 4))
    setIsNavigating(false)
  }, [])
  
  const completeEducationSection = useCallback(() => {
    setCompletedStages(prev => {
      const newSet = new Set(prev)
      newSet.add(4)
      return newSet
    })
    setCurrentStage(5)
    setMaxReachedStage(prev => Math.max(prev, 5))
    setIsNavigating(false)
  }, [])
  
  const completeResumeSection = useCallback(() => {
    setCompletedStages(prev => {
      const newSet = new Set(prev)
      newSet.add(5)
      return newSet
    })
    setCurrentStage(6)
    setMaxReachedStage(prev => Math.max(prev, 6))
    setIsNavigating(false)
  }, [])
  


  return (
    <main className="relative min-h-screen">
      <PipelineProgress 
        currentStage={currentStage} 
        stages={stages}
        maxReachedStage={maxReachedStage}
        pipelineStarted={pipelineStarted}
        onStageClick={handleStageChange}
        onRebuild={rebuildPipeline}
        onShowAnalytics={showAnalyticsPanel}
        buildCount={currentBuildCount}
      />
      
      <PipelineInstructions 
        pipelineStarted={pipelineStarted} 
        onDismiss={() => setInstructionsDismissed(true)}
      />
      
      <AnimatePresence>
        {showAnalytics && (
          <PortfolioAnalytics 
            show={showAnalytics}
            onClose={hideAnalyticsPanel}
          />
        )}
      </AnimatePresence>
      
      <AnalyticsNotification
        show={showAnalyticsNotification}
        onView={showAnalyticsFromNotification}
        onDismiss={dismissAnalyticsNotification}
      />
      
      <AnimatePresence mode="wait">
        {!pipelineStarted ? (
          <HeroSection key="hero" onStartPipeline={startPipeline} />
        ) : (
          <motion.div
            key="pipeline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <AnimatePresence mode="wait">
              {currentStage === 0 && (
                <AboutSection 
                  key={`about-${completedStages.has(0) ? 'completed' : 'active'}`}
                  isActive={!completedStages.has(0) && !isNavigating}
                  onComplete={completeAboutSection}
                />
              )}
              
              {currentStage === 1 && (
                <SkillsSection 
                  key={`skills-${completedStages.has(1) ? 'completed' : 'active'}`}
                  isActive={!completedStages.has(1) && !isNavigating}
                  onComplete={completeSkillsSection}
                />
              )}
              
              {currentStage === 2 && (
                <ProjectsSection 
                  key={`projects-${completedStages.has(2) ? 'completed' : 'active'}`}
                  isActive={!completedStages.has(2) && !isNavigating}
                  onComplete={completeProjectsSection}
                />
              )}
              
              {currentStage === 3 && (
                <ExperienceSection 
                  key={`experience-${completedStages.has(3) ? 'completed' : 'active'}`}
                  isActive={!completedStages.has(3) && !isNavigating}
                  onComplete={completeExperienceSection}
                />
              )}
              
              {currentStage === 4 && (
                <EducationSection 
                  key={`education-${completedStages.has(4) ? 'completed' : 'active'}`}
                  isActive={!completedStages.has(4) && !isNavigating}
                  onComplete={completeEducationSection}
                />
              )}
              
              {currentStage === 5 && (
                <ResumeSection 
                  key={`resume-${completedStages.has(5) ? 'completed' : 'active'}`}
                  isActive={!completedStages.has(5) && !isNavigating}
                  onComplete={completeResumeSection}
                />
              )}
              
              {currentStage === 6 && (
                <ContactSection 
                  key={`contact-${completedStages.has(6) ? 'completed' : 'active'}`}
                  isActive={!completedStages.has(6) && !isNavigating} 
                />
              )}
            </AnimatePresence>
            
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}