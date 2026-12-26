
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Menu,
  X,
  ChevronRight,
} from 'lucide-react'

import AboutSection from './components/about/AboutSection'
import TimelineSection from './components/timeline/TimelineSection'
import TracksSection from './components/tracks/TracksSection'
import ContactSection from './components/contact/ContactSection'
import FaqSection from './components/faq/FaqSection'
import RegistrationPage from './components/registration/RegistrationPage'


import './App.css'
import './site-footer.css'

const GallerySection = lazy(() => import('./components/gallery/GallerySection'))

function DeferredGallery() {
  const ref = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(() => !('IntersectionObserver' in window))

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setReady(true)
        observer.disconnect()
      }
    }, { rootMargin: '800px' })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div id="gallery" ref={ref} className="gallery-container">
      {ready && <Suspense fallback={null}><GallerySection /></Suspense>}
    </div>
  )
}

const navigation = [
  'ABOUT',
  'TIMELINE',
  'TRACKS',
  'GALLERY',
  'FAQ',
  'CONTACT',
  'REGISTER',
]

function App() {
  if (window.location.pathname.replace(/\/$/, '') === '/register') return <RegistrationPage />
  const [menuOpen, setMenuOpen] = useState(false)
  // Store section navigation in browser history so Back retraces visited sections.
  useEffect(() => {
    const showCurrentSection = () => {
      const id = window.location.hash.slice(1)
      if (navigation.some(item => item.toLowerCase() === id)) {
        document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' })
      } else if (!id || id === 'home') {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      }
      setMenuOpen(false)
    }
    const frame = requestAnimationFrame(showCurrentSection)
    window.addEventListener('popstate', showCurrentSection)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('popstate', showCurrentSection) }
  }, [])
  const scrollToSection = (section: string) => {
    const id = section.toLowerCase()
    const target = document.getElementById(id)
    if (!target) return
    if (window.location.hash !== `#${id}`) window.history.pushState(null, '', `#${id}`)
    target.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      block: 'start',
    })
    setMenuOpen(false)
  }

  return (
    <>
      <main className="ete-site">

        {/* =========================================
            GLOBAL NAVIGATION
        ========================================= */}

        <header className="navbar">

          <a
            className="brand"
            href="#home"
            aria-label="ETE 007 Home"
            onClick={(event) => {
              event.preventDefault()
              scrollToSection('home')
            }}
          >
            <div className="brand-logo">
              ETE<span>007</span>
            </div>

            <div className="brand-divider" />

            <div className="brand-description">
              <strong>Ease The Error</strong>
              <span>7th Edition</span>
            </div>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <button
                key={item}
                onClick={() => item === 'REGISTER' ? window.location.assign('/register') : scrollToSection(item)}
                className="nav-link"
              >
                {item}
              </button>
            ))}
          </nav>


          <button
            className="mobile-menu-button"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

        </header>

        {/* =========================================
            MOBILE NAVIGATION
        ========================================= */}

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-navigation"
              className="mobile-nav"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
            >
              {navigation.map((item, index) => (
                <motion.button
                  key={item}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                  onClick={() => item === 'REGISTER' ? window.location.assign('/register') : scrollToSection(item)}
                >
                  {item}
                  <ChevronRight size={15} />
                </motion.button>
              ))}

            </motion.nav>
          )}
        </AnimatePresence>

        <section className="landing" id="home" aria-labelledby="landing-title">
          <div className="landing-artwork">
            <div className="landing-scene">
              <picture>
                <source media="(max-width: 900px)" srcSet="/images/hero-mobile.webp" />
                <img src="/images/hero-desktop.webp" alt="" className="landing-image" fetchPriority="high" />
              </picture>
              <button className="landing-artwork-button" type="button" aria-label="Explore the operation" onClick={() => scrollToSection('ABOUT')} />
            </div>
          </div>
          <h1 className="landing-accessible-title" id="landing-title">ETE 007</h1>
        </section>
        {/* =========================================
            ABOUT — INTELLIGENCE HEADQUARTERS
        ========================================= */}

        <AboutSection />

        {/* =========================================
            REMAINING WEBSITE SECTIONS
        ========================================= */}

        {navigation.slice(1).map((item, index) => {

          if (item === 'TIMELINE') {
            return <TimelineSection key={item} />
          }

          if (item === 'TRACKS') {
            return <TracksSection key={item} />
          }

          if (item === 'GALLERY') {
            return <DeferredGallery key={item} />
          }

          if (item === 'CONTACT') {
            return <ContactSection key={item} />
          }

          if (item === 'FAQ') {
            return <FaqSection key={item} />
          }

          if (item === 'REGISTER') return null

          return (
            <section
              className="placeholder-section"
              id={item.toLowerCase()}
              key={item}
            >
              <span>
                {String(index + 2).padStart(2, '0')} / CLASSIFIED SECTION
              </span>

              <h2>{item}</h2>

              <p>Intelligence information is being prepared.</p>
            

        </section>
          )
        })}

        <footer className="site-footer" aria-label="Site footer">
          <div className="site-footer-inner">
            <div><a className="site-footer-brand" href="#home">ETE <span>007</span></a><p>Ease The Error <span>/</span> 7th Edition</p></div>
            <nav className="site-footer-nav" aria-label="Footer navigation">
              <a href="#about" onClick={(event) => { event.preventDefault(); scrollToSection('about') }}>ABOUT</a><a href="#tracks" onClick={(event) => { event.preventDefault(); scrollToSection('tracks') }}>TRACKS</a><a href="#gallery" onClick={(event) => { event.preventDefault(); scrollToSection('gallery') }}>GALLERY</a><a href="#contact" onClick={(event) => { event.preventDefault(); scrollToSection('contact') }}>CONTACT</a><a href="/register">REGISTER</a>
            </nav>
          </div>
          <div className="site-footer-bottom"><span>FODSE / SVCE</span><span>ETE 007 — EASE THE ERROR</span></div>
        </footer>
      </main>
    </>
  )
}

export default App














