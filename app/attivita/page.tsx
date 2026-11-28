import type { Metadata } from 'next'
import Link from 'next/link'
import Cornice from '@/components/Cornice'
import Icona from '@/components/Icona'
import { tutti } from '@/lib/contenuti'
import { CATEGORIE } from '@/lib/html'
import { descrizione, titolo } from '@/lib/seo'

export const revalidate = 3600

export const metadata: Metadata = {
  title: titolo('Che attività vuoi vendere? Cessione e licenze per tipo di attività'),
  description: descrizione('Bar, ristorante, tabaccheria, negozio, parrucchiere, B&B, licenza taxi e altre attività: per ognuna come passa al compratore, i requisiti che deve avere, le verifiche e i documenti per vendere.'),
  alternates: { canonical: '/attivita' },
}

const nome = (s?: string) => (s ?? '').replace(/^(una|uno|un’|un)\s*/i, '').replace(/^./, (x) => x.toUpperCase())

export default function Page() {
  const voci = tutti('attivita')
  return (
    <Cornice>
      <div className="testa-pagina">
        <div className="w">
          <div className="testa-pagina-pannello">
            <nav className="percorso" aria-label="Percorso">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>Attività</span>
            </nav>
            <h1>Che attività vuoi vendere?</h1>
            <p className="lead">
              Ogni attività passa al compratore in modo diverso: subingresso al Comune, licenze contingentate, concessioni. Scegli la tua e trovi requisiti
              di chi compra, verifiche e documenti, con le fonti ufficiali.
            </p>
          </div>
        </div>
      </div>
      <section className="w elenco-sezione">
        {Object.entries(CATEGORIE).map(([k, t]) => {
          const del = voci.filter((v) => v.tema === k)
          if (!del.length) return null
          return (
            <div className="cat-blocco" key={k} id={k}>
              <h2>{t}</h2>
              <div className="ademp-griglia">
                {del.map((a) => (
                  <Link href={a.url} className="ademp" key={a.url}>
                    <span className="ademp-testa">
                      <span className="ico">
                        <Icona n={a.icona ?? 'negozio'} />
                      </span>
                    </span>
                    <h3>{a.breve ?? nome(a.luogo)}</h3>
                    <p>{a.dati[0]?.[1]}</p>
                    <span className="ademp-ente">
                      Come venderla <Icona n="freccia" size={14} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )
        })}
      </section>
    </Cornice>
  )
}
