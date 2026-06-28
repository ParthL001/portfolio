import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaDownload, FaMapMarkerAlt } from 'react-icons/fa'
import { HiAcademicCap, HiCode } from 'react-icons/hi'
import { fadeLeft, fadeRight, staggerContainer, staggerItem } from '../utils/animations'
import parthPhoto from '../assets/parth.jpg'
import SectionHeading from './SectionHeading'

const STATS = [
  { value: '9.0', suffix: '/10', label: 'CGPA' },
  { value: '10',  suffix: '+',   label: 'Projects' },
  { value: '7',   suffix: '+',   label: 'Certifications' },
  { value: '2',   suffix: '+',   label: 'Years Coding' },
]

const HIGHLIGHTS = [
  { icon: HiAcademicCap, text: 'B.E. Information Technology — DIT Pimpri (SPPU)' },
  { icon: HiCode,        text: 'Full Stack Development  ·  Flask · React · MySQL' },
  { icon: FaMapMarkerAlt, text: 'Pimpri-Chinchwad, Maharashtra, India' },
]

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8">
      <SectionHeading
        eyebrow="Who I Am"
        title="About Me"
        subtitle="Building things that matter — one line of code at a time."
      />

      <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* ── Left: Bio ──────────────────────────────── */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <p className="text-[#9CA3AF] text-base sm:text-lg leading-relaxed mb-6">
            I'm an Information Technology undergraduate at{' '}
            <span className="text-white font-medium">
              Dr. D.Y. Patil Institute of Technology, Pimpri
            </span>{' '}
            with a CGPA of{' '}
            <span className="text-[#2563EB] font-semibold">9.0 / 10</span>.
          </p>
          <p className="text-[#9CA3AF] text-base leading-relaxed mb-8">
            I enjoy designing scalable web applications, solving algorithmic problems,
            and continuously improving my skills in Full Stack Development, Data
            Structures & Algorithms, and modern software engineering. I love turning
            ideas into real, deployed products that people can use.
          </p>

          {/* Highlights */}
          <motion.ul
            className="space-y-3 mb-10"
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            {HIGHLIGHTS.map(({ icon: Icon, text }) => (
              <motion.li
                key={text}
                variants={staggerItem}
                className="flex items-start gap-3 text-sm text-[#9CA3AF]"
              >
                <span className="mt-0.5 p-1.5 rounded-md bg-[#2563EB]/10 text-[#2563EB] shrink-0">
                  <Icon size={14} />
                </span>
                {text}
              </motion.li>
            ))}
          </motion.ul>

          {/* Stat row */}
          <motion.div
            className="grid grid-cols-4 gap-4 mb-10 p-5 glass rounded-2xl"
            variants={fadeLeft}
          >
            {STATS.map(({ value, suffix, label }) => (
              <div key={label} className="text-center">
                <p className="font-display text-2xl font-bold">
                  <span className="gradient-text-blue">{value}</span>
                  <span className="text-[#2563EB] text-sm">{suffix}</span>
                </p>
                <p className="text-[10px] text-[#9CA3AF] mt-1 tracking-wide uppercase">
                  {label}
                </p>
              </div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2563EB] text-white text-sm font-semibold btn-glow"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <FaDownload size={14} />
            Download Resume
          </motion.a>
        </motion.div>

        {/* ── Right: Photo ───────────────────────────── */}
        <motion.div
          className="flex justify-center lg:justify-end"
          variants={fadeRight}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <div className="relative">
            {/* Glow */}
            <div
              className="absolute -inset-6 rounded-3xl blur-2xl"
              style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.18), transparent 70%)' }}
            />

            {/* Photo frame */}
            <div className="relative w-72 h-80 sm:w-80 sm:h-96 rounded-3xl overflow-hidden gradient-border photo-glow">
              <img
                src={parthPhoto}
                alt="Parth Lokhande"
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />
              {/* Subtle overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(9,9,11,0.35) 0%, transparent 50%)',
                }}
              />
            </div>

            {/* Name badge */}
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap px-5 py-2 glass rounded-full border border-white/10 text-sm font-medium text-white shadow-xl">
              Parth Lokhande
            </div>

            {/* Decorative corner dot */}
            <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-[#2563EB] shadow-lg shadow-[#2563EB]/50" />
            <div className="absolute -bottom-3 -left-3 w-4 h-4 rounded-full border-2 border-[#7C3AED]" />
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default About
