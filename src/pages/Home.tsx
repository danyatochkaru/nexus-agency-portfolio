import { Suspense, lazy } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { services } from '../data/services'
import { testimonials } from '../data/testimonials'
import ProjectCard from '../components/ProjectCard'
import Reveal from '../components/Reveal'
import {
  serviceIcons,
  ArrowRightIcon,
  QuoteIcon,
} from '../components/icons'

// three.js выносим в отдельный чанк: он грузится асинхронно и не раздувает основной бандл
const HeroBackground = lazy(() => import('../components/HeroBackground'))

const stats = [
  { value: '10+', label: 'лет на рынке' },
  { value: '140+', label: 'реализованных проектов' },
  { value: '27', label: 'наград индустрии' },
  { value: '98%', label: 'клиентов возвращаются' },
]

const marqueeItems = [
  'Брендинг',
  'Веб-дизайн',
  'Разработка',
  'Motion-дизайн',
  'Стратегия',
  'Контент',
  'SMM',
  'Продуктовый дизайн',
]

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <Suspense fallback={null}>
        <HeroBackground />
      </Suspense>
      <div
        aria-hidden
        className="pointer-events-none absolute -top-48 right-[-10%] h-[480px] w-[480px] rounded-full bg-fuchsia-600/15 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-[-10%] h-[380px] w-[380px] rounded-full bg-cyan-500/10 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hero-scrim"
      />
      <div className="container-page relative py-24 md:py-32">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-sm text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Креативное агентство · работаем с 2016 года
          </span>
        </Reveal>

        <Reveal delay={100}>
          <h1 className="mt-7 max-w-4xl font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
            Бренды, которые <span className="text-gradient">движут</span> рынок
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text/75">
            Nexus — команда дизайнеров, разработчиков и стратегов. Упаковываем смыслы в
            айдентику, сайты и продукты, которые запоминаются с первого взгляда.
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-600 px-6 py-3.5 font-semibold text-white transition hover:opacity-90"
            >
              Смотреть работы
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-border px-6 py-3.5 font-semibold transition hover:border-accent hover:text-accent"
            >
              Обсудить проект
            </Link>
          </div>
        </Reveal>

        <Reveal delay={420}>
          <dl className="mt-16 grid grid-cols-2 gap-8 border-t border-border pt-10 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-3xl font-bold text-gradient md:text-4xl">
                  {s.value}
                </dt>
                <dd className="mt-1.5 text-sm text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}

function Marquee() {
  return (
    <section aria-hidden className="select-none overflow-hidden border-y border-border py-5">
      <div className="flex w-max animate-marquee font-display text-2xl font-medium text-muted/70">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center">
            {marqueeItems.map((item) => (
              <span key={item} className="mx-7 whitespace-nowrap">
                <span className="text-accent">✦</span> {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

function FeaturedWork() {
  const featured = projects.slice(0, 3)

  return (
    <section className="container-page py-24">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Портфолио
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">
              Избранные работы
            </h2>
          </div>
          <Link
            to="/work"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition hover:gap-2.5"
          >
            Все проекты <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {featured.map((project, i) => (
          <Reveal key={project.id} delay={i * 120}>
            <ProjectCard project={project} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function ServicesPreview() {
  return (
    <section className="border-y border-border bg-surface">
      <div className="container-page py-24">
        <Reveal>
          <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Услуги
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">
            Чем мы можем помочь
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.slice(0, 4).map((service, i) => {
            const Icon = serviceIcons[service.id]
            return (
              <Reveal key={service.id} delay={i * 100} className="h-full">
                <Link
                  to="/services"
                  className="group flex h-full flex-col rounded-2xl border border-border bg-elevated p-6 transition hover:-translate-y-1 hover:border-accent/60"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500/15 to-violet-600/15 text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold">{service.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{service.short}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent opacity-0 transition group-hover:opacity-100">
                    Подробнее <ArrowRightIcon className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="container-page py-24">
      <Reveal>
        <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          Отзывы
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">
          Что говорят клиенты
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial, i) => (
          <Reveal key={testimonial.id} delay={i * 100} className="h-full">
            <figure className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition hover:-translate-y-1 hover:border-accent/60">
              <QuoteIcon className="h-6 w-6 text-accent/40" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-text/80">
                {testimonial.quote}
              </blockquote>
              <figcaption className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                <div className="flex min-w-0 items-center gap-3">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    loading="lazy"
                    className="h-11 w-11 shrink-0 rounded-full object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{testimonial.name}</p>
                    <p className="mt-0.5 truncate text-xs text-muted">{testimonial.role}</p>
                    <p className="truncate text-xs font-medium text-muted">{testimonial.company}</p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                  {services.find((s) => s.id === testimonial.service)?.title}
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function CtaBand() {
  return (
    <section className="container-page py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-fuchsia-600/15 via-violet-600/10 to-cyan-500/10 px-8 py-16 text-center md:px-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 animate-float rounded-full bg-accent/20 blur-3xl"
          />
          <h2 className="relative mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight md:text-4xl">
            Готовы создать что-то <span className="text-gradient">выдающееся</span>?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-muted">
            Расскажите о задаче — ответим в течение 24 часов и предложим план действий.
          </p>
          <Link
            to="/contact"
            className="relative mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-600 px-7 py-3.5 font-semibold text-white transition hover:opacity-90"
          >
            Начать проект
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </Reveal>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <FeaturedWork />
      <ServicesPreview />
      <Testimonials />
      <CtaBand />
    </>
  )
}