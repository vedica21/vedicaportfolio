import { useEffect, useRef, useState } from 'react'
import { Mail, MapPin, Globe, Send, CheckCircle, AlertCircle } from 'lucide-react'

type FormStatus = 'idle' | 'sending' | 'success' | 'error'

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const [status, setStatus] = useState<FormStatus>('idle')
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.reveal-contact').forEach((el, i) => {
            setTimeout(() => {
              ;(el as HTMLElement).style.opacity = '1'
              ;(el as HTMLElement).style.transform = 'translateY(0)'
            }, i * 100)
          })
        }
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setStatus('sending')

    // Simulate form submission
    setTimeout(() => {
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setStatus('idle'), 5000)
    }, 1500)
  }

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'vedicanandal28@gmail.com',
      href: 'mailto:vedicanandal28@gmail.com',
      color: '#a855f7',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Gurugram, Haryana, India',
      href: null,
      color: '#60a5fa',
    },
    {
      icon: Globe,
      label: 'Globe',
      value: 'vedica-nandal-263863325',
      href: 'https://Globe.com/in/vedica-nandal-263863325',
      color: '#34d399',
    },
  ]

  return (
    <section id="contact" ref={sectionRef} className="py-28">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div
          className="reveal-contact mb-16"
          style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease' }}
        >
          <p className="section-label">Get In Touch</p>
          <h2 className="section-title" style={{ color: '#f1f5f9' }}>
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <div
            className="mt-4 h-[3px] w-16 rounded-full"
            style={{ background: 'linear-gradient(90deg, #7c3aed, #3b82f6)' }}
          />
          <p className="mt-4 text-sm max-w-xl" style={{ color: '#64748b' }}>
            I'm actively looking for internship opportunities and always open to interesting
            conversations. Feel free to reach out!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Info */}
          <div
            className="reveal-contact"
            style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease 0.1s' }}
          >
            <div
              className="glass-card rounded-2xl p-8 mb-6"
              style={{ border: '1px solid rgba(124, 58, 237, 0.2)' }}
            >
              <p className="font-mono text-xs mb-6" style={{ color: '#7c3aed' }}>
                // contact_info
              </p>

              <div className="space-y-6">
                {contactInfo.map(({ icon: Icon, label, value, href, color }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: `${color}15`, border: `1px solid ${color}25` }}
                    >
                      <Icon size={18} style={{ color }} />
                    </div>
                    <div>
                      <p className="text-xs mb-1" style={{ color: '#64748b' }}>
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith('http') ? '_blank' : undefined}
                          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="text-sm font-medium transition-colors duration-200"
                          style={{ color: '#f1f5f9' }}
                          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = color)}
                          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = '#f1f5f9')}
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium" style={{ color: '#f1f5f9' }}>
                          {value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Availability notice */}
            <div
              className="rounded-xl p-5 flex items-start gap-4"
              style={{
                background: 'rgba(52, 211, 153, 0.06)',
                border: '1px solid rgba(52, 211, 153, 0.2)',
              }}
            >
              <span
                className="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0"
                style={{ background: '#22c55e', boxShadow: '0 0 8px #22c55e' }}
              />
              <div>
                <p className="text-sm font-semibold mb-1" style={{ color: '#34d399' }}>
                  Open to Opportunities
                </p>
                <p className="text-xs" style={{ color: '#64748b' }}>
                  Currently seeking internships and full-time roles in software development.
                  Response time: within 24 hours.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div
            className="reveal-contact"
            style={{ opacity: 0, transform: 'translateY(24px)', transition: 'all 0.6s ease 0.2s' }}
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card rounded-2xl p-8"
              style={{ border: '1px solid rgba(124, 58, 237, 0.2)' }}
              noValidate
            >
              <p className="font-mono text-xs mb-6" style={{ color: '#7c3aed' }}>
                // send_message
              </p>

              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-medium mb-2"
                    style={{ color: '#94a3b8' }}
                  >
                    Name <span style={{ color: '#a855f7' }}>*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="form-input"
                    required
                    autoComplete="name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-medium mb-2"
                    style={{ color: '#94a3b8' }}
                  >
                    Email <span style={{ color: '#a855f7' }}>*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="form-input"
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="mb-5">
                <label
                  htmlFor="subject"
                  className="block text-xs font-medium mb-2"
                  style={{ color: '#94a3b8' }}
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  className="form-input"
                />
              </div>

              <div className="mb-6">
                <label
                  htmlFor="message"
                  className="block text-xs font-medium mb-2"
                  style={{ color: '#94a3b8' }}
                >
                  Message <span style={{ color: '#a855f7' }}>*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Your message here..."
                  rows={5}
                  className="form-input resize-none"
                  required
                />
              </div>

              {/* Status messages */}
              {status === 'success' && (
                <div
                  className="flex items-center gap-3 mb-5 p-4 rounded-xl text-sm"
                  style={{
                    background: 'rgba(52, 211, 153, 0.1)',
                    border: '1px solid rgba(52, 211, 153, 0.25)',
                    color: '#34d399',
                  }}
                  role="alert"
                >
                  <CheckCircle size={16} />
                  Message sent successfully! I'll get back to you soon.
                </div>
              )}

              {status === 'error' && (
                <div
                  className="flex items-center gap-3 mb-5 p-4 rounded-xl text-sm"
                  style={{
                    background: 'rgba(248, 113, 113, 0.1)',
                    border: '1px solid rgba(248, 113, 113, 0.25)',
                    color: '#f87171',
                  }}
                  role="alert"
                >
                  <AlertCircle size={16} />
                  Something went wrong. Please try again or email me directly.
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'sending' || status === 'success'}
                className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                aria-label="Send message"
              >
                <span>
                  {status === 'sending' ? 'Sending...' : status === 'success' ? 'Sent!' : 'Send Message'}
                </span>
                {status !== 'sending' && status !== 'success' && <Send size={16} />}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}