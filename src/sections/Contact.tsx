import { Github, Linkedin, Mail, Phone } from 'lucide-react'
import Section from '../components/Section'
import { personal as p } from '../data/personal'
export default function Contact() {
  const links = [
    { icon: Mail, label: p.email, url: `mailto:${p.email}` }, { icon: Phone, label: p.phone, url: `tel:${p.phone}` },
    { icon: Github, label: 'GitHub', url: p.github }, { icon: Linkedin, label: 'LinkedIn', url: p.linkedin },
  ].filter(l => l.url)
  return (
    <Section id="contact" title="Have an interesting idea? Let’s build something.">
      <div className="mx-auto max-w-xl">
        <ul className="space-y-3">
          {links.map(l => (
            <li key={l.label}>
              <a
                href={l.url}
                target={l.url.startsWith('mailto:') || l.url.startsWith('tel:') ? undefined : '_blank'}
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-mauve/30 bg-plum/70 px-5 py-4 transition hover:border-blush"
              >
                <l.icon size={18} className="text-blush" />
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-16 text-center text-sm text-cream/50">© {new Date().getFullYear()} {p.name}</p>
    </Section>
  )
}
