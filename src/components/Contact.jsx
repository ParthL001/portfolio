import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { HiMail, HiLocationMarker, HiCheckCircle, HiXCircle } from 'react-icons/hi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'
import { fadeLeft, fadeRight } from '../utils/animations'
import SectionHeading from './SectionHeading'

// ─────────────────────────────────────────────────────────────
// TODO: Replace with your actual EmailJS credentials
//  1. Sign up at https://www.emailjs.com (free tier = 200 emails/month)
//  2. Create an Email Service → copy the Service ID
//  3. Create an Email Template with variables:
//        {{from_name}}, {{from_email}}, {{message}}, {{to_name}}
//  4. Copy the Template ID and Public Key
// ─────────────────────────────────────────────────────────────
const EMAILJS_SERVICE_ID  = 'YOUR_EMAILJS_SERVICE_ID'   // ← replace
const EMAILJS_TEMPLATE_ID = 'YOUR_EMAILJS_TEMPLATE_ID'  // ← replace
const EMAILJS_PUBLIC_KEY  = 'YOUR_EMAILJS_PUBLIC_KEY'   // ← replace

const CONTACT_ITEMS = [
  {
    icon: HiMail,
    label: 'Email',
    value: 'parth.lokhande001@gmail.com',
    href: 'mailto:parth.lokhande001@gmail.com',
  },
  {
    icon: HiLocationMarker,
    label: 'Location',
    value: 'Pimpri-Chinchwad, Maharashtra, India',
    href: null,
  },
]

const SOCIAL_LINKS = [
  { icon: FaGithub,   href: 'https://github.com/ParthL001',          label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/parthl001', label: 'LinkedIn' },
  { icon: SiLeetcode, href: 'https://leetcode.com/u/ParthL001/',     label: 'LeetCode' },
]

const Contact = () => {
  const formRef  = useRef(null)
  const ref      = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [errors, setErrors] = useState({})

  const validate = (data) => {
    const e = {}
    if (!data.from_name?.trim())    e.from_name  = 'Name is required.'
    if (!data.from_email?.trim())   e.from_email = 'Email is required.'
    else if (!/\S+@\S+\.\S+/.test(data.from_email)) e.from_email = 'Enter a valid email.'
    if (!data.message?.trim())      e.message    = 'Message is required.'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const fd   = new FormData(formRef.current)
    const data = Object.fromEntries(fd.entries())
    const errs = validate(data)

    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    setErrors({})
    setStatus('sending')

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY,
      )
      setStatus('success')
      formRef.current.reset()
    } catch {
      setStatus('error')
    }
  }

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-xl bg-white/5 border text-white text-sm placeholder-[#4B5563] outline-none
     focus:border-[#2563EB] focus:bg-[#2563EB]/5 transition-all duration-200 resize-none
     ${errors[field] ? 'border-red-500/60' : 'border-white/10'}`

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8">
      <SectionHeading
        eyebrow="Get In Touch"
        title="Contact"
        subtitle="Have a project in mind or just want to say hi? My inbox is always open."
      />

      <div ref={ref} className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

        {/* ── Left info panel ───────────────────────── */}
        <motion.div
          className="lg:col-span-2 space-y-6"
          variants={fadeLeft}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {CONTACT_ITEMS.map(({ icon: Icon, label, value, href }) => (
            <div
              key={label}
              className="flex items-start gap-4 p-4 glass rounded-xl border border-white/5"
            >
              <span className="p-2.5 rounded-xl bg-[#2563EB]/12 text-[#2563EB] shrink-0">
                <Icon size={18} />
              </span>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-[#6B7280] mb-0.5">
                  {label}
                </p>
                {href ? (
                  <a
                    href={href}
                    className="text-sm text-[#D1D5DB] hover:text-white transition-colors"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="text-sm text-[#D1D5DB]">{value}</p>
                )}
              </div>
            </div>
          ))}

          {/* Social quick-links */}
          <div>
            <p className="text-[10px] uppercase tracking-widest text-[#6B7280] mb-3">
              Find me on
            </p>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-3 glass rounded-xl text-[#9CA3AF] hover:text-white border border-white/8 hover:border-[#2563EB]/40 transition-all duration-200"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Response time note */}
          <div className="p-4 glass rounded-xl border border-[#2563EB]/15">
            <p className="text-xs text-[#9CA3AF] leading-relaxed">
              I typically respond within{' '}
              <span className="text-[#2563EB] font-medium">24 – 48 hours</span>.
              Whether it's a project, internship opportunity, or just a chat about
              tech — feel free to reach out!
            </p>
          </div>
        </motion.div>

        {/* ── Right form ────────────────────────────── */}
        <motion.div
          className="lg:col-span-3"
          variants={fadeRight}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {status === 'success' ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4 glass rounded-2xl border border-[#10B981]/20">
              <div className="p-4 bg-[#10B981]/10 rounded-full">
                <HiCheckCircle size={40} className="text-[#10B981]" />
              </div>
              <h3 className="font-display text-xl font-bold text-white">
                Message Sent!
              </h3>
              <p className="text-[#9CA3AF] text-sm text-center max-w-xs">
                Thanks for reaching out. I'll get back to you as soon as possible!
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-2 text-sm text-[#2563EB] hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="glass rounded-2xl border border-white/6 p-7 space-y-5"
            >
              {/* Hidden field for template */}
              <input type="hidden" name="to_name" value="Parth Lokhande" />

              {/* Name */}
              <div>
                <label className="block text-xs text-[#9CA3AF] uppercase tracking-widest mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  name="from_name"
                  placeholder="John Doe"
                  className={inputClass('from_name')}
                />
                {errors.from_name && (
                  <p className="text-red-400 text-xs mt-1">{errors.from_name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs text-[#9CA3AF] uppercase tracking-widest mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="from_email"
                  placeholder="john@example.com"
                  className={inputClass('from_email')}
                />
                {errors.from_email && (
                  <p className="text-red-400 text-xs mt-1">{errors.from_email}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs text-[#9CA3AF] uppercase tracking-widest mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Hi Parth, I'd love to discuss..."
                  className={inputClass('message')}
                />
                {errors.message && (
                  <p className="text-red-400 text-xs mt-1">{errors.message}</p>
                )}
              </div>

              {/* Error state */}
              {status === 'error' && (
                <div className="flex items-center gap-2 p-3 bg-red-500/8 border border-red-500/25 rounded-xl text-red-400 text-xs">
                  <HiXCircle size={16} />
                  Something went wrong. Please email me directly at parth.lokhande001@gmail.com
                </div>
              )}

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-3.5 rounded-xl bg-[#2563EB] text-white font-semibold text-sm btn-glow disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                whileHover={status !== 'sending' ? { scale: 1.02 } : {}}
                whileTap={status !== 'sending' ? { scale: 0.97 } : {}}
              >
                {status === 'sending' ? (
                  <>
                    <svg className="w-4 h-4 spin" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="32" strokeDashoffset="10" />
                    </svg>
                    Sending…
                  </>
                ) : (
                  <>
                    <HiMail size={16} />
                    Send Message
                  </>
                )}
              </motion.button>

              <p className="text-center text-[10px] text-[#4B5563]">
                ⚠ Set up EmailJS credentials in{' '}
                <code className="text-[#6B7280]">src/components/Contact.jsx</code>
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default Contact
