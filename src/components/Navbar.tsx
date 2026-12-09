import { useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useUiStore } from '../store/useUiStore'
import { MenuIcon, CloseIcon } from './icons'

export const navItems = [
  { to: '/', label: 'Главная' },
  { to: '/about', label: 'О нас' },
  { to: '/services', label: 'Услуги' },
  { to: '/work', label: 'Работы' },
  { to: '/contact', label: 'Контакты' },
]

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="Nexus Agency — на главную">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-fuchsia-500 via-violet-500 to-cyan-400 font-display text-base font-bold text-zinc-950">
        N
      </span>
      <span className="font-display text-lg font-semibold tracking-tight">
        nexus<span className="text-accent">.</span>
      </span>
    </Link>
  )
}

function linkClass({ isActive }: { isActive: boolean }) {
  return [
    'rounded-lg px-3 py-2 text-sm font-medium transition',
    isActive ? 'bg-elevated text-accent' : 'text-muted hover:text-text',
  ].join(' ')
}

/** Десктопные ссылки: фон активного рисует отдельный индикатор, а не класс */
function desktopLinkClass({ isActive }: { isActive: boolean }) {
  return [
    'relative rounded-lg px-3 py-2 text-sm font-medium transition',
    isActive ? 'text-accent' : 'text-muted hover:text-text',
  ].join(' ')
}

/** Десктоп-навигация с индикатором, который перетаскивается между активными кнопками */
function DesktopNav() {
  const navRef = useRef<HTMLElement | null>(null)
  const linkRefs = useRef<Array<HTMLAnchorElement | null>>([])
  const [indicator, setIndicator] = useState<{
    left: number
    top: number
    width: number
    height: number
  } | null>(null)

  const pathname = useLocation().pathname
  const activeIndex = navItems.findIndex((item) =>
    item.to === '/' ? pathname === '/' : pathname.startsWith(item.to),
  )

  useLayoutEffect(() => {
    const nav = navRef.current
    if (!nav) return

    const update = () => {
      const link = linkRefs.current[activeIndex]
      if (!link || link.offsetParent === null) {
        setIndicator(null)
        return
      }
      setIndicator({
        left: link.offsetLeft,
        top: link.offsetTop,
        width: link.offsetWidth,
        height: link.offsetHeight,
      })
    }

    update()
    // Пересчёт при изменении размера навигации (например, после загрузки шрифтов)
    const observer = new ResizeObserver(update)
    observer.observe(nav)
    document.fonts?.ready.then(update).catch(() => {})

    return () => observer.disconnect()
  }, [activeIndex])

  return (
    <nav
      ref={navRef}
      className="relative hidden items-center gap-1 md:flex"
      aria-label="Основная навигация"
    >
      {indicator && (
        <span
          aria-hidden
          className="absolute rounded-lg bg-elevated transition-[left,width] duration-300 ease-out motion-reduce:transition-none"
          style={{
            left: indicator.left,
            top: indicator.top,
            width: indicator.width,
            height: indicator.height,
          }}
        />
      )}
      {navItems.map((item, i) => (
        <NavLink
          key={item.to}
          to={item.to}
          ref={(el) => {
            linkRefs.current[i] = el
          }}
          className={desktopLinkClass}
          end={item.to === '/'}
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}

export default function Navbar() {
  const { menuOpen, toggleMenu, closeMenu } = useUiStore()

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-bg/80 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />

        <DesktopNav />

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden rounded-lg bg-gradient-to-r from-fuchsia-500 to-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 sm:block"
          >
            Обсудить проект
          </Link>
          <button
            type="button"
            onClick={toggleMenu}
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition hover:text-text md:hidden"
          >
            {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="absolute inset-x-0 top-full border-t border-border bg-bg px-5 pb-4 pt-2 md:hidden"
          aria-label="Мобильная навигация"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={closeMenu}
              className={linkClass}
              end={item.to === '/'}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
