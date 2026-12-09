import type { ReactNode } from 'react'
import Reveal from './Reveal'

export default function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: ReactNode
  description: string
}) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[640px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />
      <div className="container-page relative py-20 md:py-24">
        <Reveal>
          <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={90}>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight md:text-6xl">
            {title}
          </h1>
        </Reveal>
        <Reveal delay={180}>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{description}</p>
        </Reveal>
      </div>
    </section>
  )
}
