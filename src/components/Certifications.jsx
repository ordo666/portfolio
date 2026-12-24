import Section from './Section'
import { certifications } from '../data'

export default function Certifications() {
  return (
    <Section id="certifications" index="05" title="Sertifikasi">
      <div className="grid gap-4 sm:grid-cols-2">
        {certifications.map((c) => {
          const Tag = c.link ? 'a' : 'div'
          return (
            <Tag
              key={c.title}
              {...(c.link ? { href: c.link, target: '_blank', rel: 'noreferrer' } : {})}
              className="reveal group flex items-start gap-5 rounded-2xl border border-neutral-200 p-6 transition hover:border-neutral-900 dark:border-neutral-800 dark:hover:border-white"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-neutral-100 transition group-hover:bg-neutral-900 group-hover:text-white dark:bg-neutral-900 dark:group-hover:bg-white dark:group-hover:text-neutral-900">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="9" r="6" />
                  <path d="M8.5 14 7 22l5-3 5 3-1.5-8" />
                </svg>
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-bold leading-snug">{c.title}</h3>
                <p className="mt-1 text-sm text-neutral-500">{c.issuer}</p>
                <div className="mt-3 flex items-center justify-between gap-2 font-mono text-xs text-neutral-400">
                  <span>{c.date}</span>
                  {c.link && <span className="transition group-hover:text-neutral-900 dark:group-hover:text-white">Lihat sertifikat ↗</span>}
                </div>
              </div>
            </Tag>
          )
        })}
      </div>
    </Section>
  )
}
