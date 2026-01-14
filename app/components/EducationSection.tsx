'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, BookOpen, Code, Brain, Database, Globe, Award, Calendar, MapPin, Star, ExternalLink, ChevronRight } from 'lucide-react'

interface EducationSectionProps {
  isActive: boolean
  onComplete: () => void
}

const educationData = {
  degree: 'Bachelor of Engineering',
  branch: 'Computer Science Engineering',
  college: 'Atharva College of Engineering',
  university: 'University of Mumbai',
  year: '2023 - Present (3rd Year)',
  cgpa: '8.60',
  location: 'Mumbai, India',
  status: 'Currently Pursuing'
}

const academicCategories = [
  {
    id: 1,
    title: 'Core Computer Science',
    icon: Code,
    color: 'cyber-blue',
    courses: [
      'Data Structures and Algorithms (DSA)',
      'Object-Oriented Programming',
      'Computer Networks',
      'Operating Systems',
      'Database Management Systems',
      'Software Engineering'
    ],
    languages: ['C++', 'Java', 'Python', 'C'],
    proficiency: 92
  },
  {
    id: 2,
    title: 'Artificial Intelligence & ML',
    icon: Brain,
    color: 'cyber-purple',
    courses: [
      'Machine Learning Fundamentals',
      'Deep Learning',
      'Natural Language Processing',
      'Computer Vision',
      'Data Mining',
      'Pattern Recognition'
    ],
    languages: ['Python', 'R', 'TensorFlow', 'PyTorch'],
    proficiency: 85
  },
  {
    id: 3,
    title: 'Web Development',
    icon: Globe,
    color: 'cyber-green',
    courses: [
      'Frontend Development',
      'Backend Development',
      'Full Stack Development',
      'Web Technologies',
      'API Development',
      'Database Integration'
    ],
    languages: ['JavaScript', 'TypeScript', 'React', 'Node.js'],
    proficiency: 88
  },
  {
    id: 4,
    title: 'Database & Systems',
    icon: Database,
    color: 'yellow-400',
    courses: [
      'Database Design',
      'SQL and NoSQL',
      'System Design',
      'Distributed Systems',
      'Cloud Computing',
      'Big Data Analytics'
    ],
    languages: ['SQL', 'MongoDB', 'PostgreSQL', 'Redis'],
    proficiency: 80
  }
]

const academicProjects = [
  {
    id: 1,
    name: 'E-Commerce Backend API',
    type: 'Backend Development',
    description: 'Full-featured REST API for online shopping platform with authentication, product management, cart, orders, and payment integration.',
    technologies: ['FastAPI', 'Python', 'PostgreSQL', 'JWT', 'Docker', 'Redis', 'Stripe'],
    features: [
      'User authentication with JWT',
      'Product catalog management',
      'Shopping cart and order processing',
      'Payment gateway integration',
      'Admin dashboard API'
    ],
    status: 'Completed',
    duration: '3 months',
    color: 'cyber-blue'
  },
  {
    id: 2,
    name: 'Microservices E-Commerce Platform',
    type: 'Cloud & DevOps',
    description: 'Production-grade microservices deployment on Kubernetes with automated CI/CD pipeline and infrastructure as code.',
    technologies: ['Node.js', 'Kubernetes', 'Docker', 'AWS EKS', 'Terraform', 'ArgoCD', 'Helm'],
    features: [
      'Microservices architecture (5 services)',
      'Kubernetes orchestration on AWS EKS',
      'Automated CI/CD with ArgoCD',
      'Infrastructure provisioning with Terraform',
      'Monitoring with Prometheus & Grafana'
    ],
    status: 'Completed',
    duration: '4 months',
    color: 'cyber-green'
  },
  {
    id: 3,
    name: 'Full-Stack Chat Application',
    type: 'Full-Stack & Cloud',
    description: 'Real-time chat application deployed on AWS EKS with complete CI/CD automation and infrastructure provisioning.',
    technologies: ['React', 'Node.js', 'WebSocket', 'AWS EKS', 'Docker', 'Terraform', 'Jenkins'],
    features: [
      'Real-time messaging with WebSocket',
      'User authentication and rooms',
      'Deployed on AWS EKS',
      'CI/CD with Jenkins',
      'Infrastructure as Code with Terraform'
    ],
    status: 'Completed',
    duration: '3 months',
    color: 'cyber-purple'
  }
]

// Helper function for consistent styling
const getEducationStyles = (color: string, type: string) => {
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
    },
    'yellow-400': {
      container: 'bg-yellow-400/10 border-yellow-400/30 hover:bg-yellow-400/20',
      icon: 'text-yellow-400',
      accent: 'text-yellow-300',
      badge: 'bg-yellow-400/20 text-yellow-300 border-yellow-400/30'
    }
  }
  return styles[color as keyof typeof styles]?.[type as keyof typeof styles['cyber-blue']] || ''
}

export default function EducationSection({ isActive, onComplete }: EducationSectionProps) {
  const [loadedCategories, setLoadedCategories] = useState<number[]>([])
  const [currentCategory, setCurrentCategory] = useState(0)
  const [selectedProject, setSelectedProject] = useState<number | null>(null)
  const [showProjects, setShowProjects] = useState(false)

  useEffect(() => {
    if (isActive && currentCategory < academicCategories.length) {
      const timer = setTimeout(() => {
        setLoadedCategories(prev => [...prev, academicCategories[currentCategory].id])
        setCurrentCategory(prev => prev + 1)
      }, 600)

      return () => clearTimeout(timer)
    } else if (isActive && currentCategory >= academicCategories.length && !showProjects) {
      setTimeout(() => {
        setShowProjects(true)
        setTimeout(onComplete, 2000)
      }, 1000)
    } else if (!isActive) {
      // Show completed state immediately when not active
      setLoadedCategories(academicCategories.map(cat => cat.id))
      setCurrentCategory(academicCategories.length)
      setShowProjects(true)
    }
  }, [isActive, currentCategory, showProjects, onComplete])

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
            <span className="text-cyber-green">Stage 5:</span> <span className="text-white">Education & Academic Projects</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">Compiling academic achievements and learning journey...</p>
        </motion.div>

        {/* Education Overview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8 sm:mb-12"
        >
          <div className="bg-terminal-bg/50 border border-terminal-border rounded-lg p-4 sm:p-6">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between space-y-4 lg:space-y-0">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-cyber-green/20 rounded-lg">
                  <GraduationCap size={24} className="text-cyber-green" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">{educationData.degree}</h3>
                  <p className="text-lg sm:text-xl font-semibold text-cyber-blue mb-2">{educationData.branch}</p>
                  <p className="text-cyber-green font-semibold mb-1">{educationData.college}</p>
                  <p className="text-gray-400 text-sm mb-2">Affiliated with {educationData.university}</p>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-gray-400">
                    <div className="flex items-center space-x-1">
                      <Calendar size={14} />
                      <span>{educationData.year}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin size={14} />
                      <span>{educationData.location}</span>
                    </div>
                    <span className="px-2 py-1 bg-cyber-green/20 text-cyber-green rounded-full border border-cyber-green/30 text-xs">
                      {educationData.status}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-center lg:text-right">
                <div className="text-3xl sm:text-4xl font-bold text-cyber-green mb-1">{educationData.cgpa}</div>
                <div className="text-sm text-gray-400">CGPA / 10.0</div>
                <div className="flex items-center justify-center lg:justify-end space-x-1 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Academic Categories */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {academicCategories.map((category, index) => {
                const isLoaded = loadedCategories.includes(category.id)
                const Icon = category.icon
                
                return (
                  <motion.div
                    key={category.id}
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
                      relative p-4 sm:p-5 rounded-lg border transition-all duration-300
                      ${isLoaded 
                        ? getEducationStyles(category.color, 'container')
                        : 'bg-gray-800/30 border-gray-700'
                      }
                    `}
                    whileHover={isLoaded ? { scale: 1.02, y: -2 } : {}}
                  >
                    {/* Header */}
                    <div className="flex items-center space-x-3 mb-4">
                      <div className={`p-2 rounded-lg ${
                        isLoaded ? getEducationStyles(category.color, 'container') : 'bg-gray-700'
                      }`}>
                        <Icon 
                          size={20} 
                          className={isLoaded ? getEducationStyles(category.color, 'icon') : 'text-gray-500'} 
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className={`text-base sm:text-lg font-semibold leading-tight ${
                          isLoaded ? 'text-white' : 'text-gray-500'
                        }`}>
                          {category.title}
                        </h3>
                        {isLoaded && (
                          <div className="flex items-center space-x-2 mt-1">
                            <div className="flex-1 bg-gray-700 rounded-full h-1.5">
                              <motion.div
                                className={`h-1.5 rounded-full ${
                                  category.color === 'cyber-blue' ? 'bg-gradient-to-r from-cyan-500 to-cyan-500/60' :
                                  category.color === 'cyber-green' ? 'bg-gradient-to-r from-emerald-500 to-emerald-500/60' :
                                  category.color === 'cyber-purple' ? 'bg-gradient-to-r from-violet-500 to-violet-500/60' :
                                  'bg-gradient-to-r from-yellow-400 to-yellow-400/60'
                                }`}
                                initial={{ width: 0 }}
                                animate={{ width: `${category.proficiency}%` }}
                                transition={{ duration: 1, delay: index * 0.1 }}
                              />
                            </div>
                            <span className="text-xs text-gray-400 font-mono">
                              {category.proficiency}%
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Courses */}
                    {isLoaded && (
                      <div className="space-y-3">
                        <div>
                          <h4 className="text-sm font-medium text-gray-300 mb-2">Key Courses:</h4>
                          <div className="space-y-1">
                            {category.courses.slice(0, 4).map((course, idx) => (
                              <div key={course} className="text-xs text-gray-400 flex items-center space-x-2">
                                <div className={`w-1 h-1 rounded-full ${getEducationStyles(category.color, 'icon')}`} />
                                <span>{course}</span>
                              </div>
                            ))}
                            {category.courses.length > 4 && (
                              <div className="text-xs text-gray-500">
                                +{category.courses.length - 4} more courses
                              </div>
                            )}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-sm font-medium text-gray-300 mb-2">Languages & Tools:</h4>
                          <div className="flex flex-wrap gap-1">
                            {category.languages.map((lang) => (
                              <span
                                key={lang}
                                className={`px-2 py-1 text-xs rounded border ${getEducationStyles(category.color, 'badge')}`}
                              >
                                {lang}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Academic Projects */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="bg-terminal-bg border border-terminal-border rounded-lg overflow-hidden h-full">
              <div className="bg-gray-800 px-3 sm:px-4 py-2 sm:py-3 flex items-center space-x-2">
                <BookOpen size={14} className="text-cyber-green sm:w-4 sm:h-4" />
                <span className="text-gray-300 text-xs sm:text-sm">academic-projects.log</span>
                <div className="ml-auto flex items-center space-x-2">
                  <div className="w-2 h-2 bg-cyber-green rounded-full animate-pulse" />
                  <span className="text-cyber-green text-xs">ACTIVE</span>
                </div>
              </div>
              
              <div className="p-3 sm:p-4 h-64 sm:h-80 lg:h-96 overflow-y-auto space-y-3">
                {showProjects && academicProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    className={`p-3 rounded-lg border cursor-pointer transition-all duration-300 ${
                      selectedProject === project.id 
                        ? getEducationStyles(project.color, 'container') + ' ring-1 ring-offset-1 ring-offset-terminal-bg'
                        : 'bg-gray-800/50 border-gray-700 hover:border-gray-600'
                    }`}
                    onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-white mb-1">{project.name}</h4>
                        <p className="text-xs text-gray-400 mb-1">{project.type}</p>
                        <div className="flex items-center space-x-2 text-xs">
                          <span className={`px-2 py-0.5 rounded-full ${
                            project.status === 'Completed' ? 'bg-cyber-green/20 text-cyber-green' :
                            project.status === 'In Development' ? 'bg-cyber-blue/20 text-cyber-blue' :
                            'bg-cyber-purple/20 text-cyber-purple'
                          }`}>
                            {project.status}
                          </span>
                          <span className="text-gray-500">{project.duration}</span>
                        </div>
                      </div>
                      <ChevronRight 
                        size={16} 
                        className={`transition-transform duration-300 ${
                          selectedProject === project.id ? 'rotate-90' : ''
                        } ${getEducationStyles(project.color, 'icon')}`}
                      />
                    </div>

                    {selectedProject === project.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-3 border-t border-gray-700 pt-3"
                      >
                        <p className="text-xs text-gray-300 leading-relaxed">
                          {project.description}
                        </p>
                        
                        <div>
                          <h5 className="text-xs font-medium text-gray-400 mb-1">Technologies:</h5>
                          <div className="flex flex-wrap gap-1">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-1.5 py-0.5 bg-gray-700 text-gray-300 text-xs rounded"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h5 className="text-xs font-medium text-gray-400 mb-1">Key Features:</h5>
                          <ul className="space-y-0.5">
                            {project.features.slice(0, 3).map((feature, idx) => (
                              <li key={idx} className="text-xs text-gray-400 flex items-start space-x-1">
                                <span className={`mt-1 w-1 h-1 rounded-full flex-shrink-0 ${getEducationStyles(project.color, 'icon')}`} />
                                <span>{feature}</span>
                              </li>
                            ))}
                            {project.features.length > 3 && (
                              <li className="text-xs text-gray-500">
                                +{project.features.length - 3} more features
                              </li>
                            )}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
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
                <div className="w-3 h-3 bg-cyber-green rounded-full animate-pulse" />
                <span className="text-cyber-green text-sm sm:text-base font-semibold">
                  Academic Progress: {loadedCategories.length}/{academicCategories.length} domains
                </span>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-32 sm:w-48 bg-gray-800 rounded-full h-2">
                  <motion.div
                    className="bg-gradient-to-r from-cyber-green to-cyber-blue h-2 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${(loadedCategories.length / academicCategories.length) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                <span className="text-cyber-blue text-sm font-mono">
                  {Math.round((loadedCategories.length / academicCategories.length) * 100)}%
                </span>
              </div>
            </div>
            
            {currentCategory >= academicCategories.length && showProjects && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-4 pt-4 border-t border-gray-700 text-center"
              >
                <p className="text-cyber-green text-sm">
                  🎓 Academic journey compiled successfully! Ready for professional deployment.
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}