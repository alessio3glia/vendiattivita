// Contenuti del sito: file Markdown con i dati in testa (YAML) dentro content/.
//   content/articoli/<slug>.md → /blog/<slug>
//   content/guide/<slug>.md    → /guide/<slug>
//   content/luoghi/<slug>.md   → /<luoghi.base>/<slug>   (città, porti, zone)
//   content/pagine/<slug>.md   → /<slug>                 (pagine servizio, home, chi siamo)
// Un contenuto è online solo dalla data "pubblicato" (ora italiana); nelle anteprime Vercel si vede prima.
import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { marked } from 'marked'
import { SITO_CONFIG, URL_SITO } from '@/sito.config'

export type Tipo = 'articolo' | 'guida' | 'luogo' | 'pagina' | 'attivita' | 'pratica' | 'regione' | 'foglia'
export type Faq = { d: string; r: string }
export type Fonte = { nome: string; url: string }

export type Contenuto = {
  tipo: Tipo
  slug: string
  titolo: string
  descrizione: string
  tema: string
  pubblicato: string
  aggiornato: string
  autore: string
  luogo?: string // nome della città/porto, per le pagine luogo
  madre?: string // foglie: slug dell'attività madre (/attivita/<madre>/<slug>)
  regione?: string // foglie per regione: slug della regione
  citta?: string[] // regioni: slug delle pagine città della regione
  icona?: string
  breve?: string
  dati: [string, string][] // tabella "in breve" (es. costi e tempi del Comune)
  faq: Faq[]
  fonti: Fonte[]
  html: string
  indice: { id: string; testo: string }[]
  url: string
}

const CARTELLE: Record<Tipo, string> = { articolo: 'articoli', guida: 'guide', luogo: 'luoghi', pagina: 'pagine', attivita: 'attivita', pratica: 'pratiche', regione: 'regioni', foglia: 'foglie' }
const base = (t: Tipo) => (t === 'articolo' ? '/blog' : t === 'guida' ? '/guide' : t === 'luogo' ? `/${SITO_CONFIG.luoghi.base}` : t === 'attivita' ? '/attivita' : t === 'pratica' ? '/pratiche' : t === 'regione' ? '/regioni' : '')

const data = (v: unknown) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v ?? ''))

export const idDa = (t: string) =>
  t
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80)

function leggi(tipo: Tipo, file: string): Contenuto {
  const raw = fs.readFileSync(path.join(process.cwd(), 'content', CARTELLE[tipo], file), 'utf8')
  const { data: m, content } = matter(raw)
  const slug = String(m.slug || file.replace(/\.md$/, '').replace(/^.*--/, ''))
  const corpo = content.replace(/^\s*#\s+.+\n/, '') // l'H1 è già nell'intestazione della pagina
  const indice: Contenuto['indice'] = []
  const renderer = new marked.Renderer()
  renderer.heading = ({ tokens, depth }) => {
    const testo = tokens.map((t) => ('text' in t ? t.text : t.raw)).join('')
    const inner = marked.parseInline(tokens.map((t) => t.raw).join('')) as string
    if (depth === 2) {
      const id = idDa(testo)
      indice.push({ id, testo })
      return `<h2 id="${id}">${inner}</h2>`
    }
    return `<h${depth}>${inner}</h${depth}>`
  }
  renderer.table = function (token) {
    return `<div class="tw">${marked.Renderer.prototype.table.call(this, token)}</div>`
  }
  renderer.link = ({ href, tokens }) => {
    const inner = marked.parseInline(tokens.map((t) => t.raw).join('')) as string
    const esterno = /^https?:\/\//.test(href) && !href.startsWith(URL_SITO)
    return esterno ? `<a href="${href}" target="_blank" rel="noopener">${inner}</a>` : `<a href="${href}">${inner}</a>`
  }
  const html = marked.parse(corpo, { renderer, async: false }) as string
  const temi = Object.keys(SITO_CONFIG.temi)
  return {
    tipo,
    slug,
    titolo: String(m.titolo),
    descrizione: String(m.descrizione || ''),
    tema: tipo === 'attivita' || tipo === 'pratica' || tipo === 'regione' || tipo === 'foglia' ? String(m.tema || '') : temi.includes(m.tema) ? m.tema : temi[0],
    icona: m.icona ? String(m.icona) : undefined,
    breve: m.breve ? String(m.breve) : undefined,
    pubblicato: data(m.pubblicato),
    aggiornato: data(m.aggiornato || m.pubblicato),
    autore: String(m.autore || SITO_CONFIG.autore.nome),
    luogo: m.luogo ? String(m.luogo) : undefined,
    madre: m.madre ? String(m.madre) : undefined,
    regione: m.regione ? String(m.regione) : undefined,
    citta: Array.isArray(m.citta) ? m.citta.map(String) : undefined,
    dati: m.dati && typeof m.dati === 'object' ? Object.entries(m.dati).map(([k, v]) => [k, String(v)]) : [],
    faq: Array.isArray(m.faq) ? m.faq : [],
    fonti: Array.isArray(m.fonti) ? m.fonti : [],
    html,
    indice,
    url: tipo === 'pagina' && slug === 'home' ? '/' : tipo === 'foglia' ? `/attivita/${m.madre}/${slug}` : `${base(tipo)}/${slug}`,
  }
}

const mostraFuturi = () => process.env.VERCEL_ENV !== 'production'
const oggi = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Rome' })

// In produzione i contenuti non cambiano durante la build: si leggono una volta per tipo.
// La cache dura 10 minuti, così le pagine con data futura compaiono senza una nuova build.
const cache = new Map<Tipo, { t: number; v: Contenuto[] }>()
export function tutti(tipo: Tipo): Contenuto[] {
  const c = cache.get(tipo)
  if (process.env.NODE_ENV === 'production' && c && Date.now() - c.t < 600_000) return c.v
  const v = leggiTutti(tipo)
  if (process.env.NODE_ENV === 'production') cache.set(tipo, { t: Date.now(), v })
  return v
}
function leggiTutti(tipo: Tipo): Contenuto[] {
  const dir = path.join(process.cwd(), 'content', CARTELLE[tipo])
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .map((f) => leggi(tipo, f))
    .filter((c) => tipo === 'pagina' || mostraFuturi() || c.pubblicato <= oggi())
    .sort((a, b) => (tipo === 'luogo' || tipo === 'attivita' || tipo === 'pratica' || tipo === 'regione' || tipo === 'foglia' ? a.titolo.localeCompare(b.titolo, 'it') : a.pubblicato < b.pubblicato ? 1 : -1))
}

export const trova = (tipo: Tipo, slug: string) => tutti(tipo).find((c) => c.slug === slug)
export const foglie = (madre: string) => tutti('foglia').filter((f) => f.madre === madre)
export const foglia = (madre: string, slug: string) => tutti('foglia').find((f) => f.madre === madre && f.slug === slug)

export function correlati(c: Contenuto, n = 3) {
  return [...tutti('guida'), ...tutti('articolo')].filter((x) => x.url !== c.url && x.tema === c.tema).slice(0, n)
}

export const dataIt = (d: string) =>
  new Date(d + 'T12:00:00').toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' })

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export const ld = (o: object) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`

// Dati strutturati della pagina: Article (o Service per i luoghi) + FAQPage + BreadcrumbList.
export function jsonLd(c: Contenuto) {
  const url = URL_SITO + c.url
  const org = { '@id': URL_SITO + '/#org' }
  const sezione =
    c.tipo === 'guida' ? ['Guide', '/guide'] : c.tipo === 'attivita' ? ['Attività', '/attivita'] : c.tipo === 'pratica' ? ['Pratiche tecniche', '/pratiche'] : c.tipo === 'regione' ? ['Regioni', '/regioni'] : c.tipo === 'foglia' ? ['Attività', '/attivita'] : c.tipo === 'luogo' ? [SITO_CONFIG.luoghi.titoloElenco, `/${SITO_CONFIG.luoghi.base}`] : ['Approfondimenti', '/blog']
  const grafo: object[] = [
    c.tipo === 'luogo'
      ? {
          '@type': 'Service',
          '@id': url + '#servizio',
          name: c.titolo,
          description: c.descrizione,
          provider: org,
          areaServed: c.luogo ? { '@type': 'Place', name: c.luogo } : SITO_CONFIG.organizzazione.areaServita,
          url,
        }
      : {
          '@type': 'Article',
          '@id': url + '#articolo',
          headline: c.titolo,
          description: c.descrizione,
          datePublished: c.pubblicato,
          dateModified: c.aggiornato,
          inLanguage: 'it-IT',
          mainEntityOfPage: url,
          author: { '@type': 'Person', name: c.autore, jobTitle: SITO_CONFIG.autore.ruolo, worksFor: org },
          publisher: org,
          citation: c.fonti.map((f) => f.url),
        },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: URL_SITO + '/' },
        { '@type': 'ListItem', position: 2, name: sezione[0], item: URL_SITO + sezione[1] },
        { '@type': 'ListItem', position: 3, name: c.titolo, item: url },
      ],
    },
  ]
  if (c.faq.length)
    grafo.push({
      '@type': 'FAQPage',
      mainEntity: c.faq.map((f) => ({ '@type': 'Question', name: f.d, acceptedAnswer: { '@type': 'Answer', text: f.r } })),
    })
  return { '@context': 'https://schema.org', '@graph': grafo }
}
