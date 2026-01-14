'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { User, GraduationCap, Code, Heart, Phone, Mail, Github, Linkedin } from 'lucide-react'
import TypewriterText from './TypewriterText'

interface AboutSectionProps {
  isActive: boolean
  onComplete: () => void
}

const profileData = {
  name: 'Roshan Tiwari',
  phone: '+91 9588695357',
  email: 'roshantiwaridev@gmail.com',
  githubUrl: 'https://github.com/RoshanTiwari07',
  linkedinUrl: 'https://www.linkedin.com/in/roshan-tiwari-141601317',
  education: 'BE Computer Science, 3rd Year, Atharva College of Engineering',
  cgpa: '8.60',
  role: 'Backend Engineer with FastAPI Expertise',
  location: 'Mumbai, India',
  experience: 'Student Developer | Cloud Team Member at GDGC',
  summary: 'Backend Engineer specializing in FastAPI and Python, with strong foundations in DevOps and cloud technologies. Experienced in building scalable REST APIs, microservices architecture, and deploying applications on AWS and Kubernetes. Passionate about clean code, API design, and cloud-native development.',
  specializations: ['FastAPI Development', 'REST API Design', 'Python Backend', 'Docker & Kubernetes', 'AWS Cloud', 'CI/CD Pipelines', 'Database Design', 'Microservices']
}

const yamlLines = [
  'apiVersion: developer/v1',
  'kind: BackendProfile',
  'metadata:',
  '  name: roshan-tiwari',
  '  labels:',
  '    role: backend-engineer',
  '    level: student-developer',
  '    specialization: fastapi-cloud-native',
  'spec:',
  '  personalInfo:',
  `    name: "${profileData.name}"`,
  `    phone: "${profileData.phone}"`,
  `    email: "${profileData.email}"`,
  `    github: "${profileData.githubUrl}"`,
  `    linkedin: "${profileData.linkedinUrl}"`,
  `    location: "${profileData.location}"`,
  '  professional:',
  `    role: "${profileData.role}"`,
  `    status: "${profileData.experience}"`,
  `    education: "${profileData.education}"`,
  `    cgpa: ${profileData.cgpa}`,
  '  summary: |',
  '    Backend Engineer specializing in FastAPI and Python, with strong',
  '    foundations in DevOps and cloud technologies. Experienced in building',
  '    scalable REST APIs, microservices architecture, and deploying',
  '    applications on AWS and Kubernetes. Passionate about clean code,',
  '    API design, and cloud-native development.',
  '  specializations:',
  ...profileData.specializations.map(spec => `    - "${spec}"`),
  '  technicalSkills:',
  '    backend: ["FastAPI", "Python", "REST APIs", "Microservices"]',
  '    databases: ["MongoDB", "MySQL", "PostgreSQL", "Redis", "DynamoDB"]',
  '    cloud: ["AWS (EKS, EC2, ECS, S3, RDS, Lambda, IAM)", "GCP"]',
  '    containers: ["Docker", "Kubernetes", "AWS Fargate"]',
  '    cicd: ["Jenkins", "GitLab CI/CD", "ArgoCD", "GitHub Actions"]',
  '    iac: ["Terraform", "Ansible"]',
  '    monitoring: ["Prometheus", "Grafana", "CloudWatch"]',
  '    security: ["JWT", "OAuth2", "AWS IAM", "RBAC", "SonarQube"]',
  '    languages: ["Python", "JavaScript", "Bash", "SQL"]',
  '    versionControl: ["Git", "GitHub"]',
  'status:',
  '  phase: "Learning & Building"',
  '  availability: "Open to Opportunities"',
  '  conditions:',
  '    - type: "Student"',
  '      status: "True"',
  '    - type: "CloudTeamMember"',
  '      status: "True"',
  '    - type: "Ready"',
  '      status: "True"',
  '      lastTransitionTime: "2025-01-01T00:00:00Z"'
]

export default function AboutSection({ isActive, onComplete }: AboutSectionProps) {
  const [displayedLines, setDisplayedLines] = useState<string[]>([])
  const [currentLineIndex, setCurrentLineIndex] = useState(0)
  const [showDiff, setShowDiff] = useState(false)
  const [profileProgress, setProfileProgress] = useState(0)
  const [visibleProfileSections, setVisibleProfileSections] = useState<string[]>([])

  // Define profile sections that will be revealed progressively
  const profileSections = [
    'name', 'contact', 'education', 'summary', 'specializations'
  ]

  useEffect(() => {
    if (isActive && currentLineIndex < yamlLines.length) {
      const timer = setTimeout(() => {
        setDisplayedLines(prev => [...prev, yamlLines[currentLineIndex]])
        setCurrentLineIndex(prev => prev + 1)
        
        // Update profile progress based on YAML progress
        const progress = (currentLineIndex + 1) / yamlLines.length
        setProfileProgress(progress)
        
        // Reveal profile sections progressively
        const sectionsToShow = Math.floor(progress * profileSections.length)
        setVisibleProfileSections(profileSections.slice(0, sectionsToShow + 1))
        
      }, 100)

      return () => clearTimeout(timer)
    } else if (isActive && currentLineIndex >= yamlLines.length && !showDiff) {
      setTimeout(() => {
        setShowDiff(true)
        setVisibleProfileSections(profileSections) // Show all sections
        setTimeout(onComplete, 2000)
      }, 1000)
    } else if (!isActive) {
      // Show completed state immediately when not active (navigating to completed stage)
      setDisplayedLines(yamlLines)
      setCurrentLineIndex(yamlLines.length)
      setShowDiff(true)
      setVisibleProfileSections(profileSections)
      setProfileProgress(1)
    }
  }, [isActive, currentLineIndex, showDiff, onComplete])

  const getLineColor = (line: string) => {
    if (line.includes('apiVersion') || line.includes('kind')) return 'text-cyber-purple'
    if (line.includes('metadata') || line.includes('spec') || line.includes('status')) return 'text-cyber-blue'
    if (line.includes(':') && !line.startsWith(' ')) return 'text-cyber-green'
    if (line.includes('"')) return 'text-yellow-400'
    if (line.includes('True') || line.includes('Ready') || line.includes('Deployed')) return 'text-cyber-green'
    return 'text-gray-300'
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-4 pt-36 sm:pt-20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">
            <span className="text-cyber-blue">Stage 1:</span> Source Code
          </h2>
          <p className="text-gray-400 text-lg">Initializing developer profile...</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* YAML Configuration */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-terminal-bg border border-terminal-border rounded-lg overflow-hidden">
              <div className="bg-gray-800 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Code size={16} className="text-cyber-blue" />
                  <span className="text-gray-300 text-sm">profile.yaml</span>
                </div>
                {showDiff && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center space-x-2 text-xs"
                  >
                    <div className="w-2 h-2 bg-cyber-green rounded-full" />
                    <span className="text-cyber-green">+{yamlLines.length} lines</span>
                  </motion.div>
                )}
              </div>
              
              <div className="p-6 h-96 overflow-y-auto font-mono text-sm">
                {displayedLines.map((line, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`${getLineColor(line)} ${showDiff && index >= displayedLines.length - 5 ? 'bg-cyber-green/10 border-l-2 border-cyber-green pl-2' : ''}`}
                  >
                    <span className="text-gray-600 mr-4 select-none">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {line}
                  </motion.div>
                ))}
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
                  className="text-cyber-blue"
                >
                  |
                </motion.span>
              </div>
            </div>
          </motion.div>

          {/* Holographic Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-terminal-bg to-gray-900 border border-cyber-blue/30 rounded-xl p-10 overflow-hidden group hover:border-cyber-blue/50 transition-all duration-300">
              {/* Holographic effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyber-blue/5 via-transparent to-cyber-purple/5 animate-pulse" />
              
              {/* Scanning line effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-cyber-blue/20 to-transparent"
                animate={{
                  x: ['-100%', '100%']
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{
                  width: '20%',
                  height: '100%',
                  transform: 'skewX(-20deg)'
                }}
              />
              
              {/* Profile content */}
              <div className="relative z-10 space-y-8">
                <motion.div
                  initial={{ scale: 0, rotateY: 180 }}
                  animate={{ scale: 1, rotateY: 0 }}
                  transition={{ duration: 0.8, delay: 0.6, type: "spring", stiffness: 100 }}
                  className="relative mx-auto"
                >
                  {/* Profile Image Container */}
                  <div className="relative w-40 h-40 sm:w-48 sm:h-48 mx-auto">
                    {/* Outer glow ring */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-green p-1 animate-pulse">
                      <div className="w-full h-full rounded-full bg-terminal-bg"></div>
                    </div>
                    
                    {/* Inner profile image */}
                    <div className="absolute inset-2 rounded-full overflow-hidden border-2 border-cyber-blue/50 shadow-lg shadow-cyber-blue/25">
                      <Image
                        src="/Roshan-profile.jpg"
                        alt="Roshan Tiwari - DevOps Engineer"
                        width={192}
                        height={192}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                        priority
                        onError={(e) => {
                          // Fallback to icon if image fails to load
                          const target = e.target as HTMLImageElement
                          target.style.display = 'none'
                          const fallback = target.nextElementSibling as HTMLElement
                          if (fallback) fallback.style.display = 'flex'
                        }}
                      />
                      {/* Fallback icon (hidden by default) */}
                      <div className="absolute inset-0 bg-gradient-to-br from-cyber-blue to-cyber-purple rounded-full flex items-center justify-center" style={{ display: 'none' }}>
                        <User size={40} className="text-white" />
                      </div>
                    </div>
                    
                    {/* Status indicator */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3, delay: 1.2 }}
                      className="absolute bottom-3 right-3 w-8 h-8 bg-cyber-green rounded-full border-3 border-terminal-bg flex items-center justify-center"
                    >
                      <div className="w-4 h-4 bg-cyber-green rounded-full animate-pulse"></div>
                    </motion.div>
                    
                    {/* Floating particles around image */}
                    <div className="absolute inset-0 pointer-events-none">
                      {[...Array(4)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-1 h-1 bg-cyber-blue rounded-full"
                          animate={{
                            x: [0, 20, 0, -20, 0],
                            y: [0, -20, 0, 20, 0],
                            opacity: [0, 1, 0.5, 1, 0]
                          }}
                          transition={{
                            duration: 4,
                            repeat: Infinity,
                            delay: i * 1,
                            ease: "easeInOut"
                          }}
                          style={{
                            left: `${25 + i * 25}%`,
                            top: `${25 + i * 25}%`
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="text-center space-y-3"
                >
                  <h3 className="text-3xl font-bold neon-blue">
                    <TypewriterText 
                      text={profileData.name}
                      delay={200}
                      speed={20}
                      isVisible={visibleProfileSections.includes('name')}
                    />
                  </h3>
                  <p className="text-cyber-purple font-semibold text-lg">{profileData.role}</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1 }}
                  className="space-y-4"
                >
                  {/* Contact Information - 2x2 Grid Layout */}
                  {visibleProfileSections.includes('contact') && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="bg-gray-800/30 rounded-lg p-4"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm text-gray-400 font-medium">Connect</span>
                        <div className="w-8 h-px bg-gradient-to-r from-cyber-blue to-cyber-purple"></div>
                      </div>
                    
                    {/* 2x2 Grid for all contact methods */}
                    <div className="grid grid-cols-2 gap-3">
                      {/* Phone */}
                      <div className="flex items-center space-x-2 p-2 bg-gray-700/50 rounded-lg hover:bg-cyber-blue/10 transition-colors group">
                        <div className="flex items-center justify-center w-7 h-7 bg-cyber-blue/20 rounded-md group-hover:bg-cyber-blue/30 transition-colors">
                          <Phone size={14} className="text-cyber-blue" />
                        </div>
                        <span className="text-gray-300 text-xs font-medium truncate">{profileData.phone}</span>
                      </div>
                      
                      {/* Email */}
                      <a 
                        href={`mailto:${profileData.email}`}
                        className="flex items-center space-x-2 p-2 bg-gray-700/50 rounded-lg hover:bg-cyber-green/10 transition-colors group cursor-pointer"
                      >
                        <div className="flex items-center justify-center w-7 h-7 bg-cyber-green/20 rounded-md group-hover:bg-cyber-green/30 transition-colors">
                          <Mail size={14} className="text-cyber-green" />
                        </div>
                        <span className="text-gray-300 text-xs font-medium truncate group-hover:text-cyber-green transition-colors">Email</span>
                      </a>
                      
                      {/* GitHub */}
                      <motion.a
                        href={profileData.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 p-2 bg-gray-700/50 rounded-lg hover:bg-cyber-purple/10 transition-colors group cursor-pointer"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        title="GitHub Profile"
                      >
                        <div className="flex items-center justify-center w-7 h-7 bg-cyber-purple/20 rounded-md group-hover:bg-cyber-purple/30 transition-colors">
                          <Github size={14} className="text-cyber-purple" />
                        </div>
                        <span className="text-gray-300 text-xs font-medium group-hover:text-cyber-purple transition-colors">GitHub</span>
                      </motion.a>
                      
                      {/* LinkedIn */}
                      <motion.a
                        href={profileData.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 p-2 bg-gray-700/50 rounded-lg hover:bg-yellow-400/10 transition-colors group cursor-pointer"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        title="LinkedIn Profile"
                      >
                        <div className="flex items-center justify-center w-7 h-7 bg-yellow-400/20 rounded-md group-hover:bg-yellow-400/30 transition-colors">
                          <Linkedin size={14} className="text-yellow-400" />
                        </div>
                        <span className="text-gray-300 text-xs font-medium group-hover:text-yellow-400 transition-colors">LinkedIn</span>
                      </motion.a>
                    </div>
                    </motion.div>
                  )}

                  {visibleProfileSections.includes('education') && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="border-t border-gray-700 pt-4"
                    >
                    <div className="flex items-center space-x-3 mb-3">
                      <GraduationCap size={20} className="text-cyber-green" />
                      <div>
                        <p className="text-gray-300">{profileData.education}</p>
                        <p className="text-cyber-green text-sm">CGPA: {profileData.cgpa}</p>
                      </div>
                    </div>

                    {visibleProfileSections.includes('summary') && (
                      <div className="flex items-start space-x-3">
                        <User size={20} className="text-cyber-purple mt-1 flex-shrink-0" />
                        <div>
                          <p className="text-gray-300 text-sm leading-relaxed">
                            {profileData.summary}
                          </p>
                        </div>
                      </div>
                    )}
                    </motion.div>
                  )}

                  {visibleProfileSections.includes('specializations') && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="pt-4 border-t border-gray-700"
                    >
                      <p className="text-sm text-gray-400 mb-3">Core Specializations:</p>
                      <div className="grid grid-cols-2 gap-2">
                        {profileData.specializations.slice(0, 6).map((spec, index) => (
                          <motion.div
                            key={spec}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                            className="px-2 py-1 bg-cyber-blue/20 border border-cyber-blue/50 rounded text-xs text-cyber-blue text-center"
                          >
                            {spec}
                          </motion.div>
                        ))}
                      </div>
                      {profileData.specializations.length > 6 && (
                        <p className="text-xs text-gray-500 mt-2 text-center">
                          +{profileData.specializations.length - 6} more specializations
                        </p>
                      )}
                    </motion.div>
                  )}
                </motion.div>
              </div>

              {/* Floating particles */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-cyber-blue rounded-full"
                    animate={{
                      x: [0, 100, 0],
                      y: [0, -50, 0],
                      opacity: [0, 1, 0]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: i * 0.5
                    }}
                    style={{
                      left: `${20 + i * 15}%`,
                      top: `${10 + i * 12}%`
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {showDiff && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-8 text-center"
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-cyber-green/20 border border-cyber-green rounded-lg">
              <div className="w-2 h-2 bg-cyber-green rounded-full animate-pulse" />
              <span className="text-cyber-green font-semibold">Profile loaded successfully</span>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}