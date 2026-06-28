import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { HiAcademicCap } from 'react-icons/hi'
import { fadeUp } from '../utils/animations'
import SectionHeading from './SectionHeading'

const COURSES = [
  'Data Structures & Algorithms',
  'Database Management Systems',
  'Computer Networks',
  'Object-Oriented Programming',
  'Computer Graphics',
  'Probability & Statistics',
  'Operating Systems',
  'Software Engineering',
]

const Education = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8">
      <SectionHeading
        eyebrow="My Background"
        title="Education"
      />

      <div ref={ref} className="max-w-3xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="relative"
        >
          {/* Vertical timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[#2563EB] via-[#2563EB]/30 to-transparent" />

          {/* Card */}
          <div className="ml-20 relative">
            {/* Node dot */}
            <div className="absolute -left-[52px] top-8 w-4 h-4 rounded-full bg-[#2563EB] shadow-lg shadow-[#2563EB]/50 ring-4 ring-[#09090B]" />

            <div className="glass rounded-2xl border border-[rgba(37,99,235,0.15)] overflow-hidden">
              {/* Header band */}
              <div
                className="px-6 py-5 flex items-start gap-4"
                style={{
                  background: 'linear-gradient(90deg, rgba(37,99,235,0.1) 0%, transparent 100%)',
                }}
              >
                <span className="mt-0.5 p-2.5 rounded-xl bg-[#2563EB]/15 text-[#2563EB] shrink-0">
                  <HiAcademicCap size={22} />
                </span>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-xl font-bold text-white mb-0.5">
                    Dr. D.Y. Patil Institute of Technology
                  </h3>
                  <p className="text-[#9CA3AF] text-sm">
                    Pimpri, Pune · Affiliated to SPPU
                  </p>
                </div>
                {/* CGPA badge */}
                <div className="shrink-0 text-right">
                  <p className="font-display text-2xl font-bold gradient-text-blue">
                    9.0
                    <span className="text-sm text-[#2563EB]">/10</span>
                  </p>
                  <p className="text-[10px] text-[#9CA3AF] uppercase tracking-wide">
                    CGPA
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6">
                {/* Degree row */}
                <div className="flex flex-wrap gap-x-8 gap-y-2 py-4 border-b border-white/5 mb-5">
                  <div>
                    <p className="text-[10px] text-[#6B7280] uppercase tracking-widest mb-0.5">
                      Degree
                    </p>
                    <p className="text-white text-sm font-medium">
                      B.E. — Information Technology
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-[#6B7280] uppercase tracking-widest mb-0.5">
                      Duration
                    </p>
                    <p className="text-white text-sm font-medium">2024 – 2028</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-[#6B7280] uppercase tracking-widest mb-0.5">
                      Status
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#10B981] font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] inline-block" />
                      Pursuing
                    </span>
                  </div>
                </div>

                {/* Relevant coursework */}
                <div>
                  <p className="text-[10px] text-[#6B7280] uppercase tracking-widest mb-3">
                    Relevant Coursework
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {COURSES.map((c) => (
                      <span
                        key={c}
                        className="text-xs px-3 py-1 rounded-full text-[#9CA3AF]"
                        style={{
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.08)',
                        }}
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Education
