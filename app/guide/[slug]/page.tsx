import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Cornice from '@/components/Cornice'
import { SITO_CONFIG as C } from '@/sito.config'
import { trova, tutti } from '@/lib/contenuti'
import { paginaContenuto } from '@/lib/html'
import { descrizione, titolo } from '@/lib/seo'

export const revalidate = 3600

export function generateStaticParams() {
  return tutti('guida').map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = trova('guida', (await params).slug)
  if (!c) return {}
  return {
    title: titolo(c.titolo),
    description: descrizione(c.descrizione),
    alternates: { canonical: c.url },
    openGraph: { type: 'article', title: c.titolo, description: descrizione(c.descrizione), url: c.url, modifiedTime: c.aggiornato, locale: 'it_IT', siteName: C.nome },
  }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const c = trova('guida', (await params).slug)
  if (!c) notFound()
  return <Cornice html={paginaContenuto(c)} />
}
