'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, ExternalLink, Github, Cloud, Code, Monitor } from 'lucide-react'

interface ProjectsSectionProps {
  isActive: boolean
  onComplete: () => void
}

const projects = [
  {
    id: 1,
    name: 'E-Commerce Website API',
    description: 'Full-featured REST API for online shopping platform',
    stack: ['FastAPI', 'Python', 'PostgreSQL', 'JWT', 'Docker', 'Redis', 'Stripe'],
    status: 'PASSED',
    testResults: {
      performance: '98.8%',
      security: 'A+',
      coverage: '94%'
    },
    icon: Code,
    color: 'cyber-blue',
    details: 'Comprehensive e-commerce backend with user authentication, product management, shopping cart, order processing, payment integration, and admin dashboard.',
    githubUrl: 'https://github.com/RoshanTiwari07/Ecommerce-website-API',
    liveUrl: null
  },
  {
    id: 2,
    name: 'HiveDesk - AI HR Onboarding',
    description: 'AI-powered HR onboarding system with intelligent automation',
    stack: ['FastAPI', 'Python', 'PostgreSQL', 'Redis', 'AI/ML', 'Docker', 'JWT'],
    status: 'PASSED',
    testResults: {
      performance: '99.1%',
      security: 'A+',
      coverage: '93%'
    },
    icon: Code,
    color: 'cyber-purple',
    details: 'Intelligent HR onboarding backend leveraging AI for automated employee onboarding workflows, document processing, and task management with Redis caching and PostgreSQL database.',
    githubUrl: 'https://github.com/RoshanTiwari07/HiveDesk',
    liveUrl: null
  },
  {
    id: 3,
    name: 'Microservices E-Commerce Platform',
    description: 'Production-grade microservices deployment on Kubernetes',
    stack: ['Node.js', 'Kubernetes', 'Docker', 'AWS EKS', 'Terraform', 'ArgoCD', 'Helm'],
    status: 'PASSED',
    testResults: {
      performance: '99.5%',
      security: 'A+',
      coverage: '96%'
    },
    icon: Cloud,
    color: 'cyber-green',
    details: 'Deployed and orchestrated enterprise microservices architecture with automated CI/CD pipeline, container orchestration, infrastructure as code, and GitOps deployment strategy.',
    githubUrl: 'https://github.com/RoshanTiwari07/nodejs-ecommerce-microservice-deployment',
    liveUrl: null
  },
  {
    id: 4,
    name: 'Real-Time Chat Application Deployment',
    description: 'Full-stack chat app deployed on AWS EKS with CI/CD',
    stack: ['React', 'Node.js', 'WebSocket', 'AWS EKS', 'Docker', 'Terraform', 'Jenkins'],
    status: 'PASSED',
    testResults: {
      performance: '98.7%',
      security: 'A',
      coverage: '94%'
    },
    icon: Monitor,
    color: 'yellow-400',
    details: 'Deployed real-time chat application on AWS EKS with complete CI/CD automation, infrastructure provisioning via Terraform, and containerized deployment with monitoring.',
    githubUrl: 'https://github.com/RoshanTiwari07/full-stack_chatApp',
    liveUrl: null
  }
]

// Helper function to get project styles (prevents dynamic class generation)
const getProjectStyles = (color: string, state: string) => {
  const styles = {
    'cyber-blue': {
      completed: 'bg-gradient-to-br from-cyan-500/10 to-transparent border-cyan-500/50 hover:border-cyan-500',
      icon: 'bg-cyan-500/20 text-cyan-500',
      badge: 'bg-cyan-500/20 border-cyan-500 text-cyan-500',
      button: 'bg-cyan-500/20 text-cyan-500 hover:bg-cyan-500/30'
    },
    'cyber-green': {
      completed: 'bg-gradient-to-br from-emerald-500/10 to-transparent border-emerald-500/50 hover:border-emerald-500',
      icon: 'bg-emerald-500/20 text-emerald-500',
      badge: 'bg-emerald-500/20 border-emerald-500 text-emerald-500',
      button: 'bg-emerald-500/20 text-emerald-500 hover:bg-emerald-500/30'
    },
    'cyber-purple': {
      completed: 'bg-gradient-to-br from-violet-500/10 to-transparent border-violet-500/50 hover:border-violet-500',
      icon: 'bg-violet-500/20 text-violet-500',
      badge: 'bg-violet-500/20 border-violet-500 text-violet-500',
      button: 'bg-violet-500/20 text-violet-500 hover:bg-violet-500/30'
    },
    'yellow-400': {
      completed: 'bg-gradient-to-br from-yellow-400/10 to-transparent border-yellow-400/50 hover:border-yellow-400',
      icon: 'bg-yellow-400/20 text-yellow-400',
      badge: 'bg-yellow-400/20 border-yellow-400 text-yellow-400',
      button: 'bg-yellow-400/20 text-yellow-400 hover:bg-yellow-400/30'
    }
  }
  return styles[color as keyof typeof styles]?.[state as keyof typeof styles['cyber-blue']] || ''
}

export default function ProjectsSection({ isActive, onComplete }: ProjectsSectionProps) {
  const [completedTests, setCompletedTests] = useState<number[]>([])
  const [currentTest, setCurrentTest] = useState(0)
  const [showDetails, setShowDetails] = useState(false)

  useEffect(() => {
    if (isActive && currentTest < projects.length) {
      const timer = setTimeout(() => {
        setCompletedTests(prev => [...prev, projects[currentTest].id])
        setCurrentTest(prev => prev + 1)
      }, 1200)

      return () => clearTimeout(timer)
    } else if (isActive && currentTest >= projects.length) {
      setTimeout(() => {
        setShowDetails(true)
        setTimeout(onComplete, 2000)
      }, 1000)
    } else if (!isActive) {
      // Show completed state immediately when not active (navigating to completed stage)
      setCompletedTests(projects.map(project => project.id))
      setCurrentTest(projects.length)
      setShowDetails(true)
    }
  }, [isActive, currentTest, onComplete])

  return (
    <section className="min-h-screen flex items-center justify-center px-4 pt-36 sm:pt-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">
            <span className="text-cyber-green">Stage 3:</span> Projects & Portfolio
          </h2>
          <p className="text-gray-400 text-lg">Showcasing deployed projects and technical implementations...</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Test Dashboard */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="bg-terminal-bg border border-terminal-border rounded-lg overflow-hidden h-fit">
              <div className="bg-gray-800 px-4 py-3 flex items-center space-x-2">
                <CheckCircle size={16} className="text-cyber-green" />
                <span className="text-gray-300 text-sm">projects-showcase.log</span>
              </div>
              
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-400">Project Portfolio Status</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-cyber-green rounded-full animate-pulse" />
                    <span className="text-cyber-green text-xs">SHOWCASING</span>
                  </div>
                </div>

                {projects.map((project, index) => {
                  const isCompleted = completedTests.includes(project.id)
                  const isActive = currentTest === index && !isCompleted
                  const Icon = project.icon
                  
                  return (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ 
                        opacity: index <= currentTest ? 1 : 0.3,
                        x: 0 
                      }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className={`p-3 rounded border transition-all duration-300 ${
                        isActive ? 'border-yellow-400 bg-yellow-400/10' :
                        isCompleted ? 'border-cyber-green bg-cyber-green/10' :
                        'border-gray-600 bg-gray-800/50'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon 
                          size={20} 
                          className={
                            isCompleted ? 'text-cyber-green' :
                            isActive ? 'text-yellow-400' : 'text-gray-600'
                          } 
                        />
                        <div className="flex-1">
                          <p className={`text-sm font-medium ${
                            isCompleted ? 'text-cyber-green' :
                            isActive ? 'text-yellow-400' : 'text-gray-400'
                          }`}>
                            {project.name}
                          </p>
                          <p className="text-xs text-gray-500">{project.description}</p>
                        </div>
                        {isCompleted && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.3 }}
                          >
                            <CheckCircle size={16} className="text-cyber-green" />
                          </motion.div>
                        )}
                        {isActive && (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-4 h-4 border-2 border-yellow-400 border-t-transparent rounded-full"
                          />
                        )}
                      </div>
                    </motion.div>
                  )
                })}

                {currentTest >= projects.length && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-3 bg-cyber-green/20 border border-cyber-green rounded text-cyber-green text-center"
                  >
                    ✅ All projects showcased successfully!
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Project Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <div className="grid gap-6">
              {projects.map((project, index) => {
                const isCompleted = completedTests.includes(project.id)
                const Icon = project.icon
                
                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ 
                      opacity: isCompleted ? 1 : 0.3,
                      y: 0,
                      scale: isCompleted ? 1 : 0.95
                    }}
                    transition={{ 
                      duration: 0.5, 
                      delay: index * 1.2 + 0.5,
                      type: "spring",
                      stiffness: 100
                    }}
                    className={`
                      relative p-6 rounded-xl border cursor-pointer transition-all duration-300
                      ${isCompleted 
                        ? getProjectStyles(project.color, 'completed')
                        : 'bg-gray-800/30 border-gray-700'
                      }
                    `}
                    whileHover={isCompleted ? { scale: 1.02, y: -5 } : {}}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${
                          isCompleted ? getProjectStyles(project.color, 'icon') : 'bg-gray-700'
                        }`}>
                          <Icon 
                            size={24} 
                            className={isCompleted ? getProjectStyles(project.color, 'icon').split(' ')[1] : 'text-gray-600'} 
                          />
                        </div>
                        <div>
                          <h3 className={`text-lg font-semibold ${
                            isCompleted ? 'text-white' : 'text-gray-600'
                          }`}>
                            {project.name}
                          </h3>
                          <p className={`text-sm ${
                            isCompleted ? 'text-gray-300' : 'text-gray-600'
                          }`}>
                            {project.description}
                          </p>
                        </div>
                      </div>
                      
                      {isCompleted && (
                        <div className={`px-3 py-1 rounded-full ${getProjectStyles(project.color, 'badge')}`}>
                          <span className="text-xs font-semibold">
                            {project.status}
                          </span>
                        </div>
                      )}
                    </div>

                    {isCompleted && (
                      <>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded border border-gray-600"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="grid grid-cols-3 gap-4 mb-4">
                          <div className="text-center">
                            <p className="text-xs text-gray-400">Performance</p>
                            <p className={`text-sm font-semibold ${getProjectStyles(project.color, 'icon').split(' ')[1]}`}>
                              {project.testResults.performance}
                            </p>
                          </div>
                          <div className="text-center">
                            <p className="text-xs text-gray-400">Security</p>
                            <p className={`text-sm font-semibold ${getProjectStyles(project.color, 'icon').split(' ')[1]}`}>
                              {project.testResults.security}
                            </p>
                          </div>
                          <div className="text-center">
                            <p className="text-xs text-gray-400">Coverage</p>
                            <p className={`text-sm font-semibold ${getProjectStyles(project.color, 'icon').split(' ')[1]}`}>
                              {project.testResults.coverage}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <p className="text-sm text-gray-400">{project.details}</p>
                          <div className="flex space-x-2">
                            {project.githubUrl && (
                              <motion.a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className={`p-2 rounded-lg transition-colors ${getProjectStyles(project.color, 'button')}`}
                                title="View on GitHub"
                              >
                                <Github size={16} />
                              </motion.a>
                            )}
                            {project.liveUrl && (
                              <motion.a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className={`p-2 rounded-lg transition-colors ${getProjectStyles(project.color, 'button')}`}
                                title="View Live Demo"
                              >
                                <ExternalLink size={16} />
                              </motion.a>
                            )}
                          </div>
                        </div>
                      </>
                    )}

                    {/* Deployment animation */}
                    {isCompleted && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 1 }}
                        className="absolute top-2 right-2"
                      >
                        <div className={`w-3 h-3 rounded-full animate-pulse ${getProjectStyles(project.color, 'icon').split(' ')[0].replace('bg-', 'bg-').replace('/20', '')}`} />
                      </motion.div>
                    )}
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>

        {showDetails && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-8 text-center"
          >
            <div className="inline-flex items-center space-x-2 px-6 py-3 bg-cyber-green/20 border border-cyber-green rounded-lg">
              <CheckCircle size={20} className="text-cyber-green" />
              <span className="text-cyber-green font-semibold">All projects validated and secured</span>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}