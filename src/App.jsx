import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'

import Background     from './components/Background'
import Loader         from './components/Loader'
import Navbar         from './components/Navbar'
import Hero           from './components/Hero'
import About          from './components/About'
import Skills         from './components/Skills'
import Projects       from './components/Projects'
import Education      from './components/Education'
import Certifications from './components/Certifications'
import CodingProfiles from './components/CodingProfiles'
import Contact        from './components/Contact'
import Footer         from './components/Footer'

function App() {
  const [loading, setLoading] = useState(true)
  const [mouse, setMouse]     = useState({ x: -999, y: -999 })

  // Minimum 2 s loader so it doesn't flash
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2000)
    return () => clearTimeout(t)
  }, [])

  // Mouse glow tracking
  useEffect(() => {
    const onMove = (e) => setMouse({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <>
      {/* ── Loader ─────────────────────────────────── */}
      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" />}
      </AnimatePresence>

      {/* ── Main app ───────────────────────────────── */}
      {!loading && (
        <div className="relative min-h-screen bg-[#09090B] text-white">
          {/* Mouse glow layer */}
          <div
            className="pointer-events-none fixed inset-0 z-[35] transition-all duration-200"
            style={{
              background: `radial-gradient(700px at ${mouse.x}px ${mouse.y}px, rgba(37,99,235,0.045), transparent 80%)`,
            }}
            aria-hidden="true"
          />

          {/* Ambient background */}
          <Background />

          {/* Content */}
          <div className="relative z-10">
            <Navbar />

            <main>
              <section id="home">
                <Hero />
              </section>

              <section id="about">
                <About />
              </section>

              <section id="skills">
                <Skills />
              </section>

              <section id="projects">
                <Projects />
              </section>

              <section id="education">
                <Education />
              </section>

              <section id="certifications">
                <Certifications />
              </section>

              <section id="coding">
                <CodingProfiles />
              </section>

              <section id="contact">
                <Contact />
              </section>
            </main>

            <Footer />
          </div>
        </div>
      )}
    </>
  )
}

export default App
