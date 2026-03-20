import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function BookingConfirmPage() {
  // Netlify redirect doesn't reliably preserve form data, поэтому показываем универсальное подтверждение.
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 150)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-[64ch] rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-10">
        <div className="flex items-center gap-4">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-indigo-500/15 text-indigo-300">
            ✓
          </div>
          <div>
            <div className="text-sm font-semibold text-white/70">Заявка отправлена</div>
            <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              Спасибо! Мы подтвердим бронь
            </h1>
          </div>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-white/70">
          После обработки заявки мы свяжемся с вами по телефону/мессенджеру и уточним детали перед приходом.
          Если вы отметили день рождения, скидка 20% будет учтена при подтверждении.
        </p>

        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
            <div className="text-sm font-semibold">Что сделать перед приходом</div>
            <div className="mt-2 text-sm text-white/70">
              Держите на связи телефон и приходите к подтверждённому времени.
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
            <div className="text-sm font-semibold">Не нашли подтверждение?</div>
            <div className="mt-2 text-sm text-white/70">
              Свяжитесь с нами по телефону — и мы оперативно сориентируем.
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
          >
            Вернуться на главную
          </Link>
          <a
            href="tel:+79383000703"
            className="inline-flex items-center justify-center rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-indigo-400"
          >
            Позвонить в клуб
          </a>
        </div>

        <div className="mt-5 text-xs text-white/50">
          {ready ? 'Рекомендуем приходить за 10 минут до начала игры.' : '\u00A0'}
        </div>
      </div>
    </div>
  )
}

