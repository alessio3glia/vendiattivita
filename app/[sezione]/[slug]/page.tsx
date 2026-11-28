import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Cornice from '@/components/Cornice'
import { SITO_CONFIG as C } from '@/sito.config'
import { trova, tutti } from '@/lib/contenuti'
import { paginaContenuto } from '@/lib/html'
import { descrizione, titolo } from '@/lib/seo'

export const revalidate = 3600
export const dynamicParams = false

// Pagine per luogo: /<luoghi.base>/<slug>, es. /citta/milano o /porti/fiumicino.
export function generateStaticParams() {
  return tutti('luogo').map((l) => ({ sezione: C.luoghi.base, slug: l.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ sezione: string; slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const l = trova('luogo', slug)
  return l ? { title: titolo(l.titolo), description: descrizione(l.descrizione), alternates: { canonical: l.url } } : {}
}

export default async function Page({ params }: { params: Promise<{ sezione: string; slug: string }> }) {
  const { sezione, slug } = await params
  const l = sezione === C.luoghi.base ? trova('luogo', slug) : undefined
  if (!l) notFound()
  return <Cornice html={paginaContenuto(l)} titoloModulo={l.luogo ? `Trova un professionista a ${l.luogo}` : undefined} />
}
