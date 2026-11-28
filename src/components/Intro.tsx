import { motion } from 'framer-motion'
import { personal } from '../data/personal'
export default function Intro({ onDone }: { onDone: () => void }) {
  const letters = personal.name.toUpperCase().split('')
  return (
    <motion.div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-plum px-4 text-center"
      exit={{ opacity: 0, scale: 1.06 }} transition={{ duration: 0.8 }}>
      <motion.div className="absolute h-72 w-72 rounded-full bg-blush/30 blur-3xl"
        animate={{ scale: [0.6, 1.4, 1], opacity: [0, 0.8, 0.45] }} transition={{ duration: 3.5 }} />
      <h1 className="relative flex flex-wrap justify-center font-display text-4xl font-bold tracking-[0.2em] text-cream sm:text-6xl md:text-7xl" aria-label={personal.name}>
        {letters.map((c, i) => (
          <motion.span key={i} initial={{ opacity: 0, y: 30, filter: 'blur(12px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: 0.5 + i * 0.07, duration: 0.7 }}
            style={{ textShadow: '0 0 24px rgba(233,160,173,.7)' }}>{c === ' ' ? '\u00A0' : c}</motion.span>
        ))}
      </h1>
      <motion.p className="relative mt-6 font-display text-xl italic text-soft md:text-2xl"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4, duration: 1 }}>
        Building ideas into intelligent experiences.
      </motion.p>
      <button onClick={onDone} className="absolute bottom-8 right-8 rounded-full border border-mauve/60 px-4 py-2 text-sm text-cream/80 transition hover:bg-mauve/20">Skip intro</button>
    </motion.div>
  )
}
