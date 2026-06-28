import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { HiCheckBadge } from 'react-icons/hi2'
import { HiAcademicCap } from 'react-icons/hi'
import { MdOutlineEmojiEvents } from 'react-icons/md'
import { staggerContainer, staggerItem } from '../utils/animations'
import { certificates } from '../data/certificates'
import SectionHeading from './SectionHeading'

const CATEGORY_ICONS = {
  Academic:  HiAcademicCap,
  Hackathon: MdOutlineEmojiEvents,
  Technical: HiCheckBadge,
}

const LogoBadge = ({ logo, color }) => {
  const map = {
    NPTEL:     { text: 'NPTEL',  bg: 'rgba(245,158,11,0.12)', border: 'rgba(245,158,11,0.3)'  },
    GDG:       { text: 'GDG',   bg: 'rgba(16,185,129,0.12)', border: 'rgba(16,185,129,0.3)'  },
    MATHWORKS: { text: 'MW',    bg: 'rgba(37,99,235,0.12)',  border: 'rgba(37,99,235,0.3)'   },
  }
  const cfg = map[logo] || { text: logo, bg: 'rgba(255,255,255,0.05)', border: 'rgba(255,255,255,0.1)' }
  return (
    <span
      className="text-[10px] font-bold tracking-widest px-2 py-1 rounded-md"
      style={{ background: cfg.bg, border: `1px solid ${cfg.border}`, color }}
    >
      {cfg.text}
    </span>
  )
}

const CertCard = ({ cert }) => {
  const CategoryIcon = CATEGORY_ICONS[cert.category] || HiCheckBadge

  return (
    <motion.article
      variants={staggerItem}
      className="glass rounded-2xl p-5 card-hover flex flex-col gap-4 border border-[rgba(255,255,255,0.05)] h-full"
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div
          className="p-2.5 rounded-xl shrink-0"
          style={{
            background: `${cert.categoryColor}14`,
            border: `1px solid ${cert.categoryColor}30`,
          }}
        >
          <CategoryIcon size={18} style={{ color: cert.categoryColor }} />
        </div>

        <div className="flex flex-col items-end gap-1.5">
          <LogoBadge logo={cert.logo} color={cert.categoryColor} />
          {cert.score && (
            <span
              className="text-[10px] font-bold px-2 py-0.5 rounded-full"
              style={{
                background: `${cert.categoryColor}18`,
                color: cert.categoryColor,
                border: `1px solid ${cert.categoryColor}35`,
              }}
            >
              {cert.score}
            </span>
          )}
        </div>
      </div>

      {/* Title */}
      <div className="flex-1">
        <h3 className="font-display text-sm font-bold text-white leading-snug mb-1">
          {cert.title}
        </h3>
        <p className="text-[#6B7280] text-xs">{cert.issuer}</p>
      </div>

      {/* Description */}
      <p className="text-[#9CA3AF] text-xs leading-relaxed">{cert.description}</p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-white/5">
        <span className="text-[11px] text-[#6B7280]">{cert.date}</span>
        {cert.credentialId && (
          <span className="text-[9px] text-[#4B5563] font-mono tracking-wide truncate ml-2 max-w-[120px]">
            {cert.credentialId}
          </span>
        )}
        <span
          className="text-[10px] font-medium px-2 py-0.5 rounded-full"
          style={{
            background: `${cert.categoryColor}12`,
            color: cert.categoryColor,
          }}
        >
          {cert.category}
        </span>
      </div>
    </motion.article>
  )
}

const Certifications = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8">
      <SectionHeading
        eyebrow="Achievements"
        title="Certifications"
        subtitle="Courses, exams, and hackathons that sharpened my skills."
      />

      <motion.div
        ref={ref}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {certificates.map((cert) => (
          <CertCard key={cert.id} cert={cert} />
        ))}
      </motion.div>
    </div>
  )
}

export default Certifications
