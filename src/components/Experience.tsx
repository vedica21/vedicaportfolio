import { useEffect, useRef } from 'react'
import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react'

const responsibilities = [
  'Contributed to the development of a production B2B CRM/ERP application.',
  'Built and integrated REST APIs for sales management and inventory tracking.',
  'Implemented subscription tracking modules and role-based access control (RBAC).',
  'Worked across the full stack with React.js, TypeScript, Node.js, and Express.js.',
  'Used Prisma ORM with MySQL for data modeling and database interactions.',
  'Collaborated in a team environment using Git and GitHub for version control.',
]

const techUsed = [
  'React.js', 'TypeScript', 'Node.js', 'Express.js', 'Prisma ORM', 'MySQL', 'REST APIs', 'Git',
]

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.reveal-exp').forEach((el, i) => {
            setTimeout(() => {
              ;(el as HTMLElement).style.opacity = '1'
              ;(el as HTMLElement).style.transform = 'translateY(0) translateX(0)'
            }, i * 120)
          })
        }
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" ref={sectionRef} className="py-28">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div
          className="reveal-exp mb-16"
          style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease' }}
        >
          <p className="section-label">Work Experience</p>
          <h2 className="section-title" style={{ color: '#f1f5f9' }}>
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <div
            className="mt-4 h-[3px] w-16 rounded-full"
            style={{ background: 'linear-gradient(90deg, #7c3aed, #3b82f6)' }}
          />
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 top-6 bottom-6 w-[2px] hidden md:block"
            style={{ background: 'linear-gradient(to bottom, #7c3aed, #3b82f630)' }}
            aria-hidden="true"
          />

          {/* Experience card */}
          <div
            className="reveal-exp md:pl-16"
            style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease 0.1s' }}
          >
            {/* Timeline dot */}
            <div
              className="absolute left-[18px] top-6 hidden md:block"
              style={{
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                background: '#7c3aed',
                border: '3px solid #3b82f6',
                boxShadow: '0 0 15px rgba(124, 58, 237, 0.6)',
              }}
              aria-hidden="true"
            />

            <div
              className="glass-card rounded-2xl p-8"
              style={{ border: '1px solid rgba(124, 58, 237, 0.25)' }}
            >
              {/* Card header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ background: 'rgba(124, 58, 237, 0.15)', border: '1px solid rgba(124, 58, 237, 0.3)' }}
                    >
                      <Briefcase size={18} style={{ color: '#a855f7' }} />
                    </div>
                    <span
                      className="text-xs font-mono px-3 py-1 rounded-full"
                      style={{
                        background: 'rgba(52, 211, 153, 0.1)',
                        color: '#34d399',
                        border: '1px solid rgba(52, 211, 153, 0.25)',
                      }}
                    >
                      Internship
                    </span>
                  </div>
                  <h3
                    className="text-xl font-bold mb-1"
                    style={{ color: '#f1f5f9' }}
                  >
                    Software Developer Intern
                  </h3>
                  <p className="text-base font-semibold" style={{ color: '#a855f7' }}>
                    SecuEdge Network Technologies Pvt. Ltd.
                  </p>
                </div>

                <div className="flex flex-col gap-2 sm:items-end text-sm" style={{ color: '#64748b' }}>
                  <div className="flex items-center gap-2">
                    <Calendar size={14} />
                    <span className="font-mono">June 2026 – August 2026</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={14} />
                    <span>India</span>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div
                className="mb-6 h-[1px]"
                style={{ background: 'rgba(124, 58, 237, 0.15)' }}
              />

              {/* Responsibilities */}
              <div className="mb-6">
                <p
                  className="font-mono text-xs mb-4"
                  style={{ color: '#7c3aed' }}
                >
                  // key_contributions
                </p>
                <ul className="space-y-3" role="list">
                  {responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm"
                      style={{ color: '#94a3b8' }}
                    >
                      <ChevronRight
                        size={14}
                        className="mt-0.5 shrink-0"
                        style={{ color: '#7c3aed' }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div>
                <p
                  className="font-mono text-xs mb-3"
                  style={{ color: '#7c3aed' }}
                >
                  // technologies_used
                </p>
                <div className="flex flex-wrap gap-2">
                  {techUsed.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Future role placeholder */}
          <div
            className="reveal-exp md:pl-16 mt-6"
            style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease 0.2s' }}
          >
            <div
              className="relative rounded-2xl p-6 flex items-center gap-4"
              style={{
                background: 'rgba(22, 22, 31, 0.4)',
                border: '1px dashed rgba(124, 58, 237, 0.2)',
              }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: 'rgba(124, 58, 237, 0.08)', border: '1px dashed rgba(124, 58, 237, 0.2)' }}
              >
                <span className="text-lg">🚀</span>
              </div>
              <div>
                <p className="font-semibold text-sm" style={{ color: '#64748b' }}>
                  Next Chapter — Coming Soon
                </p>
                <p className="text-xs mt-1" style={{ color: '#475569' }}>
                  Actively seeking full-time roles and internship opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

