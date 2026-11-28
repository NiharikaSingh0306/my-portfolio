import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Section from '../components/Section'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'
export default function Projects() {
  const ref = useRef<HTMLDivElement>(null)
  const drag = useRef({ down: false, x: 0, left: 0 })
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * 480, behavior: 'smooth' })
  const end = () => { drag.current.down = false; if (ref.current) ref.current.style.scrollSnapType = '' }
  const arrow = 'rounded-full border border-rose/50 p-2.5 text-soft transition hover:bg-rose/20'
  return (
    <Section id="projects" title="Projects">
      <div className="mb-4 flex justify-end gap-2">
        <button className={arrow} onClick={() => scroll(-1)} aria-label="Previous projects"><ChevronLeft /></button>
        <button className={arrow} onClick={() => scroll(1)} aria-label="Next projects"><ChevronRight /></button>
      </div>
      <div ref={ref} className="hide-sb flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto pb-6 pt-2 active:cursor-grabbing"
        onPointerDown={e => { if (e.pointerType !== 'mouse') return; drag.current = { down: true, x: e.clientX, left: ref.current!.scrollLeft }; ref.current!.style.scrollSnapType = 'none' }}
        onPointerMove={e => { if (drag.current.down) ref.current!.scrollLeft = drag.current.left - (e.clientX - drag.current.x) }}
        onPointerUp={end} onPointerLeave={end}>
        {projects.map(p => <ProjectCard key={p.title} p={p} />)}
      </div>
    </Section>
  )
}
