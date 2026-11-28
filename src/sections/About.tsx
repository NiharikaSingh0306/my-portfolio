import Section from '../components/Section'
import { personal } from '../data/personal'
export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-5 md:grid-cols-3">
        {personal.about.map((c, i) => (
          <div key={c.title} className={`rounded-3xl border border-rose/30 bg-plum/80 p-6 shadow-lg shadow-black/30 ${i === 0 ? 'md:col-span-2' : ''}`}>
            <h3 className="text-2xl text-blush">{c.title}</h3>
            <p className="mt-2 text-cream/75">{c.text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
