import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Cornice from '@/components/Cornice'
import { trova, tutti } from '@/lib/contenuti'
import { paginaContenuto } from '@/lib/html'
import { descrizione, titolo } from '@/lib/seo'

export const revalidate = 3600
export const dynamicParams = false

// Una pagina per ogni tipo di attività: /attivita/aprire-un-bar
export function generateStaticParams() {
  return tutti('attivita').map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const a = trova('attivita', slug)
  return a ? { title: titolo(a.titolo), description: descrizione(a.descrizione), alternates: { canonical: a.url } } : {}
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const a = trova('attivita', slug)
  if (!a) notFound()
  return <Cornice html={paginaContenuto(a)} titoloModulo={`Vuoi vendere ${a.luogo}? Valutazione gratuita`} />
}
