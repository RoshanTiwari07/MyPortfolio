'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Briefcase, Users, GitBranch, Star, ExternalLink, Calendar, MapPin, Award, Code, Cloud, ChevronRight } from 'lucide-react'

interface ExperienceSectionProps {
  isActive: boolean
  onComplete: () => void
}

const experiences = [
  {
    id: 1,
    type: 'professional',
    title: 'Cloud Team Member',
    organization: 'Google Developer Groups on Campus (GDGC)',
    location: 'Atharva College of Engineering, Mumbai',
    duration: 'Sep 2025 - Present',
    status: 'Active',
    description: 'Working on cloud-native projects and infrastructure automation using Google Cloud Platform and Kubernetes.',
    responsibilities: [
      'Developing cloud-native applications on GCP',
      'Implementing Kubernetes orchestration for microservices',
      'Building CI/CD pipelines for automated deployments',
      'Working with Infrastructure as Code (Terraform)',
      'Participating in cloud hackathons and technical events'
    ],
    technologies: ['Google Cloud', 'Kubernetes', 'Docker', 'Terraform', 'CI/CD'],
    achievements: [
      'Successfully deployed microservices on Kubernetes',
      'Implemented automated CI/CD workflows',
      'Contributed to multiple cloud-native projects'
    ],
    icon: Cloud,
    color: 'cyber-blue'
  }
]

// Helper function for consistent styling
const getExperienceStyles = (color: string, type: string) => {
  const styles = {
    'cyber-blue': {
      container: 'bg-cyan-500/10 border-cyan-500/30 hover:bg-cyan-500/20',
      icon: 'text-cyan-500',
      accent: 'text-cyan-400',
      badge: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30'
    },
    'cyber-green': {
      container: 'bg-emerald-500/10 border-emerald-500/30 hover:bg-emerald-500/20',
      icon: 'text-emerald-500',
      accent: 'text-emerald-400',
      badge: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
    },
    'cyber-purple': {
      container: 'bg-violet-500/10 border-violet-500/30 hover:bg-violet-500/20',
      icon: 'text-violet-500',
      accent: 'text-violet-400',
      badge: 'bg-violet-500/20 text-violet-400 border-violet-500/30'
    }
  }
  return styles[color as keyof typeof styles]?.[type as keyof typeof styles['cyber-blue']] || ''
}

export default function ExperienceSection({ isActive, onComplete }: ExperienceSectionProps) {
  const [loadedExperiences, setLoadedExperiences] = useState<number[]>([])
  const [currentExperience, setCurrentExperience] = useState(0)
  const [selectedExperience, setSelectedExperience] = useState<number | null>(null)

  useEffect(() => {
    if (isActive && currentExperience < experiences.length) {
      const timer = setTimeout(() => {
        setLoadedExperiences(prev => [...prev, experiences[currentExperience].id])
        setCurrentExperience(prev => prev + 1)
      }, 800)

      return () => clearTimeout(timer)
    } else if (isActive && currentExperience >= experiences.length) {
      setTimeout(onComplete, 1500)
    } else if (!isActive) {
      // Show completed state immediately when not active
      setLoadedExperiences(experiences.map(exp => exp.id))
      setCurrentExperience(experiences.length)
    }
  }, [isActive, currentExperience, onComplete])

  return (
    <section className="min-h-screen flex items-center justify-center px-3 sm:px-4 md:px-6 pt-36 sm:pt-20">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-yellow-400">Stage 4:</span> <span className="text-white">Professional Experience</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">Showcasing professional journey and contributions...</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Experience Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="bg-terminal-bg border border-terminal-border rounded-lg overflow-hidden h-full">
              <div className="bg-gray-800 px-3 sm:px-4 py-2 sm:py-3 flex items-center space-x-2">
                <Briefcase size={14} className="text-yellow-400 sm:w-4 sm:h-4" />
                <span className="text-gray-300 text-xs sm:text-sm">experience-timeline.log</span>
                <div className="ml-auto flex items-center space-x-2">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
                  <span className="text-yellow-400 text-xs">LOADING</span>
                </div>
              </div>
              
              <div className="p-3 sm:p-4 h-64 sm:h-80 lg:h-96 overflow-y-auto font-mono text-xs sm:text-sm space-y-1">
                <div className="text-gray-500 mb-2">$ cat professional-journey.md</div>
                <div className="text-gray-500 mb-3">Loading professional experience...</div>
                
                {experiences.map((exp, index) => {
                  const isLoaded = loadedExperiences.includes(exp.id)
                  const isActive = currentExperience === index && !isLoaded
                  
                  return (
                    <motion.div
                      key={exp.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ 
                        opacity: index <= currentExperience ? 1 : 0.3,
                        x: 0 
                      }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className={`p-2 rounded text-xs cursor-pointer transition-colors ${
                        isActive ? 'bg-yellow-400/10 border-l-2 border-yellow-400' : 
                        selectedExperience === exp.id ? 'bg-cyber-blue/10 border-l-2 border-cyber-blue' : ''
                      }`}
                      onClick={() => isLoaded && setSelectedExperience(exp.id)}
                    >
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-gray-600 text-xs">
                          [{exp.id}/3]:
                        </span>
                        <span className={`flex-1 ${
                          isLoaded ? getExperienceStyles(exp.color, 'accent') : 
                          isActive ? 'text-yellow-400' : 'text-gray-400'
                        }`}>
                          {exp.title}
                        </span>
                        {isLoaded && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.3 }}
                          >
                            <Star size={12} className={getExperienceStyles(exp.color, 'icon')} />
                          </motion.div>
                        )}
                      </div>
                      {isLoaded && (
                        <div className="text-gray-500 text-xs ml-6">
                          {exp.organization} • {exp.duration}
                        </div>
                      )}
                    </motion.div>
                  )
                })}
                
                {currentExperience >= experiences.length && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-2 sm:p-3 bg-yellow-400/20 border border-yellow-400 rounded text-yellow-400 text-xs"
                  >
                    ✅ Professional experience loaded successfully!
                    <br />📊 {experiences.length} experiences processed
                    <br />🚀 Ready for review
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Experience Cards */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <div className="grid grid-cols-1 gap-4 sm:gap-6">
              {experiences.map((exp, index) => {
                const isLoaded = loadedExperiences.includes(exp.id)
                const Icon = exp.icon
                const isSelected = selectedExperience === exp.id
                
                return (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ 
                      opacity: isLoaded ? 1 : 0.4,
                      scale: isLoaded ? 1 : 0.95,
                      y: 0
                    }}
                    transition={{ 
                      duration: 0.5, 
                      delay: index * 0.1,
                      type: "spring",
                      stiffness: 100
                    }}
                    className={`
                      relative p-4 sm:p-6 rounded-lg border cursor-pointer transition-all duration-300
                      ${isLoaded 
                        ? `${getExperienceStyles(exp.color, 'container')} ${isSelected ? 'ring-2 ring-offset-2 ring-offset-terminal-bg' : ''}`
                        : 'bg-gray-800/30 border-gray-700'
                      }
                    `}
                    onClick={() => isLoaded && setSelectedExperience(isSelected ? null : exp.id)}
                    whileHover={isLoaded ? { scale: 1.02, y: -2 } : {}}
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <div className={`p-3 rounded-lg ${
                          isLoaded ? getExperienceStyles(exp.color, 'container') : 'bg-gray-700'
                        }`}>
                          <Icon 
                            size={24} 
                            className={isLoaded ? getExperienceStyles(exp.color, 'icon') : 'text-gray-500'} 
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className={`text-lg sm:text-xl font-bold mb-1 ${
                            isLoaded ? 'text-white' : 'text-gray-500'
                          }`}>
                            {exp.title}
                          </h3>
                          <p className={`text-sm sm:text-base font-semibold mb-2 ${
                            isLoaded ? getExperienceStyles(exp.color, 'accent') : 'text-gray-600'
                          }`}>
                            {exp.organization}
                          </p>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-gray-400">
                            <div className="flex items-center space-x-1">
                              <Calendar size={12} />
                              <span>{exp.duration}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MapPin size={12} />
                              <span>{exp.location}</span>
                            </div>
                            <span className={`px-2 py-1 rounded-full border text-xs ${
                              isLoaded ? getExperienceStyles(exp.color, 'badge') : 'bg-gray-700 text-gray-500 border-gray-600'
                            }`}>
                              {exp.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className={`text-sm mb-4 leading-relaxed ${
                      isLoaded ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {exp.description}
                    </p>

                    {/* Expandable Details */}
                    {isSelected && isLoaded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-4 border-t border-gray-700 pt-4"
                      >
                        {/* Responsibilities */}
                        <div>
                          <h4 className="text-sm font-semibold text-gray-300 mb-2">Key Responsibilities:</h4>
                          <ul className="space-y-1">
                            {exp.responsibilities.map((resp, idx) => (
                              <li key={idx} className="text-xs text-gray-400 flex items-start space-x-2">
                                <span className={`mt-1.5 w-1 h-1 rounded-full flex-shrink-0 ${getExperienceStyles(exp.color, 'icon')}`} />
                                <span>{resp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Technologies */}
                        <div>
                          <h4 className="text-sm font-semibold text-gray-300 mb-2">Technologies Used:</h4>
                          <div className="flex flex-wrap gap-2">
                            {exp.technologies.map((tech, idx) => (
                              <span
                                key={tech}
                                className={`px-2 py-1 text-xs rounded border ${getExperienceStyles(exp.color, 'badge')}`}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Achievements */}
                        <div>
                          <h4 className="text-sm font-semibold text-gray-300 mb-2">Key Achievements:</h4>
                          <ul className="space-y-1">
                            {exp.achievements.map((achievement, idx) => (
                              <li key={idx} className="text-xs text-gray-400 flex items-start space-x-2">
                                <Award size={12} className={`mt-0.5 flex-shrink-0 ${getExperienceStyles(exp.color, 'icon')}`} />
                                <span>{achievement}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}

                    {/* Expand Indicator */}
                    {isLoaded && (
                      <div className="absolute bottom-4 right-4">
                        <motion.div
                          animate={{ rotate: isSelected ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                          className={`w-6 h-6 rounded-full flex items-center justify-center ${getExperienceStyles(exp.color, 'container')}`}
                        >
                          <ChevronRight size={12} className={getExperienceStyles(exp.color, 'icon')} />
                        </motion.div>
                      </div>
                    )}
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* Progress Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="mt-8 sm:mt-12"
        >
          <div className="bg-terminal-bg/50 border border-terminal-border rounded-lg p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse" />
                <span className="text-yellow-400 text-sm sm:text-base font-semibold">
                  Experience Loading: {loadedExperiences.length}/{experiences.length}
                </span>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-32 sm:w-48 bg-gray-800 rounded-full h-2">
                  <motion.div
                    className="bg-gradient-to-r from-yellow-400 to-cyber-blue h-2 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${(loadedExperiences.length / experiences.length) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                <span className="text-cyber-blue text-sm font-mono">
                  {Math.round((loadedExperiences.length / experiences.length) * 100)}%
                </span>
              </div>
            </div>
            
            {currentExperience >= experiences.length && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-4 pt-4 border-t border-gray-700 text-center"
              >
                <p className="text-yellow-400 text-sm">
                  🎉 All professional experiences loaded and ready for review!
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}