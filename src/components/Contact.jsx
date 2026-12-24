import { useState } from 'react'
import Section from './Section'
import { profile } from '../data'

const input =
  'w-full border-b border-neutral-300 bg-transparent py-3 outline-none transition placeholder:text-neutral-400 focus:border-neutral-900 dark:border-neutral-700 dark:focus:border-white'

export default function Contact() {
  const [form, setForm] = useState({ name: '', message: '' })

  // Membuka aplikasi email pengunjung dengan pesan yang sudah terisi
  const onSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Halo dari ${form.name}`)
    const body = encodeURIComponent(form.message)
    
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <Section id="contact" index="06" title="Kontak">
      <div className="grid gap-12 md:grid-cols-2">
        <div className="reveal">
          <p className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Punya ide proyek?
            <br />
            <span className="text-neutral-400 dark:text-neutral-600">Mari bicara.</span>
          </p>
          <a href={`mailto:${profile.email}`} className="mt-8 inline-block break-all border-b border-current pb-1 text-lg font-medium transition hover:text-neutral-500">
            {profile.email}
          </a>
          <div className="mt-10 flex flex-wrap gap-3">
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-neutral-300 px-5 py-2 text-sm transition hover:bg-neutral-900 hover:text-white dark:border-neutral-700 dark:hover:bg-white dark:hover:text-neutral-900"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
        <form onSubmit={onSubmit} className="reveal space-y-6">
          <input required placeholder="Nama kamu" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={input} />
          <textarea
            required
            rows={5}
            placeholder="Pesan"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className={`${input} resize-none`}
          />
          <button
            type="submit"
            className="w-full rounded-full bg-neutral-900 py-4 text-sm font-medium text-white transition hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-300"
          >
            Kirim Pesan →
          </button>
        </form>
      </div>
    </Section>
  )
}
