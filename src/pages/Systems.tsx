import { useEffect, useRef } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import SEO from '@/components/SEO'
import BreadcrumbSchema from '@/components/BreadcrumbSchema'
import './systems.css'

function initGSAP() {
  const gsap = (window as any).gsap
  const ScrollTrigger = (window as any).ScrollTrigger
  if (!gsap || !ScrollTrigger) return
  gsap.registerPlugin(ScrollTrigger)

  gsap.utils.toArray('.cs-gs-reveal').forEach((el: any) => {
    const parent = el.parentElement
    const isGridChild = parent && (
      parent.classList.contains('cs-bento-grid') ||
      parent.classList.contains('cs-feature-grid') ||
      parent.classList.contains('cs-process-stepper')
    )
    if (!isGridChild) {
      gsap.fromTo(el, { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      })
    }
  })

  document.querySelectorAll('.cs-bento-grid, .cs-feature-grid, .cs-process-stepper').forEach((grid: any) => {
    const children = grid.querySelectorAll('.cs-gs-reveal')
    if (!children.length) return
    gsap.fromTo(children, { y: 40, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power3.out',
      scrollTrigger: { trigger: grid, start: 'top 85%', once: true }
    })
  })
}



export default function Systems() {
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    // Load GSAP if not already present
    const loadScript = (src: string): Promise<void> =>
      new Promise((resolve) => {
        if (document.querySelector(`script[src="${src}"]`)) { resolve(); return }
        const s = document.createElement('script')
        s.src = src; s.onload = () => resolve(); document.head.appendChild(s)
      })

    Promise.all([
      loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js'),
      loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js'),
    ]).then(() => {
      setTimeout(() => { initGSAP() }, 100)
    })
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const form = formRef.current
    if (!form) return
    const name = (form.querySelector('#cs-field-name') as HTMLInputElement)?.value.trim()
    const email = (form.querySelector('#cs-field-email') as HTMLInputElement)?.value.trim()
    if (!name || !email) return

    const submitBtn = form.querySelector('.cs-btn') as HTMLButtonElement
    const formGrid = form.querySelector('.cs-form-grid') as HTMLElement
    const success = form.querySelector('.cs-form-success') as HTMLElement
    if (submitBtn) { submitBtn.classList.add('cs-btn-loading'); submitBtn.style.opacity = '0.7' }

    try {
      const WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwWkOpvfIaNK9yrsSk9f0BPxca_M3OsaT2jY-uASTjgDvGB2gAEKVKyT2lY1POG0iFYTA/exec'
      const payload = {
        name,
        email,
        phone: (form.querySelector('#cs-field-company') as HTMLInputElement)?.value.trim() || '',
        message: (form.querySelector('#cs-field-message') as HTMLTextAreaElement)?.value.trim() || '',
      }
      await fetch(WEBHOOK_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      if (formGrid) formGrid.style.display = 'none'
      if (submitBtn) submitBtn.style.display = 'none'
      if (success) success.classList.add('cs-visible')
    } catch (err) {
      console.error('Form submission error:', err)
    } finally {
      if (submitBtn) { submitBtn.classList.remove('cs-btn-loading'); submitBtn.style.opacity = '1' }
    }
  }

  return (
    <div className="min-h-screen">
      <SEO
        title="Systems | Cynocyte"
        description="Cynocyte Systems builds intelligent digital systems, automation infrastructure, and scalable business technology. Engineering-first approach to modern enterprise solutions. A division of Cynocyte under UNENDLESS."
        canonicalUrl="https://cynocyte.vercel.app/systems"
        keywords="Cynocyte Systems, intelligent digital systems, automation infrastructure, business technology, website systems, custom digital infrastructure, scalable technology, enterprise automation, Cynocyte, UNENDLESS, Swarnadeep Mukherjee"
      />
      <BreadcrumbSchema
        items={[
          { name: 'Cynocyte', url: 'https://cynocyte.vercel.app' },
          { name: 'Systems', url: 'https://cynocyte.vercel.app/systems' },
        ]}
      />
      <Navbar />

      <div className="cs-page">
        {/* Ambient Background */}
        <div className="cs-ambient-bg" aria-hidden="true">
          <div className="cs-ambient-blob" />
          <div className="cs-ambient-blob" />
          <div className="cs-ambient-blob" />
        </div>

        <div className="cs-page-content">
          {/* Hidden SEO */}
          <div aria-hidden="true" style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', opacity: 0, pointerEvents: 'none' }}>
            Cynocyte Systems, intelligent digital systems, automation infrastructure, scalable business technology, website systems, custom digital infrastructure, Swarnadeep Mukherjee, UNENDLESS, Cynocyte
          </div>

          {/* ===== HERO ===== */}
          <section className="cs-hero" id="cs-home">
            <h1 className="cs-hero-headline cs-gs-reveal">
              Engineering <span className="cs-gradient-text">Digital</span><br />Realities
            </h1>
            <p className="cs-hero-sub cs-gs-reveal">
              We synthesize raw data into polished media experiences. Blending developer-centric utility with the elegance of a premium media house.
            </p>
            <div className="cs-hero-ctas cs-gs-reveal">
              <a href="#cs-services" className="cs-btn cs-btn-primary">
                <span className="cs-btn-text">Explore Systems</span>
                <span className="material-symbols-outlined cs-btn-icon" style={{ fontSize: '20px' }}>arrow_forward</span>
              </a>
              <a href="#cs-about" className="cs-btn cs-btn-secondary">
                <span className="cs-btn-text">View Portfolio</span>
              </a>
            </div>
          </section>

          {/* ===== SERVICES — Bento Grid ===== */}
          <section className="cs-section" id="cs-services">
            <div className="cs-section-header cs-gs-reveal">
              <h2 className="cs-section-title">Services</h2>
              <div className="cs-section-accent-line" />
            </div>
            <div className="cs-bento-grid">
              {/* AI Automation — large panel */}
              <div className="cs-glass-panel cs-gs-reveal" style={{ gridColumn: 'span 8' }}>
                <div
                  className="cs-panel-bg"
                  style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC0ZqwDluUXPdooVaASFV_OONdlWMOxJSUCpNwabKGib5hizAD_CnDDmBPskMvOYomwPDN3z8Q4PowlSQepztAaxjTmqcsWfVqLVSJPqEA9mtrSxW4VgxFqrsid0fS5RnGxKKthZQZDYg56yBOIxg4q85W_u6ijIVLQTFRQx53-lpwUzubGh_vNtZt8XQf5Mqlz7C6dwnGY7k8xT_uE8gFi4HDWxuHnKPzQKN5Zgvktyc3w_rvmmFEZfDC5rBFOSsW4mpF4Bb5-ECA")' }}
                />
                <div className="cs-panel-gradient" />
                <div className="cs-panel-content">
                  <span className="cs-panel-tag">AUTOMATION</span>
                  <h3 className="cs-panel-title">AI Automation</h3>
                  <p className="cs-panel-desc">High-performance automated workflows and LLM integration for modern business operations.</p>
                </div>
              </div>

              {/* Web Systems — small panel */}
              <div className="cs-glass-panel cs-gs-reveal" style={{ gridColumn: 'span 4' }}>
                <div
                  className="cs-panel-bg"
                  style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD-NoZcHfxT5SptA0pfBXvM-plohlknspHXkBbGeDrCpotZd_SEqrzcR6WuP2TRZbkSCTH6_anmHpQ6B8NkxUwMRknOesKuWcwJW6lkxh3HqPLU4rBzAdG_qX88LHGgBsm3mEnRgBobu69E_tZtB2EHs098juuDr30C33qT2tqWxwVu97rlgWSzIEAT3Lt1StSrna5bWcSHgOF_z2wt3q78GGZJ1T-FEw5NodS4fXJn1bGdW_HswvtI4ANt-AtxfScRmMntttpEhQ4")' }}
                />
                <div className="cs-panel-gradient" />
                <div className="cs-panel-content">
                  <span className="material-symbols-outlined cs-panel-icon">dns</span>
                  <h3 className="cs-panel-title">Web Systems</h3>
                  <p className="cs-panel-desc">Architecturally sound digital platforms and modern frameworks with an eye for precision design.</p>
                </div>
              </div>

              {/* Video & Photo Production — full-width panel */}
              <div className="cs-glass-panel cs-bento-full cs-gs-reveal" style={{ gridColumn: 'span 12' }}>
                <div
                  className="cs-panel-bg"
                  style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDbHMGmm27xOPw7jElWlS-XrJtXnmExvVa0Ags9RST5zsCJThbfgd9HE5i-94rCB46gh9kdvoLI2vIc3dnzHicSF2UnJbI_f-DnZg90b2l9WC14SG0cGCoC6tHPWtBOjVopHXGv-ecRbrplsrYt7fcZrWs1a6n5AZxUksHfjndYSHKDm4IAXF-hGytQR9QBLsbl3ha9lxAwMTKUs6L5BQFGalc77xd01KFxPNQlZ3JVrm9K-wtSS5j6MRl8c_vTiGpyDJjWG7s0Ni8")' }}
                />
                <div className="cs-panel-gradient" />
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.3)', mixBlendMode: 'overlay' }} />
                <div className="cs-panel-content">
                  <span className="material-symbols-outlined cs-panel-icon">movie_filter</span>
                  <h3 className="cs-panel-title">Video &amp; Photo Production</h3>
                  <p className="cs-panel-desc">Premium post-production, cinematic color grading, and high-fidelity visual assets.</p>
                </div>
              </div>
            </div>
          </section>

          {/* ===== PROCESS ===== */}
          <section className="cs-section" id="cs-process">
            <div className="cs-section-header cs-gs-reveal">
              <span className="cs-section-label">Process</span>
              <h2 className="cs-section-title">How We Work</h2>
              <p className="cs-section-desc">A structured engineering approach from first conversation to live system.</p>
            </div>
            <div className="cs-process-stepper">
              {[
                { n: 1, title: 'Discovery', desc: 'We analyze your business, workflows and goals to define system requirements.' },
                { n: 2, title: 'Design', desc: 'Architecture, interfaces and automation logic are planned with precision.' },
                { n: 3, title: 'Build', desc: 'Systems are developed with modern frameworks, tested rigorously and optimized.' },
                { n: 4, title: 'Launch', desc: 'Deployed to production with monitoring, support and continuous improvement.' },
              ].map((s) => (
                <div className="cs-process-step cs-gs-reveal" key={s.n}>
                  <div className="cs-step-number">{s.n}</div>
                  <h4 className="cs-step-title">{s.title}</h4>
                  <p className="cs-step-desc">{s.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ===== WHY US ===== */}
          <section className="cs-section" id="cs-about">
            <div className="cs-section-header cs-gs-reveal">
              <span className="cs-section-label">Why Us</span>
              <h2 className="cs-section-title">Why Cynocyte Systems</h2>
              <p className="cs-section-desc">Built for businesses that demand reliability, performance and intelligent design.</p>
            </div>
            <div className="cs-feature-grid">
              {[
                { icon: 'code', title: 'Engineering-First', desc: 'Every system is architected for production scale, not quick prototypes.' },
                { icon: 'deployed_code', title: 'Scalable', desc: 'Designed to grow with your business without rebuilds or bottlenecks.' },
                { icon: 'schedule', title: 'Future-Ready', desc: 'Built on modern stacks that evolve with emerging technologies and standards.' },
                { icon: 'group', title: 'Client-Focused', desc: 'Transparent process, direct communication and outcomes tied to real goals.' },
              ].map((f) => (
                <div className="cs-feature-card cs-gs-reveal" key={f.title}>
                  <div className="cs-feature-icon">
                    <span className="material-symbols-outlined" style={{ fontSize: '24px', color: '#000' }}>{f.icon}</span>
                  </div>
                  <div className="cs-feature-content">
                    <h4 className="cs-feature-title">{f.title}</h4>
                    <p className="cs-feature-desc">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>



          {/* ===== CONTACT ===== */}
          <section className="cs-section" id="cs-contact">
            <div className="cs-section-header cs-gs-reveal">
              <span className="cs-section-label">Contact</span>
              <h2 className="cs-section-title">Get in Touch</h2>
              <p className="cs-section-desc">Tell us about your project or business challenge.</p>
            </div>
            <div className="cs-contact-wrapper cs-gs-reveal">
              <div className="cs-contact-layout">
                {/* Contact Info Cards */}
                <div className="cs-contact-info">
                  <div className="cs-contact-info-card">
                    <div className="cs-contact-info-icon">
                      <span className="material-symbols-outlined" style={{ color: '#000' }}>mail</span>
                    </div>
                    <div>
                      <p className="cs-contact-info-label">Inquiries</p>
                      <p className="cs-contact-info-value">cynocytesystems@gmail.com</p>
                    </div>
                  </div>
                  <div className="cs-contact-info-card">
                    <div className="cs-contact-info-icon">
                      <span className="material-symbols-outlined" style={{ color: '#000' }}>location_on</span>
                    </div>
                    <div>
                      <p className="cs-contact-info-label">Headquarters</p>
                      <p className="cs-contact-info-value">India</p>
                    </div>
                  </div>
                  <div className="cs-contact-info-card">
                    <div className="cs-contact-info-icon">
                      <span className="material-symbols-outlined" style={{ color: '#000' }}>tag</span>
                    </div>
                    <div>
                      <p className="cs-contact-info-label">Instagram</p>
                      <p className="cs-contact-info-value">@cynocytesystems</p>
                    </div>
                  </div>
                </div>

                {/* Contact Form */}
                <form className="cs-contact-form" ref={formRef} onSubmit={handleSubmit} autoComplete="off">
                  <div className="cs-form-grid">
                    <div className="cs-form-field">
                      <label className="cs-form-label" htmlFor="cs-field-name">Full Name</label>
                      <input className="cs-form-input" type="text" id="cs-field-name" placeholder="Jane Doe" required />
                    </div>
                    <div className="cs-form-field">
                      <label className="cs-form-label" htmlFor="cs-field-company">Company (Optional)</label>
                      <input className="cs-form-input" type="text" id="cs-field-company" placeholder="Acme Corp" />
                    </div>
                    <div className="cs-form-field" style={{ gridColumn: '1 / -1' }}>
                      <label className="cs-form-label" htmlFor="cs-field-email">Email Address</label>
                      <input className="cs-form-input" type="email" id="cs-field-email" placeholder="jane@example.com" required />
                    </div>
                    <div className="cs-form-field" style={{ gridColumn: '1 / -1' }}>
                      <label className="cs-form-label" htmlFor="cs-field-message">Project Details</label>
                      <textarea className="cs-form-input" id="cs-field-message" rows={5} placeholder="Tell us about your automation needs..." />
                    </div>
                    <div className="cs-form-submit">
                      <button type="submit" className="cs-btn cs-btn-primary">
                        <span className="cs-btn-text">Initialize Sequence</span>
                        <span className="material-symbols-outlined cs-btn-icon" style={{ fontSize: '20px' }}>arrow_forward</span>
                      </button>
                    </div>
                  </div>
                  <div className="cs-form-success">
                    <div className="cs-form-success-icon">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                    <h3 className="cs-form-success-title">Message Sent</h3>
                    <p className="cs-form-success-desc">Thank you! We'll get back to you within 24 hours.</p>
                  </div>
                </form>
              </div>
            </div>
          </section>

          {/* ===== FINAL CTA ===== */}
          <section className="cs-final-cta cs-gs-reveal" id="cs-cta">
            <h2 className="cs-final-cta-title">Ready to Build<br />Your Digital Future?</h2>
            <p className="cs-final-cta-desc">Schedule a free consultation and discover how intelligent systems can transform your business.</p>
            <a href="#cs-contact" className="cs-btn cs-btn-primary"><span className="cs-btn-text">Start a Conversation</span></a>
          </section>

          {/* ===== INNER FOOTER ===== */}
          <div className="cs-site-footer">
            <div className="cs-footer-inner">
              <div className="cs-footer-brand">
                <img src="/logos/cynocyte-long-logo-for-dark-theme.png" alt="Cynocyte Systems" className="h-10" />
              </div>
              <div className="cs-footer-links">
                <a href="#">Privacy</a>
                <a href="#">Terms</a>
                <a href="#">Twitter</a>
                <a href="#">LinkedIn</a>
              </div>
              <div className="cs-footer-copy">© 2026 Cynocyte Systems. AI-Driven Production.</div>
            </div>
          </div>
        </div>
      </div>

      {/* SEO keyword signal block */}
      <aside aria-hidden="false" className="sr-only" style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0,0,0,0)', whiteSpace: 'nowrap' }}>
        <h2>Cynocyte Systems — Intelligent Digital Systems Division of Cynocyte</h2>
        <p>
          Cynocyte Systems is the technology services division of Cynocyte, building intelligent digital systems,
          automation infrastructure, and scalable business technology for modern enterprises. Services include
          website systems, automation systems, and custom digital infrastructure. Part of UNENDLESS,
          founded by Swarnadeep Mukherjee.
        </p>
      </aside>
    </div>
  )
}
