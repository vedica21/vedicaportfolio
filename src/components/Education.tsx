import { useEffect, useRef } from 'react'
import { GraduationCap, Calendar, Award } from 'lucide-react'

const educationData = [
  {
    degree: 'B.Tech – Computer Science Engineering',
    institution: 'Dronacharya College of Engineering',
    location: 'Gurugram, Haryana',
    period: '2024 – 2028',
    score: 'CGPA: 7.5 / 10',
    scorePercent: 75,
    type: 'College',
    color: '#a855f7',
    icon: GraduationCap,
    highlight: true,
    courses: ['Data Structures & Algorithms', 'OOP', 'Database Management', 'Computer Networks', 'Operating Systems'],
  },
  {
    degree: 'Class XII (Senior Secondary)',
    institution: 'Central Board of Secondary Education (CBSE)',
    location: 'India',
    period: '2024',
    score: '70%',
    scorePercent: 70,
    type: 'Senior Secondary',
    color: '#60a5fa',
    icon: Award,
    highlight: false,
    courses: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science'],
  },
  {
    degree: 'Class X (Secondary)',
    institution: 'Central Board of Secondary Education (CBSE)',
    location: 'India',
    period: '2022',
    score: '83.8%',
    scorePercent: 83.8,
    type: 'Secondary',
    color: '#34d399',
    icon: Award,
    highlight: false,
    courses: ['Mathematics', 'Science', 'English', 'Social Science'],
  },
]

export default function Education() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.reveal-edu').forEach((el, i) => {
            setTimeout(() => {
              ;(el as HTMLElement).style.opacity = '1'
              ;(el as HTMLElement).style.transform = 'translateY(0)'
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
    <section id="education" ref={sectionRef} className="py-28">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div
          className="reveal-edu mb-16"
          style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease' }}
        >
          <p className="section-label">Academic Background</p>
          <h2 className="section-title" style={{ color: '#f1f5f9' }}>
            My <span className="gradient-text">Education</span>
          </h2>
          <div
            className="mt-4 h-[3px] w-16 rounded-full"
            style={{ background: 'linear-gradient(90deg, #7c3aed, #3b82f6)' }}
          />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 top-6 bottom-6 w-[2px] hidden md:block"
            style={{ background: 'linear-gradient(to bottom, #7c3aed, #3b82f630)' }}
            aria-hidden="true"
          />

          <div className="space-y-8">
            {educationData.map((edu, i) => {
              const Icon = edu.icon
              return (
                <div
                  key={edu.degree}
                  className="reveal-edu md:pl-16 relative"
                  style={{
                    opacity: 0,
                    transform: 'translateY(24px)',
                    transition: `all 0.6s ease ${i * 120}ms`,
                  }}
                >
                  {/* Timeline dot */}
                  <div
                    className="absolute left-[18px] top-6 hidden md:block"
                    style={{
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      background: edu.color,
                      border: '3px solid #0a0a0f',
                      boxShadow: `0 0 12px ${edu.color}60`,
                    }}
                    aria-hidden="true"
                  />

                  <div
                    className="glass-card rounded-2xl p-7"
                    style={{
                      border: `1px solid ${edu.color}20`,
                      background: edu.highlight
                        ? `radial-gradient(ellipse at top left, ${edu.color}08 0%, transparent 50%)`
                        : undefined,
                    }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                      {/* Icon */}
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                        style={{
                          background: `${edu.color}18`,
                          border: `1px solid ${edu.color}30`,
                          color: edu.color,
                        }}
                      >
                        <Icon size={22} />
                      </div>

                      <div className="flex-1">
                        {/* Type badge */}
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                          <span
                            className="text-xs font-mono px-2.5 py-1 rounded-full"
                            style={{
                              background: `${edu.color}15`,
                              color: edu.color,
                              border: `1px solid ${edu.color}30`,
                            }}
                          >
                            {edu.type}
                          </span>
                          <div className="flex items-center gap-1.5 text-xs" style={{ color: '#64748b' }}>
                            <Calendar size={12} />
                            <span className="font-mono">{edu.period}</span>
                          </div>
                        </div>

                        <h3 className="text-lg font-bold mb-1" style={{ color: '#f1f5f9' }}>
                          {edu.degree}
                        </h3>
                        <p className="text-sm font-medium mb-1" style={{ color: edu.color }}>
                          {edu.institution}
                        </p>
                        <p className="text-xs mb-5" style={{ color: '#64748b' }}>
                          {edu.location}
                        </p>

                        {/* Score bar */}
                        <div className="mb-5">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-mono text-xs" style={{ color: '#64748b' }}>
                              performance
                            </span>
                            <span className="font-bold text-sm" style={{ color: edu.color }}>
                              {edu.score}
                            </span>
                          </div>
                          <div className="skill-bar">
                            <div
                              className="skill-fill"
                              style={{
                                width: `${edu.scorePercent}%`,
                                background: `linear-gradient(90deg, ${edu.color}99, ${edu.color})`,
                              }}
                            />
                          </div>
                        </div>

                        {/* Courses */}
                        {edu.courses && (
                          <div>
                            <p className="font-mono text-xs mb-2" style={{ color: '#475569' }}>
                              // key_subjects
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {edu.courses.map((course) => (
                                <span
                                  key={course}
                                  className="text-xs px-2.5 py-1 rounded-md"
                                  style={{
                                    background: `${edu.color}10`,
                                    color: '#94a3b8',
                                    border: `1px solid ${edu.color}20`,
                                  }}
                                >
                                  {course}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

