import { ExternalLink, Github, FileText } from 'lucide-react'
import type { Project } from '../data/projects'
export default function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="flex h-64 w-[86vw] max-w-[680px] shrink-0 snap-start overflow-hidden rounded-3xl border border-rose/40 bg-plum shadow-xl shadow-black/40 transition duration-300 hover:-translate-y-1.5 hover:border-blush sm:w-[600px] md:w-[680px]">
      <div className="flex w-4/5 flex-col p-5 md:p-6">
        <h3 className="text-2xl font-semibold leading-tight text-soft">{p.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm text-cream/75">{p.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {p.tags.slice(0, 5).map(t => <span key={t} className="rounded-full bg-mauve/20 px-2.5 py-0.5 text-xs text-lav">{t}</span>)}
        </div>
        <div className="mt-auto flex flex-wrap gap-4 text-sm">
          {p.github && (
            <a
              href={p.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-blush hover:text-soft"
            >
              <Github size={15} />
              GitHub
            </a>
          )}

          {p.demo && (
            <a
              href={p.demo}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-blush hover:text-soft"
            >
              <ExternalLink size={15} />
              Live Demo
            </a>
          )}

          {p.paper && (
            <a
              href={p.paper}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-blush hover:text-soft"
            >
              <FileText size={15} />
              Research Paper
            </a>
          )}

          {p.report && (
            <a
              href={p.report}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-blush hover:text-soft"
            >
              <FileText size={15} />
              Project Report
            </a>
          )}
        </div>
      </div>
      <div className="w-1/5">
        {p.image ? <img
          src={`${import.meta.env.BASE_URL}${p.image?.replace(/^\//, '')}`}
          alt={p.title}
          className="h-full w-full object-cover"
          draggable={false}
        />
          : <div className="h-full w-full bg-gradient-to-br from-mauve/60 via-rose/40 to-plum" />}
      </div>
    </article>
  )
}
