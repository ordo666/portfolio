import Section from './Section'
import { projects } from '../data'

export default function Projects() {
  return (
    <Section id="projects" index="03" title="Proyek Pilihan">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <a
            key={p.title}
            href={p.link}
            className="reveal group flex flex-col rounded-2xl border border-neutral-200 p-8 transition duration-300 hover:-translate-y-1 hover:bg-neutral-900 hover:text-white dark:border-neutral-800 dark:hover:bg-white dark:hover:text-neutral-900"
          >
            <div className="mb-16 flex items-start justify-between">
              <span className="font-mono text-sm text-neutral-400">
                {String(i + 1).padStart(2, '0')} / {p.year}
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-current text-lg transition duration-300 group-hover:rotate-45">
                ↗
              </span>
            </div>
            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">{p.title}</h3>
            <p className="mt-3 text-neutral-500 group-hover:text-neutral-300 dark:group-hover:text-neutral-600">{p.desc}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {p.tags.map((t) => (
                <span key={t} className="font-mono text-xs uppercase tracking-wider text-neutral-400">
                  #{t}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </Section>
  )
}
