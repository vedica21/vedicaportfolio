import { useEffect, useRef } from 'react'
import { ExternalLink, Award, Briefcase } from 'lucide-react'

interface CertItem {
  title: string
  issuer: string
  type: 'certification' | 'achievement'
  color: string
  icon: string
  description: string
  link?: string
}

const items: CertItem[] = [
  {
    title: 'Introduction to Software Testing',
    issuer: 'Simplilearn SkillUp',
    type: 'certification',
    color: '#60a5fa',
    icon: '🧪',
    description: 'Fundamentals of software testing including test planning, test cases, and QA methodologies.',
  },
  {
    title: 'JavaScript Bootcamp',
    issuer: "Let's Upgrade",
    type: 'certification',
    color: '#fbbf24',
    icon: '⚡',
    description: 'Intensive JavaScript programming bootcamp covering ES6+, async programming, and DOM manipulation.',
  },
  {
    title: 'Deloitte Australia Technology Job Simulation',
    issuer: 'Forage',
    type: 'certification',
    color: '#34d399',
    icon: '💼',
    description: 'Real-world technology consulting simulation covering software development practices and business analysis.',
  },
  {
    title: 'HTML & CSS Testimonial Block – Essentials Mini Projects',
    issuer: 'Online Platform',
    type: 'certification',
    color: '#f97316',
    icon: '🎨',
    description: 'Hands-on mini project series focused on building responsive and accessible UI components with HTML & CSS.',
  },
  {
    title: 'Python and Generative AI Training & Internship Program',
    issuer: 'Techoc-tanet Services Pvt. Ltd.',
    type: 'achievement',
    color: '#a855f7',
    icon: '🤖',
    description: 'Training and internship covering Python programming fundamentals and an introduction to Generative AI concepts.',
  },
  {
    title: 'Internship Offer – SkillCraft Technology',
    issuer: 'SkillCraft Technology',
    type: 'achievement',
    color: '#c084fc',
    icon: '🏆',
    description: 'Selected for an internship opportunity at SkillCraft Technology, recognizing technical aptitude and project skills.',
  },
]

export default function Certifications() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.reveal-cert').forEach((el, i) => {
            setTimeout(() => {
              ;(el as HTMLElement).style.opacity = '1'
              ;(el as HTMLElement).style.transform = 'translateY(0)'
            }, i * 80)
          })
        }
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const certs = items.filter((i) => i.type === 'certification')
  const achievements = items.filter((i) => i.type === 'achievement')

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="py-28"
      style={{ background: 'rgba(10, 10, 15, 0.5)' }}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div
          className="reveal-cert mb-16"
          style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease' }}
        >
          <p className="section-label">Credentials</p>
          <h2 className="section-title" style={{ color: '#f1f5f9' }}>
            Certifications &{' '}
            <span className="gradient-text">Achievements</span>
          </h2>
          <div
            className="mt-4 h-[3px] w-16 rounded-full"
            style={{ background: 'linear-gradient(90deg, #7c3aed, #3b82f6)' }}
          />
        </div>

        {/* Certifications */}
        <div className="mb-14">
          <div
            className="reveal-cert flex items-center gap-3 mb-7"
            style={{ opacity: 0, transform: 'translateY(16px)', transition: 'all 0.5s ease 0.1s' }}
          >
            <Award size={18} style={{ color: '#a855f7' }} />
            <h3 className="font-semibold text-sm" style={{ color: '#94a3b8' }}>
              Certifications
            </h3>
            <div
              className="flex-1 h-[1px]"
              style={{ background: 'rgba(124, 58, 237, 0.15)' }}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {certs.map((item, i) => (
              <div
                key={item.title}
                className="reveal-cert glass-card rounded-xl p-5 group"
                style={{
                  opacity: 0,
                  transform: 'translateY(20px)',
                  transition: `all 0.5s ease ${(i + 1) * 100}ms`,
                  border: `1px solid ${item.color}20`,
                }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="text-2xl w-11 h-11 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: `${item.color}15`, border: `1px solid ${item.color}25` }}
                  >
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4
                        className="font-semibold text-sm leading-snug"
                        style={{ color: '#f1f5f9' }}
                      >
                        {item.title}
                      </h4>
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 opacity-50 group-hover:opacity-100 transition-opacity"
                          style={{ color: item.color }}
                          aria-label={`View certificate for ${item.title}`}
                        >
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                    <p className="text-xs font-medium mb-2" style={{ color: item.color }}>
                      {item.issuer}
                    </p>
                    <p className="text-xs leading-relaxed" style={{ color: '#64748b' }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <div
            className="reveal-cert flex items-center gap-3 mb-7"
            style={{ opacity: 0, transform: 'translateY(16px)', transition: 'all 0.5s ease 0.4s' }}
          >
            <Briefcase size={18} style={{ color: '#a855f7' }} />
            <h3 className="font-semibold text-sm" style={{ color: '#94a3b8' }}>
              Achievements & Programs
            </h3>
            <div
              className="flex-1 h-[1px]"
              style={{ background: 'rgba(124, 58, 237, 0.15)' }}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {achievements.map((item, i) => (
              <div
                key={item.title}
                className="reveal-cert glass-card rounded-xl p-5"
                style={{
                  opacity: 0,
                  transform: 'translateY(20px)',
                  transition: `all 0.5s ease ${(i + 5) * 100}ms`,
                  border: `1px solid ${item.color}20`,
                }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="text-2xl w-11 h-11 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: `${item.color}15`, border: `1px solid ${item.color}25` }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <h4
                      className="font-semibold text-sm leading-snug mb-1"
                      style={{ color: '#f1f5f9' }}
                    >
                      {item.title}
                    </h4>
                    <p className="text-xs font-medium mb-2" style={{ color: item.color }}>
                      {item.issuer}
                    </p>
                    <p className="text-xs leading-relaxed" style={{ color: '#64748b' }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

