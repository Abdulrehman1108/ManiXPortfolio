'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import emailjs from '@emailjs/browser'

export default function Home() {
  useEffect(() => {
    // ─── Custom Cursor ───────────────────────────
    const cursor = document.getElementById('cursor')!
    const follower = document.getElementById('cursorFollower')!

    let mouseX = 0, mouseY = 0
    let followerX = 0, followerY = 0

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      cursor.style.left = mouseX + 'px'
      cursor.style.top = mouseY + 'px'
    }
    document.addEventListener('mousemove', onMouseMove)

    function animateFollower() {
      followerX += (mouseX - followerX) * 0.1
      followerY += (mouseY - followerY) * 0.1
      follower.style.left = followerX + 'px'
      follower.style.top = followerY + 'px'
      requestAnimationFrame(animateFollower)
    }
    animateFollower()

    // Hover states
    document.querySelectorAll<HTMLElement>('a, button, .stack-card, .service-item, .project-card, .pricing-card, input, select, textarea').forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'))
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'))
    })

    const onMouseDown = () => document.body.classList.add('cursor-click')
    const onMouseUp = () => document.body.classList.remove('cursor-click')
    document.addEventListener('mousedown', onMouseDown)
    document.addEventListener('mouseup', onMouseUp)

    // ─── Parallax on Hero Shapes (Mouse Move) ────
    const shapes = [
      { el: document.getElementById('shape1'), depth: 0.04 },
      { el: document.getElementById('shape2'), depth: 0.07 },
      { el: document.getElementById('shape3'), depth: 0.05 },
      { el: document.getElementById('shape4'), depth: 0.03 },
      { el: document.getElementById('shape5'), depth: 0.06 },
      { el: document.getElementById('shape6'), depth: 0.08 },
    ]
    const tags = [
      { el: document.getElementById('tag1'), depth: 0.03 },
      { el: document.getElementById('tag2'), depth: -0.03 },
      { el: document.getElementById('tag3'), depth: 0.025 },
      { el: document.getElementById('tag4'), depth: -0.025 },
    ]

    let winW = window.innerWidth, winH = window.innerHeight
    const onResize = () => { winW = window.innerWidth; winH = window.innerHeight }
    window.addEventListener('resize', onResize)

    const onParallax = (e: MouseEvent) => {
      const cx = e.clientX - winW / 2
      const cy = e.clientY - winH / 2
      shapes.forEach(({ el, depth }) => {
        if (!el) return
        el.style.transform = `translate(${cx * depth}px, ${cy * depth}px)`
      })
      tags.forEach(({ el, depth }) => {
        if (!el) return
        el.style.transform = `translateY(${cy * depth}px)`
      })
    }
    document.addEventListener('mousemove', onParallax)

    // ─── Hero Card 3D Tilt ───────────────────────
    const heroCard = document.getElementById('heroCard')
    if (heroCard) {
      heroCard.addEventListener('mousemove', e => {
        const rect = heroCard.getBoundingClientRect()
        const x = e.clientX - rect.left - rect.width / 2
        const y = e.clientY - rect.top - rect.height / 2
        const rotX = (-y / rect.height) * 14
        const rotY = (x / rect.width) * 14
        heroCard.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-8px)`
      })
      heroCard.addEventListener('mouseleave', () => {
        heroCard.style.transform = ''
      })
    }

    // ─── Active Nav Link (IntersectionObserver) ──
    const sections = document.querySelectorAll<HTMLElement>('.section')
    const navLinks = document.querySelectorAll<HTMLElement>('.nav-link')

    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(l => l.classList.remove('active'))
          const active = document.querySelector<HTMLElement>(`.nav-link[data-section="${entry.target.id}"]`)
          if (active) active.classList.add('active')
        }
      })
    }, { threshold: 0.35 })

    sections.forEach(s => navObserver.observe(s))

    // ─── Smooth Scroll (Nav Links) ───────────────
    navLinks.forEach(link => {
      link.addEventListener('click', e => {
        const href = link.getAttribute('href')
        if (href && href.startsWith('#')) {
          e.preventDefault()
          const target = document.getElementById(href.slice(1))
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      })
    })

    // ─── Scroll Reveal ───────────────────────────
    const revealEls = document.querySelectorAll<HTMLElement>('.reveal, .reveal-left')
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          revealObserver.unobserve(entry.target)
        }
      })
    }, {
      threshold: 0.05,                     // fires as soon as 5% is visible
      rootMargin: '0px 0px 80px 0px'      // pre-fires 80px BEFORE element enters viewport
    })

    revealEls.forEach(el => revealObserver.observe(el))

    // ─── Count-up Animations ─────────────────────
    function countUp(el: HTMLElement, target: number) {
      const duration = 1800
      const startTime = performance.now()
      function step(now: number) {
        const elapsed = now - startTime
        const progress = Math.min(elapsed / duration, 1)
        const ease = 1 - Math.pow(1 - progress, 3)
        el.textContent = Math.round(ease * target).toString()
        if (progress < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    }

    const statNums = document.querySelectorAll<HTMLElement>('.stat-num')
    const countObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement
          const target = parseInt(el.getAttribute('data-count') || '0', 10)
          countUp(el, target)
          countObserver.unobserve(el)
        }
      })
    }, { threshold: 0.5 })

    statNums.forEach(el => countObserver.observe(el))

    // ─── Stack Card Flip ─────────────────────────
    document.querySelectorAll<HTMLElement>('.stack-card').forEach(card => {
      card.addEventListener('click', () => card.classList.toggle('flipped'))
    })

    // ─── Testimonials Slider ─────────────────────
    const track = document.getElementById('testimonialTrack')
    const dots = document.querySelectorAll<HTMLElement>('.t-dot')
    let currentSlide = 0
    let autoSlideTimer: ReturnType<typeof setInterval>

    function isMobile() { return window.innerWidth < 768 }

    function getCardWidth() {
      const card = track?.querySelector<HTMLElement>('.testimonial-card')
      if (!card) return 0
      const style = window.getComputedStyle(card)
      return card.offsetWidth + parseInt(style.marginRight || '0') + 24
    }

    function goToSlide(index: number) {
      if (!track) return
      const totalCards = track.querySelectorAll('.testimonial-card').length
      currentSlide = Math.max(0, Math.min(index, isMobile() ? totalCards - 1 : totalCards - 3))
      const offset = currentSlide * getCardWidth()
      track.style.transform = `translateX(-${offset}px)`
      dots.forEach((d, i) => d.classList.toggle('active', i === index))
    }

    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        clearInterval(autoSlideTimer)
        goToSlide(parseInt(dot.dataset.index || '0', 10))
        startAutoSlide()
      })
    })

    function startAutoSlide() {
      autoSlideTimer = setInterval(() => {
        const totalCards = track?.querySelectorAll('.testimonial-card').length || 5
        const max = isMobile() ? totalCards - 1 : totalCards - 3
        const next = currentSlide >= max ? 0 : currentSlide + 1
        goToSlide(next)
      }, 4000)
    }
    startAutoSlide()

    // Touch swipe for testimonials
    let touchStartX = 0
    if (track) {
      track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX }, { passive: true })
      track.addEventListener('touchend', e => {
        const diff = touchStartX - e.changedTouches[0].clientX
        if (Math.abs(diff) > 50) {
          clearInterval(autoSlideTimer)
          const totalCards = track.querySelectorAll('.testimonial-card').length
          const max = isMobile() ? totalCards - 1 : totalCards - 3
          if (diff > 0) goToSlide(Math.min(currentSlide + 1, max))
          else goToSlide(Math.max(currentSlide - 1, 0))
          startAutoSlide()
        }
      })
    }

    // ─── Contact Form (EmailJS) ────────────────────
    const form = document.getElementById('contactForm') as HTMLFormElement | null
    const successMsg = document.getElementById('contactSuccess')

    // ── EmailJS credentials ──────────────────────────────────────────────────
    // Replace these three values with your own from https://www.emailjs.com
    const EMAILJS_SERVICE_ID  = 'service_y4p2kkf'
    const EMAILJS_TEMPLATE_ID = 'template_ix2mcfu'
    const EMAILJS_PUBLIC_KEY  = 'mCdxYzSRVnLbT17KB'
    // ────────────────────────────────────────────────────────────────────────

    if (form) {
      form.addEventListener('submit', async e => {
        e.preventDefault()
        const btn = document.getElementById('submitContactBtn') as HTMLButtonElement
        const btnTextEl = btn.querySelector<HTMLElement>('.btn-text')

        // Gather field values
        const name    = (document.getElementById('inputName')    as HTMLInputElement).value.trim()
        const email   = (document.getElementById('inputEmail')   as HTMLInputElement).value.trim()
        const project = (document.getElementById('inputProject') as HTMLSelectElement).value
        const message = (document.getElementById('inputMessage') as HTMLTextAreaElement).value.trim()

        if (!name || !email || !project || !message) {
          if (btnTextEl) btnTextEl.textContent = 'Fill all fields ✕'
          setTimeout(() => { if (btnTextEl) btnTextEl.textContent = 'Send Message' }, 2000)
          return
        }

        btn.disabled = true
        if (btnTextEl) btnTextEl.textContent = 'Sending…'

        try {
          emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY })

          const result = await emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            { from_name: name, from_email: email, project_type: project, message }
          )
          console.log('EmailJS success:', result.status, result.text)

          // Re-query DOM after await to avoid stale React Strict Mode refs
          const liveForm = document.getElementById('contactForm') as HTMLFormElement | null
          const liveSuccess = document.getElementById('contactSuccess')
          if (liveForm) liveForm.style.display = 'none'
          if (liveSuccess) liveSuccess.classList.add('visible')

        } catch (err: unknown) {
          const ejsErr = err as { status?: number; text?: string }
          const errMsg = ejsErr?.text ?? (err instanceof Error ? err.message : JSON.stringify(err))
          console.error(`EmailJS failed [${ejsErr?.status ?? 'unknown'}]: ${errMsg}`)
          btn.disabled = false
          if (btnTextEl) btnTextEl.textContent = 'Failed — try again'
          setTimeout(() => { if (btnTextEl) btnTextEl.textContent = 'Send Message' }, 3000)
        }
      })
    }

    // ─── Ripple on buttons ───────────────────────
    document.querySelectorAll<HTMLElement>('.btn-primary, .btn-ghost, .plan-btn').forEach(btn => {
      btn.addEventListener('click', function (e: MouseEvent) {
        const ripple = document.createElement('span')
        const rect = this.getBoundingClientRect()
        ripple.style.cssText = `
          position:absolute;
          left:${e.clientX - rect.left}px;
          top:${e.clientY - rect.top}px;
          width:0; height:0;
          border-radius:50%;
          background:rgba(255,255,255,0.3);
          transform:translate(-50%,-50%);
          animation:rippleAnim 0.6s ease-out forwards;
          pointer-events:none;
        `
        this.style.position = 'relative'
        this.style.overflow = 'hidden'
        this.appendChild(ripple)
        ripple.addEventListener('animationend', () => ripple.remove())
      })
    })

    const rippleStyle = document.createElement('style')
    rippleStyle.textContent = `@keyframes rippleAnim { to { width:300px; height:300px; opacity:0; } }`
    document.head.appendChild(rippleStyle)

    // ─── Nav scroll effect ───────────────────────
    const mainNav = document.getElementById('mainNav')
    const onScroll = () => {
      if (!mainNav) return
      const pill = mainNav.querySelector<HTMLElement>('.nav-pill')
      if (!pill) return
      if (window.scrollY > 80) {
        pill.style.boxShadow = '0 12px 48px rgba(0,0,0,0.18)'
        pill.style.background = 'rgba(255,255,255,0.92)'
      } else {
        pill.style.boxShadow = '0 8px 32px rgba(0,0,0,0.12)'
        pill.style.background = 'rgba(255,255,255,0.85)'
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    // ─── Project cards magnetic hover ─────────────
    document.querySelectorAll<HTMLElement>('.project-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect()
        const x = e.clientX - rect.left - rect.width / 2
        const y = e.clientY - rect.top - rect.height / 2
        card.style.transform = `translateY(-8px) rotateX(${(-y / rect.height) * 4}deg) rotateY(${(x / rect.width) * 4}deg)`
      })
      card.addEventListener('mouseleave', () => { card.style.transform = '' })
    })

    // ─── Service item expand ─────────────────────
    document.querySelectorAll<HTMLElement>('.service-item').forEach(item => {
      const desc = item.querySelector<HTMLElement>('.service-desc')
      const tagsEl = item.querySelector<HTMLElement>('.service-tags')
      if (!desc || !tagsEl) return
      desc.style.maxHeight = '0'
      desc.style.overflow = 'hidden'
      desc.style.transition = 'max-height 0.4s cubic-bezier(0.16,1,0.3,1), opacity 0.4s'
      desc.style.opacity = '0'
      tagsEl.style.maxHeight = '0'
      tagsEl.style.overflow = 'hidden'
      tagsEl.style.transition = 'max-height 0.4s cubic-bezier(0.16,1,0.3,1), opacity 0.4s'
      tagsEl.style.opacity = '0'

      item.addEventListener('mouseenter', () => {
        desc.style.maxHeight = '200px'
        desc.style.opacity = '1'
        tagsEl.style.maxHeight = '100px'
        tagsEl.style.opacity = '1'
      })
      item.addEventListener('mouseleave', () => {
        desc.style.maxHeight = '0'
        desc.style.opacity = '0'
        tagsEl.style.maxHeight = '0'
        tagsEl.style.opacity = '0'
      })
    })

    // ─── Stagger reveal for grid items ───────────
    document.querySelectorAll<HTMLElement>('.stack-grid .stack-card, .projects-grid .project-card, .pricing-grid .pricing-card').forEach((el, i) => {
      // Cap delay at 0.2s so the last card never waits too long
      const delay = Math.min(i * 0.04, 0.2)
      el.style.setProperty('--delay', `${delay}s`)
      el.classList.add('reveal')
      revealObserver.observe(el)
    })

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mousemove', onParallax)
      document.removeEventListener('mousedown', onMouseDown)
      document.removeEventListener('mouseup', onMouseUp)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', onScroll)
      clearInterval(autoSlideTimer)
      navObserver.disconnect()
      revealObserver.disconnect()
      countObserver.disconnect()
    }
  }, [])

  return (
    <>
      {/* Custom Cursor */}
      <div className="cursor" id="cursor"></div>
      <div className="cursor-follower" id="cursorFollower"></div>

      {/* Navigation */}
      <nav className="nav" id="mainNav">
        <div className="nav-pill">
          <a href="#home" className="nav-link active" data-section="home">Home</a>
          <a href="#about" className="nav-link" data-section="about">About</a>
          <a href="#stack" className="nav-link" data-section="stack">Stack</a>
          <a href="#services" className="nav-link" data-section="services">Services</a>
          <a href="#projects" className="nav-link" data-section="projects">Projects</a>
          <a href="#contact" className="nav-link" data-section="contact">Contact</a>
        </div>
      </nav>

      {/* ========== HOME SECTION ========== */}
      <section id="home" className="section hero-section">
        <div className="hero-bg-text" aria-hidden="true">Abdul Rehman</div>

        {/* Floating 3D shapes */}
        <div className="floating-shapes" id="floatingShapes">
          <div className="shape shape-cube shape-1" id="shape1">
            <div className="cube">
              <div className="face front"></div>
              <div className="face back"></div>
              <div className="face left"></div>
              <div className="face right"></div>
              <div className="face top"></div>
              <div className="face bottom"></div>
            </div>
          </div>
          <div className="shape shape-sphere shape-2" id="shape2"></div>
          <div className="shape shape-torus shape-3" id="shape3">
            <div className="torus-inner"></div>
          </div>
          <div className="shape shape-pyramid shape-4" id="shape4">
            <div className="pyramid-inner"></div>
          </div>
          <div className="shape shape-cube shape-5" id="shape5">
            <div className="cube cube-sm">
              <div className="face front"></div>
              <div className="face back"></div>
              <div className="face left"></div>
              <div className="face right"></div>
              <div className="face top"></div>
              <div className="face bottom"></div>
            </div>
          </div>
          <div className="shape shape-gem shape-6" id="shape6">
            <div className="gem-inner"></div>
          </div>
        </div>

        {/* Floating skill tags */}
        <div className="skill-tag tag-1" id="tag1">✦ UX/UI Design</div>
        <div className="skill-tag tag-2" id="tag2">⬡ Motion Design</div>
        <div className="skill-tag tag-3" id="tag3">◈ Web Dev</div>
        <div className="skill-tag tag-4" id="tag4">✺ Ai Engineer</div>

        {/* Hero card */}
        <div className="hero-card-wrap">
          <div className="hero-card" id="heroCard">
            <div className="hero-card-glow"></div>
            <div className="hero-avatar">
              <div className="avatar-img">
                <img src="/assets/mypic.png" alt="Abdul Rehman" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
            </div>
            <div className="hero-card-info">
              <h2 className="hero-name">Abdul Rehman</h2>
              <p className="hero-title">Creative Developer & Designer</p>
              <div className="hero-status">
                <span className="status-dot"></span>
                Available for work
              </div>
            </div>
          </div>
        </div>

        {/* Hero CTA */}
        <div className="hero-cta">
          <a href="#projects" className="btn-primary" id="heroCtaBtn">View My Work</a>
          <a href="#contact" className="btn-ghost">Let&#39;s Talk →</a>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-indicator">
          <div className="scroll-line"></div>
          <span>Scroll</span>
        </div>
      </section>

      {/* ========== ABOUT SECTION ========== */}
      <section id="about" className="section about-section">
        <div className="container">
          <div className="about-label reveal">About Me</div>
          <h2 className="about-heading reveal">
            I craft digital experiences that feel<br />
            <em>alive, intuitive & beautiful.</em>
          </h2>
          <div className="about-grid">
            <div className="about-bio reveal">
              <p>Greetings! I&#39;m Abdul Rehman, and I navigate the exciting world of <em>web development</em>, where every
                line of code serves a purpose. Combining a strong understanding of modern technologies with a passion for building
                scalable and <em>high-performing applications</em>,</p>
              <p>I transform ideas into functional, user-friendly digital
                experiences. I approach each project with a drive to create solutions that are not only efficient but truly
                impactful.</p>
              <p>My journey in technology began with a strong academic foundation, earning a <em>Bachelor&#39;s degree</em> in
                <em>Software Engineering</em>. Throughout my career, I have worked as a <em>Web Developer</em> and <em>UI/UX
                  Designer</em>, where I developed a deep understanding of building functional, user-centered digital experiences.
              </p>
              <p>Over time, my passion for innovation led me to expand into the field of Artificial Intelligence, where I now focus on creating
                intelligent, data-driven solutions. This diverse background allows me to blend technical development, design
                thinking, and <em>AI capabilities</em> to deliver modern, impactful digital products.</p>
              <p>I continuously expand my expertise to stay aligned with emerging technologies and deliver high-quality,
                future-ready digital products.</p>

              <div className="about-stats">
                <div className="stat reveal-left">
                  <span className="stat-num" data-count="120">0</span>
                  <span className="stat-label">Projects</span>
                </div>
                <div className="stat reveal-left" style={{ '--delay': '0.1s' } as React.CSSProperties}>
                  <span className="stat-num" data-count="4">0</span>
                  <span className="stat-label">Years Exp</span>
                </div>
                <div className="stat reveal-left" style={{ '--delay': '0.2s' } as React.CSSProperties}>
                  <span className="stat-num" data-count="98">0</span>
                  <span className="stat-label">% Happy Clients</span>
                </div>
              </div>
            </div>

            <div className="about-image-wrap reveal">
              <div className="about-image-card">
                <div className="about-img-placeholder" dangerouslySetInnerHTML={{
                  __html: `
                  <img src="../assets/More.png" alt="Me" />
                ` }} />
                <div className="about-card-badge">Open to opportunities 🚀</div>
              </div>
            </div>
          </div>

          {/* Testimonials */}
          <div className="testimonials-wrap">
            <div className="section-label reveal">Kind Words</div>
            <div className="testimonials-slider" id="testimonialsSlider">
              <div className="testimonial-track" id="testimonialTrack">
                <div className="testimonial-card">
                  <div className="t-avatar" style={{ background: 'linear-gradient(135deg,#ff9a9e,#fad0c4)' }}>S</div>
                  <p className="t-text">&#34;Abdul Rehman transformed our brand completely. The attention to detail and the design intuition is truly world-class.&#34;</p>
                  <div className="t-author">
                    <strong>Sarah Mitchell</strong>
                    <span>CEO, Luminary Labs</span>
                  </div>
                </div>
                <div className="testimonial-card">
                  <div className="t-avatar" style={{ background: 'linear-gradient(135deg,#a1c4fd,#c2e9fb)' }}>J</div>
                  <p className="t-text">&#34;Best design experience we&#39;ve had. Abdul Rehman delivered on time, on budget, and way above expectations.&#34;</p>
                  <div className="t-author">
                    <strong>James Park</strong>
                    <span>Product Lead, NovaTech</span>
                  </div>
                </div>
                <div className="testimonial-card">
                  <div className="t-avatar" style={{ background: 'linear-gradient(135deg,#96fbc4,#f9f586)' }}>M</div>
                  <p className="t-text">&#34;Our conversion rate jumped 40% after the redesign. Abdul Rehman doesn&#39;t just design — they think strategically.&#34;</p>
                  <div className="t-author">
                    <strong>Maya Johnson</strong>
                    <span>CMO, Pixel Studio</span>
                  </div>
                </div>
                <div className="testimonial-card">
                  <div className="t-avatar" style={{ background: 'linear-gradient(135deg,#f093fb,#f5576c)' }}>R</div>
                  <p className="t-text">&#34;The animations and interactions Abdul Rehman created are absolutely phenomenal. Our users love the experience.&#34;</p>
                  <div className="t-author">
                    <strong>Ryan Costa</strong>
                    <span>Founder, Driftwood Apps</span>
                  </div>
                </div>
                <div className="testimonial-card">
                  <div className="t-avatar" style={{ background: 'linear-gradient(135deg,#4facfe,#00f2fe)' }}>L</div>
                  <p className="t-text">&#34;Working with Abdul Rehman was seamless. The design system they built scales beautifully across our entire product.&#34;</p>
                  <div className="t-author">
                    <strong>Lisa Huang</strong>
                    <span>Design Director, Bloom AI</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="testimonial-dots" id="testimonialDots">
              <button className="t-dot active" data-index="0"></button>
              <button className="t-dot" data-index="1"></button>
              <button className="t-dot" data-index="2"></button>
              <button className="t-dot" data-index="3"></button>
              <button className="t-dot" data-index="4"></button>
            </div>
          </div>
        </div>
      </section>

      {/* ========== STACK SECTION ========== */}
      <section id="stack" className="section stack-section">
        <div className="container">
          <div className="section-label reveal">My Stack</div>
          <h2 className="section-heading reveal">Tools I master<br /><em>every day</em></h2>
          <p className="section-sub reveal">Tap any card to flip and learn more →</p>

          <div className="stack-grid" id="stackGrid">

            {/* ── DESIGN ── */}
            <div className="stack-card" id="stackFigma" data-cat="design">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#ff7262,#a259ff)' }}>
                    <svg viewBox="0 0 38 57" fill="none" width="32" height="32">
                      <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0Z" fill="#1ABCFE" />
                      <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 0 1-19 0Z" fill="#0ACF83" />
                      <path d="M19 0v19h9.5a9.5 9.5 0 0 0 0-19H19Z" fill="#FF7262" />
                      <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E" />
                      <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#FF7262" />
                    </svg>
                  </div>
                  <h3>Figma</h3><span className="stack-level">Expert</span>
                </div>
                <div className="stack-card-back">
                  <h3>Figma</h3>
                  <p>Design systems, prototyping, auto-layout, variables, and advanced component libraries.</p>
                  <div className="stack-tags"><span>Components</span><span>Prototypes</span><span>Variables</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackFramer" data-cat="design">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#0099ff,#003cff)' }}>
                    <svg viewBox="0 0 14 21" fill="none" width="32" height="32">
                      <path d="M0 0h14v7H7L0 0Zm0 7h7l7 7H7v7l-7-7V7Z" fill="white" />
                    </svg>
                  </div>
                  <h3>Framer</h3><span className="stack-level">Expert</span>
                </div>
                <div className="stack-card-back">
                  <h3>Framer</h3>
                  <p>Building production websites with scroll animations, CMS integrations, and custom code.</p>
                  <div className="stack-tags"><span>Motion</span><span>CMS</span><span>Deploy</span></div>
                </div>
              </div>
            </div>

            {/* ── FRONTEND ── */}
            <div className="stack-card" id="stackReact" data-cat="frontend">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#23272f,#3d4451)' }}>
                    <svg viewBox="-11.5 -10.23 23 20.46" fill="none" width="36" height="36">
                      <circle cx="0" cy="0" r="2.05" fill="#61dafb" />
                      <g stroke="#61dafb" strokeWidth="1" fill="none">
                        <ellipse rx="11" ry="4.2" />
                        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
                      </g>
                    </svg>
                  </div>
                  <h3>React</h3><span className="stack-level">Advanced</span>
                </div>
                <div className="stack-card-back">
                  <h3>React</h3>
                  <p>Building component-driven UIs with hooks, context, and modern state management patterns.</p>
                  <div className="stack-tags"><span>Hooks</span><span>Context</span><span>Next.js</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackWebflow" data-cat="design">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#146ef5,#0042cc)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="30" fontSize="20" fontWeight="700" fill="white" fontFamily="sans-serif">Wf</text></svg>
                  </div>
                  <h3>Webflow</h3><span className="stack-level">Advanced</span>
                </div>
                <div className="stack-card-back">
                  <h3>Webflow</h3>
                  <p>No-code web development, CMS design, interactions, and e-commerce builds.</p>
                  <div className="stack-tags"><span>CMS</span><span>Interactions</span><span>E-com</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackNextjs" data-cat="frontend">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#000000,#333333)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="1" y="30" fontSize="17" fontWeight="800" fill="white" fontFamily="sans-serif">Next</text></svg>
                  </div>
                  <h3>Next.js</h3><span className="stack-level">Advanced</span>
                </div>
                <div className="stack-card-back">
                  <h3>Next.js</h3>
                  <p>SSR, SSG, API routes, App Router, and full-stack React applications with optimal performance.</p>
                  <div className="stack-tags"><span>SSR</span><span>App Router</span><span>API Routes</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackVuejs" data-cat="frontend">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#41b883,#34495e)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="6" y="30" fontSize="22" fontWeight="800" fill="white" fontFamily="sans-serif">V</text></svg>
                  </div>
                  <h3>Vue.js</h3><span className="stack-level">Advanced</span>
                </div>
                <div className="stack-card-back">
                  <h3>Vue.js</h3>
                  <p>Reactive component-driven UIs with Vue 3 Composition API, Pinia, and Vue Router.</p>
                  <div className="stack-tags"><span>Vue 3</span><span>Pinia</span><span>Composition API</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackAngular" data-cat="frontend">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#dd0031,#c3002f)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="5" y="30" fontSize="20" fontWeight="800" fill="white" fontFamily="sans-serif">Ng</text></svg>
                  </div>
                  <h3>Angular</h3><span className="stack-level">Intermediate</span>
                </div>
                <div className="stack-card-back">
                  <h3>Angular</h3>
                  <p>Enterprise-scale SPA development with TypeScript, RxJS, NgRx state management, and Angular CLI.</p>
                  <div className="stack-tags"><span>TypeScript</span><span>RxJS</span><span>NgRx</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackRedux" data-cat="frontend">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#764abc,#5b3894)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="30" fontSize="16" fontWeight="800" fill="white" fontFamily="sans-serif">Redux</text></svg>
                  </div>
                  <h3>Redux</h3><span className="stack-level">Advanced</span>
                </div>
                <div className="stack-card-back">
                  <h3>Redux</h3>
                  <p>Predictable state management with Redux Toolkit, RTK Query, and middleware patterns.</p>
                  <div className="stack-tags"><span>RTK</span><span>RTK Query</span><span>Middleware</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackD3js" data-cat="frontend">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#f68b1e,#c05000)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="30" fontSize="20" fontWeight="800" fill="white" fontFamily="sans-serif">D3</text></svg>
                  </div>
                  <h3>D3.js</h3><span className="stack-level">Intermediate</span>
                </div>
                <div className="stack-card-back">
                  <h3>D3.js</h3>
                  <p>Data-driven documents, interactive charts, SVG visualizations, and complex data storytelling.</p>
                  <div className="stack-tags"><span>SVG</span><span>Charts</span><span>Data Viz</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackAfterEffects" data-cat="design">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#00005b,#9999ff)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="6" y="30" fontSize="24" fontWeight="700" fill="#9999ff" fontFamily="serif">Ae</text></svg>
                  </div>
                  <h3>After Effects</h3><span className="stack-level">Advanced</span>
                </div>
                <div className="stack-card-back">
                  <h3>After Effects</h3>
                  <p>Motion graphics, Lottie animations, video compositing, and micro-interaction design.</p>
                  <div className="stack-tags"><span>Motion</span><span>Lottie</span><span>VFX</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackThreeJS" data-cat="frontend">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#1a1a1a,#444)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="4" y="30" fontSize="22" fontWeight="700" fill="white" fontFamily="sans-serif">3js</text></svg>
                  </div>
                  <h3>Three.js</h3><span className="stack-level">Intermediate</span>
                </div>
                <div className="stack-card-back">
                  <h3>Three.js</h3>
                  <p>3D scenes, WebGL shaders, particle systems, and immersive web experiences.</p>
                  <div className="stack-tags"><span>WebGL</span><span>3D</span><span>Shaders</span></div>
                </div>
              </div>
            </div>

            {/* ── BACKEND ── */}
            <div className="stack-card" id="stackNodejs" data-cat="backend">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#339933,#1e5c1e)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="30" fontSize="16" fontWeight="800" fill="white" fontFamily="sans-serif">Node</text></svg>
                  </div>
                  <h3>Node.js</h3><span className="stack-level">Advanced</span>
                </div>
                <div className="stack-card-back">
                  <h3>Node.js</h3>
                  <p>Server-side JavaScript, REST APIs, real-time apps with WebSockets, and microservices architecture.</p>
                  <div className="stack-tags"><span>Express</span><span>REST API</span><span>WebSockets</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackNestjs" data-cat="backend">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#e0234e,#8b0023)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="30" fontSize="14" fontWeight="800" fill="white" fontFamily="sans-serif">Nest</text></svg>
                  </div>
                  <h3>NestJS</h3><span className="stack-level">Advanced</span>
                </div>
                <div className="stack-card-back">
                  <h3>NestJS</h3>
                  <p>Scalable Node.js backend framework with TypeScript, decorators, modules, and dependency injection.</p>
                  <div className="stack-tags"><span>TypeScript</span><span>DI</span><span>Modules</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackLaravel" data-cat="backend">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#ff2d20,#8b1510)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="30" fontSize="14" fontWeight="800" fill="white" fontFamily="sans-serif">Lara</text></svg>
                  </div>
                  <h3>Laravel</h3><span className="stack-level">Advanced</span>
                </div>
                <div className="stack-card-back">
                  <h3>Laravel</h3>
                  <p>Elegant PHP framework for web apps with Eloquent ORM, Blade templates, queues, and Sanctum auth.</p>
                  <div className="stack-tags"><span>Eloquent</span><span>Queues</span><span>Sanctum</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackDjango" data-cat="backend">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#092e20,#44b78b)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="30" fontSize="13" fontWeight="800" fill="#44b78b" fontFamily="sans-serif">Django</text></svg>
                  </div>
                  <h3>Django</h3><span className="stack-level">Advanced</span>
                </div>
                <div className="stack-card-back">
                  <h3>Django</h3>
                  <p>High-level Python web framework for rapid development with built-in admin, ORM, and security.</p>
                  <div className="stack-tags"><span>Python</span><span>ORM</span><span>REST Framework</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackFlask" data-cat="backend">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#000000,#444444)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="30" fontSize="14" fontWeight="800" fill="white" fontFamily="sans-serif">Flask</text></svg>
                  </div>
                  <h3>Flask</h3><span className="stack-level">Advanced</span>
                </div>
                <div className="stack-card-back">
                  <h3>Flask</h3>
                  <p>Lightweight Python microframework for building APIs, microservices, and ML model deployment endpoints.</p>
                  <div className="stack-tags"><span>Python</span><span>Microservices</span><span>ML APIs</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackWordpress" data-cat="backend">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#21759b,#0d4f6e)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="4" y="30" fontSize="18" fontWeight="800" fill="white" fontFamily="sans-serif">WP</text></svg>
                  </div>
                  <h3>WordPress</h3><span className="stack-level">Expert</span>
                </div>
                <div className="stack-card-back">
                  <h3>WordPress</h3>
                  <p>Custom theme & plugin development, Headless WP with REST API, WooCommerce, and ACF integration.</p>
                  <div className="stack-tags"><span>Headless</span><span>WooCommerce</span><span>ACF</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackOdoo" data-cat="backend">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#714B67,#a86ca2)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="30" fontSize="16" fontWeight="800" fill="white" fontFamily="sans-serif">Odoo</text></svg>
                  </div>
                  <h3>Odoo</h3><span className="stack-level">Intermediate</span>
                </div>
                <div className="stack-card-back">
                  <h3>Odoo</h3>
                  <p>ERP module development, custom models, views, and business automation with Odoo 16/17.</p>
                  <div className="stack-tags"><span>ERP</span><span>Modules</span><span>OWL</span></div>
                </div>
              </div>
            </div>

            {/* ── AI & SPECIALTY ── */}
            <div className="stack-card" id="stackAIDev" data-cat="ai">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#7c3aed,#4c1d95)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="5" y="30" fontSize="18" fontWeight="800" fill="white" fontFamily="sans-serif">AI</text></svg>
                  </div>
                  <h3>AI Development</h3><span className="stack-level">Advanced</span>
                </div>
                <div className="stack-card-back">
                  <h3>AI Development</h3>
                  <p>Building intelligent applications with LLMs, fine-tuning models, and integrating AI into products.</p>
                  <div className="stack-tags"><span>LLMs</span><span>Fine-tuning</span><span>Agents</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackAIIntegration" data-cat="ai">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#0ea5e9,#075985)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="25" fontSize="11" fontWeight="800" fill="white" fontFamily="sans-serif">AI</text><text x="2" y="36" fontSize="10" fontWeight="700" fill="rgba(255,255,255,0.7)" fontFamily="sans-serif">Model</text></svg>
                  </div>
                  <h3>AI Model Integration</h3><span className="stack-level">Advanced</span>
                </div>
                <div className="stack-card-back">
                  <h3>AI Model Integration</h3>
                  <p>Integrating OpenAI, Gemini, Claude, Hugging Face, and custom ML models into production apps.</p>
                  <div className="stack-tags"><span>OpenAI</span><span>Gemini</span><span>Hugging Face</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackChatbot" data-cat="ai">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#06b6d4,#0e7490)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="30" fontSize="11" fontWeight="800" fill="white" fontFamily="sans-serif">Chat</text></svg>
                  </div>
                  <h3>Chatbot</h3><span className="stack-level">Advanced</span>
                </div>
                <div className="stack-card-back">
                  <h3>Chatbot Development</h3>
                  <p>Conversational AI chatbots using LangChain, RAG pipelines, custom NLP, and multi-turn dialogue.</p>
                  <div className="stack-tags"><span>LangChain</span><span>RAG</span><span>NLP</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackPandas" data-cat="ai">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#150458,#e70488)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="30" fontSize="12" fontWeight="800" fill="white" fontFamily="sans-serif">Pandas</text></svg>
                  </div>
                  <h3>pandas</h3><span className="stack-level">Advanced</span>
                </div>
                <div className="stack-card-back">
                  <h3>pandas</h3>
                  <p>Data manipulation, analysis, cleaning, and transformation for AI/ML pipelines and reporting.</p>
                  <div className="stack-tags"><span>DataFrames</span><span>Analysis</span><span>ML Pipelines</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackAPIdev" data-cat="ai">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#059669,#065f46)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="30" fontSize="14" fontWeight="800" fill="white" fontFamily="sans-serif">API</text></svg>
                  </div>
                  <h3>API Development</h3><span className="stack-level">Expert</span>
                </div>
                <div className="stack-card-back">
                  <h3>API Development</h3>
                  <p>Designing and building RESTful & GraphQL APIs with authentication, rate limiting, and documentation.</p>
                  <div className="stack-tags"><span>REST</span><span>GraphQL</span><span>OpenAPI</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackPayment" data-cat="ai">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#635bff,#3d35b8)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="25" fontSize="11" fontWeight="800" fill="white" fontFamily="sans-serif">Pay</text><text x="2" y="36" fontSize="10" fontWeight="700" fill="rgba(255,255,255,0.7)" fontFamily="sans-serif">Gateway</text></svg>
                  </div>
                  <h3>Payment Gateway</h3><span className="stack-level">Advanced</span>
                </div>
                <div className="stack-card-back">
                  <h3>Payment Gateway Integration</h3>
                  <p>Stripe, PayPal, Razorpay, and custom payment gateway integration with webhooks and subscriptions.</p>
                  <div className="stack-tags"><span>Stripe</span><span>PayPal</span><span>Webhooks</span></div>
                </div>
              </div>
            </div>

            {/* ── DEVOPS & TOOLS ── */}
            <div className="stack-card" id="stackGithub" data-cat="devops">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#24292e,#444d56)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="30" fontSize="11" fontWeight="800" fill="white" fontFamily="sans-serif">GitHub</text></svg>
                  </div>
                  <h3>GitHub</h3><span className="stack-level">Expert</span>
                </div>
                <div className="stack-card-back">
                  <h3>GitHub</h3>
                  <p>Version control, GitHub Actions CI/CD, code reviews, GitHub Projects, and open-source collaboration.</p>
                  <div className="stack-tags"><span>Actions</span><span>CI/CD</span><span>Code Review</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackDocker" data-cat="devops">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#2496ed,#1a5fa8)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="30" fontSize="12" fontWeight="800" fill="white" fontFamily="sans-serif">Docker</text></svg>
                  </div>
                  <h3>Docker</h3><span className="stack-level">Advanced</span>
                </div>
                <div className="stack-card-back">
                  <h3>Docker</h3>
                  <p>Containerization, Docker Compose, multi-stage builds, and container orchestration workflows.</p>
                  <div className="stack-tags"><span>Containers</span><span>Compose</span><span>Registry</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackVercel" data-cat="devops">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#000000,#333333)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32">
                      <polygon points="20,5 38,35 2,35" fill="white" />
                    </svg>
                  </div>
                  <h3>Vercel</h3><span className="stack-level">Expert</span>
                </div>
                <div className="stack-card-back">
                  <h3>Vercel</h3>
                  <p>Serverless deployments, Edge Functions, Preview Deployments, and performance analytics.</p>
                  <div className="stack-tags"><span>Edge Functions</span><span>Deploy</span><span>Analytics</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackDevOps" data-cat="devops">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#ff6b35,#c0392b)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="25" fontSize="11" fontWeight="800" fill="white" fontFamily="sans-serif">Dev</text><text x="2" y="36" fontSize="11" fontWeight="800" fill="white" fontFamily="sans-serif">Ops</text></svg>
                  </div>
                  <h3>DevOps</h3><span className="stack-level">Intermediate</span>
                </div>
                <div className="stack-card-back">
                  <h3>DevOps</h3>
                  <p>CI/CD pipelines, infrastructure as code, monitoring, logging, and deployment automation.</p>
                  <div className="stack-tags"><span>CI/CD</span><span>IaC</span><span>Monitoring</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackAzureDevOps" data-cat="devops">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#0078d4,#004578)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="25" fontSize="11" fontWeight="800" fill="white" fontFamily="sans-serif">Azure</text><text x="2" y="36" fontSize="10" fontWeight="700" fill="rgba(255,255,255,0.8)" fontFamily="sans-serif">DevOps</text></svg>
                  </div>
                  <h3>Azure DevOps</h3><span className="stack-level">Intermediate</span>
                </div>
                <div className="stack-card-back">
                  <h3>Azure DevOps</h3>
                  <p>Boards, Repos, Pipelines, Test Plans, and Artifacts for enterprise-grade DevOps workflows.</p>
                  <div className="stack-tags"><span>Pipelines</span><span>Boards</span><span>Repos</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackJUnit" data-cat="devops">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#c74634,#8b2500)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="30" fontSize="14" fontWeight="800" fill="white" fontFamily="sans-serif">JUnit</text></svg>
                  </div>
                  <h3>JUnit</h3><span className="stack-level">Intermediate</span>
                </div>
                <div className="stack-card-back">
                  <h3>JUnit</h3>
                  <p>Unit testing and test-driven development for Java applications with assertions and mocking.</p>
                  <div className="stack-tags"><span>Unit Tests</span><span>TDD</span><span>Mocking</span></div>
                </div>
              </div>
            </div>

            {/* ── DATABASES ── */}
            <div className="stack-card" id="stackSQL" data-cat="database">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#336791,#1a4060)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="4" y="30" fontSize="18" fontWeight="800" fill="white" fontFamily="sans-serif">SQL</text></svg>
                  </div>
                  <h3>SQL</h3><span className="stack-level">Expert</span>
                </div>
                <div className="stack-card-back">
                  <h3>SQL</h3>
                  <p>Complex queries, joins, indexes, stored procedures, triggers, and query optimization techniques.</p>
                  <div className="stack-tags"><span>Queries</span><span>Indexing</span><span>Optimization</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackGraphQL" data-cat="database">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#e10098,#8b005e)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="30" fontSize="12" fontWeight="800" fill="white" fontFamily="sans-serif">GQL</text></svg>
                  </div>
                  <h3>GraphQL</h3><span className="stack-level">Advanced</span>
                </div>
                <div className="stack-card-back">
                  <h3>GraphQL</h3>
                  <p>Schema design, resolvers, subscriptions, Apollo Server/Client, and federated graph architectures.</p>
                  <div className="stack-tags"><span>Apollo</span><span>Schema</span><span>Subscriptions</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackPostgres" data-cat="database">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#336791,#1a3f5c)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="25" fontSize="11" fontWeight="800" fill="white" fontFamily="sans-serif">Post</text><text x="2" y="36" fontSize="10" fontWeight="700" fill="rgba(255,255,255,0.8)" fontFamily="sans-serif">greSQL</text></svg>
                  </div>
                  <h3>PostgreSQL</h3><span className="stack-level">Advanced</span>
                </div>
                <div className="stack-card-back">
                  <h3>PostgreSQL</h3>
                  <p>Advanced relational database with JSON support, full-text search, partitioning, and extensions.</p>
                  <div className="stack-tags"><span>JSONB</span><span>Full-text</span><span>Extensions</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackMongoDB" data-cat="database">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#47a248,#1e5c1e)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="30" fontSize="11" fontWeight="800" fill="white" fontFamily="sans-serif">Mongo</text></svg>
                  </div>
                  <h3>MongoDB</h3><span className="stack-level">Advanced</span>
                </div>
                <div className="stack-card-back">
                  <h3>MongoDB</h3>
                  <p>Document-oriented NoSQL database with aggregation pipelines, Atlas Search, and Mongoose ODM.</p>
                  <div className="stack-tags"><span>Atlas</span><span>Aggregation</span><span>Mongoose</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackMySQL" data-cat="database">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#4479a1,#1a3a5c)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="30" fontSize="12" fontWeight="800" fill="white" fontFamily="sans-serif">MySQL</text></svg>
                  </div>
                  <h3>MySQL</h3><span className="stack-level">Expert</span>
                </div>
                <div className="stack-card-back">
                  <h3>MySQL</h3>
                  <p>Relational database design, query optimization, replication, transactions, and performance tuning.</p>
                  <div className="stack-tags"><span>Transactions</span><span>Replication</span><span>Tuning</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackMariaDB" data-cat="database">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#c0765a,#7a3e28)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="25" fontSize="11" fontWeight="800" fill="white" fontFamily="sans-serif">Maria</text><text x="2" y="36" fontSize="11" fontWeight="800" fill="white" fontFamily="sans-serif">DB</text></svg>
                  </div>
                  <h3>MariaDB</h3><span className="stack-level">Advanced</span>
                </div>
                <div className="stack-card-back">
                  <h3>MariaDB</h3>
                  <p>High-performance MySQL-compatible database with Galera Cluster, ColumnStore, and Spider engine.</p>
                  <div className="stack-tags"><span>Galera</span><span>ColumnStore</span><span>MySQL compat</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackFirebase" data-cat="database">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#ffca28,#f57f17)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="30" fontSize="11" fontWeight="800" fill="#1a1a1a" fontFamily="sans-serif">Firebase</text></svg>
                  </div>
                  <h3>Firebase</h3><span className="stack-level">Advanced</span>
                </div>
                <div className="stack-card-back">
                  <h3>Firebase Database</h3>
                  <p>Firestore, Realtime Database, Authentication, Cloud Functions, and Firebase Hosting.</p>
                  <div className="stack-tags"><span>Firestore</span><span>Auth</span><span>Functions</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackOracleDB" data-cat="database">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#c74634,#8a1b0b)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="30" fontSize="12" fontWeight="800" fill="white" fontFamily="sans-serif">Oracle</text></svg>
                  </div>
                  <h3>Oracle DB</h3><span className="stack-level">Intermediate</span>
                </div>
                <div className="stack-card-back">
                  <h3>Oracle Database</h3>
                  <p>Enterprise relational database with PL/SQL, partitioning, RAC, and advanced security features.</p>
                  <div className="stack-tags"><span>PL/SQL</span><span>RAC</span><span>Enterprise</span></div>
                </div>
              </div>
            </div>

            <div className="stack-card" id="stackOracleNoSQL" data-cat="database">
              <div className="stack-card-inner">
                <div className="stack-card-front">
                  <div className="stack-icon" style={{ background: 'linear-gradient(135deg,#e05d27,#8a2800)' }}>
                    <svg viewBox="0 0 40 40" fill="none" width="32" height="32"><text x="2" y="25" fontSize="11" fontWeight="800" fill="white" fontFamily="sans-serif">Oracle</text><text x="2" y="36" fontSize="10" fontWeight="700" fill="rgba(255,255,255,0.8)" fontFamily="sans-serif">NoSQL</text></svg>
                  </div>
                  <h3>Oracle NoSQL</h3><span className="stack-level">Intermediate</span>
                </div>
                <div className="stack-card-back">
                  <h3>Oracle NoSQL Database</h3>
                  <p>Distributed key-value store for high-throughput, low-latency workloads at cloud scale.</p>
                  <div className="stack-tags"><span>Key-Value</span><span>Distributed</span><span>Cloud</span></div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========== SERVICES SECTION ========== */}
      <section id="services" className="section services-section">
        <div className="container">
          <div className="section-label reveal">Services</div>
          <h2 className="section-heading reveal">What I offer</h2>

          <div className="services-list">
            <div className="service-item reveal" id="service1">
              <div className="service-num">01</div>
              <div className="service-content">
                <h3 className="service-title">UX/UI Design</h3>
                <p className="service-desc">User research, wireframing, prototyping, and pixel-perfect UI design for web and mobile applications that convert visitors into loyal users.</p>
                <div className="service-tags"><span>Wireframing</span><span>Prototyping</span><span>Design Systems</span><span>User Research</span></div>
              </div>
              <div className="service-arrow">→</div>
            </div>

            <div className="service-item reveal" id="service2">
              <div className="service-num">02</div>
              <div className="service-content">
                <h3 className="service-title">Web Development</h3>
                <p className="service-desc">Building fast, responsive, and accessible websites using modern frameworks. From landing pages to full-scale web applications with smooth animations.</p>
                <div className="service-tags"><span>React</span><span>Next.js</span><span>GSAP</span><span>Three.js</span></div>
              </div>
              <div className="service-arrow">→</div>
            </div>

            <div className="service-item reveal" id="service3">
              <div className="service-num">03</div>
              <div className="service-content">
                <h3 className="service-title">AI Automation</h3>
                <p className="service-desc">Intelligent automation solutions using AI to streamline workflows, reduce manual tasks, and improve efficiency. From chatbots and data processing to smart integrations and predictive systems, I build scalable solutions that optimize business operations.</p>
                <div className="service-tags"><span>Automation</span><span>Ai Solution</span><span>Chatbots</span><span>Data Processing</span></div>
              </div>
              <div className="service-arrow">→</div>
            </div>

            <div className="service-item reveal" id="service4">
              <div className="service-num">04</div>
              <div className="service-content">
                <h3 className="service-title">Motion Design & Framer Sites</h3>
                <p className="service-desc">Bringing interfaces to life with purposeful animations, micro-interactions, scroll-triggered effects, and Lottie animations that enhance user engagement.
                  Custom Framer website design and development with CMS integration, powerful interactions, SEO optimization, and pixel-perfect responsiveness.</p>
                <div className="service-tags"><span>Framer</span><span>CMS</span><span>SEO</span><span>Responsive</span></div>
              </div>
              <div className="service-arrow">→</div>
            </div>

            <div className="service-item reveal" id="service5">
              <div className="service-num">05</div>
              <div className="service-content">
                <h3 className="service-title">SaaS & CRM Development</h3>
                <p className="service-desc">Developing complete SaaS platforms, dashboards, and CRM systems tailored to business needs. I create scalable solutions that help manage data, users, and operations efficiently.</p>
                <div className="service-tags"><span>SaaS</span><span>CRM</span><span>Dashboard</span><span>Data Management</span></div>
              </div>
              <div className="service-arrow">→</div>
            </div>

            <div className="service-item reveal" id="service6">
              <div className="service-num">06</div>
              <div className="service-content">
                <h3 className="service-title">API Integration & Backend Systems</h3>
                <p className="service-desc">Designing and integrating secure APIs and backend systems to connect applications seamlessly. From third-party integrations to custom backend architectures, I ensure reliable and efficient data flow.</p>
                <div className="service-tags"><span>Api</span><span>Backend</span><span>Integration</span><span>System</span></div>
              </div>
              <div className="service-arrow">→</div>
            </div>
          </div>

          {/* Pricing */}
          <div className="pricing-wrap">
            <div className="section-label reveal">Plans</div>
            <h3 className="pricing-heading reveal">Simple, transparent pricing</h3>
            <div className="pricing-grid">
              <div className="pricing-card reveal" id="planEssential">
                <div className="plan-name">Essential</div>
                <div className="plan-price"><span className="price-currency">$</span>2,500</div>
                <div className="plan-period">per project</div>
                <ul className="plan-features">
                  <li>✓ Up to 5 pages</li><li>✓ UI/UX Design</li><li>✓ Responsive Development</li>
                  <li>✓ 2 revision rounds</li><li>✓ Basic animations</li><li>✗ Brand identity</li><li>✗ Priority support</li>
                </ul>
                <a href="#contact" className="plan-btn">Get Started</a>
              </div>
              <div className="pricing-card pricing-card-featured reveal" id="planGrowth">
                <div className="plan-badge">Most Popular</div>
                <div className="plan-name">Growth</div>
                <div className="plan-price"><span className="price-currency">$</span>5,800</div>
                <div className="plan-period">per project</div>
                <ul className="plan-features">
                  <li>✓ Unlimited pages</li><li>✓ UI/UX Design</li><li>✓ Responsive Development</li>
                  <li>✓ Unlimited revisions</li><li>✓ Advanced animations</li><li>✓ Brand identity</li><li>✓ Priority support</li>
                </ul>
                <a href="#contact" className="plan-btn plan-btn-primary">Get Started</a>
              </div>
              <div className="pricing-card pricing-card-custom reveal" id="planCustom">
                <div className="plan-name">Custom</div>
                <div className="plan-price custom-price">Let&#39;s talk</div>
                <div className="plan-period">tailored to you</div>
                <p className="plan-custom-text">For enterprise clients, startups, and complex multi-product projects that need a dedicated creative partner.</p>
                <a href="#contact" className="plan-btn">Contact Me</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== PROJECTS SECTION ========== */}
      <section id="projects" className="section projects-section">
        <div className="container">
          <div className="section-label reveal">Projects</div>
          <h2 className="section-heading reveal">Selected Work</h2>

          <div className="projects-grid">
            <Link href="/project?id=cowsync" className="project-card reveal" id="projcowsync">
              <div style={{ position: 'relative', width: '100%', height: '250px', overflow: 'hidden', borderRadius: '10px' }}>
                <img src="/assets/cowsyncPic.png" alt="COWSYNC Project" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                <div className="project-overlay"><span className="project-view-btn">View Project →</span></div>
              </div>
              <div className="project-info">
                <h3 className="project-title">COWSYNC — Cattle Operation and Wellness System</h3>
                <div className="project-meta">
                  <span className="project-tag">SaaS</span><span className="project-tag">NextJS</span><span className="project-tag">Django</span>
                </div>
              </div>
            </Link>

            <Link href="/project?id=LUXE" className="project-card reveal" id="projLUXE">
              <div style={{ position: 'relative', width: '100%', height: '250px', overflow: 'hidden', borderRadius: '10px' }}>
                <img src="/assets/nailshopPic.png" alt="LUXE Nail Shop System" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                <div className="project-overlay"><span className="project-view-btn">View Project →</span></div>
              </div>
              <div className="project-info">
                <h3 className="project-title">LUXE Nail Shop System</h3>
                <div className="project-meta">
                  <span className="project-tag">UX Design</span><span className="project-tag">Mobile</span><span className="project-tag">Figma</span>
                </div>
              </div>
            </Link>

            <Link href="/project?id=Neo" className="project-card reveal wide-card" id="projAero">
              <div style={{ position: 'relative', width: '100%', height: '250px', overflow: 'hidden', borderRadius: '10px' }}>
                <img src="/assets/neoWebsitePic.png" alt="Neo Robotics Website" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                <div className="project-overlay"><span className="project-view-btn">View Project →</span></div>
              </div>
              <div className="project-info">
                <h3 className="project-title">Neo Robotics Website</h3>
                <div className="project-meta">
                  <span className="project-tag">Web Development</span><span className="project-tag">React</span><span className="project-tag">Landing Page</span>
                </div>
              </div>
            </Link>

            <Link href="/project?id=AgentXR" className="project-card reveal" id="projAgentXR">
              <div style={{ position: 'relative', width: '100%', height: '250px', overflow: 'hidden', borderRadius: '10px' }}>
                <img src="/assets/AgentXRPic.png" alt="AgentXR Website" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                <div className="project-overlay"><span className="project-view-btn">View Project →</span></div>
              </div>
              <div className="project-info">
                <h3 className="project-title">AgentXR — AI Website</h3>
                <div className="project-meta">
                  <span className="project-tag">Web Development</span><span className="project-tag">Data Viz</span><span className="project-tag">AI Integration</span>
                </div>
              </div>
            </Link>

            <Link href="/project?id=BikeShop" className="project-card reveal" id="projBikeShop">
              <div style={{ position: 'relative', width: '100%', height: '250px', overflow: 'hidden', borderRadius: '10px' }}>
                <img src="/assets/Bike_Shopping.png" alt="Bike Shopping" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                <div className="project-overlay"><span className="project-view-btn">View Project →</span></div>
              </div>
              <div className="project-info">
                <h3 className="project-title">Bike Shopping App — UI Design</h3>
                <div className="project-meta">
                  <span className="project-tag">Mobile App</span><span className="project-tag">UX Research</span><span className="project-tag">Figma</span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ========== CONTACT SECTION ========== */}
      <section id="contact" className="section contact-section">
        <div className="container">
          <div className="contact-inner">
            <div className="contact-label reveal">Contact</div>
            <h2 className="contact-heading reveal">
              Let&#39;s work<br />
              <em>together.</em>
            </h2>
            <p className="contact-sub reveal">Have a project in mind? I&#39;d love to hear about it. Send me a message and let&#39;s make something great.</p>

            <form className="contact-form reveal" id="contactForm">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="inputName">Name</label>
                  <input type="text" id="inputName" placeholder="Your full name" autoComplete="name" />
                </div>
                <div className="form-group">
                  <label htmlFor="inputEmail">Email</label>
                  <input type="email" id="inputEmail" placeholder="your@email.com" autoComplete="email" />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="inputProject">Project Type</label>
                <select id="inputProject">
                  <option value="">Select a service…</option>
                  <option>UX/UI Design</option>
                  <option>Web Development</option>
                  <option>Ai Automation</option>
                  <option>Motion Design & Framer Sites</option>
                  <option>SaaS & CRM Development</option>
                  <option>API Integration & Backend Systems</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="inputMessage">Message</label>
                <textarea id="inputMessage" rows={5} placeholder="Tell me about your project…"></textarea>
              </div>
              <button type="submit" className="btn-primary submit-btn" id="submitContactBtn">
                <span className="btn-text">Send Message</span>
                <span className="btn-icon">✦</span>
              </button>
            </form>

            <div className="contact-success" id="contactSuccess">
              <div className="success-icon">✓</div>
              <h3>Message Sent!</h3>
              <p>Thank you! I&#39;ll get back to you within 24 hours.</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="footer">
          <div className="container">
            <div className="footer-grid">
              <div className="footer-brand">
                <div className="footer-logo">Abdul Rehman Khan</div>
                <p>Crafting digital experiences that leave a lasting impression.</p>
              </div>
              <div className="footer-links">
                <h4>Navigate</h4>
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#stack">Stack</a>
                <a href="#services">Services</a>
                <a href="#projects">Projects</a>
                <a href="#contact">Contact</a>
              </div>
              <div className="footer-links">
                <h4>Social</h4>
                <a href="https://www.instagram.com/abdul.rehman.khan_/" id="footerInstagram" target="_blank" rel="noopener noreferrer">Instagram</a>
                <a href="https://www.upwork.com/freelancers/~012f3f42104cca3391?mp_source=share" id="footerUpwork" target="_blank" rel="noopener noreferrer">Upwork</a>
                <a href="https://www.linkedin.com/in/abdulrehman1108/" id="footerLinkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href="https://github.com/Abdulrehman1108" id="footerGithub" target="_blank" rel="noopener noreferrer">GitHub</a>
              </div>
              <div className="footer-contact-info">
                <h4>Say Hello</h4>
                <a href="mailto:kmani11811@gmail.com">kmani11811@gmail.com</a>
                <p className="footer-avail">✦ Available for freelance</p>
              </div>
            </div>
            <div className="footer-bottom">
              <p>© 2026. All rights reserved.</p>
              <p>Designed & Developed with Abdul Rehman</p>
            </div>
          </div>
        </footer>
      </section>
    </>
  )
}
