import { GitBranch, Globe, Download, ArrowRight, Terminal, Braces, Database } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

const roles = [
  'Software Engineer',
  'Full Stack Developer',
  'React Developer',
  'Problem Solver',
]

function TypingEffect() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const current = roles[roleIndex]

    if (!deleting && displayed.length < current.length) {
      timeoutRef.current = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length + 1))
      }, 80)
    } else if (!deleting && displayed.length === current.length) {
      timeoutRef.current = setTimeout(() => setDeleting(true), 1800)
    } else if (deleting && displayed.length > 0) {
      timeoutRef.current = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length - 1))
      }, 45)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIndex((i) => (i + 1) % roles.length)
    }

    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current) }
  }, [displayed, deleting, roleIndex])

  return (
    <span className="inline-flex items-center">
      <span className="gradient-text">{displayed}</span>
      <span
        className="inline-block w-[2px] h-[1.1em] ml-1 align-middle"
        style={{
          background: '#a855f7',
          animation: 'blink 1s step-end infinite',
        }}
        aria-hidden="true"
      />
    </span>
  )
}

function DevVisual() {
  return (
    <div className="relative w-full max-w-[420px] mx-auto select-none" aria-hidden="true">
      {/* Main card */}
      <div
        className="glass-card rounded-2xl p-6 relative z-10"
        style={{ border: '1px solid rgba(124, 58, 237, 0.3)' }}
      >
        {/* Terminal header */}
        <div className="flex items-center gap-2 mb-4">
          <div className="terminal-dot" style={{ background: '#ff5f57' }} />
          <div className="terminal-dot" style={{ background: '#febc2e' }} />
          <div className="terminal-dot" style={{ background: '#28c840' }} />
          <span className="ml-auto font-mono text-xs" style={{ color: '#64748b' }}>
            vedica@portfolio:~
          </span>
        </div>

        {/* Code lines */}
        <div className="font-mono text-sm space-y-1.5">
          <div>
            <span style={{ color: '#7c3aed' }}>const </span>
            <span style={{ color: '#60a5fa' }}>developer</span>
            <span style={{ color: '#94a3b8' }}> = {'{'}</span>
          </div>
          <div className="pl-4">
            <span style={{ color: '#94a3b8' }}>name: </span>
            <span style={{ color: '#34d399' }}>"Vedica Nandal"</span>
            <span style={{ color: '#64748b' }}>,</span>
          </div>
          <div className="pl-4">
            <span style={{ color: '#94a3b8' }}>role: </span>
            <span style={{ color: '#34d399' }}>"Full Stack Developer"</span>
            <span style={{ color: '#64748b' }}>,</span>
          </div>
          <div className="pl-4">
            <span style={{ color: '#94a3b8' }}>stack: </span>
            <span style={{ color: '#fbbf24' }}>[</span>
            <span style={{ color: '#34d399' }}>"React"</span>
            <span style={{ color: '#64748b' }}>, </span>
            <span style={{ color: '#34d399' }}>"Node.js"</span>
            <span style={{ color: '#64748b' }}>, </span>
            <span style={{ color: '#34d399' }}>"TypeScript"</span>
            <span style={{ color: '#fbbf24' }}>]</span>
            <span style={{ color: '#64748b' }}>,</span>
          </div>
          <div className="pl-4">
            <span style={{ color: '#94a3b8' }}>passion: </span>
            <span style={{ color: '#34d399' }}>"Building scalable apps"</span>
          </div>
          <div>
            <span style={{ color: '#94a3b8' }}>{'}'}</span>
          </div>
          <div className="pt-2">
            <span style={{ color: '#64748b' }}>// Ready to build something amazing ✨</span>
          </div>
        </div>
      </div>

      {/* Floating badges */}
      <div
        className="absolute -top-4 -right-4 glass rounded-xl px-4 py-2 flex items-center gap-2 animate-float"
        style={{ animationDelay: '0s', border: '1px solid rgba(59, 130, 246, 0.3)' }}
      >
        <Braces size={14} style={{ color: '#60a5fa' }} />
        <span className="font-mono text-xs" style={{ color: '#60a5fa' }}>React + TS</span>
      </div>

      <div
        className="absolute -bottom-4 -left-4 glass rounded-xl px-4 py-2 flex items-center gap-2 animate-float"
        style={{ animationDelay: '1.5s', border: '1px solid rgba(124, 58, 237, 0.3)' }}
      >
        <Database size={14} style={{ color: '#a855f7' }} />
        <span className="font-mono text-xs" style={{ color: '#a855f7' }}>MySQL + Node.js</span>
      </div>

      <div
        className="absolute top-1/2 -right-6 glass rounded-xl px-3 py-2 flex items-center gap-2 animate-float"
        style={{ animationDelay: '0.8s', border: '1px solid rgba(52, 211, 153, 0.3)', transform: 'translateY(-50%)' }}
      >
        <Terminal size={14} style={{ color: '#34d399' }} />
        <span className="font-mono text-xs" style={{ color: '#34d399' }}>Express.js</span>
      </div>

      {/* Background glow */}
      <div
        className="absolute inset-0 rounded-2xl -z-10"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(124, 58, 237, 0.15) 0%, transparent 70%)',
          transform: 'scale(1.3)',
          filter: 'blur(20px)',
        }}
      />
    </div>
  )
}

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    el.style.opacity = '0'
    el.style.transform = 'translateY(20px)'
    requestAnimationFrame(() => {
      el.style.transition = 'opacity 0.8s ease, transform 0.8s ease'
      el.style.opacity = '1'
      el.style.transform = 'translateY(0)'
    })
  }, [])

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center dot-grid"
      style={{ paddingTop: '80px' }}
    >
      <div className="max-w-6xl mx-auto px-6 w-full py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text content */}
          <div>
            {/* Status badge */}
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-8 text-sm font-medium"
              style={{
                background: 'rgba(124, 58, 237, 0.08)',
                border: '1px solid rgba(124, 58, 237, 0.25)',
                color: '#a855f7',
              }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{
                  background: '#22c55e',
                  boxShadow: '0 0 6px #22c55e',
                  animation: 'pulse 2s ease-in-out infinite',
                }}
              />
              Open to opportunities
            </div>

            {/* Greeting */}
            <p
              className="font-mono text-lg mb-3"
              style={{ color: '#94a3b8' }}
            >
              Hi there, I'm
            </p>

            {/* Name */}
            <h1
              className="font-black tracking-tight mb-4"
              style={{
                fontSize: 'clamp(2.8rem, 6vw, 4.5rem)',
                lineHeight: 1.05,
                color: '#f1f5f9',
                letterSpacing: '-0.03em',
              }}
            >
              Vedica Nandal
            </h1>

            {/* Typing role */}
            <div
              className="font-bold mb-6"
              style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', minHeight: '2.4rem' }}
            >
              <span style={{ color: '#64748b' }}>Aspiring </span>
              <TypingEffect />
            </div>

            {/* Description */}
            <p
              className="text-base leading-relaxed mb-10 max-w-lg"
              style={{ color: '#94a3b8' }}
            >
              B.Tech CSE student passionate about{' '}
              <span style={{ color: '#c084fc' }}>Data Structures & Algorithms</span>,
              building{' '}
              <span style={{ color: '#60a5fa' }}>scalable full-stack applications</span>,
              and solving real-world problems through clean, maintainable code.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-10">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="btn-primary"
                aria-label="View my projects"
              >
                <span>View My Projects</span>
                <ArrowRight size={16} />
              </a>
              <a
                href="/resume.pdf"
                download
                className="btn-secondary"
                aria-label="Download Resume"
              >
                <Download size={16} />
                Download Resume
              </a>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-6">
              <a
                href="https://github.com/vedicanandal"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm transition-all duration-200 hover:scale-105"
                style={{ color: '#64748b' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#a855f7')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#64748b')}
                aria-label="GitHub profile"
              >
                <GitBranch size={20} />
                <span>GitHub</span>
              </a>
              <div style={{ width: '1px', height: '20px', background: '#1e1e2e' }} />
              <a
                href="https://linkedin.com/in/vedica-nandal-263863325"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm transition-all duration-200 hover:scale-105"
                style={{ color: '#64748b' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#60a5fa')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#64748b')}
                aria-label="LinkedIn profile"
              >
                <Globe size={20} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right: Dev Visual */}
          <div className="hidden lg:flex justify-center items-center">
            <DevVisual />
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-10 left-1/2 flex flex-col items-center gap-2"
          style={{ transform: 'translateX(-50%)' }}
          aria-hidden="true"
        >
          <span className="font-mono text-xs" style={{ color: '#64748b' }}>scroll</span>
          <div
            className="w-[1px] h-12"
            style={{
              background: 'linear-gradient(to bottom, #7c3aed, transparent)',
              animation: 'pulse 2s ease-in-out infinite',
            }}
          />
        </div>
      </div>
    </section>
  )
}