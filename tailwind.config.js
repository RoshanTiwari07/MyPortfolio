/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  safelist: [
    // Safelist dynamic classes to prevent purging
    'text-cyber-blue',
    'text-cyber-purple', 
    'text-cyber-green',
    'text-yellow-400',
    'bg-cyber-blue/10',
    'bg-cyber-blue/20',
    'bg-cyber-purple/10',
    'bg-cyber-purple/20',
    'bg-cyber-green/10',
    'bg-cyber-green/20',
    'bg-yellow-400/10',
    'bg-yellow-400/20',
    'border-cyber-blue',
    'border-cyber-blue/30',
    'border-cyber-blue/50',
    'border-cyber-purple',
    'border-cyber-purple/30',
    'border-cyber-purple/50',
    'border-cyber-green',
    'border-cyber-green/30',
    'border-cyber-green/50',
    'border-yellow-400',
    'border-yellow-400/30',
    'border-yellow-400/50',
    'from-cyber-blue',
    'from-cyber-purple',
    'from-cyber-green',
    'to-cyber-blue',
    'to-cyber-purple',
    'to-cyber-green',
    'shadow-cyber-blue/50',
    'shadow-cyber-purple/50',
    'shadow-cyber-green/50',
    'shadow-yellow-400/50',
    // Analytics component classes
    'bg-cyan-500/10',
    'bg-emerald-500/10', 
    'bg-violet-500/10',
    'bg-yellow-400/10',
    'bg-amber-600/10',
    'border-cyan-500/30',
    'border-emerald-500/30',
    'border-violet-500/30', 
    'border-yellow-400/30',
    'border-amber-600/30',
    'text-cyan-500',
    'text-emerald-500',
    'text-violet-500',
    'text-yellow-400',
    'text-amber-600',
  ],
  theme: {
    extend: {
      screens: {
        'xs': '475px',
        '3xl': '1600px',
      },
      colors: {
        'cyber-blue': '#00d4ff',
        'cyber-purple': '#8b5cf6',
        'cyber-green': '#00ff88',
        'terminal-bg': '#0a0a0a',
        'terminal-border': '#1a1a2e',
      },
      fontFamily: {
        'mono': ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'typing': 'typing 3.5s steps(40, end)',
        'blink': 'blink-caret .75s step-end infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #00d4ff, 0 0 10px #00d4ff, 0 0 15px #00d4ff' },
          '100%': { boxShadow: '0 0 10px #00d4ff, 0 0 20px #00d4ff, 0 0 30px #00d4ff' }
        },
        typing: {
          'from': { width: '0' },
          'to': { width: '100%' }
        },
        'blink-caret': {
          'from, to': { borderColor: 'transparent' },
          '50%': { borderColor: '#00d4ff' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        }
      }
    },
  },
  plugins: [],
}