'use client'

import { Suspense, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { projects } from '@/lib/projectData'
import './project.css'

// ─── Project Content (needs useSearchParams) ──────────────────────────────────
function ProjectContent() {
  const searchParams = useSearchParams()
  const projectId = searchParams.get('id') || 'cowsync'
  const data = projects[projectId]

  useEffect(() => {
    // ─── Cursor ──────────────────────────────────
    const cursor = document.getElementById('cursor')!
    const follower = document.getElementById('cursorFollower')!
    let mouseX = 0, mouseY = 0, fx = 0, fy = 0

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX; mouseY = e.clientY
      cursor.style.left = mouseX + 'px'
      cursor.style.top = mouseY + 'px'
    }
    document.addEventListener('mousemove', onMove)

    let rafId: number
    function animF() {
      fx += (mouseX - fx) * 0.1
      fy += (mouseY - fy) * 0.1
      follower.style.left = fx + 'px'
      follower.style.top = fy + 'px'
      rafId = requestAnimationFrame(animF)
    }
    animF()

    const onDown = () => document.body.classList.add('cursor-click')
    const onUp = () => document.body.classList.remove('cursor-click')
    document.addEventListener('mousedown', onDown)
    document.addEventListener('mouseup', onUp)

    // ─── Scroll-reveal for proj elements ─────────
    setTimeout(() => {
      document.querySelectorAll<HTMLElement>('.proj-meta, .proj-img-card').forEach((el, i) => {
        el.style.opacity = '0'
        el.style.transform = 'translateY(32px)'
        el.style.transition = `opacity 0.7s ease ${i * 0.08}s, transform 0.7s ease ${i * 0.08}s`
        const obs = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              (entry.target as HTMLElement).style.opacity = '1';
              (entry.target as HTMLElement).style.transform = 'none'
              obs.unobserve(entry.target)
            }
          })
        }, { threshold: 0.1 })
        obs.observe(el)
      })

      // cursor hover on links
      document.querySelectorAll<HTMLElement>('a').forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'))
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'))
      })

      // 3D tilt on image cards
      document.querySelectorAll<HTMLElement>('.proj-img-card').forEach(card => {
        card.addEventListener('mousemove', e => {
          const rect = card.getBoundingClientRect()
          const x = e.clientX - rect.left - rect.width / 2
          const y = e.clientY - rect.top - rect.height / 2
          card.style.transform = `scale(1.02) rotateX(${(-y / rect.height) * 6}deg) rotateY(${(x / rect.width) * 6}deg)`
        })
        card.addEventListener('mouseleave', () => { card.style.transform = '' })
      })
    }, 100)

    // cursor hover on nav links
    document.querySelectorAll<HTMLElement>('.nav-link, .back-btn').forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'))
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'))
    })

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('mouseup', onUp)
      cancelAnimationFrame(rafId)
    }
  }, [projectId])

  // Set page title
  useEffect(() => {
    document.title = `${data?.title || 'Project'} — Abdul Rehman`
  }, [data])

  if (!data) {
    return (
      <main id="projectMain">
        <div style={{ padding: '200px', textAlign: 'center' }}>
          <h2>Project not found.</h2>
          <Link href="/" style={{ color: '#FF4D00' }}>← Back Home</Link>
        </div>
      </main>
    )
  }

  return (
    <main id="projectMain">
      {/* Hero */}
      <div className="proj-hero">
        <Link href="/#projects" className="back-btn">← All Projects</Link>
        <br /><br />
        <div className="proj-label">{data.label}</div>
        <h1 className="proj-title">{data.title}</h1>
        <div className="proj-meta-row">
          <div className="proj-meta">
            <span className="proj-meta-label">Year</span>
            <span className="proj-meta-val">{data.year}</span>
          </div>
          <div className="proj-meta">
            <span className="proj-meta-label">Client</span>
            <span className="proj-meta-val">{data.client}</span>
          </div>
          <div className="proj-meta">
            <span className="proj-meta-label">Role</span>
            <span className="proj-meta-val">{data.role}</span>
          </div>
          <div className="proj-meta">
            <span className="proj-meta-label">Duration</span>
            <span className="proj-meta-val">{data.duration}</span>
          </div>
        </div>
        <div className="proj-cover">
          <img
            src={data.coverImg}
            alt={`${data.title} cover`}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', borderRadius: 'inherit' }}
          />
        </div>
      </div>

      {/* Body */}
      <div className="proj-body">
        <div className="proj-sidebar">
          <h3>Services</h3>
          <ul>
            {data.services.map(s => <li key={s}>{s}</li>)}
          </ul>
        </div>
        <div className="proj-text">
          <h2>Overview</h2>
          <p>{data.overview}</p>
          <h2>The Challenge</h2>
          <p>{data.challenge}</p>
          <h2>The Result</h2>
          <p>{data.result}</p>
        </div>
      </div>

      {/* Image grid */}
      <div className="proj-img-grid">
        {data.imgs.map(img => (
          <div key={img.label} className={`proj-img-card${img.tall ? ' tall' : ''}`}>
            <img
              src={img.src}
              alt={img.label}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', borderRadius: 'inherit' }}
            />
            <div className="proj-img-label">{img.label}</div>
          </div>
        ))}
      </div>

      {/* Footer CTA */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px 60px' }}>
        <div style={{ display: 'flex', gap: '16px' }}>
          <Link href="/#projects" className="back-btn">← View All Projects</Link>
          <Link href="/#contact" className="back-btn" style={{ background: '#FF4D00', color: 'white', borderColor: '#FF4D00' }}>
            Start a Similar Project →
          </Link>
        </div>
      </div>
    </main>
  )
}

// ─── Page (wraps content in Suspense for useSearchParams) ─────────────────────
export default function ProjectPage() {
  return (
    <>
      {/* Custom Cursor */}
      <div className="cursor" id="cursor"></div>
      <div className="cursor-follower" id="cursorFollower"></div>

      {/* Navigation */}
      <nav className="nav" id="mainNav">
        <div className="nav-pill">
          <Link href="/#home" className="nav-link" data-section="home">Home</Link>
          <Link href="/#about" className="nav-link" data-section="about">About</Link>
          <Link href="/#stack" className="nav-link" data-section="stack">Stack</Link>
          <Link href="/#services" className="nav-link" data-section="services">Services</Link>
          <Link href="/#projects" className="nav-link active" data-section="projects">Projects</Link>
          <Link href="/#contact" className="nav-link" data-section="contact">Contact</Link>
        </div>
      </nav>

      <Suspense fallback={
        <main style={{ padding: '200px', textAlign: 'center' }}>
          <p style={{ fontSize: '18px', color: '#666' }}>Loading project…</p>
        </main>
      }>
        <ProjectContent />
      </Suspense>

      <footer className="proj-footer">
        <div>
          <Link href="/#projects">← Back to All Projects</Link>
          <p>© 2025 Abdul Rehman. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}
