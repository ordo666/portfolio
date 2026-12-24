import Section from './Section'
import { skills } from '../data'

export default function Skills() {
  return (
    <Section id="skills" index="02" title="Keahlian">
      <div className="grid gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 md:grid-cols-3 dark:border-neutral-800 dark:bg-neutral-800">
        {skills.map((s) => (
          <div key={s.group} className="reveal bg-white p-8 dark:bg-neutral-950">
            <h3 className="mb-6 font-mono text-sm uppercase tracking-widest text-neutral-400">{s.group}</h3>
            <div className="flex flex-wrap gap-2">
              {s.items.map((item) => (
                <span
                  key={item}
                  className="cursor-default rounded-full border border-neutral-300 px-4 py-1.5 text-sm transition hover:bg-neutral-900 hover:text-white dark:border-neutral-700 dark:hover:bg-white dark:hover:text-neutral-900"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
