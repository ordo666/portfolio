import { useState } from 'react'
import Section from './Section'
import { profile } from '../data'

export default function About() {
  const initials = profile.name.split(' ').map((n) => n[0]).join('')
  const [photoOk, setPhotoOk] = useState(Boolean(profile.photo))
  return (
    <Section id="about" index="01" title="Tentang Saya">
      <div className="grid gap-12 md:grid-cols-5">
        <div className="reveal md:col-span-2">
          <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-100 dark:bg-neutral-900">
            {photoOk ? (
              <img
                src={profile.photo}
                alt={profile.name}
                onError={() => setPhotoOk(false)}
                className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-9xl font-extrabold text-neutral-300 transition duration-500 group-hover:scale-110 dark:text-neutral-700">
                {initials}
              </div>
            )}
            <div className="absolute bottom-4 left-4 rounded-full bg-white px-3 py-1 font-mono text-xs dark:bg-neutral-950">
              ● {profile.location}
            </div>
          </div>
        </div>
        <div className="md:col-span-3">
          {profile.about.map((p, i) => (
            <p key={i} className="reveal mb-6 text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
              {p}
            </p>
          ))}
          <div className="reveal mt-10 grid grid-cols-3 divide-x divide-neutral-200 border-y border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
            {profile.stats.map((s) => (
              <div key={s.label} className="px-2 py-6 text-center sm:px-4">
                <div className="text-3xl font-extrabold sm:text-4xl">{s.value}</div>
                <div className="mt-1 text-xs text-neutral-500 sm:text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
