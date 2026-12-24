import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-neutral-500 sm:flex-row sm:px-6">
        <p>
          © {new Date().getFullYear()} {profile.name}. Dibuat dengan React &amp; Tailwind.
        </p>
        <a href="#" className="font-mono transition hover:text-neutral-900 dark:hover:text-white">
          Kembali ke atas ↑
        </a>
      </div>
    </footer>
  )
}
