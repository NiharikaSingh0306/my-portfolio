import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
export default function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <motion.h2 initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="mb-10 font-display text-4xl font-semibold text-soft md:text-5xl">{title}</motion.h2>
      {children}
    </section>
  )
}
