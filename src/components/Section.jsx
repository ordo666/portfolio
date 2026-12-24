export default function Section({ id, index, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-16 px-4 py-24 sm:px-6 sm:py-32">
      <div className="reveal mb-12 flex items-baseline gap-4 border-b border-neutral-200 pb-4 dark:border-neutral-800">
        <span className="font-mono text-sm text-neutral-400">{index}</span>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      </div>
      {children}
    </section>
  )
}
