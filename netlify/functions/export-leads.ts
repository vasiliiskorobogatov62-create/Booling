import { createClient } from '@supabase/supabase-js'
import * as XLSX from 'xlsx'

type LeadRow = {
  id: string
  created_at: string
  date: string
  time: string
  players: number
  phone: string
  birthday: boolean
  message: string
  consent: boolean
  source_url: string
}

function getSupabaseAdmin() {
  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) {
    throw new Error('SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is missing')
  }
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  })
}

function toHumanRows(rows: LeadRow[]) {
  return rows.map((row) => ({
    'Дата создания': row.created_at,
    'Дата брони': row.date,
    'Время брони': row.time,
    Игроков: row.players,
    Телефон: row.phone,
    'День рождения': row.birthday ? 'Да' : 'Нет',
    Комментарий: row.message || '',
    Согласие: row.consent ? 'Да' : 'Нет',
    Источник: row.source_url || '',
    ID: row.id,
  }))
}

function csvEscape(value: unknown) {
  const s = String(value ?? '')
  if (s.includes('"') || s.includes(',') || s.includes('\n')) {
    return `"${s.replaceAll('"', '""')}"`
  }
  return s
}

function toCsv(rows: Record<string, unknown>[]) {
  if (!rows.length) return 'Нет данных\n'
  const headers = Object.keys(rows[0])
  const lines = [
    headers.join(','),
    ...rows.map((r) => headers.map((h) => csvEscape(r[h])).join(',')),
  ]
  return `\uFEFF${lines.join('\n')}`
}

function getSince(period: string | null) {
  if (!period || period === 'all') return null
  const now = new Date()
  if (period === 'today') {
    const since = new Date(now)
    since.setHours(0, 0, 0, 0)
    return since.toISOString()
  }
  if (period === 'week') {
    const since = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
    return since.toISOString()
  }
  return null
}

export default async (req: Request) => {
  if (req.method !== 'GET') {
    return new Response('Method Not Allowed', { status: 405 })
  }

  const url = new URL(req.url)
  const format = url.searchParams.get('format') || 'csv'
  const period = url.searchParams.get('period')
  const since = getSince(period)

  try {
    const supabase = getSupabaseAdmin()
    let query = supabase
      .from('leads')
      .select('id, created_at, date, time, players, phone, birthday, message, consent, source_url')
      .order('created_at', { ascending: false })
      .limit(10000)

    if (since) query = query.gte('created_at', since)

    const { data, error } = await query
    if (error) {
      return new Response(`Supabase query failed: ${error.message}`, { status: 500 })
    }

    const rows = toHumanRows((data || []) as LeadRow[])
    const stamp = new Date().toISOString().replaceAll(':', '-').slice(0, 19)
    const periodSuffix = period || 'all'

    if (format === 'xlsx') {
      const wb = XLSX.utils.book_new()
      const ws = XLSX.utils.json_to_sheet(rows)
      XLSX.utils.book_append_sheet(wb, ws, 'Leads')
      const xlsxBuffer = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' }) as Buffer
      return new Response(xlsxBuffer, {
        status: 200,
        headers: {
          'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          'Content-Disposition': `attachment; filename="leads-${periodSuffix}-${stamp}.xlsx"`,
          'Cache-Control': 'no-store',
        },
      })
    }

    const csv = toCsv(rows)
    return new Response(csv, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="leads-${periodSuffix}-${stamp}.csv"`,
        'Cache-Control': 'no-store',
      },
    })
  } catch (e) {
    const text = e instanceof Error ? e.message : 'Unknown error'
    return new Response(text, { status: 500 })
  }
}

