import type { Category } from '../store/useWorkStore'

export type Project = {
  id: string
  title: string
  client: string
  category: Exclude<Category, 'Все'>
  year: number
  gradient: string
  tags: string[]
}

export const projects: Project[] = [
  {
    id: 'aurora',
    title: 'Aurora Fintech',
    client: 'Aurora Bank',
    category: 'Брендинг',
    year: 2025,
    gradient: 'from-fuchsia-600 via-purple-600 to-indigo-600',
    tags: ['Айдентика', 'Лого', 'Гайдлайн'],
  },
  {
    id: 'orbita',
    title: 'Orbita Studio',
    client: 'Orbita',
    category: 'Веб-дизайн',
    year: 2025,
    gradient: 'from-cyan-500 via-sky-500 to-blue-600',
    tags: ['Сайт', 'UI-кит', 'Дизайн-система'],
  },
  {
    id: 'terem',
    title: 'Теремок',
    client: 'Ресторанная сеть',
    category: 'Брендинг',
    year: 2024,
    gradient: 'from-amber-500 via-orange-500 to-red-600',
    tags: ['Ребрендинг', 'Упаковка', 'Меню'],
  },
  {
    id: 'pulse',
    title: 'Pulse Fitness',
    client: 'Pulse',
    category: 'Motion',
    year: 2024,
    gradient: 'from-rose-500 via-pink-500 to-fuchsia-600',
    tags: ['Лого-моушен', 'Промо', 'Соцсети'],
  },
  {
    id: 'nokta',
    title: 'Nokta Education',
    client: 'Nokta',
    category: 'Веб-дизайн',
    year: 2024,
    gradient: 'from-emerald-500 via-teal-500 to-cyan-600',
    tags: ['EdTech', 'Сайт', 'Личный кабинет'],
  },
  {
    id: 'vega',
    title: 'Vega Records',
    client: 'Vega',
    category: 'Контент',
    year: 2023,
    gradient: 'from-violet-600 via-purple-600 to-fuchsia-600',
    tags: ['SMM', 'Видео', 'Обложки'],
  },
  {
    id: 'kontur',
    title: 'Контур Групп',
    client: 'Контур',
    category: 'Брендинг',
    year: 2023,
    gradient: 'from-blue-600 via-indigo-600 to-violet-600',
    tags: ['B2B', 'Айдентика', 'Презентации'],
  },
  {
    id: 'luna',
    title: 'Luna Cosmetics',
    client: 'Luna',
    category: 'Motion',
    year: 2023,
    gradient: 'from-pink-500 via-rose-500 to-red-500',
    tags: ['Продуктовое видео', 'Ads', 'Reels'],
  },
  {
    id: 'sever',
    title: 'Северный Expres',
    client: 'Логистика',
    category: 'Контент',
    year: 2022,
    gradient: 'from-slate-500 via-zinc-500 to-neutral-600',
    tags: ['Копирайтинг', 'SMM', 'Отчёты'],
  },
]
