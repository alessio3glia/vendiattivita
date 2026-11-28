import Cornice from '@/components/Cornice'
import { SITO_CONFIG as C } from '@/sito.config'
import { descrizione, titolo } from '@/lib/seo'

export const metadata = { title: titolo('Chiedi un preventivo'), description: descrizione(C.testoModulo), alternates: { canonical: '/contatti' } }

export default function Page() {
  const o = C.organizzazione
  return (
    <Cornice titoloModulo="Scrivici la tua richiesta">
      <div className="testa-pagina">
        <div className="w">
          <div className="testa-pagina-pannello">
          <h1>Contatti</h1>
          <p className="lead">
            {C.testoModulo} Sede: {o.indirizzo}.
          </p>
          </div>
        </div>
      </div>
    </Cornice>
  )
}
