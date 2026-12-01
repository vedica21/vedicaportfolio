import { useEffect, useRef } from 'react'

interface SkillItem {
  name: string
  level: number
}

interface SkillCategory {
  title: string
  color: string
  bg: string
  icon: string
  skills: SkillItem[]
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Programming Languages',
    icon: '💻',
    color: '#a855f7',
    bg: 'rgba(168, 85, 247, 0.08)',
    skills: [
      { name: 'Java', level: 80 },
      { name: 'Python', level: 75 },
      { name: 'SQL', level: 78 },
    ],
  },
  {
    title: 'Frontend',
    icon: '🎨',
    color: '#60a5fa',
    bg: 'rgba(96, 165, 250, 0.08)',
    skills: [
      { name: 'HTML', level: 90 },
      { name: 'CSS', level: 85 },
      { name: 'JavaScript', level: 82 },
      { name: 'React.js', level: 80 },
    ],
  },
  {
    title: 'Backend',
    icon: '⚙️',
    color: '#34d399',
    bg: 'rgba(52, 211, 153, 0.08)',
    skills: [
      { name: 'Node.js', level: 78 },
      { name: 'Express.js', level: 76 },
      { name: 'TypeScript', level: 74 },
      { name: 'Prisma ORM', level: 70 },
    ],
  },
  {
    title: 'Database',
    icon: '🗄️',
    color: '#fbbf24',
    bg: 'rgba(251, 191, 36, 0.08)',
    skills: [
      { name: 'MySQL', level: 76 },
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: '🛠️',
    color: '#f87171',
    bg: 'rgba(248, 113, 113, 0.08)',
    skills: [
      { name: 'Git', level: 82 },
      { name: 'GitHub', level: 83 },
      { name: 'VS Code', level: 90 },
    ],
  },
  {
    title: 'Core Concepts',
    icon: '🧠',
    color: '#c084fc',
    bg: 'rgba(192, 132, 252, 0.08)',
    skills: [
      { name: 'Data Structures', level: 78 },
      { name: 'Algorithms', level: 75 },
      { name: 'OOP', level: 80 },
      { name: 'REST APIs', level: 79 },
    ],
  },
]

function SkillCard({ category, delay }: { category: SkillCategory; delay: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const barsRef = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          barsRef.current.forEach((bar, i) => {
            if (bar) {
              setTimeout(() => {
                bar.style.width = bar.dataset.width || '0%'
              }, i * 150)
            }
          })
        }
      },
      { threshold: 0.3 }
    )
    if (cardRef.current) observer.observe(cardRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={cardRef}
      className="glass-card rounded-xl p-6"
      style={{
        background: category.bg,
        border: `1px solid ${category.color}20`,
        opacity: 0,
        transform: 'translateY(20px)',
        transition: `all 0.5s ease ${delay}ms`,
      }}
      data-reveal="true"
    >
      <div className="flex items-center gap-3 mb-5">
        <span className="text-xl">{category.icon}</span>
        <h3 className="font-bold text-sm" style={{ color: category.color }}>
          {category.title}
        </h3>
      </div>

      <div className="space-y-4">
        {category.skills.map((skill, i) => (
          <div key={skill.name}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm font-medium" style={{ color: '#e2e8f0' }}>
                {skill.name}
              </span>
              <span className="font-mono text-xs" style={{ color: '#64748b' }}>
                {skill.level}%
              </span>
            </div>
            <div className="skill-bar">
              <div
                ref={(el) => { if (el) barsRef.current[i] = el }}
                className="skill-fill"
                data-width={`${skill.level}%`}
                style={{
                  width: '0%',
                  background: `linear-gradient(90deg, ${category.color}99, ${category.color})`,
                  transition: 'width 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('[data-reveal="true"]').forEach((el) => {
            ;(el as HTMLElement).style.opacity = '1'
            ;(el as HTMLElement).style.transform = 'translateY(0)'
          })
        }
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-28"
      style={{ background: 'rgba(10, 10, 15, 0.5)' }}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <p className="section-label">Technical Skills</p>
          <h2 className="section-title" style={{ color: '#f1f5f9' }}>
            My <span className="gradient-text">Tech Stack</span>
          </h2>
          <div
            className="mt-4 h-[3px] w-16 rounded-full"
            style={{ background: 'linear-gradient(90deg, #7c3aed, #3b82f6)' }}
          />
          <p className="mt-4 text-sm max-w-xl" style={{ color: '#64748b' }}>
            Technologies and tools I work with to build full-stack web applications.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <SkillCard key={cat.title} category={cat} delay={i * 80} />
          ))}
        </div>

        {/* Technology tags row */}
        <div className="mt-14">
          <p className="font-mono text-xs mb-5 text-center" style={{ color: '#7c3aed' }}>
            // all_technologies
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Java', 'Python', 'SQL', 'HTML', 'CSS', 'JavaScript',
              'TypeScript', 'React.js', 'Node.js', 'Express.js',
              'MySQL', 'Prisma ORM', 'Git', 'GitHub', 'VS Code',
              'REST APIs', 'DSA', 'OOP',
            ].map((tech) => (
              <span key={tech} className="tag">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

