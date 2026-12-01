import { useEffect, useRef } from 'react'
import { GitBranch, ExternalLink, Cloud, BookOpen } from 'lucide-react'

interface Project {
  title: string
  description: string
  longDescription: string
  tags: string[]
  GitBranch: string
  demo: string | null
  icon: React.ReactNode
  accentColor: string
  features: string[]
}

const projects: Project[] = [
  {
    title: 'Async Weather Tracker',
    description:
      'Real-time weather application that fetches live meteorological data from public APIs.',
    longDescription:
      'A fully responsive weather dashboard that provides real-time data on temperature, humidity, wind speed, and multi-day forecasts. Built with asynchronous JavaScript for seamless API communication and smooth user experience.',
    tags: ['JavaScript', 'REST APIs', 'HTML', 'CSS', 'Async/Await'],
    GitBranch: 'https://GitBranch.com/vedicanandal',
    demo: null,
    icon: <Cloud size={24} />,
    accentColor: '#60a5fa',
    features: [
      'Real-time weather data via REST API',
      'Temperature, humidity & forecast display',
      'City search with live results',
      'Responsive layout across all devices',
    ],
  },
  {
    title: 'API-Driven Interactive Recipe Platform',
    description:
      'Dynamic recipe discovery application powered by external food APIs with search and filtering.',
    longDescription:
      'A feature-rich recipe platform enabling users to search, discover, and explore thousands of recipes. Integrates with external APIs to fetch ingredients, step-by-step instructions, and high-quality images. Fully responsive and optimized for all screen sizes.',
    tags: ['JavaScript', 'REST APIs', 'HTML', 'CSS', 'Responsive Design'],
    GitBranch: 'https://GitBranch.com/vedicanandal',
    demo: null,
    icon: <BookOpen size={24} />,
    accentColor: '#a855f7',
    features: [
      'Dynamic search with recipe results',
      'Ingredients & cooking instructions',
      'High-quality recipe images',
      'Fully responsive recipe cards',
    ],
  },
]

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <div
      className="reveal-proj glass-card rounded-2xl overflow-hidden flex flex-col h-full"
      style={{
        opacity: 0,
        transform: 'translateY(28px)',
        transition: `all 0.6s ease ${index * 150}ms`,
        border: `1px solid ${project.accentColor}20`,
      }}
    >
      {/* Card header / visual */}
      <div
        className="relative p-8 flex flex-col"
        style={{
          background: `radial-gradient(ellipse at top left, ${project.accentColor}12 0%, transparent 60%)`,
          borderBottom: `1px solid ${project.accentColor}15`,
        }}
      >
        {/* Number */}
        <div className="flex items-center justify-between mb-6">
          <span
            className="font-mono text-xs"
            style={{ color: '#475569' }}
          >
            {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
          <div className="flex gap-3">
            <a
              href={project.GitBranch}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg transition-all duration-200 hover:scale-110"
              style={{
                background: 'rgba(255,255,255,0.05)',
                color: '#94a3b8',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLElement).style.color = '#f1f5f9'
                ;(e.currentTarget as HTMLElement).style.borderColor = project.accentColor + '50'
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLElement).style.color = '#94a3b8'
                ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)'
              }}
              aria-label={`View ${project.title} on GitBranch`}
            >
              <GitBranch size={16} />
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg transition-all duration-200 hover:scale-110"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  color: '#94a3b8',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
                aria-label={`Live demo of ${project.title}`}
              >
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>

        {/* Icon + Title */}
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
          style={{
            background: `${project.accentColor}18`,
            border: `1px solid ${project.accentColor}30`,
            color: project.accentColor,
          }}
        >
          {project.icon}
        </div>

        <h3 className="text-xl font-bold mb-2" style={{ color: '#f1f5f9' }}>
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: '#94a3b8' }}>
          {project.longDescription}
        </p>
      </div>

      {/* Card body */}
      <div className="p-6 flex flex-col flex-1">
        {/* Features */}
        <div className="mb-6 flex-1">
          <p className="font-mono text-xs mb-3" style={{ color: project.accentColor }}>
            // key_features
          </p>
          <ul className="space-y-2">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm" style={{ color: '#94a3b8' }}>
                <span style={{ color: project.accentColor, marginTop: '2px' }}>▸</span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Tags */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-mono px-2.5 py-1 rounded-md"
                style={{
                  background: `${project.accentColor}10`,
                  color: project.accentColor,
                  border: `1px solid ${project.accentColor}25`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <a
          href={project.GitBranch}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-[1.02]"
          style={{
            background: `${project.accentColor}18`,
            color: project.accentColor,
            border: `1px solid ${project.accentColor}30`,
          }}
          onMouseEnter={(e) => {
            ;(e.currentTarget as HTMLElement).style.background = `${project.accentColor}28`
          }}
          onMouseLeave={(e) => {
            ;(e.currentTarget as HTMLElement).style.background = `${project.accentColor}18`
          }}
        >
          <GitBranch size={16} />
          View on GitBranch
        </a>
      </div>
    </div>
  )
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.reveal-proj').forEach((el) => {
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
      id="projects"
      ref={sectionRef}
      className="py-28"
      style={{ background: 'rgba(10, 10, 15, 0.5)' }}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div
          className="reveal-proj mb-16"
          style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease' }}
        >
          <p className="section-label">Featured Work</p>
          <h2 className="section-title" style={{ color: '#f1f5f9' }}>
            My <span className="gradient-text">Projects</span>
          </h2>
          <div
            className="mt-4 h-[3px] w-16 rounded-full"
            style={{ background: 'linear-gradient(90deg, #7c3aed, #3b82f6)' }}
          />
          <p className="mt-4 text-sm max-w-xl" style={{ color: '#64748b' }}>
            A selection of projects that reflect my technical skills and passion for building
            practical, user-focused applications.
          </p>
        </div>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* More projects CTA */}
        <div
          className="reveal-proj mt-12 text-center"
          style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease 0.3s' }}
        >
          <a
            href="https://GitBranch.com/vedicanandal"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex"
          >
            <GitBranch size={16} />
            See More on GitBranch
          </a>
        </div>
      </div>
    </section>
  )
}