import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { services } from '../data/services'
import { useContactStore } from '../store/useContactStore'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { CheckIcon, MailIcon, PhoneIcon, PinIcon } from '../components/icons'

const inputClass =
  'w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none transition placeholder:text-muted/60 focus:border-accent'

const contactInfo = [
  { icon: MailIcon, label: 'Почта', value: 'hello@nexus.agency', href: 'mailto:hello@nexus.agency' },
  { icon: PhoneIcon, label: 'Телефон', value: '+7 (495) 123-45-67', href: 'tel:+74951234567' },
  { icon: PinIcon, label: 'Адрес', value: 'Москва, Большая Новаторская, 7' },
]

function ContactForm() {
  const { name, email, service, message, consent, errors, submitted, setField, submit, reset, clearErrors } =
    useContactStore()

  // При уходе со страницы контактов сбрасываем устаревшие сообщения
  // валидации — при возвращении форма должна быть «чистой»
  useEffect(() => clearErrors, [])

  if (submitted) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-border bg-surface px-8 py-16 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500/20 to-violet-600/20 text-accent">
          <CheckIcon className="h-7 w-7" />
        </span>
        <h2 className="mt-6 font-display text-2xl font-bold">Заявка отправлена!</h2>
        <p className="mt-2 max-w-sm text-muted">
          Спасибо, {name || 'друг'}! Мы свяжемся с вами в течение 24 часов.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-8 rounded-xl border border-border px-5 py-2.5 text-sm font-medium transition hover:border-accent hover:text-accent"
        >
          Отправить ещё одну
        </button>
      </div>
    )
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        submit()
      }}
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
            Имя
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setField('name', e.target.value)}
            placeholder="Как к вам обращаться?"
            className={inputClass}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <p className="mt-1.5 text-sm text-rose-500">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setField('email', e.target.value)}
            placeholder="you@company.com"
            className={inputClass}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <p className="mt-1.5 text-sm text-rose-500">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="service" className="mb-1.5 block text-sm font-medium">
          Какая услуга интересует?
        </label>
        <select
          id="service"
          value={service}
          onChange={(e) => setField('service', e.target.value)}
          className={inputClass}
        >
          <option value="">Не выбрана</option>
          {services.map((s) => (
            <option key={s.id} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Другое">Другое</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
          Расскажите о задаче
        </label>
        <textarea
          id="message"
          rows={5}
          value={message}
          onChange={(e) => setField('message', e.target.value)}
          placeholder="Бизнес, цель, сроки, бюджет — любые детали"
          className={`${inputClass} resize-y`}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && <p className="mt-1.5 text-sm text-rose-500">{errors.message}</p>}
      </div>

      <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-muted">
        <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setField('consent', e.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border border-border bg-surface transition-colors duration-200 checked:border-transparent checked:bg-gradient-to-br checked:from-fuchsia-500 checked:to-violet-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg aria-invalid:border-rose-500"
          />
          <CheckIcon className="pointer-events-none absolute h-3 w-3 text-white opacity-0 transition-opacity duration-200 peer-checked:opacity-100" />
        </span>
        <span>
          Я согласен(а) с{' '}
          <Link to="/privacy" className="text-accent transition hover:opacity-80">
            политикой конфиденциальности
          </Link>{' '}
          и даю{' '}
          <Link to="/consent" className="text-accent transition hover:opacity-80">
            согласие на обработку персональных данных
          </Link>
          .
        </span>
      </label>
      {errors.consent && <p className="-mt-2 text-sm text-rose-500">{errors.consent}</p>}

      <button
        type="submit"
        className="w-full rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-600 px-6 py-3.5 font-semibold text-white transition hover:opacity-90"
      >
        Отправить заявку
      </button>
    </form>
  )
}

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Контакты"
        title={
          <>
            С чего <span className="text-gradient">начнём?</span>
          </>
        }
        description="Расскажите о проекте — ответим в течение 24 часов и предложим план действий."
      />

      <section className="container-page grid gap-12 py-24 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <ContactForm />
        </Reveal>

        <div className="space-y-4 lg:col-span-2">
          {contactInfo.map((item, i) => (
            <Reveal key={item.label} delay={i * 100}>
              <div className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500/15 to-violet-600/15 text-accent">
                <item.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm text-muted">{item.label}</p>
                {item.href ? (
                  <a href={item.href} className="font-medium transition hover:text-accent">
                    {item.value}
                  </a>
                ) : (
                  <p className="font-medium">{item.value}</p>
                )}
              </div>
            </div>
            </Reveal>
          ))}

          <Reveal delay={300}>
            <div className="rounded-2xl border border-border bg-gradient-to-br from-fuchsia-600/10 via-violet-600/10 to-transparent p-5">
              <p className="font-display font-semibold">Отвечаем быстро</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Пн–Пт с 10:00 до 19:00 МСК. Письмо в любое время — ответ в течение 24 часов.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
