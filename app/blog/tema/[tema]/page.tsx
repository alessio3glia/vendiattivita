import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Cornice from '@/components/Cornice'
import { SITO_CONFIG as C } from '@/sito.config'
import { tutti } from '@/lib/contenuti'
import { filtriBlog, paginaElenco } from '@/lib/html'
import { descrizione, titolo } from '@/lib/seo'

export const revalidate = 3600

export function generateStaticParams() {
  return Object.keys(C.temi).map((tema) => ({ tema }))
}

export async function generateMetadata({ params }: { params: Promise<{ tema: string }> }): Promise<Metadata> {
  const tema = (await params).tema
  const t = C.temi[tema]
  return t ? { title: titolo(`${t.nome}: domande frequenti`), description: descrizione(t.descrizione), alternates: { canonical: `/blog/tema/${tema}` } } : {}
}

export default async function Page({ params }: { params: Promise<{ tema: string }> }) {
  const { tema } = await params
  const t = C.temi[tema]
  const voci = tutti('articolo').filter((a) => a.tema === tema)
  if (!t || !voci.length) notFound()
  return <Cornice html={paginaElenco({ eyb: 'Domande frequenti', titolo: t.nome, sotto: t.descrizione, voci, filtri: filtriBlog(tema), percorso: [{ href: '/blog', nome: 'Domande frequenti' }, { nome: t.nome }] })} />
}
