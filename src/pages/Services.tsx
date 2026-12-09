import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { services } from '../data/services'
import { serviceIcons, CheckIcon, ArrowRightIcon } from '../components/icons'

const process = [
  {
    step: '01',
    title: 'Погружение',
    text: 'Изучаем бизнес, аудиторию и конкурентов. Фиксируем цели и критерии успеха.',
  },
  {
    step: '02',
    title: 'Стратегия',
    text: 'Формулируем позиционирование, ядро айдентики и коммуникационную платформу.',
  },
  {
    step: '03',
    title: 'Дизайн',
    text: 'Прототипируем и отрисовываем ключевые экраны, собираем дизайн-систему.',
  },
  {
    step: '04',
    title: 'Запуск',
    text: 'Разрабатываем, тестируем и выводим продукт. Сопровождаем после релиза.',
  },
]

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="Услуги"
        title={
          <>
            Полный цикл — от идеи <span className="text-gradient">до метрик</span>
          </>
        }
        description="Каждый проект уникален, но подход системный: стратегия, дизайн, разработка и поддержка. Ниже — направления, в которых мы сильнее всего."
      />

      <section className="container-page py-24">
        <Reveal>
          <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Направления
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">
            Чем мы занимаемся
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = serviceIcons[service.id]
            return (
              <Reveal key={service.id} delay={i * 80} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-border bg-surface p-7 transition hover:border-accent/50">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500/15 to-violet-600/15 text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold">{service.title}</h3>
                  <p className="mt-1 text-sm font-medium text-gradient">{service.short}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-border pt-5">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-muted">
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}

          <Reveal delay={services.length * 80} className="h-full">
            <Link
              to="/contact"
              className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-gradient-to-br from-fuchsia-600/15 via-violet-600/10 to-cyan-500/10 p-7 transition hover:border-accent/50"
            >
              <div>
                <h3 className="font-display text-xl font-bold">Не нашли нужное?</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Расскажите о задаче — соберём команду под ваш проект и предложим план работ.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-2 border-t border-border pt-5 font-medium text-accent">
                Обсудить проект
                <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-page py-24">
          <Reveal>
            <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Процесс
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">
              Как мы работаем
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 100} className="h-full">
                <div className="h-full rounded-2xl border border-border bg-elevated p-6">
                  <span className="font-display text-sm font-bold text-gradient">{p.step}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}