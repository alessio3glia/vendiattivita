import { indicizzabile } from '@/lib/noindex'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Cornice from '@/components/Cornice'
import { foglia, trova, tutti } from '@/lib/contenuti'
import { paginaContenuto } from '@/lib/html'
import { descrizione, titolo } from '@/lib/seo'

export const revalidate = 3600
export const dynamicParams = false

// Le foglie di un'attività: domande (/attivita/aprire-un-bar/costi) e regioni (/attivita/aprire-un-bed-and-breakfast/lazio).
export function generateStaticParams() {
  return tutti('foglia').map((f) => ({ slug: f.madre!, foglia: f.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; foglia: string }> }): Promise<Metadata> {
  const { slug, foglia: f } = await params
  const c = foglia(slug, f)
  return c ? { title: titolo(c.titolo), description: descrizione(c.descrizione), alternates: { canonical: c.url }, ...(indicizzabile(c.url) ? {} : { robots: { index: false, follow: true } }) } : {}
}

export default async function Page({ params }: { params: Promise<{ slug: string; foglia: string }> }) {
  const { slug, foglia: f } = await params
  const c = foglia(slug, f)
  if (!c) notFound()
  const m = trova('attivita', slug)
  return <Cornice html={paginaContenuto(c)} titoloModulo={`Vuoi vendere ${m?.luogo ?? 'la tua attività'}? Valutazione gratuita`} />
}
