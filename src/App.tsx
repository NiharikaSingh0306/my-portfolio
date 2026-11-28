import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Intro from './components/Intro'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Journey from './sections/Journey'
import Contact from './sections/Contact'
import { personal } from './data/personal'
const nav = ['about', 'skills', 'projects', 'journey', 'contact']
export default function App() {
  const [intro, setIntro] = useState(true)
  useEffect(() => { const t = setTimeout(() => setIntro(false), 4800); return () => clearTimeout(t) }, [])
  return (
    <>
      <AnimatePresence>{intro && <Intro onDone={() => setIntro(false)} />}</AnimatePresence>
      <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between bg-char/70 px-5 py-4 backdrop-blur-md">
        <a href="#home" className="font-display text-xl font-bold text-soft">{personal.firstName}</a>
        <nav className="hidden gap-6 text-sm capitalize text-cream/80 sm:flex">{nav.map(n => <a key={n} href={`#${n}`} className="hover:text-blush">{n}</a>)}</nav>
      </header>
      <main><Hero /><About /><Skills /><Projects /><Journey /><Contact /></main>
    </>
  )
}
