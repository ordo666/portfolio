import { profile, skills } from '../data'

export default function Hero() {
  const words = skills.flatMap((s) => s.items)
  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-16 pb-24">
      <div className="grain pointer-events-none absolute inset-0 text-neutral-300 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)] dark:text-neutral-800" />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
        <p className="reveal mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-300 px-3 py-1 font-mono text-xs text-neutral-500 dark:border-neutral-700">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neutral-900 dark:bg-white" />
          Tersedia untuk proyek baru
        </p>
        <h1 className="reveal text-5xl font-extrabold leading-[0.95] tracking-tighter sm:text-7xl lg:text-8xl">
          Halo, saya
          <br />
          <span className="text-neutral-400 dark:text-neutral-600">{profile.name}.</span>
        </h1>
        <p className="reveal mt-8 max-w-xl text-lg text-neutral-600 sm:text-xl dark:text-neutral-400">
          <span className="font-semibold text-neutral-900 dark:text-white">{profile.role}</span> — {profile.tagline}
        </p>
        <div className="reveal mt-10 flex flex-wrap gap-3">
          <a href="#projects" className="rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-300">
            Lihat Proyek →
          </a>
          <a href="/cv-mulyadi.pdf" download="CV-Mulyadi.pdf" className="rounded-full border border-neutral-300 px-6 py-3 text-sm font-medium transition hover:border-neutral-900 dark:border-neutral-700 dark:hover:border-white">
            Download Cv
            <download size={20} />
          </a>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 overflow-hidden border-y border-neutral-200 py-4 dark:border-neutral-800">
        <div className="marquee flex w-max gap-10 whitespace-nowrap font-mono text-sm uppercase tracking-widest text-neutral-400">
          {[...words, ...words].map((w, i) => (
            <span key={i}>
              {w} <span className="ml-10">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
