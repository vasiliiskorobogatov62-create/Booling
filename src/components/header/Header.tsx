import { Link, NavLink } from 'react-router-dom'

const phoneDisplay = '+7 (938) 300-07-03'
const phoneTel = '+79383000703'
const addressLine = 'Ставрополь, ТЦ «Галерея», 6 этаж'

function HeaderLink({
  to,
  children,
}: {
  to: string
  children: string
}) {
  return (
    <Link
      to={to}
      className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
    >
      {children}
    </Link>
  )
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
            <div className="h-3 w-3 rounded-full bg-indigo-500" />
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-bold tracking-tight sm:text-base">
              Боулинг-клуб в ТЦ «Галерея»
            </div>
            <div className="truncate text-xs text-white/60">{addressLine}</div>
          </div>
        </div>

        <nav className="hidden items-center gap-2 lg:flex">
          <NavLink
            to="/services"
            className={({ isActive }) =>
              [
                'rounded-xl border px-4 py-2 text-sm font-semibold transition',
                isActive
                  ? 'border-indigo-500/40 bg-indigo-500/15 text-white'
                  : 'border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white',
              ].join(' ')
            }
          >
            Услуги
          </NavLink>
          <NavLink
            to="/faq"
            className={({ isActive }) =>
              [
                'rounded-xl border px-4 py-2 text-sm font-semibold transition',
                isActive
                  ? 'border-indigo-500/40 bg-indigo-500/15 text-white'
                  : 'border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white',
              ].join(' ')
            }
          >
            FAQ
          </NavLink>
          <NavLink
            to="/testimonials"
            className={({ isActive }) =>
              [
                'rounded-xl border px-4 py-2 text-sm font-semibold transition',
                isActive
                  ? 'border-indigo-500/40 bg-indigo-500/15 text-white'
                  : 'border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white',
              ].join(' ')
            }
          >
            Отзывы
          </NavLink>
          <Link
            to="/booking"
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            Бронирование
          </Link>
        </nav>

        <div className="hidden items-center gap-2 sm:flex">
          <a
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
            href={`tel:${phoneTel}`}
          >
            {phoneDisplay}
          </a>
          <HeaderLink to="/booking">Забронировать</HeaderLink>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
            href={`tel:${phoneTel}`}
            aria-label="Позвонить"
          >
            Телефон
          </a>
        </div>
      </div>
    </header>
  )
}

