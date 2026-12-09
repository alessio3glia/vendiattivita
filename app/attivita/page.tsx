import type { Metadata } from 'next'
import Link from 'next/link'
import Cornice from '@/components/Cornice'
import Foto from '@/components/Foto'
import { tutti, type Contenuto } from '@/lib/contenuti'
import { CATEGORIE } from '@/lib/html'
import type { NomeFoto } from '@/lib/foto'
import { descrizione, titolo } from '@/lib/seo'

export const revalidate = 3600

export const metadata: Metadata = {
  title: titolo('Che attività vuoi vendere? Cessione e licenze per tipo di attività'),
  description: descrizione('Bar, ristorante, tabaccheria, negozio, parrucchiere, B&B, licenza taxi e altre attività: per ognuna come passa al compratore, i requisiti che deve avere, le verifiche e i documenti per vendere.'),
  alternates: { canonical: '/attivita' },
}

const nome = (s?: string) => (s ?? '').replace(/^(una|uno|un’|un)\s*/i, '').replace(/^./, (x) => x.toUpperCase())

const FOTO_FAMIGLIA: Record<string, NomeFoto> = { ristorazione: 'bancone', commercio: 'alimentari', servizi: 'ceramiche' }

// Una riga che distingue l'attività: come passa il titolo, se è particolare, altrimenti i requisiti di chi compra.
function riga(a: Contenuto) {
  const d = Object.fromEntries(a.dati)
  const passaggio = d['Passaggio del titolo']
  if (passaggio && !passaggio.startsWith('Chi compra presenta il subingresso')) return passaggio
  if (d['Chi compra deve avere']) return `Chi compra deve avere i requisiti ${d['Chi compra deve avere']}`
  return passaggio ?? a.dati[0]?.[1] ?? ''
}

export default function Page() {
  const voci = tutti('attivita')
  const famiglie = Object.entries(CATEGORIE).filter(([k]) => voci.some((v) => v.tema === k))
  return (
    <Cornice attiva="/attivita">
      <div className="testa-foto">
        <div className="w testa-foto-griglia">
          <div>
            <nav className="percorso" aria-label="Percorso">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>Attività</span>
            </nav>
            <h1>Che attività vuoi vendere?</h1>
            <p className="lead">
              Ogni attività passa al compratore in modo diverso: subingresso al Comune, licenze contingentate, concessioni. Scegli la tua: trovi i requisiti di chi
              compra, le verifiche e i documenti, con le fonti ufficiali.
            </p>
            <nav className="salti" aria-label="Famiglie di attività">
              {famiglie.map(([k, t]) => (
                <a href={`#${k}`} key={k}>
                  {t}
                </a>
              ))}
            </nav>
          </div>
          <figure>
            <Foto n="prosciutti" principale sizes="(max-width: 880px) 100vw, 40vw" />
          </figure>
        </div>
      </div>
      <div className="w">
        {famiglie.map(([k, t]) => {
          const del = voci.filter((v) => v.tema === k).sort((a, b) => (a.breve ?? nome(a.luogo)).localeCompare(b.breve ?? nome(b.luogo), 'it'))
          const foto = FOTO_FAMIGLIA[k]
          return (
            <section className="famiglia" key={k} id={k} aria-labelledby={`t-${k}`}>
              <div className="famiglia-lato">
                {foto && <Foto n={foto} sizes="(max-width: 880px) 100vw, 30vw" />}
                <h2 id={`t-${k}`}>{t}</h2>
                <p>
                  {del.length} {del.length === 1 ? 'scheda' : 'schede'}, una per tipo di attività.
                </p>
              </div>
              <ul className="voci-attivita">
                {del.map((a) => (
                  <li key={a.url}>
                    <Link href={a.url}>
                      <b>{a.breve ?? nome(a.luogo)}</b>
                      <span>{riga(a)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </Cornice>
  )
}
