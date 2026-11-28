import Cornice from '@/components/Cornice'
import { SITO_CONFIG as C } from '@/sito.config'
import { titolo } from '@/lib/seo'

export const metadata = { title: titolo('Privacy'), robots: { index: false } }

// BOZZA da far verificare a un legale prima di raccogliere lead.
export default function Page() {
  const o = C.organizzazione
  return (
    <Cornice modulo={false}>
      <div className="testa-pagina">
        <div className="w">
          <div className="testa-pagina-pannello">
          <h1>Informativa privacy</h1>
          </div>
        </div>
      </div>
      <article className="w art" style={{ paddingTop: 40, paddingBottom: 64 }}>
        <div className="corpo">
          <p>
            Titolare del trattamento: {o.ragioneSociale}{o.piva ? `, P.IVA ${o.piva}` : ''}, {o.indirizzo}. Contatto: {o.email}.
          </p>
          <h2>Quali dati raccogliamo e perché</h2>
          <p>
            Con il modulo di contatto raccogliamo nome, email, telefono e le informazioni che scrivi sulla tua richiesta, per ricontattarti e
            darti un preventivo. Per eseguire il servizio la richiesta può essere inoltrata a professionisti o operatori partner, che la usano solo per
            risponderti.
          </p>
          <h2>Per quanto tempo</h2>
          <p>Conserviamo i dati per il tempo necessario a gestire la richiesta e, al massimo, per 24 mesi.</p>
          <h2>I tuoi diritti</h2>
          <p>Puoi chiedere in ogni momento accesso, rettifica o cancellazione dei dati scrivendo a {o.email}, e puoi proporre reclamo al Garante privacy.</p>
          <h2>Statistiche</h2>
          <p>Usiamo Vercel Web Analytics, che non usa cookie e raccoglie solo dati aggregati e anonimi.</p>
        </div>
      </article>
    </Cornice>
  )
}
