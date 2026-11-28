import { notFound } from 'next/navigation'
import Cornice from '@/components/Cornice'
import { SITO_CONFIG as C } from '@/sito.config'
import { tutti } from '@/lib/contenuti'
import { filtriBlog, paginaElenco } from '@/lib/html'
import { titolo } from '@/lib/seo'

export const revalidate = 3600
export const metadata = { title: titolo('Domande frequenti'), description: 'Risposte brevi alle domande più comuni su cessione d’azienda, imposte, licenze e valutazione per vendere un’attività, con le fonti ufficiali.', alternates: { canonical: '/blog' } }

export default function Page() {
  if (!tutti('articolo').length) notFound()
  return (
    <Cornice
      html={paginaElenco({ eyb: C.nome, titolo: 'Domande frequenti', sotto: 'Risposte chiare, con costi, tempi e fonti.', voci: tutti('articolo'), filtri: filtriBlog('tutti') })}
    />
  )
}
