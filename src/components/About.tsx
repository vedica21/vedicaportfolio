import { useEffect, useRef } from 'react'
import { GraduationCap, Code, Layers, Zap } from 'lucide-react'

const highlights = [
  {
    icon: GraduationCap,
    label: 'Education',
    value: 'B.Tech CSE',
    sub: 'Dronacharya College of Engineering',
    color: '#a855f7',
  },
  {
    icon: Code,
    label: 'Focus',
    value: 'DSA & OOP',
    sub: 'Strong algorithmic foundation',
    color: '#60a5fa',
  },
  {
    icon: Layers,
    label: 'Stack',
    value: 'Full Stack',
    sub: 'React · Node.js · TypeScript',
    color: '#34d399',
  },
  {
    icon: Zap,
    label: 'Goal',
    value: 'Impact',
    sub: 'Scalable real-world solutions',
    color: '#fbbf24',
  },
]

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.reveal').forEach((el, i) => {
            setTimeout(() => {
              ;(el as HTMLElement).style.opacity = '1'
              ;(el as HTMLElement).style.transform = 'translateY(0)'
            }, i * 100)
          })
        }
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-28">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div
          className="reveal mb-16"
          style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease' }}
        >
          <p className="section-label">About Me</p>
          <h2 className="section-title" style={{ color: '#f1f5f9' }}>
            Who I <span className="gradient-text">Am</span>
          </h2>
          <div
            className="mt-4 h-[3px] w-16 rounded-full"
            style={{ background: 'linear-gradient(90deg, #7c3aed, #3b82f6)' }}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Text */}
          <div
            className="reveal space-y-5"
            style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease 0.1s' }}
          >
            <p className="text-base leading-relaxed" style={{ color: '#94a3b8' }}>
              I'm <span style={{ color: '#f1f5f9', fontWeight: 600 }}>Vedica Nandal</span>, a
              second-year B.Tech Computer Science Engineering student at{' '}
              <span style={{ color: '#a855f7', fontWeight: 600 }}>
                Dronacharya College of Engineering
              </span>
              . I'm driven by a genuine curiosity for how software is built — from clean
              algorithmic thinking to building full-featured web applications.
            </p>

            <p className="text-base leading-relaxed" style={{ color: '#94a3b8' }}>
              My academic foundation is rooted in{' '}
              <span style={{ color: '#60a5fa' }}>Data Structures & Algorithms</span> and{' '}
              <span style={{ color: '#60a5fa' }}>Object-Oriented Programming</span>. I apply these
              fundamentals daily while working with modern technologies like{' '}
              <span style={{ color: '#c084fc' }}>React.js, TypeScript, Node.js, Express.js</span>,
              and <span style={{ color: '#c084fc' }}>MySQL</span>.
            </p>

            <p className="text-base leading-relaxed" style={{ color: '#94a3b8' }}>
              I recently completed a{' '}
              <span style={{ color: '#f1f5f9', fontWeight: 600 }}>
                Software Developer Internship at SecuEdge Network Technologies
              </span>
              , where I contributed to a production B2B CRM/ERP application, working across the
              full stack — from REST API design to building role-based access control systems.
            </p>

            <p className="text-base leading-relaxed" style={{ color: '#94a3b8' }}>
              I thrive on solving real-world problems and believe great software is not just about
              working code, but code that is{' '}
              <span style={{ color: '#34d399' }}>readable, scalable, and maintainable</span>. I'm
              always learning, always building.
            </p>

            {/* Quick facts */}
            <div
              className="mt-8 p-5 rounded-xl"
              style={{
                background: 'rgba(22, 22, 31, 0.6)',
                border: '1px solid rgba(124, 58, 237, 0.15)',
              }}
            >
              <p className="font-mono text-xs mb-4" style={{ color: '#7c3aed' }}>
                // quick.facts
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  ['📍', 'Gurugram, Haryana'],
                  ['🎓', '2024 – 2028 Batch'],
                  ['💡', 'Open to Internships'],
                  ['🚀', 'Full Stack Focus'],
                ].map(([emoji, text]) => (
                  <div key={text} className="flex items-center gap-2">
                    <span>{emoji}</span>
                    <span className="text-sm" style={{ color: '#94a3b8' }}>
                      {text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Highlight cards */}
          <div
            className="reveal grid grid-cols-2 gap-4"
            style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease 0.2s' }}
          >
            {highlights.map(({ icon: Icon, label, value, sub, color }) => (
              <div key={label} className="glass-card rounded-xl p-5">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                  style={{ background: `${color}18`, border: `1px solid ${color}30` }}
                >
                  <Icon size={20} style={{ color }} />
                </div>
                <p
                  className="font-bold text-lg mb-1"
                  style={{ color: '#f1f5f9' }}
                >
                  {value}
                </p>
                <p className="text-xs" style={{ color: '#64748b' }}>
                  {sub}
                </p>
                <p
                  className="font-mono text-xs mt-2"
                  style={{ color }}
                >
                  {label}
                </p>
              </div>
            ))}

            {/* CGPA card spanning 2 cols */}
            <div
              className="col-span-2 glass-card rounded-xl p-5"
              style={{ border: '1px solid rgba(124, 58, 237, 0.25)' }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs" style={{ color: '#7c3aed' }}>
                  academic_performance
                </span>
                <span
                  className="text-sm font-bold"
                  style={{ color: '#a855f7' }}
                >
                  CGPA: 7.5 / 10
                </span>
              </div>
              <div className="skill-bar">
                <div className="skill-fill" style={{ width: '75%' }} />
              </div>
              <p className="text-xs mt-2" style={{ color: '#64748b' }}>
                Dronacharya College of Engineering · B.Tech CSE
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

