'use client'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { SITO_CONFIG as C } from '@/sito.config'

// Modulo di contatto: invia a /api/lead, che inoltra il lead al CRM Progetti side.
// breve = versione dell'apertura della home: solo le domande segnate inApertura più i contatti.
export default function Modulo({ breve = false }: { breve?: boolean }) {
  const pagina = usePathname()
  const [stato, setStato] = useState<'pronto' | 'invio' | 'ok' | 'errore'>('pronto')
  const [errore, setErrore] = useState('')
  const campi = breve ? C.campiModulo.filter((f) => f.inApertura) : C.campiModulo

  async function invia(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStato('invio')
    const dati = Object.fromEntries(new FormData(e.currentTarget).entries())
    try {
      const r = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...dati, pagina }),
      })
      const j = await r.json().catch(() => ({}))
      if (!r.ok || !j.ok) throw new Error(j.error || 'Invio non riuscito')
      try { (window as unknown as { va?: (e: string, p: object) => void }).va?.('event', { name: 'lead', data: { pagina: window.location.pathname } }) } catch {}
      setStato('ok')
    } catch (err) {
      setErrore(err instanceof Error ? err.message : 'Invio non riuscito')
      setStato('errore')
    }
  }

  if (stato === 'ok')
    return (
      <div className={`modulo ${breve ? 'breve' : ''}`}>
        <p className="esito" role="status">
          Richiesta inviata. Ti ricontatta un professionista della tua città all&apos;indirizzo che hai indicato.
        </p>
      </div>
    )

  return (
    <form className={`modulo ${breve ? 'breve' : ''}`} onSubmit={invia}>
      {campi.map((f) => (
        <label key={f.nome} className={f.tipo === 'textarea' ? 'largo' : ''}>
          <span>{f.etichetta}</span>
          {f.tipo === 'select' ? (
            <select name={f.nome} required={f.obbligatorio} defaultValue="">
              <option value="" disabled>
                Scegli
              </option>
              {f.opzioni?.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          ) : f.tipo === 'textarea' ? (
            <textarea name={f.nome} rows={4} required={f.obbligatorio} />
          ) : (
            <input name={f.nome} required={f.obbligatorio} />
          )}
        </label>
      ))}
      <label>
        <span>Nome e cognome</span>
        <input name="nome" required autoComplete="name" />
      </label>
      <label>
        <span>Email</span>
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label className={breve ? 'largo' : ''}>
        <span>Telefono</span>
        <input name="telefono" type="tel" required autoComplete="tel" />
      </label>
      {/* Campo trappola per i bot: invisibile alle persone. */}
      <input name="website" tabIndex={-1} autoComplete="off" className="trappola" aria-hidden="true" />
      <label className="largo consenso">
        <input type="checkbox" name="privacy" required />
        <span>
          Ho letto l&apos;<a href="/privacy">informativa privacy</a> e acconsento a essere ricontattato.
        </span>
      </label>
      <button type="submit" className="btn btn-pieno largo-btn" disabled={stato === 'invio'} aria-busy={stato === 'invio'}>
        {stato === 'invio' ? 'Invio in corso' : 'Invia la richiesta'}
      </button>
      {stato === 'errore' && <p className="errore">{errore}. Riprova, oppure scrivici all&apos;indirizzo email in fondo alla pagina.</p>}
    </form>
  )
}
