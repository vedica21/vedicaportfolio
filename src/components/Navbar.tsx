import { useState, useEffect } from 'react'
import { Menu, X, Code2 } from 'lucide-react'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

interface NavbarProps {
  activeSection: string
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-40 transition-all duration-300"
        style={{
          background: scrolled
            ? 'rgba(10, 10, 15, 0.95)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(124, 58, 237, 0.15)' : 'none',
        }}
      >
        <nav className="max-w-6xl mx-auto px-6 h-[72px] flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleNavClick('#hero') }}
            className="flex items-center gap-2 group"
            aria-label="Vedica Nandal – Home"
          >
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #3b82f6)' }}
            >
              <Code2 size={18} className="text-white" />
            </div>
            <span
              className="font-bold text-lg tracking-tight"
              style={{ color: '#f1f5f9' }}
            >
              Vedica<span style={{ color: '#a855f7' }}>.</span>
            </span>
          </a>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-7" role="list">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '')
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                    className={`nav-link${isActive ? ' active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Desktop CTA */}
          <a
            href="/resume.pdf"
            download
            className="hidden md:inline-flex btn-primary text-sm py-2 px-5"
            aria-label="Download Resume"
          >
            <span>Resume</span>
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg transition-colors duration-200"
            style={{ color: '#94a3b8' }}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 md:hidden"
          style={{ background: 'rgba(0, 0, 0, 0.6)', backdropFilter: 'blur(4px)' }}
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile menu panel */}
      <div
        className="fixed top-0 right-0 h-full w-72 z-40 md:hidden transition-transform duration-300"
        style={{
          background: '#111118',
          borderLeft: '1px solid rgba(124, 58, 237, 0.2)',
          transform: mobileOpen ? 'translateX(0)' : 'translateX(100%)',
        }}
        role="dialog"
        aria-label="Navigation menu"
        aria-modal="true"
      >
        <div className="p-6 pt-24">
          <ul className="flex flex-col gap-1" role="list">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '')
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200"
                    style={{
                      color: isActive ? '#a855f7' : '#94a3b8',
                      background: isActive ? 'rgba(124, 58, 237, 0.1)' : 'transparent',
                    }}
                  >
                    <span
                      className="font-mono text-xs"
                      style={{ color: '#7c3aed' }}
                    >
                      {String(navLinks.indexOf(link) + 1).padStart(2, '0')}.
                    </span>
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="mt-8 pt-8" style={{ borderTop: '1px solid rgba(124, 58, 237, 0.15)' }}>
            <a
              href="/resume.pdf"
              download
              className="btn-primary w-full justify-center text-sm"
              onClick={() => setMobileOpen(false)}
            >
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}

