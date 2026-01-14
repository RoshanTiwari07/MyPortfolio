'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Terminal, Send, Github, Linkedin, Mail, MapPin, ExternalLink, CheckCircle, AlertCircle } from 'lucide-react'

interface ContactSectionProps {
  isActive: boolean
}

const socialLinks = [
  {
    name: 'LinkedIn',
    command: '$ connect --to linkedin.com/in/roshan-tiwari-141601317',
    url: 'https://www.linkedin.com/in/roshan-tiwari-141601317',
    icon: Linkedin,
    color: 'cyber-blue'
  },
  {
    name: 'GitHub',
    command: '$ follow --github RoshanTiwari07',
    url: 'https://github.com/RoshanTiwari07',
    icon: Github,
    color: 'cyber-purple'
  },
  {
    name: 'Email',
    command: '$ mailto roshantiwaridev@gmail.com',
    url: 'mailto:roshantiwaridev@gmail.com',
    icon: Mail,
    color: 'cyber-green'
  }
]

export default function ContactSection({ isActive }: ContactSectionProps) {
  const [terminalInput, setTerminalInput] = useState('')
  const [terminalHistory, setTerminalHistory] = useState<string[]>([
    '$ POST /contact – awaiting input...',
    'Contact API endpoint initialized',
    'Rate limiting: 5 requests per minute',
    'Security: SSL/TLS encryption enabled',
    ''
  ])
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error' | 'rate-limited'>('idle')
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    if (isActive) {
      setTimeout(() => setShowForm(true), 1000)
    } else {
      // Show completed state immediately when not active (navigating to completed stage)
      setShowForm(true)
    }
  }, [isActive])

  const handleTerminalCommand = (command: string) => {
    const lowerCommand = command.toLowerCase()
    
    if (lowerCommand === 'help') {
      setTerminalHistory(prev => [...prev, 
        '$ help',
        'Available commands:',
        '  help          - Show this help message',
        '  clear         - Clear terminal',
        '  status        - Show API status',
        '  contact       - Open contact form',
        '  kubectl get pods - Easter egg!',
        ''
      ])
    } else if (lowerCommand === 'clear') {
      setTerminalHistory(['$ clear', ''])
    } else if (lowerCommand === 'status') {
      setTerminalHistory(prev => [...prev,
        '$ status',
        'API Status: ✅ Online',
        'Response Time: 89ms',
        'Rate Limit: 4/5 requests remaining',
        'Last Deploy: 2 hours ago',
        ''
      ])
    } else if (lowerCommand === 'contact') {
      setTerminalHistory(prev => [...prev,
        '$ contact',
        'Opening contact form...',
        ''
      ])
      setShowForm(true)
    } else if (lowerCommand === 'kubectl get pods') {
      setTerminalHistory(prev => [...prev,
        '$ kubectl get pods',
        'NAME                    READY   STATUS    RESTARTS   AGE',
        'portfolio-web-1         1/1     Running   0          2d',
        'portfolio-web-2         1/1     Running   0          2d',
        'portfolio-api-1         1/1     Running   0          1d',
        'monitoring-stack-1      1/1     Running   0          5d',
        '🎉 All pods are healthy!',
        ''
      ])
    } else if (command.trim()) {
      setTerminalHistory(prev => [...prev,
        `$ ${command}`,
        `Command '${command}' not found. Type 'help' for available commands.`,
        ''
      ])
    }
    
    setTerminalInput('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      setTerminalHistory(prev => [...prev,
        '$ POST /api/contact',
        'Sending message...',
        'Validating input...',
        'Checking rate limits...',
      ])
      
      // Try to use real Go backend API first
      try {
        const response = await fetch('http://localhost:8081/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        })
        
        const data = await response.json()
        
        if (response.status === 429) {
          setSubmitStatus('rate-limited')
          setTerminalHistory(prev => [...prev,
            'HTTP 429 - Too Many Requests',
            'Rate limit exceeded. Please wait before sending again.',
            ''
          ])
        } else if (response.ok) {
          setSubmitStatus('success')
          setTerminalHistory(prev => [...prev,
            'Message sent successfully!',
            `HTTP ${response.status} OK`,
            `Response: ${JSON.stringify(data)}`,
            ''
          ])
          setFormData({ name: '', email: '', message: '' })
        } else {
          throw new Error(`HTTP ${response.status}`)
        }
      } catch (fetchError) {
        // Fallback to simulation if backend is not running
        console.log('Backend not available, using simulation mode')
        setTerminalHistory(prev => [...prev,
          '⚠️ Backend offline - using simulation mode',
          ''
        ])
        
        await new Promise(resolve => setTimeout(resolve, 1500))
        
        // Simulate rate limiting occasionally
        if (Math.random() < 0.2) {
          setSubmitStatus('rate-limited')
          setTerminalHistory(prev => [...prev,
            'HTTP 429 - Too Many Requests (simulated)',
            'Rate limit exceeded. Please wait before sending again.',
            ''
          ])
        } else {
          setSubmitStatus('success')
          setTerminalHistory(prev => [...prev,
            'Message sent successfully! (simulated)',
            'HTTP 200 OK',
            `Response: {"status": "delivered", "id": "${Math.random().toString(36).substr(2, 9)}"}`,
            ''
          ])
          setFormData({ name: '', email: '', message: '' })
        }
      }
    } catch (error) {
      setSubmitStatus('error')
      setTerminalHistory(prev => [...prev,
        'HTTP 500 - Internal Server Error',
        'Failed to send message. Please try again.',
        ''
      ])
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setSubmitStatus('idle'), 3000)
    }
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
            <span className="text-cyber-green">Stage 6:</span> Secure Contact Endpoint
          </h2>
          <p className="text-gray-400 text-lg">Establishing secure communication channel...</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Terminal Interface */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-terminal-bg border border-terminal-border rounded-lg overflow-hidden">
              <div className="bg-gray-800 px-4 py-3 flex items-center space-x-2">
                <Terminal size={16} className="text-cyber-green" />
                <span className="text-gray-300 text-sm">contact-api.sh</span>
                <div className="ml-auto flex items-center space-x-2">
                  <div className="w-2 h-2 bg-cyber-green rounded-full animate-pulse" />
                  <span className="text-cyber-green text-xs">ONLINE</span>
                </div>
              </div>
              
              <div className="p-4 h-64 overflow-y-auto font-mono text-sm">
                {terminalHistory.map((line, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.1, delay: index * 0.05 }}
                    className={`
                      ${line.startsWith('$') ? 'text-cyber-blue' : 
                        line.includes('✅') || line.includes('200 OK') || line.includes('delivered') ? 'text-cyber-green' : 
                        line.includes('429') || line.includes('500') || line.includes('Failed') ? 'text-red-400' :
                        line.includes('🎉') ? 'text-cyber-purple' :
                        'text-gray-300'}
                    `}
                  >
                    {line}
                  </motion.div>
                ))}
                
                <div className="flex items-center">
                  <span className="text-cyber-blue mr-2">$</span>
                  <input
                    type="text"
                    value={terminalInput}
                    onChange={(e) => setTerminalInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleTerminalCommand(terminalInput)}
                    className="bg-transparent text-white outline-none flex-1"
                    placeholder="Type 'help' for commands..."
                  />
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
                    className="text-cyber-blue ml-1"
                  >
                    |
                  </motion.span>
                </div>
              </div>
            </div>

            {/* Social Links as CLI Commands */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-cyber-blue mb-4">Quick Connect</h3>
              {socialLinks.map((link, index) => {
                const Icon = link.icon
                return (
                  <motion.a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`
                      flex items-center space-x-3 p-3 rounded-lg border transition-all duration-300
                      ${link.color === 'cyber-blue' ? 'bg-cyan-500/10 border-cyan-500/30 hover:border-cyan-500 hover:bg-cyan-500/20' :
                        link.color === 'cyber-purple' ? 'bg-violet-500/10 border-violet-500/30 hover:border-violet-500 hover:bg-violet-500/20' :
                        'bg-emerald-500/10 border-emerald-500/30 hover:border-emerald-500 hover:bg-emerald-500/20'}
                    `}
                    whileHover={{ scale: 1.02, x: 5 }}
                  >
                    <Icon size={20} className={
                      link.color === 'cyber-blue' ? 'text-cyan-500' :
                      link.color === 'cyber-purple' ? 'text-violet-500' :
                      'text-emerald-500'
                    } />
                    <span className="font-mono text-sm text-gray-300 flex-1">{link.command}</span>
                    <ExternalLink size={16} className={
                      link.color === 'cyber-blue' ? 'text-cyan-500' :
                      link.color === 'cyber-purple' ? 'text-violet-500' :
                      'text-emerald-500'
                    } />
                  </motion.a>
                )
              })}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            {showForm && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: isActive ? 0.5 : 0.2 }}
                className="bg-terminal-bg border border-terminal-border rounded-lg p-6"
              >
                <div className="flex items-center space-x-2 mb-6">
                  <Mail size={20} className="text-cyber-green" />
                  <h3 className="text-lg font-semibold text-cyber-green">Send Message</h3>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-cyber-blue focus:outline-none transition-colors"
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-cyber-blue focus:outline-none transition-colors"
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Message</label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                      rows={4}
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-cyber-blue focus:outline-none transition-colors resize-none"
                      placeholder="Enter your message"
                      required
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className={`
                      w-full flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300
                      ${isSubmitting 
                        ? 'bg-gray-600 text-gray-400 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-cyber-blue to-cyber-purple text-white hover:from-cyber-purple hover:to-cyber-blue'
                      }
                    `}
                    whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                    whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                  >
                    {isSubmitting ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full"
                        />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        <span>Send Message</span>
                      </>
                    )}
                  </motion.button>
                </form>

                {/* Status Messages */}
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-3 bg-cyber-green/20 border border-cyber-green rounded-lg flex items-center space-x-2"
                  >
                    <CheckCircle size={16} className="text-cyber-green" />
                    <span className="text-cyber-green text-sm">Message sent successfully!</span>
                  </motion.div>
                )}

                {submitStatus === 'rate-limited' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-3 bg-yellow-400/20 border border-yellow-400 rounded-lg flex items-center space-x-2"
                  >
                    <AlertCircle size={16} className="text-yellow-400" />
                    <span className="text-yellow-400 text-sm">Rate limit exceeded. Please wait before sending again.</span>
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-3 bg-red-400/20 border border-red-400 rounded-lg flex items-center space-x-2"
                  >
                    <AlertCircle size={16} className="text-red-400" />
                    <span className="text-red-400 text-sm">Failed to send message. Please try again.</span>
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="bg-gradient-to-br from-terminal-bg to-gray-900 border border-cyber-blue/30 rounded-lg p-6"
            >
              <div className="flex items-center space-x-2 mb-4">
                <MapPin size={20} className="text-cyber-blue" />
                <h3 className="text-lg font-semibold text-cyber-blue">Location & Availability</h3>
              </div>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Location:</span>
                  <span className="text-white">Mumbai, India</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Timezone:</span>
                  <span className="text-white">IST (UTC+5:30)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Status:</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-cyber-green rounded-full animate-pulse" />
                    <span className="text-cyber-green">Available for opportunities</span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Response Time:</span>
                  <span className="text-white">Within 24 hours</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}