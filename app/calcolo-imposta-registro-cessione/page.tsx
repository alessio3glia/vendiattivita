import type { Metadata } from 'next'
import Link from 'next/link'
import Cornice from '@/components/Cornice'
import CalcoloRegistro from '@/components/CalcoloRegistro'
import { descrizione, titolo } from '@/lib/seo'

export const metadata: Metadata = {
  title: titolo('Calcolo dell’imposta di registro sulla cessione d’azienda'),
  description: descrizione('Calcola l’imposta di registro sulla vendita di un’attività: 3% su avviamento e beni mobili, 9% sui fabbricati, 2% sugli abitativi non di lusso, aliquote dei terreni, e cosa succede senza ripartire il prezzo.'),
  alternates: { canonical: '/calcolo-imposta-registro-cessione' },
}

const FAQ = [
  ['Quanto si paga di registro sulla cessione di un’attività?', 'Il 3% su avviamento e beni mobili, il 9% sui fabbricati, il 2% sui fabbricati abitativi non di lusso, il 9% sui terreni edificabili e il 12% o il 9% sui terreni agricoli. Non c’è IVA.'],
  ['Cosa succede se il prezzo non è ripartito?', 'Si applica a tutto il prezzo l’aliquota più alta tra quelle dei beni ceduti (D.P.R. 131/1986, art. 23, comma 4).'],
  ['Chi paga l’imposta di registro?', 'Le parti decidono nell’atto chi la sostiene; verso l’Agenzia delle Entrate sono obbligate in solido. Nella pratica di solito la paga chi compra.'],
]

export default function Page() {
  const jsonld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([d, r]) => ({ '@type': 'Question', name: d, acceptedAnswer: { '@type': 'Answer', text: r } })) }
  return (
    <Cornice>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonld) }} />
      <div className="testa-pagina">
        <div className="w">
          <div className="testa-pagina-pannello">
            <nav className="percorso" aria-label="Percorso">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>Calcolo dell’imposta di registro</span>
            </nav>
            <h1>Calcolo dell’imposta di registro sulla cessione d’azienda</h1>
            <p className="lead">Inserisci il prezzo per categoria di bene: vedi quanto costa l’imposta di registro, e quanto in più si paga se il prezzo non è ripartito nell’atto.</p>
          </div>
        </div>
      </div>
      <section className="w elenco-sezione">
        <div className="calcolo-griglia">
          <div className="testa">
            <h2>Come funziona</h2>
            <p>
              La cessione d’azienda è fuori campo IVA e paga l’imposta di registro con un’aliquota diversa per ogni tipo di bene. Ripartire il prezzo nell’atto è
              importante: senza, l’aliquota più alta si applica a tutto.
            </p>
            <p>
              Regole e fonti nella guida alle <Link href="/guide/imposte-sulla-cessione-d-azienda">imposte sulla cessione d’azienda</Link>; per le tasse di chi vende vedi
              la <Link href="/guide/plusvalenza-vendita-attivita">plusvalenza</Link>.
            </p>
          </div>
          <CalcoloRegistro />
        </div>
        <div className="faq-lista" style={{ marginTop: 40 }}>
          {FAQ.map(([d, r]) => (
            <details key={d}>
              <summary>{d}</summary>
              <p>{r}</p>
            </details>
          ))}
        </div>
      </section>
    </Cornice>
  )
}
