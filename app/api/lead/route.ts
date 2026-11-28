import { NextResponse } from 'next/server'
import { SITO_CONFIG as C } from '@/sito.config'

// Riceve il modulo del sito e lo inoltra al CRM Progetti side, nella pipeline del sito.
// Variabile su Vercel: CRM_LEAD_URL = "Indirizzo per il sito" copiato da CRM > Impostazioni > Lead
// (https://<crm>/api/lead/sito/<chiave>). Senza variabile il lead finisce solo nei log di Vercel.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const pulisci = (v: unknown, max = 300) => String(v ?? '').trim().slice(0, max)

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null
  if (!body) return NextResponse.json({ ok: false, error: 'Richiesta non valida' }, { status: 400 })
  if (pulisci(body.website)) return NextResponse.json({ ok: true }) // bot

  const nome = pulisci(body.nome, 120)
  const email = pulisci(body.email, 254)
  const telefono = pulisci(body.telefono, 40)
  if (!nome || !EMAIL_RE.test(email) || telefono.replace(/\D/g, '').length < 6)
    return NextResponse.json({ ok: false, error: 'Controlla nome, email e telefono' }, { status: 400 })

  // Campi che il CRM riconosce da solo + domande extra del sito (finiscono nella nota del lead).
  const campi: Record<string, string> = { nome, email, telefono, pagina: pulisci(body.pagina, 200) }
  for (const f of C.campiModulo) {
    const v = pulisci(body[f.nome], 2000)
    if (v) campi[f.etichetta] = v
  }

  const base = process.env.CRM_LEAD_URL
  if (!base) {
    console.log('[lead] CRM_LEAD_URL non impostata. Lead:', JSON.stringify(campi))
    return NextResponse.json({ ok: true })
  }
  const url = new URL(base)
  url.searchParams.set('fonte', C.crm.fonte)
  url.searchParams.set('categoria', C.crm.pipeline)
  try {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(campi) })
    if (!r.ok) {
      console.error('[lead] il CRM ha risposto', r.status, await r.text().catch(() => ''), JSON.stringify(campi))
      return NextResponse.json({ ok: false, error: 'Invio non riuscito' }, { status: 502 })
    }
  } catch (e) {
    console.error('[lead] CRM non raggiungibile', e, JSON.stringify(campi))
    return NextResponse.json({ ok: false, error: 'Invio non riuscito' }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
