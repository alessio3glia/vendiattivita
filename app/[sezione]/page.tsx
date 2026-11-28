import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Cornice from '@/components/Cornice'
import { SITO_CONFIG as C } from '@/sito.config'
import { trova, tutti } from '@/lib/contenuti'
import { paginaElenco, paginaServizio } from '@/lib/html'
import { descrizione, titolo } from '@/lib/seo'

export const revalidate = 3600
export const dynamicParams = false

// Primo livello dell'indirizzo: o l'elenco dei luoghi (/citta) o una pagina servizio (/<slug>).
export function generateStaticParams() {
  return [{ sezione: C.luoghi.base }, ...tutti('pagina').filter((p) => p.slug !== 'home').map((p) => ({ sezione: p.slug }))]
}

export async function generateMetadata({ params }: { params: Promise<{ sezione: string }> }): Promise<Metadata> {
  const { sezione } = await params
  if (sezione === C.luoghi.base) return { title: titolo(C.luoghi.titoloElenco), description: 'Aprire un’attività città per città: a quale SUAP e Camera di Commercio rivolgersi, cosa cambia rispetto alle regole nazionali e quanto costa.', alternates: { canonical: `/${sezione}` } }
  const p = trova('pagina', sezione)
  return p ? { title: titolo(p.titolo), description: descrizione(p.descrizione), alternates: { canonical: p.url } } : {}
}

export default async function Page({ params }: { params: Promise<{ sezione: string }> }) {
  const { sezione } = await params
  if (sezione === C.luoghi.base) {
    const voci = tutti('luogo')
    if (!voci.length) notFound()
    return <Cornice html={paginaElenco({ eyb: C.nome, titolo: C.luoghi.titoloElenco, sotto: 'Le leggi sono nazionali, ma portale SUAP, diritti di istruttoria, zone tutelate e regolamenti su insegne e tavolini cambiano da città a città. Scegli la tua.', voci, percorso: [{ nome: 'Città' }] })} />
  }
  const p = trova('pagina', sezione)
  if (!p || p.slug === 'home') notFound()
  return <Cornice html={paginaServizio(p)} />
}
