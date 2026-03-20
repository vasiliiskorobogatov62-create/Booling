import { createClient } from '@supabase/supabase-js'

type LeadPayload = {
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

function json(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

export default async (req: Request) => {
  if (req.method !== 'POST') return json(405, { error: 'Method Not Allowed' })

  let payload: Partial<LeadPayload> & { _gotcha?: string }
  try {
    payload = await req.json()
  } catch {
    return json(400, { error: 'Invalid JSON payload' })
  }

  // Honeypot trap.
  if (payload._gotcha && String(payload._gotcha).trim()) {
    return json(200, { ok: true })
  }

  const date = String(payload.date || '').trim()
  const time = String(payload.time || '').trim()
  const playersNum = Number(payload.players)
  const phone = String(payload.phone || '').trim()
  const birthday = Boolean(payload.birthday)
  const message = String(payload.message || '').trim()
  const consent = Boolean(payload.consent)
  const source_url = String(payload.source_url || '').trim()

  if (!date || !time || !phone || !Number.isFinite(playersNum) || playersNum < 1 || !consent) {
    return json(400, { error: 'Validation failed' })
  }

  try {
    const supabase = getSupabaseAdmin()
    const { error } = await supabase.from('leads').insert({
      date,
      time,
      players: Math.round(playersNum),
      phone,
      birthday,
      message,
      consent,
      source_url,
    })

    if (error) {
      return json(500, { error: `Supabase insert failed: ${error.message}` })
    }
    return json(200, { ok: true })
  } catch (e) {
    const text = e instanceof Error ? e.message : 'Unknown error'
    return json(500, { error: text })
  }
}

