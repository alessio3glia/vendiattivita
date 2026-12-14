import { URL_SITO } from '@/sito.config'
import { tutti, type Tipo } from '@/lib/contenuti'
import { indicizzabile } from '@/lib/noindex'

// Sitemap divise per ramo dell'albero (/sitemaps/regioni.xml, ...): in Search Console si vede quale ramo viene indicizzato.
// La sitemap completa resta /sitemap.xml.
export const RAMI: Record<string, Tipo> = { attivita: 'attivita', foglie: 'foglia', citta: 'luogo', guide: 'guida' }

export const revalidate = 3600
export function generateStaticParams() {
  return Object.keys(RAMI).map((r) => ({ ramo: `${r}.xml` }))
}

export async function GET(_: Request, { params }: { params: Promise<{ ramo: string }> }) {
  const ramo = (await params).ramo.replace(/\.xml$/, '')
  const tipo = RAMI[ramo]
  if (!tipo) return new Response('Not found', { status: 404 })
  // Il ramo blog include sempre la pagina indice, così la sitemap non è mai vuota (Search Console la segnala come errore).
  const indice = ramo === 'blog' ? [`<url><loc>${URL_SITO}/blog</loc></url>`] : []
  const righe = [...indice, ...tutti(tipo).filter((c) => indicizzabile(c.url)).map((c) => `<url><loc>${URL_SITO}${c.url}</loc><lastmod>${c.aggiornato}</lastmod></url>`)]
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${righe.join('\n')}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
