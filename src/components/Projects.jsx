import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import { HiChevronDown } from 'react-icons/hi'
import { staggerContainer, staggerItem } from '../utils/animations'
import { projects } from '../data/projects'
import SectionHeading from './SectionHeading'

const ProjectCard = ({ project, featured = false }) => {
  return (
    <motion.article
      variants={staggerItem}
      className={`glass rounded-2xl p-6 card-hover flex flex-col h-full border ${
        featured
          ? 'border-[rgba(37,99,235,0.15)]'
          : 'border-[rgba(255,255,255,0.05)]'
      }`}
    >
      {/* Accent line */}
      <div
        className="w-10 h-0.5 rounded-full mb-5"
        style={{ background: project.accent }}
      />

      {/* Title */}
      <h3 className="font-display text-lg font-bold text-white mb-2 group-hover:text-[#2563EB] transition-colors">
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-[#9CA3AF] text-sm leading-relaxed mb-5 flex-1">
        {project.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tags.map((tag) => (
          <span key={tag} className="skill-tag text-xs px-2.5 py-1 rounded-md font-medium">
            {tag}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex items-center gap-3 mt-auto">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 rounded-lg glass border border-white/10 hover:border-white/25 text-[#9CA3AF] hover:text-white text-xs font-medium transition-all duration-200"
        >
          <FaGithub size={13} />
          GitHub
        </a>
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-all duration-200"
            style={{
              background: `${project.accent}18`,
              border: `1px solid ${project.accent}40`,
              color: project.accent,
            }}
          >
            <FaExternalLinkAlt size={11} />
            Live Demo
          </a>
        )}
      </div>
    </motion.article>
  )
}

const Projects = () => {
  const [showAll, setShowAll] = useState(false)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  const featured   = projects.filter((p) => p.featured)
  const additional = projects.filter((p) => !p.featured)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8">
      <SectionHeading
        eyebrow="What I've Built"
        title="Projects"
        subtitle="A mix of full-stack applications, games, tools, and UI experiments."
      />

      {/* Featured grid */}
      <motion.div
        ref={ref}
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6 mb-6"
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {featured.map((p) => (
          <ProjectCard key={p.id} project={p} featured />
        ))}
      </motion.div>

      {/* Expandable additional projects */}
      <AnimatePresence>
        {showAll && (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
          >
            {additional.map((p) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                transition={{ duration: 0.4, delay: 0.05 }}
                className="h-full"
              >
                <ProjectCard project={p} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <div className="flex justify-center">
        <motion.button
          onClick={() => setShowAll((v) => !v)}
          className="flex items-center gap-2 px-6 py-3 rounded-xl glass border border-white/10 hover:border-[#2563EB]/40 text-[#9CA3AF] hover:text-white text-sm font-medium transition-all duration-200"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          {showAll ? 'Show Less' : `Show All ${projects.length} Projects`}
          <motion.span
            animate={{ rotate: showAll ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <HiChevronDown size={18} />
          </motion.span>
        </motion.button>
      </div>
    </div>
  )
}

export default Projects
