import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaHeart } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'
import { HiMail } from 'react-icons/hi'

const LINKS = [
  { icon: FaGithub,   href: 'https://github.com/ParthL001',          label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/parthl001', label: 'LinkedIn' },
  { icon: SiLeetcode, href: 'https://leetcode.com/u/ParthL001/',     label: 'LeetCode' },
  { icon: HiMail,     href: 'mailto:parth.lokhande001@gmail.com',    label: 'Email' },
]

const NAV = [
  { label: 'About',          href: '#about' },
  { label: 'Projects',       href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact',        href: '#contact' },
]

const scrollTo = (href) => {
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
}

const Footer = () => {
  return (
    <footer className="relative border-t border-white/5">
      {/* Top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #2563EB55, transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <p className="font-display text-2xl font-bold mb-2">
              <span className="gradient-text">P</span>
              <span className="text-white">L</span>
              <span className="text-[#2563EB]">.</span>
            </p>
            <p className="text-[#6B7280] text-sm leading-relaxed max-w-xs">
              IT undergraduate passionate about Full Stack Development and
              solving complex algorithmic problems.
            </p>
          </div>

          {/* Quick nav */}
          <div>
            <p className="text-[10px] uppercase tracking-widest text-[#4B5563] mb-4">
              Quick Links
            </p>
            <ul className="space-y-2">
              {NAV.map(({ label, href }) => (
                <li key={href}>
                  <button
                    onClick={() => scrollTo(href)}
                    className="text-sm text-[#6B7280] hover:text-white transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="text-[10px] uppercase tracking-widest text-[#4B5563] mb-4">
              Connect
            </p>
            <div className="flex gap-3">
              {LINKS.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2.5 rounded-xl glass border border-white/8 text-[#6B7280] hover:text-white hover:border-[#2563EB]/35 transition-all duration-200"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/5 mb-6" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#4B5563]">
          <p className="flex items-center gap-1.5">
            Designed & developed with{' '}
            <FaHeart className="text-[#EF4444]" size={11} />
            {' '}by{' '}
            <span className="text-[#9CA3AF]">Parth Lokhande</span>
          </p>
          <p>© {new Date().getFullYear()} Parth Lokhande · All rights reserved.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-1 text-[#4B5563] hover:text-[#9CA3AF] transition-colors"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
