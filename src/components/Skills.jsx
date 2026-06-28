import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import * as Si from 'react-icons/si'
import * as Tb from 'react-icons/tb'
import * as Hi from 'react-icons/hi'
import { staggerContainer, staggerItem } from '../utils/animations'
import { skillCategories } from '../data/skills'
import SectionHeading from './SectionHeading'

// Resolve icon component by pkg + name
const resolveIcon = (pkg, name) => {
  if (pkg === 'si') return Si[name]
  if (pkg === 'tb') return Tb[name]
  if (pkg === 'hi') return Hi[name]
  return null
}

const SkillCard = ({ skill, accent }) => {
  const Icon = resolveIcon(skill.iconPkg, skill.iconName)
  return (
    <motion.div
      variants={staggerItem}
      className="flex items-center gap-3 px-4 py-3 glass rounded-xl card-hover cursor-default"
      style={{ borderColor: 'rgba(255,255,255,0.06)' }}
      whileHover={{ borderColor: `${accent}55` }}
    >
      {Icon ? (
        <Icon size={20} color={skill.color} style={{ flexShrink: 0 }} />
      ) : (
        <span
          className="w-5 h-5 rounded-full shrink-0"
          style={{ background: skill.color }}
        />
      )}
      <span className="text-sm text-[#D1D5DB] font-medium whitespace-nowrap">
        {skill.name}
      </span>
    </motion.div>
  )
}

const CategoryBlock = ({ category, delay }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: delay * 0.12, ease: [0.25, 0.4, 0.25, 1] }}
    >
      {/* Category header */}
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-1 h-5 rounded-full"
          style={{ background: category.accent }}
        />
        <h3
          className="font-display text-sm font-semibold tracking-widest uppercase"
          style={{ color: category.accent }}
        >
          {category.label}
        </h3>
        <div className="flex-1 h-px bg-white/5" />
      </div>

      {/* Skill cards */}
      <motion.div
        className="flex flex-wrap gap-3"
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {category.skills.map((skill) => (
          <SkillCard key={skill.name} skill={skill} accent={category.accent} />
        ))}
      </motion.div>
    </motion.div>
  )
}

const Skills = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8">
      <SectionHeading
        eyebrow="What I Work With"
        title="Skills"
        subtitle="Technologies, languages, and concepts I use to build things."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {skillCategories.map((cat, i) => (
          <CategoryBlock key={cat.id} category={cat} delay={i} />
        ))}
      </div>
    </div>
  )
}

export default Skills
