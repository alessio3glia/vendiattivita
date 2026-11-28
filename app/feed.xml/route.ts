import { SITO_CONFIG as C, URL_SITO } from '@/sito.config'
import { esc, tutti } from '@/lib/contenuti'

export const revalidate = 3600

export function GET() {
  const voci = [...tutti('guida'), ...tutti('articolo')].sort((a, b) => (a.pubblicato < b.pubblicato ? 1 : -1)).slice(0, 50)
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>${esc(C.nome)}</title><link>${URL_SITO}/blog</link><language>it-IT</language>
<description>${esc(C.descrizione)}</description>
${voci.map((c) => `<item><title>${esc(c.titolo)}</title><link>${URL_SITO}${c.url}</link><guid>${URL_SITO}${c.url}</guid><pubDate>${new Date(c.pubblicato + 'T07:00:00+01:00').toUTCString()}</pubDate><description>${esc(c.descrizione)}</description></item>`).join('\n')}
</channel></rss>`
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
