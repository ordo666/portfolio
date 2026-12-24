import Section from './Section'
import { experience } from '../data'

export default function Experience() {
  return (
    <Section id="experience" index="04" title="Pengalaman">
      <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
        {experience.map((e) => (
          <div key={e.title} className="reveal group grid gap-2 py-8 md:grid-cols-4 md:gap-8">
            <div className="font-mono text-sm text-neutral-400">{e.period}</div>
            <div className="md:col-span-3">
              <h3 className="text-xl font-bold transition group-hover:translate-x-2">{e.title}</h3>
              <p className="text-sm text-neutral-500">{e.place}</p>
              <p className="mt-3 text-neutral-600 dark:text-neutral-400">{e.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
