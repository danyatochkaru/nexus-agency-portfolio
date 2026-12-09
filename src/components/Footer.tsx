import { Link } from 'react-router-dom'
import { useUiStore } from '../store/useUiStore'
import { navItems } from './Navbar'
import { MailIcon, PhoneIcon, PinIcon, SunIcon, MoonIcon } from './icons'

const legalDocs = [
  { label: 'Политика конфиденциальности', to: '/privacy' },
  { label: 'Обработка персональных данных', to: '/consent' },
]

function ThemeToggle() {
  const { theme, toggleTheme } = useUiStore()
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition hover:border-accent hover:text-accent"
    >
      {theme === 'dark' ? <SunIcon className="h-4.5 w-4.5" /> : <MoonIcon className="h-4.5 w-4.5" />}
    </button>
  )
}

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-page grid gap-10 py-14 md:grid-cols-3">
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-fuchsia-500 via-violet-500 to-cyan-400 font-display text-base font-bold text-zinc-950">
              N
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">
              nexus<span className="text-accent">.</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Креативное агентство. Создаём бренды, сайты и продукты, которые запоминаются и
            работают на результат.
          </p>
          <div className="mt-5 flex flex-col gap-2.5">
            {legalDocs.map((doc) => (
              <Link
                key={doc.to}
                to={doc.to}
                className="text-sm text-muted transition hover:text-accent"
              >
                {doc.label}
              </Link>
            ))}
          </div>
        </div>

        <nav aria-label="Навигация в подвале">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted">
            Навигация
          </h2>
          <ul className="mt-4 space-y-2.5">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-sm text-muted transition hover:text-text">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted">
            Контакты
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li>
              <a
                href="mailto:hello@nexus.agency"
                className="flex items-center gap-2.5 transition hover:text-text"
              >
                <MailIcon className="h-4 w-4 text-accent" />
                hello@nexus.agency
              </a>
            </li>
            <li>
              <a
                href="tel:+74951234567"
                className="flex items-center gap-2.5 transition hover:text-text"
              >
                <PhoneIcon className="h-4 w-4 text-accent" />
                +7 (495) 123-45-67
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <PinIcon className="h-4 w-4 text-accent" />
              Москва, Большая Новаторская, 7
            </li>
          </ul>
          <div className="mt-6">
            <ThemeToggle />
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Nexus Agency. Все права защищены.</p>
          <p>Сделано danyatochka.ru</p>
        </div>
      </div>
    </footer>
  )
}
