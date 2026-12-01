import { GitBranch, Globe, Mail, Code2, ArrowUp } from 'lucide-react'

const socials = [
  {
    icon: GitBranch,
    href: 'https://GitBranch.com/vedicanandal',
    label: 'GitBranch',
  },
  {
    icon: Globe,
    href: 'https://Globe.com/in/vedica-nandal-263863325',
    label: 'Globe',
  },
  {
    icon: Mail,
    href: 'mailto:vedicanandal28@gmail.com',
    label: 'Email',
  },
]

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      className="relative pt-16 pb-8"
      style={{
        borderTop: '1px solid rgba(124, 58, 237, 0.15)',
        background: '#0a0a0f',
      }}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Top section */}
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #7c3aed, #3b82f6)' }}
              >
                <Code2 size={18} className="text-white" />
              </div>
              <span className="font-bold text-lg" style={{ color: '#f1f5f9' }}>
                Vedica<span style={{ color: '#a855f7' }}>.</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-5" style={{ color: '#64748b' }}>
              Aspiring Software Engineer & Full Stack Developer passionate about building
              scalable, impactful applications.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    background: 'rgba(124, 58, 237, 0.08)',
                    border: '1px solid rgba(124, 58, 237, 0.2)',
                    color: '#64748b',
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.color = '#a855f7'
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(124, 58, 237, 0.5)'
                    ;(e.currentTarget as HTMLElement).style.background = 'rgba(124, 58, 237, 0.15)'
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.color = '#64748b'
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(124, 58, 237, 0.2)'
                    ;(e.currentTarget as HTMLElement).style.background = 'rgba(124, 58, 237, 0.08)'
                  }}
                  aria-label={label}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p
              className="font-mono text-xs mb-5"
              style={{ color: '#7c3aed' }}
            >
              // navigation
            </p>
            <ul className="grid grid-cols-2 gap-2" role="list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="text-sm transition-colors duration-200"
                    style={{ color: '#64748b' }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = '#a855f7')}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = '#64748b')}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p
              className="font-mono text-xs mb-5"
              style={{ color: '#7c3aed' }}
            >
              // contact
            </p>
            <div className="space-y-3">
              <a
                href="mailto:vedicanandal28@gmail.com"
                className="block text-sm transition-colors duration-200"
                style={{ color: '#64748b' }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = '#a855f7')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = '#64748b')}
              >
                vedicanandal28@gmail.com
              </a>
              <p className="text-sm" style={{ color: '#64748b' }}>
                Gurugram, Haryana, India
              </p>
              <div
                className="inline-flex items-center gap-2 text-xs rounded-full px-3 py-1.5"
                style={{
                  background: 'rgba(52, 211, 153, 0.08)',
                  border: '1px solid rgba(52, 211, 153, 0.2)',
                  color: '#34d399',
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: '#22c55e', boxShadow: '0 0 6px #22c55e' }}
                />
                Open to opportunities
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="mb-8 h-[1px]"
          style={{ background: 'rgba(124, 58, 237, 0.1)' }}
        />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-center sm:text-left" style={{ color: '#475569' }}>
            Designed & Built by{' '}
            <span style={{ color: '#a855f7', fontWeight: 600 }}>Vedica Nandal</span>
            {' '}·{' '}
            <span style={{ color: '#475569' }}>© 2026 All rights reserved.</span>
          </p>

          <p
            className="font-mono text-xs text-center"
            style={{ color: '#334155' }}
          >
            Built with React · TypeScript · Tailwind CSS
          </p>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs transition-all duration-200 hover:scale-105"
            style={{ color: '#64748b' }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = '#a855f7')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = '#64748b')}
            aria-label="Back to top"
          >
            <ArrowUp size={14} />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  )
}