import { projects } from '../data/projects'
import { CATEGORIES, useWorkStore } from '../store/useWorkStore'
import PageHeader from '../components/PageHeader'
import ProjectCard from '../components/ProjectCard'
import Reveal from '../components/Reveal'

export default function Work() {
  const { category, setCategory } = useWorkStore()

  const visible =
    category === 'Все' ? projects : projects.filter((p) => p.category === category)

  return (
    <>
      <PageHeader
        eyebrow="Работы"
        title={
          <>
            Проекты, которыми мы <span className="text-gradient">гордимся</span>
          </>
        }
        description="Небольшая выборка из портфолио: брендинг, сайты, motion и контент для компаний из разных индустрий."
      />

      <section className="container-page py-24">
        <Reveal>
          <div
            role="group"
            aria-label="Фильтр проектов по категории"
            className="flex flex-wrap gap-2.5"
          >
            {CATEGORIES.map((c) => {
              const active = c === category
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  aria-pressed={active}
                  className={[
                    'rounded-full border px-4 py-2 text-sm font-medium transition',
                    active
                      ? 'border-accent bg-accent/10 text-accent'
                      : 'border-border text-muted hover:border-accent/50 hover:text-text',
                  ].join(' ')}
                >
                  {c}
                </button>
              )
            })}
          </div>
        </Reveal>

        <p className="mt-6 text-sm text-muted">
          Показано {visible.length} из {projects.length} проектов
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, i) => (
            <Reveal key={project.id} delay={i * 100}>
              <ProjectCard project={project} index={i} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}