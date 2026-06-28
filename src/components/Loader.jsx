import { motion } from 'framer-motion'

const Loader = () => {
  return (
    <motion.div
      className="fixed inset-0 bg-[#09090B] flex flex-col items-center justify-center z-[999]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
    >
      {/* Monogram */}
      <motion.div
        className="font-display text-7xl font-bold tracking-tight mb-8 select-none"
        initial={{ opacity: 0, scale: 0.6, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
      >
        <span className="gradient-text">P</span>
        <span className="text-white">L</span>
        <span className="text-[#2563EB]">.</span>
      </motion.div>

      {/* Loading bar track */}
      <motion.div
        className="w-48 h-0.5 bg-white/10 rounded-full overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div
          className="h-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] rounded-full load-bar"
        />
      </motion.div>

      {/* Label */}
      <motion.p
        className="mt-5 text-xs tracking-[0.3em] uppercase text-[#9CA3AF]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Loading…
      </motion.p>
    </motion.div>
  )
}

export default Loader
