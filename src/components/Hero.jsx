import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'
import { HiMail } from 'react-icons/hi'
import { HiArrowDown } from 'react-icons/hi2'

// ── Typing hook ──────────────────────────────────────────────
const ROLES = ['Software Engineer', 'Full Stack Developer', 'Problem Solver', 'React Developer']

const useTypewriter = () => {
  const [idx, setIdx]         = useState(0)
  const [sub, setSub]         = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = ROLES[idx]

    if (!deleting && sub === current.length + 1) {
      const t = setTimeout(() => setDeleting(true), 1600)
      return () => clearTimeout(t)
    }
    if (deleting && sub === 0) {
      setDeleting(false)
      setIdx((i) => (i + 1) % ROLES.length)
      return
    }
    const speed = deleting ? 35 : 75
    const t = setTimeout(() => setSub((s) => s + (deleting ? -1 : 1)), speed)
    return () => clearTimeout(t)
  }, [sub, idx, deleting])

  return ROLES[idx].substring(0, sub)
}

// ── Social links ─────────────────────────────────────────────
const SOCIALS = [
  { icon: FaGithub,   href: 'https://github.com/ParthL001',             label: 'GitHub',   color: '#FFFFFF' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/parthl001',    label: 'LinkedIn', color: '#0A66C2' },
  { icon: SiLeetcode, href: 'https://leetcode.com/u/ParthL001/',        label: 'LeetCode', color: '#FFA116' },
  { icon: HiMail,     href: 'mailto:parth.lokhande001@gmail.com',       label: 'Email',    color: '#EA4335' },
]

const Hero = () => {
  const typedText = useTypewriter()

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
  }
  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 text-center overflow-hidden pt-16">
      {/* ── Greeting ─────────────────────────────────────── */}
      <motion.p
        className="font-display text-sm sm:text-base tracking-[0.25em] uppercase text-[#9CA3AF] mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        Hi, I'm
      </motion.p>

      {/* ── Name ─────────────────────────────────────────── */}
      <motion.h1
        className="font-display font-bold leading-none mb-5 select-none"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
      >
        <span
          className="block text-[clamp(3.2rem,10vw,8rem)] gradient-text"
          style={{ letterSpacing: '-0.02em' }}
        >
          PARTH
        </span>
        <span
          className="block text-[clamp(3.2rem,10vw,8rem)] text-white"
          style={{ letterSpacing: '-0.02em' }}
        >
          LOKHANDE
        </span>
      </motion.h1>

      {/* ── Typewriter ────────────────────────────────────── */}
      <motion.div
        className="h-9 flex items-center justify-center mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <span className="font-display text-lg sm:text-xl text-[#9CA3AF] font-medium">
          {typedText}
          <span className="cursor" />
        </span>
      </motion.div>

      {/* ── Tagline ───────────────────────────────────────── */}
      <motion.p
        className="text-[#6B7280] text-sm sm:text-base max-w-md leading-relaxed mb-10"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        IT undergraduate · CGPA 9.0 · Building scalable web apps and solving
        algorithmic problems.
      </motion.p>

      {/* ── CTA Buttons ───────────────────────────────────── */}
      <motion.div
        className="flex flex-col sm:flex-row gap-4 items-center mb-12"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <motion.a
          href="/resume.pdf"
          download
          className="px-7 py-3 rounded-xl bg-[#2563EB] text-white font-semibold text-sm btn-glow inline-flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Download Resume
        </motion.a>

        <motion.button
          onClick={scrollToProjects}
          className="px-7 py-3 rounded-xl border border-white/15 text-white font-semibold text-sm hover:border-[#2563EB]/60 hover:bg-[#2563EB]/8 transition-all duration-200 inline-flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
          View Projects
        </motion.button>
      </motion.div>

      {/* ── Social icons ──────────────────────────────────── */}
      <motion.div
        className="flex items-center gap-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0 }}
      >
        {SOCIALS.map(({ icon: Icon, href, label, color }) => (
          <motion.a
            key={label}
            href={href}
            target={href.startsWith('mailto') ? undefined : '_blank'}
            rel="noopener noreferrer"
            aria-label={label}
            className="group relative p-3 rounded-xl glass text-[#9CA3AF] hover:text-white transition-all duration-200"
            whileHover={{ scale: 1.15, y: -3 }}
            whileTap={{ scale: 0.92 }}
            style={{ '--accent': color }}
          >
            <Icon size={20} />
            {/* Tooltip */}
            <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-[#9CA3AF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              {label}
            </span>
          </motion.a>
        ))}
      </motion.div>

      {/* ── Scroll indicator ──────────────────────────────── */}
      <motion.button
        onClick={scrollToAbout}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[#6B7280] hover:text-[#9CA3AF] transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{ opacity: { delay: 1.3 }, y: { repeat: Infinity, duration: 2, ease: 'easeInOut' } }}
        aria-label="Scroll down"
      >
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <HiArrowDown size={16} />
      </motion.button>
    </div>
  )
}

export default Hero
