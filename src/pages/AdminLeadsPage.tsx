import { useMemo, useState } from 'react'

type Period = 'all' | 'today' | 'week'

export default function AdminLeadsPage() {
  const [period, setPeriod] = useState<Period>('all')

  const csvUrl = useMemo(() => `/admin/export-leads?format=csv&period=${period}`, [period])
  const xlsxUrl = useMemo(() => `/admin/export-leads?format=xlsx&period=${period}`, [period])

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-[72ch] rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-8">
        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
          Admin
        </div>
        <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
          Выгрузка заявок в CRM
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-white/70">
          Раздел доступен только администратору. Скачайте лиды одним кликом в CSV или XLSX.
        </p>

        <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4">
          <label className="block text-sm font-semibold text-white/85">Период</label>
          <select
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
            value={period}
            onChange={(e) => setPeriod(e.target.value as Period)}
          >
            <option value="all">Все заявки</option>
            <option value="today">Только сегодня</option>
            <option value="week">Последние 7 дней</option>
          </select>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a
            href={csvUrl}
            className="inline-flex items-center justify-center rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-black transition hover:bg-indigo-400"
          >
            Скачать CSV
          </a>
          <a
            href={xlsxUrl}
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white/85 transition hover:bg-white/10"
          >
            Скачать XLSX
          </a>
        </div>
      </div>
    </div>
  )
}

