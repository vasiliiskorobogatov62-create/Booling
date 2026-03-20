import type { FormEvent } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const DUPLICATE_WINDOW_MS = 5 * 60 * 1000
const SUBMIT_ENDPOINT = '/.netlify/functions/submit-lead'

export default function BookingForm() {
  const navigate = useNavigate()
  const [sending, setSending] = useState(false)
  const [errorText, setErrorText] = useState<string | null>(null)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (sending) return

    setSending(true)
    setErrorText(null)

    const form = e.currentTarget
    const formData = new FormData(form)
    const date = String(formData.get('date') ?? '')
    const time = String(formData.get('time') ?? '')
    const phone = String(formData.get('phone') ?? '')
    const players = Number(formData.get('players') ?? 0)
    const message = String(formData.get('message') ?? '')
    const birthday = Boolean(formData.get('birthday'))
    const consent = Boolean(formData.get('consent'))

    // Simple anti-duplicate: block identical date+time+phone requests for 5 minutes.
    const duplicateKey = `lead:${date}:${time}:${phone.replace(/\D/g, '')}`
    const prevTsRaw = localStorage.getItem(duplicateKey)
    const prevTs = prevTsRaw ? Number(prevTsRaw) : 0
    if (Number.isFinite(prevTs) && prevTs > 0 && Date.now() - prevTs < DUPLICATE_WINDOW_MS) {
      setErrorText('Похоже, такая заявка уже отправлялась недавно. Подождите 5 минут и попробуйте снова.')
      setSending(false)
      return
    }

    try {
      const response = await fetch(SUBMIT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date,
          time,
          players,
          phone,
          birthday,
          message,
          consent,
          source_url: window.location.href,
          _gotcha: String(formData.get('_gotcha') ?? ''),
        }),
      })

      if (!response.ok) throw new Error(`HTTP ${response.status}`)

      localStorage.setItem(duplicateKey, String(Date.now()))
      form.reset()
      navigate('/booking-confirm')
    } catch {
      setErrorText('Не удалось отправить заявку. Попробуйте еще раз через минуту.')
    } finally {
      setSending(false)
    }
  }

  return (
    <form name="bowling-booking" method="POST" className="space-y-5" onSubmit={handleSubmit}>
      <input type="text" name="_gotcha" style={{ display: 'none' }} />

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <div className="text-sm font-semibold text-white/85">Дата</div>
          <input
            required
            name="date"
            type="date"
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
          />
        </label>

        <label className="block">
          <div className="text-sm font-semibold text-white/85">Время</div>
          <input
            required
            name="time"
            type="time"
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <div className="text-sm font-semibold text-white/85">Количество игроков</div>
          <input
            required
            name="players"
            type="number"
            min={1}
            max={10}
            inputMode="numeric"
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
            placeholder="Например, 4"
          />
        </label>

        <label className="block">
          <div className="text-sm font-semibold text-white/85">Телефон для подтверждения</div>
          <input
            required
            name="phone"
            type="tel"
            inputMode="tel"
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
            placeholder="+7 (___) ___-__-__"
          />
        </label>
      </div>

      <label className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <input type="checkbox" name="birthday" className="mt-1 h-5 w-5 accent-indigo-500" />
        <div className="text-sm text-white/80">
          У меня день рождения — хочу применить скидку <span className="font-bold text-white">20%</span>
          <div className="mt-1 text-xs text-white/55">
            Скидка учитывается при подтверждении брони.
          </div>
        </div>
      </label>

      <label className="block">
        <div className="text-sm font-semibold text-white/85">Комментарий (необязательно)</div>
        <textarea
          name="message"
          rows={3}
          className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
          placeholder="Например, нужен вариант для детей / корпоратив и т.п."
        />
      </label>

      <label className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <input
          required
          type="checkbox"
          name="consent"
          className="mt-1 h-5 w-5 accent-indigo-500"
        />
        <div className="text-sm text-white/80">
          Я согласен(на) обработку персональных данных для связи по заявке
        </div>
      </label>

      <button
        type="submit"
        disabled={sending}
        className="w-full rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-black shadow-[0_0_0_1px_rgba(99,102,241,0.35)] transition hover:bg-indigo-400"
      >
        {sending ? 'Отправляем...' : 'Занять дорожку на вечер'}
      </button>

      <p className="text-xs text-white/55">
        Мы подтвердим бронь по телефону/мессенджеру и подскажем детали перед приходом.
      </p>
      {errorText ? (
        <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-100">
          {errorText}
        </div>
      ) : null}
    </form>
  )
}

