import { motion } from 'framer-motion'
import Section from '../components/Section'
import { skills } from '../data/skills'
const tones = ['bg-rose/20 text-soft', 'bg-mauve/25 text-cream', 'bg-lav/20 text-lav', 'bg-blush/15 text-blush']
export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-5 md:grid-cols-2">
        {skills.map(g => (
          <div key={g.category} className="rounded-3xl border border-mauve/30 bg-plum/70 p-6">
            <h3 className="mb-4 text-2xl text-soft">{g.category}</h3>
            <div className="flex flex-wrap gap-2">
              {g.items.map((s, i) => (
                <motion.span key={s} whileHover={{ y: -3, scale: 1.05 }} className={`cursor-default rounded-full px-3.5 py-1.5 text-sm ${tones[i % tones.length]}`}>{s}</motion.span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
