import Link from 'next/link'
import { notFound } from 'next/navigation'
import Cornice from '@/components/Cornice'
import Foto from '@/components/Foto'
import { SITO_CONFIG as C } from '@/sito.config'
import { tutti } from '@/lib/contenuti'
import { accorcia } from '@/lib/html'
import { titolo } from '@/lib/seo'

export const revalidate = 3600
export const metadata = { title: titolo('Guide per vendere un’attività'), description: 'Cessione d’azienda, atto dal notaio, preliminare, imposte, plusvalenza, debiti, dipendenti, contratto del locale e subingresso: le guide per vendere un’attività, con le norme.', alternates: { canonical: '/guide' } }

// Le guide del percorso, nell'ordine in cui servono (lo stesso dell'indice laterale delle guide).
const ORDINE = ['come-vendere-un-attivita', 'come-valutare-un-attivita', 'documenti-per-vendere-un-attivita', 'preliminare-e-caparra', 'atto-di-cessione-dal-notaio', 'cessione-d-azienda', 'subingresso-e-licenze', 'imposte-sulla-cessione-d-azienda', 'plusvalenza-vendita-attivita', 'debiti-nella-cessione-d-azienda']

export default function Page() {
  const voci = tutti('guida')
  if (!voci.length) notFound()
  const percorso = ORDINE.map((s) => voci.find((v) => v.slug === s)).filter((v): v is NonNullable<typeof v> => Boolean(v))
  const resto = voci.filter((v) => !ORDINE.includes(v.slug))
  const temi = Object.entries(C.temi)
    .map(([k, t]) => ({ k, t, voci: resto.filter((v) => v.tema === k) }))
    .filter((x) => x.voci.length)
  const senzaTema = resto.filter((v) => !C.temi[v.tema])
  return (
    <Cornice attiva="/guide">
      <div className="testa-foto">
        <div className="w testa-foto-griglia">
          <div>
            <nav className="percorso" aria-label="Percorso">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>Guide</span>
            </nav>
            <h1>Le guide per vendere un’attività</h1>
            <p className="lead">
              {voci.length} guide scritte sulle norme e sulle fonti ufficiali: cessione d’azienda, notaio, imposte, debiti, dipendenti, contratto del locale, subingresso e
              licenze. Si leggono in ordine, oppure si va dritti al punto.
            </p>
          </div>
          <figure>
            <Foto n="libri" principale sizes="(max-width: 880px) 100vw, 40vw" posizione="50% 12%" />
          </figure>
        </div>
      </div>
      <section className="sezione">
        <div className="w guide-griglia">
          <div>
            <h2>Il percorso, dall’inizio alla fine</h2>
            <ol className="indice">
              {percorso.map((g) => (
                <li key={g.url}>
                  <Link href={g.url}>
                    <b>{g.titolo.split(/[:?]/)[0]}</b>
                    <span>{accorcia(g.descrizione, 150)}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
          <div className="temi-guide altre-guide">
            {temi.map((x) => (
              <div key={x.k}>
                <h3>{x.t.nome}</h3>
                <p>{x.t.descrizione}</p>
                <ul>
                  {x.voci.map((g) => (
                    <li key={g.url}>
                      <Link href={g.url}>{g.breve ?? g.titolo.split(/[:?]/)[0]}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {senzaTema.length > 0 && (
              <div>
                <h3>Altre guide</h3>
                <ul>
                  {senzaTema.map((g) => (
                    <li key={g.url}>
                      <Link href={g.url}>{g.breve ?? g.titolo.split(/[:?]/)[0]}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <h3>Strumenti</h3>
              <ul>
                <li>
                  <Link href="/calcolo-imposta-registro-cessione">Calcolo dell’imposta di registro sulla cessione</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </Cornice>
  )
}
