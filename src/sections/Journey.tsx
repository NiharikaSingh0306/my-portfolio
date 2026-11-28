import Section from '../components/Section'
import { education } from '../data/education'
import { experience, achievements } from '../data/experience'
export default function Journey() {
  return (
    <Section id="journey" title="Experience & education">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h3 className="mb-5 text-2xl text-blush">Experience</h3>
          <ol className="space-y-6 border-l border-rose/40 pl-6">
            {experience.map(e => (
              <li key={e.role + e.org} className="relative">
                <span className="absolute -left-[31px] top-2 h-2.5 w-2.5 rounded-full bg-blush shadow-[0_0_10px_#E9A0AD]" />
                <p className="text-sm text-lav">{e.period}</p>
                <h4 className="text-xl font-semibold">{e.role}, {e.org}</h4>
                <ul className="mt-1 list-disc space-y-1 pl-4 text-sm text-cream/75">{e.points.map(x => <li key={x}>{x}</li>)}</ul>
              </li>
            ))}
          </ol>
        </div>
        <div className="space-y-8">
          <div>
            <h3 className="mb-5 text-2xl text-blush">Education</h3>
            {education.map(e => (
              <div key={e.school} className="mb-4 rounded-3xl border border-rose/30 bg-plum/80 p-5">
                <p className="text-sm text-lav">{e.period}</p>
                <h4 className="text-xl font-semibold">{e.school}</h4>
                <p className="text-sm text-cream/80">{e.degree}</p>
                <p className="mt-1 text-sm text-cream/65">{e.detail}</p>
              </div>
            ))}
          </div>
          <div>
            <h3 className="mb-4 text-2xl text-blush">Achievements</h3>
            <ul className="space-y-2 text-sm text-cream/80">{achievements.map(a => <li key={a} className="rounded-2xl bg-mauve/15 px-4 py-2.5">{a}</li>)}</ul>
          </div>
        </div>
      </div>
    </Section>
  )
}
