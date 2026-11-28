import { SITO_CONFIG as C, URL_SITO } from '@/sito.config'
import { tutti } from '@/lib/contenuti'

export const revalidate = 3600

// Indice del sito in testo semplice per i modelli AI (formato llms.txt).
export function GET() {
  const riga = (t: string, u: string, d?: string) => `- [${t}](${URL_SITO}${u})${d ? `: ${d}` : ''}`
  const o = C.organizzazione
  const articoli = tutti('articolo')
  const testo = [
    `# ${C.nome}`,
    '',
    `> ${C.descrizione}`,
    '',
    [`Sede: ${o.indirizzo}.`, o.email && `Email: ${o.email}.`, o.telefono && `Telefono: ${o.telefono}.`].filter(Boolean).join(' '),
    '',
    ...(C.servizi.length ? ['## Servizi', ...C.servizi.map((s) => riga(s.nome, `/${s.slug}`, s.breve)), ''] : []),
    ...(tutti('luogo').length ? [`## ${C.luoghi.titoloElenco}`, ...tutti('luogo').map((l) => riga(l.titolo, l.url, l.descrizione)), ''] : []),
    ...(tutti('attivita').length ? ['## Come vendere, per tipo di attività', ...tutti('attivita').map((c) => riga(c.titolo, c.url, c.descrizione)), ''] : []),
    ...(tutti('regione').length ? ['## Regioni', ...tutti('regione').map((c) => riga(c.titolo, c.url, c.descrizione)), ''] : []),
    ...(tutti('foglia').length ? ['## Attività: domande e regole regionali', ...tutti('foglia').map((c) => riga(c.titolo, c.url, c.descrizione)), ''] : []),
    ...(tutti('pratica').length ? ['## Pratiche tecniche sul locale', ...tutti('pratica').map((c) => riga(c.titolo, c.url, c.descrizione)), ''] : []),
    ...(tutti('guida').length ? ['## Guide', ...tutti('guida').map((c) => riga(c.titolo, c.url, c.descrizione)), ''] : []),
    '## Domande frequenti',
    ...Object.entries(C.temi).flatMap(([k, t]) => {
      const a = articoli.filter((c) => c.tema === k)
      return a.length ? [`### ${t.nome}`, ...a.map((c) => riga(c.titolo, c.url, c.descrizione))] : []
    }),
    '',
    riga('Chiedi una consulenza', '/contatti'),
    '',
  ].join('\n')
  return new Response(testo, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
