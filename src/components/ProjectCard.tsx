import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'
import { ArrowUpRightIcon } from './icons'

export default function ProjectCard({
  project,
  index,
}: {
  project: Project
  index: number
}) {
  const number = String(index + 1).padStart(2, '0')

  return (
    <Link
      to="/work"
      className="group block overflow-hidden rounded-2xl border border-border bg-surface transition hover:-translate-y-1 hover:border-accent/60"
    >
      <div
        className={`relative flex aspect-[4/3] items-end overflow-hidden bg-gradient-to-br ${project.gradient} p-5`}
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-zinc-950/70 to-transparent"
        />
        <span className="absolute right-5 top-4 z-10 font-display text-5xl font-bold text-white/25">
          {number}
        </span>
        <span className="absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-white/15 blur-2xl transition group-hover:scale-125" />
        <span className="relative z-10 rounded-full bg-zinc-950/40 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          {project.category}
        </span>
      </div>
      <div className="flex items-start justify-between gap-4 p-5">
        <div>
          <h3 className="font-display text-lg font-semibold tracking-tight">{project.title}</h3>
          <p className="mt-1 text-sm text-muted">
            {project.client} · {project.year}
          </p>
        </div>
        <ArrowUpRightIcon className="mt-1 h-5 w-5 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
      </div>
    </Link>
  )
}
