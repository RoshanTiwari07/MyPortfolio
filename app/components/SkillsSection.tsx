'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, Package, Settings, Cloud, Code, Monitor, GitBranch, Shield } from 'lucide-react'

interface SkillsSectionProps {
  isActive: boolean
  onComplete: () => void
}

const skillCategories = [
  {
    id: 1,
    title: 'Backend Development & APIs',
    icon: Code,
    skills: ['FastAPI', 'Python', 'REST APIs', 'Microservices', 'API Design', 'Pydantic', 'Uvicorn'],
    color: 'cyber-blue',
    proficiency: 92
  },
  {
    id: 2,
    title: 'Database Technologies',
    icon: Package,
    skills: ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis', 'AWS DynamoDB', 'Database Design', 'Query Optimization'],
    color: 'cyber-green',
    proficiency: 88
  },
  {
    id: 3,
    title: 'Programming & Scripting',
    icon: Code,
    skills: ['Python', 'JavaScript', 'Bash', 'SQL', 'TypeScript'],
    color: 'cyber-purple',
    proficiency: 90
  },
  {
    id: 4,
    title: 'Version Control & Collaboration',
    icon: GitBranch,
    skills: ['Git', 'GitHub', 'GitLab', 'Code Review', 'Git Workflows'],
    color: 'yellow-400',
    proficiency: 95
  },
  {
    id: 5,
    title: 'Containerization & Orchestration',
    icon: Package,
    skills: ['Docker', 'Kubernetes', 'AWS Fargate', 'Container Security', 'Helm'],
    color: 'cyber-blue',
    proficiency: 87
  },
  {
    id: 6,
    title: 'Cloud Platforms',
    icon: Cloud,
    skills: ['AWS (EKS, EC2, ECS, S3, ECR, RDS, Lambda, IAM, VPC, CloudWatch)', 'Google Cloud', 'Oracle Cloud'],
    color: 'cyber-green',
    proficiency: 90
  },
  {
    id: 7,
    title: 'CI/CD & Automation',
    icon: Settings,
    skills: ['Jenkins', 'GitLab CI/CD', 'GitHub Actions', 'ArgoCD', 'Ansible', 'Automated Testing'],
    color: 'cyber-purple',
    proficiency: 85
  },
  {
    id: 8,
    title: 'Infrastructure as Code',
    icon: Settings,
    skills: ['Terraform', 'CloudFormation', 'Infrastructure Automation'],
    color: 'yellow-400',
    proficiency: 86
  },
  {
    id: 9,
    title: 'Monitoring & Observability',
    icon: Monitor,
    skills: ['Prometheus', 'Grafana', 'AWS CloudWatch', 'Logging', 'APM'],
    color: 'cyber-blue',
    proficiency: 83
  },
  {
    id: 10,
    title: 'Security & Compliance',
    icon: Shield,
    skills: ['AWS IAM', 'RBAC', 'API Security', 'SonarQube', 'Security Best Practices'],
    color: 'cyber-green',
    proficiency: 82
  }
]

// Helper function to get skill styles (prevents dynamic class generation)
const getSkillStyles = (color: string, state: string) => {
  const styles = {
    'cyber-blue': {
      container: 'bg-cyan-500/20 border-cyan-500',
      icon: 'text-cyan-500',
      progress: 'from-cyan-500 to-cyan-500/60',
      dot: 'bg-cyan-500'
    },
    'cyber-purple': {
      container: 'bg-violet-500/20 border-violet-500',
      icon: 'text-violet-500',
      progress: 'from-violet-500 to-violet-500/60',
      dot: 'bg-violet-500'
    },
    'cyber-green': {
      container: 'bg-emerald-500/20 border-emerald-500',
      icon: 'text-emerald-500',
      progress: 'from-emerald-500 to-emerald-500/60',
      dot: 'bg-emerald-500'
    },
    'yellow-400': {
      container: 'bg-yellow-400/20 border-yellow-400',
      icon: 'text-yellow-400',
      progress: 'from-yellow-400 to-yellow-400/60',
      dot: 'bg-yellow-400'
    }
  }
  return styles[color as keyof typeof styles]?.[state as keyof typeof styles['cyber-blue']] || ''
}

export default function SkillsSection({ isActive, onComplete }: SkillsSectionProps) {
  const [completedCategories, setCompletedCategories] = useState<number[]>([])
  const [currentCategory, setCurrentCategory] = useState(0)
  const [buildProgress, setBuildProgress] = useState(0)

  useEffect(() => {
    if (isActive && currentCategory < skillCategories.length) {
      const timer = setTimeout(() => {
        setCompletedCategories(prev => [...prev, skillCategories[currentCategory].id])
        setCurrentCategory(prev => prev + 1)
        setBuildProgress((currentCategory + 1) / skillCategories.length * 100)
      }, 600)

      return () => clearTimeout(timer)
    } else if (isActive && currentCategory >= skillCategories.length) {
      setTimeout(onComplete, 1500)
    } else if (!isActive) {
      // Show completed state immediately when not active (navigating to completed stage)
      setCompletedCategories(skillCategories.map(cat => cat.id))
      setCurrentCategory(skillCategories.length)
      setBuildProgress(100)
    }
  }, [isActive, currentCategory, onComplete])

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
            <span className="text-cyber-purple">Stage 2:</span> <span className="text-white">Skills & Technologies</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">Compiling DevOps expertise and technical proficiencies...</p>
        </motion.div>

        <div className="flex flex-col lg:grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Build Terminal - Shows last on mobile, first on desktop */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-2 lg:order-none lg:col-span-1"
          >
            <div className="bg-terminal-bg border border-terminal-border rounded-lg overflow-hidden h-full">
              <div className="bg-gray-800 px-3 sm:px-4 py-2 sm:py-3 flex items-center space-x-2">
                <Package size={14} className="text-cyber-purple sm:w-4 sm:h-4" />
                <span className="text-gray-300 text-xs sm:text-sm">skills-build.log</span>
                <div className="ml-auto flex items-center space-x-2">
                  <div className="w-2 h-2 bg-cyber-green rounded-full animate-pulse" />
                  <span className="text-cyber-green text-xs">COMPILING</span>
                </div>
              </div>
              
              <div className="p-3 sm:p-4 h-64 sm:h-80 lg:h-96 overflow-y-auto font-mono text-xs sm:text-sm space-y-1">
                <div className="text-gray-500 mb-2">$ npm run build:skills</div>
                <div className="text-gray-500 mb-3">Initializing Backend & DevOps skill compilation...</div>
                
                {skillCategories.map((category, index) => {
                  const isCompleted = completedCategories.includes(category.id)
                  const isActive = currentCategory === index && !isCompleted
                  
                  return (
                    <motion.div
                      key={category.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ 
                        opacity: index <= currentCategory ? 1 : 0.3,
                        x: 0 
                      }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className={`flex items-center space-x-2 p-1.5 sm:p-2 rounded ${
                        isActive ? 'bg-yellow-400/10 border-l-2 border-yellow-400' : ''
                      }`}
                    >
                      <span className="text-gray-600 min-w-[60px]">
                        [{category.id}/10]:
                      </span>
                      <span className={`flex-1 ${
                        isCompleted ? 'text-cyber-green' : 
                        isActive ? 'text-yellow-400' : 'text-gray-400'
                      }`}>
                        {category.title}
                      </span>
                      {isCompleted && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.3 }}
                        >
                          <CheckCircle size={12} className="text-cyber-green sm:w-4 sm:h-4" />
                        </motion.div>
                      )}
                      {isActive && (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-3 h-3 sm:w-4 sm:h-4 border border-yellow-400 border-t-transparent rounded-full"
                        />
                      )}
                    </motion.div>
                  )
                })}
                
                {currentCategory >= skillCategories.length && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-2 sm:p-3 bg-cyber-green/20 border border-cyber-green rounded text-cyber-green text-xs"
                  >
                    ✅ Skills compilation completed successfully!
                    <br />📊 {skillCategories.length} categories processed
                    <br />🚀 Ready for deployment
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Skills Grid - Shows first on mobile, second on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="order-1 lg:order-none lg:col-span-2"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {skillCategories.map((category, index) => {
                const isCompleted = completedCategories.includes(category.id)
                const Icon = category.icon
                
                return (
                  <div
                    key={category.id}
                    className={`
                      relative p-5 sm:p-6 rounded-lg border
                      ${isCompleted 
                        ? getSkillStyles(category.color, 'container')
                        : 'bg-gray-800/30 border-gray-700'
                      }
                    `}
                    style={{ 
                      opacity: isCompleted ? 1 : 0.4,
                      pointerEvents: 'none'
                    }}
                  >
                    {/* Category Header */}
                    <div className="flex items-start space-x-3 mb-4">
                      <div className={`p-2.5 rounded-lg ${
                        isCompleted ? getSkillStyles(category.color, 'container') : 'bg-gray-700'
                      }`}>
                        <Icon 
                          size={20} 
                          className={isCompleted ? getSkillStyles(category.color, 'icon') : 'text-gray-500'} 
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className={`text-base sm:text-lg font-bold leading-tight mb-2 ${
                          isCompleted ? 'text-white' : 'text-gray-500'
                        }`}>
                          {category.title}
                        </h3>
                        {isCompleted && (
                          <div className="flex items-center space-x-2">
                            <div className="flex-1 bg-gray-700 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full bg-gradient-to-r ${getSkillStyles(category.color, 'progress')}`}
                                style={{ width: `${category.proficiency}%` }}
                              />
                            </div>
                            <span className="text-xs text-gray-400 font-mono font-semibold min-w-[35px]">
                              {category.proficiency}%
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* All Skills - Clearly Visible */}
                    {isCompleted && (
                      <div className="mt-3">
                        <div className="flex flex-wrap gap-2">
                          {category.skills.map((skill) => (
                            <span
                              key={skill}
                              className={`px-3 py-2 text-sm rounded-md font-medium border ${getSkillStyles(category.color, 'container')} text-white`}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Completion Badge */}
                    {isCompleted && (
                      <div className="absolute -top-2 -right-2 w-7 h-7 bg-cyber-green rounded-full border-2 border-terminal-bg flex items-center justify-center">
                        <CheckCircle size={14} className="text-terminal-bg" />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* Build Progress Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="mt-8 sm:mt-12"
        >
          <div className="bg-terminal-bg/50 border border-terminal-border rounded-lg p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="w-3 h-3 bg-cyber-purple rounded-full animate-pulse" />
                <span className="text-cyber-purple text-sm sm:text-base font-semibold">
                  Skills Compilation: {completedCategories.length}/{skillCategories.length}
                </span>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-32 sm:w-48 bg-gray-800 rounded-full h-2">
                  <motion.div
                    className="bg-gradient-to-r from-cyber-purple to-cyber-blue h-2 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${buildProgress}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                <span className="text-cyber-blue text-sm font-mono">
                  {Math.round(buildProgress)}%
                </span>
              </div>
            </div>
            
            {currentCategory >= skillCategories.length && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-4 pt-4 border-t border-gray-700 text-center"
              >
                <p className="text-cyber-green text-sm">
                  🎉 All skill categories successfully compiled and ready for deployment!
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}