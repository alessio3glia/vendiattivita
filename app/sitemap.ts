import type { MetadataRoute } from 'next'
import { SITO_CONFIG as C, URL_SITO } from '@/sito.config'
import { tutti } from '@/lib/contenuti'
import { indicizzabile } from '@/lib/noindex'

export const revalidate = 3600

// Mappa del sito per Google, Bing e motori AI. Le pagine elenco vuote restano fuori (soft 404).
export default function sitemap(): MetadataRoute.Sitemap {
  const articoli = tutti('articolo')
  const guide = tutti('guida')
  const luoghi = tutti('luogo')
  const pagine = tutti('pagina').filter((p) => p.slug !== 'home')
  const attivita = tutti('attivita')
  const pratiche = tutti('pratica')
  const regioni = tutti('regione')
  const foglie = tutti('foglia').filter((f) => indicizzabile(f.url))
  const ultimo = [...articoli, ...guide, ...luoghi].reduce((m, c) => (c.aggiornato > m ? c.aggiornato : m), '2026-11-22')
  const voce = (u: string, lastModified: string, priority: number) => ({ url: URL_SITO + u, lastModified: lastModified || ultimo, priority })
  return [
    voce('/', ultimo, 1),
    ...pagine.map((p) => voce(p.url, p.aggiornato, 0.9)),
    ...(luoghi.length ? [voce(`/${C.luoghi.base}`, ultimo, 0.8)] : []),
    ...luoghi.map((l) => voce(l.url, l.aggiornato, 0.8)),
    ...(attivita.length ? [voce('/attivita', ultimo, 0.9)] : []),
    ...attivita.map((a) => voce(a.url, a.aggiornato, 0.9)),
    ...foglie.map((a) => voce(a.url, a.aggiornato, 0.8)),
    ...(regioni.length ? [voce('/regioni', ultimo, 0.8)] : []),
    ...regioni.map((a) => voce(a.url, a.aggiornato, 0.8)),
    ...(pratiche.length ? [voce('/pratiche', ultimo, 0.8)] : []),
    ...pratiche.map((a) => voce(a.url, a.aggiornato, 0.8)),
    ...(guide.length ? [voce('/guide', ultimo, 0.7)] : []),
    ...guide.map((g) => voce(g.url, g.aggiornato, 0.8)),
    ...(articoli.length ? [voce('/blog', ultimo, 0.7)] : []),
    ...Object.keys(C.temi)
      .filter((t) => articoli.some((a) => a.tema === t))
      .map((t) => voce(`/blog/tema/${t}`, ultimo, 0.5)),
    ...articoli.map((a) => voce(a.url, a.aggiornato, 0.7)),
    voce('/calcolo-imposta-registro-cessione', '2026-11-28', 0.8),
    voce('/contatti', '2026-11-22', 0.6),
  ]
}
