import Link from 'next/link'
import Cornice from '@/components/Cornice'

// Pagina 404 con la grafica del sito e strade per ripartire.
export default function NonTrovata() {
  return (
    <Cornice modulo={false}>
      <div className="testa-pagina">
        <div className="w">
          <div className="testa-pagina-pannello">
            <h1>Questa pagina non esiste</h1>
            <p className="lead">Il link potrebbe essere sbagliato o la pagina è stata spostata. Riparti da qui:</p>
            <div className="testa-azioni">
              <Link href="/" className="btn btn-pieno">
                Torna alla home
              </Link>
              <Link href="/attivita" className="btn btn-contorno">
                Vendere per tipo di attività
              </Link>
              <Link href="/guide" className="btn btn-contorno">
                Guide
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div style={{ height: 80 }} />
    </Cornice>
  )
}
