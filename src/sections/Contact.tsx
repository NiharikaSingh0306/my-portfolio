import { useState } from 'react'
import { Github, Linkedin, Mail, Phone } from 'lucide-react'
import Section from '../components/Section'
import { personal as p } from '../data/personal'
export default function Contact() {
  const [f, setF] = useState({ name: '', message: '' })
  const href = `mailto:${p.email}?subject=${encodeURIComponent('Hello from ' + (f.name || 'your portfolio'))}&body=${encodeURIComponent(f.message)}`
  const input = 'w-full rounded-2xl border border-rose/40 bg-char/60 px-4 py-3 text-cream placeholder:text-cream/40 focus:border-blush focus:outline-none'
  const links = [
    { icon: Mail, label: p.email, url: `mailto:${p.email}` }, { icon: Phone, label: p.phone, url: `tel:${p.phone}` },
    { icon: Github, label: 'GitHub', url: p.github }, { icon: Linkedin, label: 'LinkedIn', url: p.linkedin },
  ].filter(l => l.url)
  return (
    <Section id="contact" title="Have an interesting idea? Let’s build something.">
      <div className="grid gap-8 md:grid-cols-2">
        <ul className="space-y-3">
          {links.map(l => <li key={l.label}><a href={l.url} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-mauve/30 bg-plum/70 px-5 py-4 transition hover:border-blush"><l.icon size={18} className="text-blush" />{l.label}</a></li>)}
        </ul>
        <div className="space-y-3 rounded-3xl border border-rose/30 bg-plum/80 p-6">
          <input className={input} placeholder="Your name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} />
          <textarea className={`${input} h-32`} placeholder="Your message" value={f.message} onChange={e => setF({ ...f, message: e.target.value })} />
          <a href={href} className="block rounded-full bg-gradient-to-r from-rose to-lav py-3 text-center font-medium text-char">Send via email</a>
        </div>
      </div>
      <p className="mt-16 text-center text-sm text-cream/50">© {new Date().getFullYear()} {p.name}</p>
    </Section>
  )
}
