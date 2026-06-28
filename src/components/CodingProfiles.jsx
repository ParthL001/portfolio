import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaGithub } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'
import { HiExternalLink } from 'react-icons/hi'
import { fadeLeft, fadeRight } from '../utils/animations'
import SectionHeading from './SectionHeading'

const GITHUB_USER = 'ParthL001'
const LEETCODE_USER = 'ParthL001'

// GitHub stats card (Vercel-hosted, reliable)
const GH_STATS_URL = `https://github-readme-stats.vercel.app/api?username=${GITHUB_USER}&show_icons=true&theme=transparent&hide_border=true&title_color=2563EB&icon_color=3B82F6&text_color=9CA3AF&bg_color=00000000&count_private=true`

// GitHub streak stats
const GH_STREAK_URL = `https://streak-stats.demolab.com?user=${GITHUB_USER}&theme=tokyonight-duo&hide_border=true&background=00000000&ring=2563EB&fire=3B82F6&currStreakLabel=9CA3AF&stroke=ffffff08`

// LeetCode stats card
const LC_CARD_URL = `https://leetcard.jacoblin.cool/${LEETCODE_USER}?theme=dark&font=Inter&bg=09090b&border=0&border_radius=12&ext=activity`

const StatPill = ({ label, value, color = '#2563EB' }) => (
  <div
    className="flex flex-col items-center px-5 py-3 rounded-xl"
    style={{ background: `${color}10`, border: `1px solid ${color}25` }}
  >
    <span className="font-display text-xl font-bold" style={{ color }}>
      {value ?? '—'}
    </span>
    <span className="text-[10px] text-[#6B7280] uppercase tracking-wide mt-0.5">
      {label}
    </span>
  </div>
)

const CodingProfiles = () => {
  const [gh, setGh] = useState(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  // Live GitHub data
  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USER}`)
      .then((r) => r.json())
      .then(setGh)
      .catch(() => {})
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8">
      <SectionHeading
        eyebrow="Find Me Online"
        title="Coding Profiles"
        subtitle="Where I write code, solve problems, and track progress."
      />

      <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* ── GitHub Card ──────────────────────────── */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="glass rounded-2xl border border-[rgba(255,255,255,0.06)] overflow-hidden"
        >
          {/* Header */}
          <div
            className="flex items-center gap-4 px-6 py-5"
            style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.04) 0%, transparent)' }}
          >
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
              <FaGithub size={22} color="#fff" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                GitHub
              </h3>
              <p className="text-xs text-[#6B7280]">github.com/{GITHUB_USER}</p>
            </div>
            {gh?.avatar_url && (
              <img
                src={gh.avatar_url}
                alt="GitHub avatar"
                className="ml-auto w-10 h-10 rounded-full border-2 border-white/10"
              />
            )}
          </div>

          {/* Live stats pills */}
          <div className="px-6 py-4 grid grid-cols-3 gap-3">
            <StatPill label="Public Repos" value={gh?.public_repos} color="#2563EB" />
            <StatPill label="Followers"    value={gh?.followers}    color="#7C3AED" />
            <StatPill label="Following"    value={gh?.following}    color="#06B6D4" />
          </div>

          {/* Bio if present */}
          {gh?.bio && (
            <p className="px-6 pb-3 text-xs text-[#6B7280] italic">"{gh.bio}"</p>
          )}

          {/* Stats card image */}
          <div className="px-6">
            <img
              src={GH_STATS_URL}
              alt="GitHub Stats"
              className="w-full rounded-xl"
              loading="lazy"
            />
          </div>

          {/* Streak card image */}
          <div className="px-6 pb-2 mt-2">
            <img
              src={GH_STREAK_URL}
              alt="GitHub Streak"
              className="w-full rounded-xl"
              loading="lazy"
            />
          </div>

          {/* CTA */}
          <div className="px-6 pb-6 pt-2">
            <a
              href={`https://github.com/${GITHUB_USER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-sm text-white transition-all duration-200"
            >
              <FaGithub size={15} />
              View GitHub Profile
              <HiExternalLink size={14} />
            </a>
          </div>
        </motion.div>

        {/* ── LeetCode Card ────────────────────────── */}
        <motion.div
          variants={fadeRight}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="glass rounded-2xl border border-[rgba(255,255,255,0.06)] overflow-hidden"
        >
          {/* Header */}
          <div
            className="flex items-center gap-4 px-6 py-5"
            style={{ background: 'linear-gradient(90deg, rgba(255,161,22,0.06) 0%, transparent)' }}
          >
            <div className="p-2.5 rounded-xl bg-[#FFA116]/10 border border-[#FFA116]/20">
              <SiLeetcode size={22} color="#FFA116" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                LeetCode
              </h3>
              <p className="text-xs text-[#6B7280]">leetcode.com/u/{LEETCODE_USER}</p>
            </div>
          </div>

          {/* LeetCode Stats Card */}
          <div className="px-6 py-4">
            <img
              src={LC_CARD_URL}
              alt="LeetCode Stats"
              className="w-full rounded-xl"
              loading="lazy"
              onError={(e) => {
                // Fallback if card fails to load
                e.currentTarget.style.display = 'none'
              }}
            />
          </div>

          {/* What I practise section */}
          <div className="px-6 pb-4">
            <p className="text-[10px] text-[#6B7280] uppercase tracking-widest mb-3">
              Focus Areas
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                'Arrays & Strings',
                'Linked Lists',
                'Binary Search',
                'Recursion',
                'Dynamic Programming',
                'Stack & Queue',
                'Trees & Graphs',
              ].map((t) => (
                <span
                  key={t}
                  className="text-xs px-3 py-1 rounded-full text-[#9CA3AF]"
                  style={{
                    background: 'rgba(255,161,22,0.06)',
                    border: '1px solid rgba(255,161,22,0.2)',
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="px-6 pb-6 pt-2">
            <a
              href={`https://leetcode.com/u/${LEETCODE_USER}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
              style={{
                background: 'rgba(255,161,22,0.08)',
                border: '1px solid rgba(255,161,22,0.25)',
                color: '#FFA116',
              }}
            >
              <SiLeetcode size={15} />
              View LeetCode Profile
              <HiExternalLink size={14} />
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default CodingProfiles
