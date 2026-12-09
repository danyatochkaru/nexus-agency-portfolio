import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { ArrowRightIcon } from '../components/icons'

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <Reveal>
        <p className="font-display text-7xl font-bold text-gradient md:text-9xl">404</p>
      </Reveal>
      <Reveal delay={120}>
        <h1 className="mt-6 font-display text-2xl font-bold tracking-tight md:text-3xl">
          Такой страницы не существует
        </h1>
      </Reveal>
      <Reveal delay={220}>
        <p className="mt-3 max-w-md text-muted">
          Возможно, ссылка устарела или страница переехала. Вернёмся туда, где есть
          смысл?
        </p>
      </Reveal>
      <Reveal delay={320}>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-600 px-6 py-3.5 font-semibold text-white transition hover:opacity-90"
        >
          На главную
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </Reveal>
    </section>
  )
}