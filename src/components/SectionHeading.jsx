import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const SectionHeading = ({ eyebrow, title, subtitle }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      className="mb-16 text-center"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
    >
      {eyebrow && (
        <p className="font-display text-[#2563EB] text-xs font-semibold tracking-[0.25em] uppercase mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
        {title}
      </h2>
      {/* Accent line */}
      <div className="mx-auto w-20 h-0.5 rounded-full section-underline" />
      {subtitle && (
        <p className="mt-5 text-[#9CA3AF] text-base max-w-xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}

export default SectionHeading
