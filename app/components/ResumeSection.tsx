'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FileText, Download, Eye, CheckCircle, ExternalLink, User, Briefcase, GraduationCap, Award, Maximize2 } from 'lucide-react'

interface ResumeSectionProps {
  isActive: boolean
  onComplete: () => void
}

const resumeStats = [
  { label: 'Academic Year', value: '3rd', icon: GraduationCap, color: 'cyber-blue' },
  { label: 'CGPA', value: '8.60', icon: Award, color: 'cyber-green' },
  { label: 'Major Projects', value: '5+', icon: CheckCircle, color: 'cyber-purple' },
  { label: 'Cloud Technologies', value: '10+', icon: Briefcase, color: 'yellow-400' }
]

const resumeSections = [
  {
    id: 'personal',
    title: 'Personal Information',
    icon: User,
    status: 'compiled',
    details: [
      'Name: Roshan Tiwari', 
      'Role: Backend Engineer (FastAPI)', 
      'Location: Mumbai, Maharashtra',
      'Email: roshantiwaridev@gmail.com',
      'Phone: +91 9588695357',
      'GitHub: github.com/RoshanTiwari07',
      'LinkedIn: linkedin.com/in/RoshanTiwari'
    ]
  },
  {
    id: 'education',
    title: 'Education & Academic Excellence',
    icon: GraduationCap,
    status: 'compiled',
    details: [
      'Bachelor of Engineering (BE)', 
      'Computer Science Engineering',
      'Atharva College of Engineering, Mumbai',
      'CGPA: 8.60/10.0',
      '2023 - Present (Currently Pursuing)',
      'Smart India Hackathon Representative'
    ]
  },
  {
    id: 'experience',
    title: 'Professional Experience',
    icon: Briefcase,
    status: 'compiled',
    details: [
      'Cloud Team Member - GDGC', 
      'Atharva College of Engineering',
      'Sep 2025 - Present',
      'Cloud-native projects with GCP & Kubernetes',
      'CI/CD pipelines & Infrastructure as Code',
      'Cloud hackathons & technical events'
    ]
  },
  {
    id: 'skills',
    title: 'Technical Expertise',
    icon: Award,
    status: 'compiled',
    details: [
      'Backend: FastAPI, REST API, JWT, OAuth2', 
      'Cloud: AWS (EKS, EC2, ECS, S3, ECR, IAM, VPC)',
      'Containers: Docker, Kubernetes, AWS Fargate',
      'CI/CD: Jenkins, GitLab CI/CD, ArgoCD, Ansible',
      'IaC: Terraform',
      'Monitoring: Prometheus, Grafana, CloudWatch',
      'Databases: MongoDB, MySQL, PostgreSQL, DynamoDB',
      'Languages: Python, Bash'
    ]
  },
  {
    id: 'security',
    title: 'Security & DevSecOps',
    icon: Award,
    status: 'compiled',
    details: [
      'AWS IAM & RBAC',
      'Secure API Design',
      'DevSecOps Practices',
      'SonarQube Code Quality',
      'Authentication & Authorization (JWT, OAuth2)',
      'AWS Secrets Manager'
    ]
  },
  {
    id: 'projects',
    title: 'Key Projects',
    icon: CheckCircle,
    status: 'compiled',
    details: [
      'E-Commerce Backend API (FastAPI)',
      'Microservice Backend (5 services on K8s)',
      'Full-stack Chat App on AWS EKS',
      'Multi-cloud Terraform Infrastructure',
      'Monitoring Stack with Prometheus/Grafana'
    ]
  }
]

export default function ResumeSection({ isActive, onComplete }: ResumeSectionProps) {
  const [compiledSections, setCompiledSections] = useState<string[]>([])
  const [currentSection, setCurrentSection] = useState(0)
  const [showPreview, setShowPreview] = useState(false)
  const [animatedStats, setAnimatedStats] = useState<number[]>([])

  useEffect(() => {
    if (isActive) {
      // Compile resume sections one by one
      resumeSections.forEach((_, index) => {
        setTimeout(() => {
          setCompiledSections(prev => [...prev, resumeSections[index].id])
          setCurrentSection(prev => prev + 1)
        }, index * 800)
      })

      // Show stats animation
      setTimeout(() => {
        resumeStats.forEach((_, index) => {
          setTimeout(() => {
            setAnimatedStats(prev => [...prev, index])
          }, index * 200)
        })
      }, 2000)

      // Show preview and complete
      setTimeout(() => {
        setShowPreview(true)
        setTimeout(onComplete, 1500)
      }, 4000)
    } else if (!isActive) {
      // Show completed state immediately when not active (navigating to completed stage)
      setCompiledSections(resumeSections.map(section => section.id))
      setCurrentSection(resumeSections.length)
      setAnimatedStats(resumeStats.map((_, index) => index))
      setShowPreview(true)
    }
  }, [isActive, onComplete])

  const handleDownload = () => {
    // Create a link element and trigger download
    const link = document.createElement('a')
    link.href = '/Roshan Tiwari_resume.pdf'
    link.download = 'Roshan_Tiwari_Resume.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handlePreview = () => {
    // Open resume in new tab
    window.open('/Roshan Tiwari_resume.pdf', '_blank')
  }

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
            <span className="text-yellow-400">Stage 6:</span> Resume Compilation
          </h2>
          <p className="text-gray-400 text-lg">Generating comprehensive professional documentation...</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Compilation Log */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="bg-terminal-bg border border-terminal-border rounded-lg overflow-hidden">
              <div className="bg-gray-800 px-4 py-3 flex items-center space-x-2">
                <FileText size={16} className="text-yellow-400" />
                <span className="text-gray-300 text-sm">resume-compiler.log</span>
                <div className="ml-auto flex items-center space-x-2">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
                  <span className="text-yellow-400 text-xs">COMPILING</span>
                </div>
              </div>
              
              <div className="p-6 h-80 overflow-y-auto font-mono text-sm space-y-2">
                <div className="text-yellow-400">$ pdflatex Roshan_Tiwari_CV.tex</div>
                <div className="text-gray-400">This is pdfTeX, Version 3.141592653-2.6-1.40.24</div>
                <div className="text-cyber-green">✓ Document class [article] loaded</div>
                <div className="text-cyber-green">✓ Package [geometry] loaded</div>
                <div className="text-cyber-green">✓ Package [fontawesome] loaded</div>
                <div className="text-gray-400">Processing resume sections:</div>
                
                {resumeSections.map((section, index) => {
                  const isCompiled = compiledSections.includes(section.id)
                  const isActive = currentSection === index && !isCompiled
                  const Icon = section.icon
                  
                  return (
                    <motion.div
                      key={section.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ 
                        opacity: index <= currentSection ? 1 : 0.3,
                        x: 0 
                      }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className={`flex items-center space-x-3 p-2 rounded ${
                        isActive ? 'bg-yellow-400/10 border-l-2 border-yellow-400' : ''
                      }`}
                    >
                      <Icon 
                        size={16} 
                        className={
                          isCompiled ? 'text-cyber-green' :
                          isActive ? 'text-yellow-400' : 'text-gray-600'
                        } 
                      />
                      <span className={`flex-1 text-xs ${
                        isCompiled ? 'text-cyber-green' :
                        isActive ? 'text-yellow-400' : 'text-gray-400'
                      }`}>
                        {section.title}
                      </span>
                      {isCompiled && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.3 }}
                        >
                          <CheckCircle size={12} className="text-cyber-green" />
                        </motion.div>
                      )}
                    </motion.div>
                  )
                })}

                {currentSection >= resumeSections.length && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 space-y-1"
                  >
                    <div className="text-cyber-green">✓ All sections compiled successfully</div>
                    <div className="text-cyber-blue">→ Optimizing layout and typography...</div>
                    <div className="text-cyber-blue">→ Generating PDF output...</div>
                    <div className="text-cyber-green">✓ Output written to Roshan_Tiwari_CV.pdf</div>
                    <div className="text-gray-400">Pages: 2, Size: 847KB</div>
                    <div className="text-cyber-green">✓ Compilation completed in 2.34s</div>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Resume Preview & Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {resumeStats.map((stat, index) => {
                const Icon = stat.icon
                const isAnimated = animatedStats.includes(index)
                
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ 
                      opacity: isAnimated ? 1 : 0.3,
                      scale: isAnimated ? 1 : 0.9
                    }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`
                      p-4 rounded-lg border text-center transition-all duration-300
                      ${isAnimated 
                        ? `bg-${stat.color === 'cyber-blue' ? 'cyan-500' : 
                             stat.color === 'cyber-green' ? 'emerald-500' :
                             stat.color === 'cyber-purple' ? 'violet-500' : 'yellow-400'}/10 
                           border-${stat.color === 'cyber-blue' ? 'cyan-500' : 
                                    stat.color === 'cyber-green' ? 'emerald-500' :
                                    stat.color === 'cyber-purple' ? 'violet-500' : 'yellow-400'}/30` 
                        : 'bg-gray-800/30 border-gray-700'
                      }
                    `}
                  >
                    <Icon 
                      size={24} 
                      className={`mx-auto mb-2 ${
                        isAnimated 
                          ? `text-${stat.color === 'cyber-blue' ? 'cyan-500' : 
                                   stat.color === 'cyber-green' ? 'emerald-500' :
                                   stat.color === 'cyber-purple' ? 'violet-500' : 'yellow-400'}` 
                          : 'text-gray-600'
                      }`} 
                    />
                    <p className={`text-2xl font-bold ${
                      isAnimated ? 'text-white' : 'text-gray-600'
                    }`}>
                      {stat.value}
                    </p>
                    <p className={`text-xs ${
                      isAnimated ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {stat.label}
                    </p>
                  </motion.div>
                )
              })}
            </div>

            {/* Resume Preview */}
            {showPreview && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-terminal-bg border border-terminal-border rounded-lg p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <FileText size={24} className="text-yellow-400" />
                    <div>
                      <h3 className="text-lg font-semibold text-white">Resume Generated</h3>
                      <p className="text-sm text-gray-400">Professional documentation ready for download</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-cyber-green rounded-full animate-pulse" />
                    <span className="text-cyber-green text-sm">Ready</span>
                  </div>
                </div>

                {/* PDF Preview Window */}
                <div className="mb-6">
                  <div className="bg-gray-900 border border-gray-700 rounded-lg overflow-hidden">
                    <div className="bg-gray-800 px-4 py-3 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <FileText size={16} className="text-red-400" />
                        <span className="text-gray-300 text-sm">Roshan_Tiwari_CV.pdf</span>
                      </div>
                      <button
                        onClick={handlePreview}
                        className="flex items-center space-x-1 px-2 py-1 bg-gray-700 hover:bg-gray-600 rounded text-xs text-gray-300 transition-colors"
                      >
                        <Maximize2 size={12} />
                        <span>Full View</span>
                      </button>
                    </div>
                    
                    {/* PDF Embed */}
                    <div className="relative h-64 bg-white">
                      <iframe
                        src="/Roshan Tiwari_resume.pdf#toolbar=0&navpanes=0&scrollbar=0"
                        className="w-full h-full border-0"
                        title="Resume Preview"
                        onError={() => {
                          // Fallback if PDF doesn't load
                          console.log('PDF preview failed to load')
                        }}
                      />
                      {/* Overlay for interaction */}
                      <div 
                        className="absolute inset-0 bg-transparent cursor-pointer flex items-center justify-center"
                        onClick={handlePreview}
                        title="Click to view full resume"
                      >
                        <div className="bg-black/50 text-white px-4 py-2 rounded-lg opacity-0 hover:opacity-100 transition-opacity">
                          Click to view full PDF
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Resume Sections Preview */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                  {resumeSections.map((section, index) => (
                    <motion.div
                      key={section.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="p-4 bg-gray-800/50 rounded-lg border border-gray-700 hover:border-gray-600 transition-colors"
                    >
                      <div className="flex items-center space-x-2 mb-3">
                        <section.icon size={16} className="text-cyber-blue" />
                        <h4 className="text-sm font-semibold text-white">{section.title}</h4>
                      </div>
                      <div className="space-y-1 max-h-24 overflow-y-auto">
                        {section.details.slice(0, 3).map((detail, i) => (
                          <p key={i} className="text-xs text-gray-400">• {detail}</p>
                        ))}
                        {section.details.length > 3 && (
                          <p className="text-xs text-cyber-blue">+ {section.details.length - 3} more...</p>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.button
                    onClick={handleDownload}
                    className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-cyber-green to-emerald-600 text-white rounded-lg font-semibold transition-all duration-300 hover:from-emerald-600 hover:to-cyber-green"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Download size={20} />
                    <span>Download CV</span>
                  </motion.button>
                  
                  <motion.button
                    onClick={handlePreview}
                    className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-cyber-blue/20 border border-cyber-blue text-cyber-blue rounded-lg font-semibold transition-all duration-300 hover:bg-cyber-blue/30"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Eye size={20} />
                    <span>Preview Resume</span>
                  </motion.button>
                </div>

                <div className="mt-4 p-3 bg-cyber-green/10 border border-cyber-green/30 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <CheckCircle size={16} className="text-cyber-green" />
                    <span className="text-cyber-green text-sm font-semibold">
                      Resume compilation completed successfully
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}