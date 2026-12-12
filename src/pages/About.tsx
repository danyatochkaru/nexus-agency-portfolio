import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { ArrowRightIcon } from '../components/icons'

const values = [
  {
    title: 'Смелость',
    text: 'Не боимся экспериментов и нестандартных решений. Шаблоны — не наш путь.',
  },
  {
    title: 'Ремесло',
    text: 'Каждый пиксель и каждая строчка кода выверены. Качество для нас — стандарт, а не опция.',
  },
  {
    title: 'Партнёрство',
    text: 'Мы не исполнители, а партнёры. Вникаем в бизнес клиента и растим его вместе с ним.',
  },
  {
    title: 'Результат',
    text: 'Красивая картинка — это хорошо, но мы отвечаем за метрики: рост, узнаваемость, продажи.',
  },
]

const team = [
  {
    name: 'Аня Ветрова',
    role: 'Арт-директор',
    gradient: 'from-fuchsia-500 to-violet-600',
    photo: '/images/team/anya-vetrova.jpg',
  },
  {
    name: 'Марк Гольцев',
    role: 'Head of Design',
    gradient: 'from-cyan-500 to-blue-600',
    photo: '/images/team/mark-goltsev.jpg',
  },
  {
    name: 'Лена Осипова',
    role: 'Бренд-стратег',
    gradient: 'from-amber-500 to-orange-600',
    photo: '/images/team/lena-osipova.jpg',
  },
  {
    name: 'Тимур Расулов',
    role: 'Lead Developer',
    gradient: 'from-emerald-500 to-teal-600',
    photo: '/images/team/timur-rasulov.jpg',
  },
  {
    name: 'Даша Ким',
    role: 'Motion-дизайнер',
    gradient: 'from-rose-500 to-pink-600',
    photo: '/images/team/dasha-kim.jpg',
  },
  {
    name: 'Игорь Северов',
    role: 'Аккаунт-менеджер',
    gradient: 'from-indigo-500 to-purple-600',
    photo: '/images/team/igor-severov.jpg',
  },
]

const numbers = [
  { value: '10', label: 'лет агентства' },
  { value: '140+', label: 'проектов' },
  { value: '27', label: 'наград' },
  { value: '6', label: 'стран-клиентов' },
]

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="О нас"
        title={
          <>
            Мы — Nexus, точка <span className="text-gradient">сборки</span> смыслов
          </>
        }
        description="Дизайн, код и стратегия в одной команде. Собираем разрозненные идеи в цельные бренды и продукты, которые любят пользователи и уважают рынки."
      />

      <section className="container-page py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight md:text-4xl">
              Хороший дизайн — это не украшение. Это инструмент, который решает бизнес-задачи.
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <div className="space-y-5 text-muted leading-relaxed">
              <p>
                Nexus основан в 2016 году как небольшая студия из трёх человек. Сегодня нас
                двенадцать: дизайнеры, разработчики, стратеги и motion-художники. Мы работаем
                с финтехом, EdTech, ритейлом и культурными проектами — от стартапов на
                ранней стадии до федеральных брендов.
              </p>
              <p>
                Наш подход простой: сначала разбираемся в задаче и бизнесе клиента, потом
                придумываем решение, и только потом красим его. Поэтому наши бренды не просто
                красивые — они работают.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <img
            src="/images/office.jpg"
            alt="Офис команды Nexus: рабочее пространство с рабочими местами и зонами для встреч"
            loading="lazy"
            className="mt-12 w-full rounded-3xl border border-border object-cover aspect-[21/9]"
          />
        </Reveal>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-page py-24">
          <Reveal>
            <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Ценности
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">
              На чём мы строим работу
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 100} className="h-full">
                <div className="h-full rounded-2xl border border-border bg-elevated p-6">
                  <span className="font-display text-sm font-bold text-gradient">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-24">
        <Reveal>
          <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Команда
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">
            Люди, которые всё это делают
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={i * 80} className="h-full">
              <div className="flex h-full items-center gap-4 rounded-2xl border border-border bg-surface p-5">
                <span
                  className={`relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br ${member.gradient} font-display text-lg font-bold text-white`}
                >
                  <img
                    src={member.photo}
                    alt={member.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full rounded-full object-cover"
                  />
                </span>
                <div>
                  <h3 className="font-display font-semibold">{member.name}</h3>
                  <p className="text-sm text-muted">{member.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-page grid gap-8 py-16 text-center sm:grid-cols-2 lg:grid-cols-4">
          {numbers.map((n, i) => (
            <Reveal key={n.label} delay={i * 90}>
              <div>
                <p className="font-display text-4xl font-bold text-gradient md:text-5xl">{n.value}</p>
                <p className="mt-2 text-sm text-muted">{n.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-page py-24 text-center">
        <Reveal>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            Хотите узнать нас ближе?
          </h2>
          <Link
            to="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-600 px-7 py-3.5 font-semibold text-white transition hover:opacity-90"
          >
            Связаться с нами
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>
    </>
  )
}