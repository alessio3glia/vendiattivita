import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Cornice from '@/components/Cornice'
import Foto from '@/components/Foto'
import { SITO_CONFIG as C } from '@/sito.config'
import { trova, tutti } from '@/lib/contenuti'
import { paginaServizio } from '@/lib/html'
import type { Contenuto } from '@/lib/contenuti'
import { descrizione, titolo } from '@/lib/seo'

export const revalidate = 3600
export const dynamicParams = false

// Primo livello dell'indirizzo: o l'elenco dei luoghi (/citta) o una pagina servizio (/<slug>).
export function generateStaticParams() {
  return [{ sezione: C.luoghi.base }, ...tutti('pagina').filter((p) => p.slug !== 'home').map((p) => ({ sezione: p.slug }))]
}

export async function generateMetadata({ params }: { params: Promise<{ sezione: string }> }): Promise<Metadata> {
  const { sezione } = await params
  if (sezione === C.luoghi.base) return { title: titolo(C.luoghi.titoloElenco), description: 'Vendere un’attività città per città: dove il notaio deposita l’atto, a quale SUAP si presenta il subingresso e le schede per tipo di attività.', alternates: { canonical: `/${sezione}` } }
  const p = trova('pagina', sezione)
  return p ? { title: titolo(p.titolo), description: descrizione(p.descrizione), alternates: { canonical: p.url } } : {}
}

export default async function Page({ params }: { params: Promise<{ sezione: string }> }) {
  const { sezione } = await params
  if (sezione === C.luoghi.base) {
    const voci = tutti('luogo')
    if (!voci.length) notFound()
    return <ElencoCitta voci={voci} />
  }
  const p = trova('pagina', sezione)
  if (!p || p.slug === 'home') notFound()
  return <Cornice html={paginaServizio(p)} />
}

// Le città raggruppate per regione (la regione è nella scheda: "Comune: Agrigento (Sicilia)").
function ElencoCitta({ voci }: { voci: Contenuto[] }) {
  const regioneDi = (c: Contenuto) => Object.fromEntries(c.dati)['Comune']?.match(/\(([^)]+)\)/)?.[1] ?? 'Altre città'
  const gruppi = new Map<string, Contenuto[]>()
  for (const c of voci) gruppi.set(regioneDi(c), [...(gruppi.get(regioneDi(c)) ?? []), c])
  const regioni = [...gruppi.entries()].sort(([a], [b]) => a.localeCompare(b, 'it'))
  return (
    <Cornice attiva={`/${C.luoghi.base}`}>
      <div className="testa-foto">
        <div className="w testa-foto-griglia">
          <div>
            <nav className="percorso" aria-label="Percorso">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>Città</span>
            </nav>
            <h1>{C.luoghi.titoloElenco}</h1>
            <p className="lead">
              La cessione d’azienda segue le stesse leggi in tutta Italia, ma il Registro delle imprese e il SUAP sono quelli della tua città. {voci.length} città, divise
              per regione: scegli la tua.
            </p>
          </div>
          <figure>
            <Foto n="saletabacchi" principale sizes="(max-width: 880px) 100vw, 40vw" />
          </figure>
        </div>
      </div>
      <section className="sezione">
        <div className="w regioni">
          {regioni.map(([r, cc]) => (
            <div className="regione" key={r}>
              <h2>{r}</h2>
              <ul>
                {cc
                  .sort((a, b) => (a.luogo ?? a.titolo).localeCompare(b.luogo ?? b.titolo, 'it'))
                  .map((c) => (
                    <li key={c.url}>
                      <Link href={c.url}>{c.luogo ?? c.titolo}</Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </Cornice>
  )
}
