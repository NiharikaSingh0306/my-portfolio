import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Github, Linkedin } from 'lucide-react'
import { personal as p } from '../data/personal'
export default function Hero() {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI(n => (n + 1) % p.roles.length), 2200); return () => clearInterval(t) }, [])
  const btn = 'rounded-full px-6 py-3 text-sm font-medium transition hover:-translate-y-0.5'
  return (
    <section id="home" className="mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pt-24 md:grid-cols-[1.3fr_1fr]">
      <div>
        <h1 className="text-5xl font-bold leading-[1.05] text-cream md:text-7xl">{p.heroTitle}</h1>
        <div className="mt-4 h-9 font-display text-2xl italic text-blush md:text-3xl">
          <AnimatePresence mode="wait">
            <motion.span key={i} className="inline-block" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>{p.roles[i]}</motion.span>
          </AnimatePresence>
        </div>
        <p className="mt-5 max-w-md text-cream/75">{p.tagline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className={`${btn} bg-gradient-to-r from-rose to-blush text-char shadow-lg shadow-rose/30`}>View Projects</a>
          <a
            href={`${import.meta.env.BASE_URL}${p.resumeFile.replace(/^\//, '')}`}
            download
            className={`${btn} inline-flex items-center justify-center gap-2 whitespace-nowrap border border-rose/50 text-soft hover:bg-rose/10`}
          >
            <Download size={16} />
            Download Resume
          </a>

          <a
            href="#contact"
            className={`${btn} border border-rose/50 text-soft hover:bg-rose/10`}
          >
            Contact Me
          </a>
        </div>
        <div className="mt-8 flex gap-4 text-soft">
          {p.linkedin && (
            <a
              href={p.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin />
            </a>
          )}
        </div>
      </div>
      <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
        className="mx-auto w-64 rounded-[2.5rem] bg-gradient-to-br from-lav to-blush p-[2px] md:w-80">
        <div className="flex aspect-square items-center justify-center overflow-hidden rounded-[2.35rem] bg-plum">
          {p.profileImage ? <img src={`${import.meta.env.BASE_URL}${p.profileImage.replace(/^\//, '')}`} alt={p.name} className="h-full w-full object-cover" />
            : <span className="font-display text-7xl font-bold text-soft">NS</span>}
        </div>
      </motion.div>
    </section>
  )
}
