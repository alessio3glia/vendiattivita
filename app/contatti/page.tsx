import Link from 'next/link'
import Cornice from '@/components/Cornice'
import { SITO_CONFIG as C } from '@/sito.config'
import { descrizione, titolo } from '@/lib/seo'

export const metadata = { title: titolo('Chiedi un preventivo'), description: descrizione(C.testoModulo), alternates: { canonical: '/contatti' } }

export default function Page() {
  const o = C.organizzazione
  return (
    <Cornice attiva="/contatti" titoloModulo="Scrivici: cominciamo dalla valutazione">
      <div className="testa-pagina">
        <div className="w testa-foto-griglia">
          <div>
            <nav className="percorso" aria-label="Percorso">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>Contatti</span>
            </nav>
            <h1>Contatti</h1>
            <p className="lead">{C.testoModulo}</p>
          </div>
          <div className="biglietto">
            <b>{C.nome}</b>
            <dl>
              <div>
                <dt>Società</dt>
                <dd>
                  {o.ragioneSociale}
                  {o.piva && <>, P.IVA {o.piva}</>}
                </dd>
              </div>
              <div>
                <dt>Sede</dt>
                <dd>{o.indirizzo}</dd>
              </div>
              {o.email && (
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${o.email}`}>{o.email}</a>
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </div>
      <section className="sezione">
        <div className="w mandato">
          <div>
            <h2 style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.6rem)' }}>Cosa succede dopo che ci scrivi</h2>
          </div>
          <ol className="dopo-richiesta">
            {C.home.passi.map((p) => (
              <li key={p.titolo}>
                <b>{p.titolo}</b>
                <p>{p.testo}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </Cornice>
  )
}
