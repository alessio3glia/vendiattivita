import Link from 'next/link'
import { SITO_CONFIG as C } from '@/sito.config'
import { tutti } from '@/lib/contenuti'
import { CREDITI } from '@/lib/foto'
import Icona from './Icona'
import Modulo from './Modulo'
import MenuMobile from './MenuMobile'

// La richiesta di valutazione: in fondo alle pagine e nella home.
export function Richiesta({ titolo }: { titolo?: string }) {
  const o = C.organizzazione
  return (
    <section className="richiesta" id="preventivo">
      <div className="w richiesta-griglia">
        <div>
          <h2>{titolo ?? 'Quanto vale la tua attività?'}</h2>
          <p className="sotto">{C.testoModulo}</p>
          <ul className="garanzie">
            <li>
              <Icona n="check" /> La prima valutazione è gratuita e non ti impegna a vendere.
            </li>
            <li>
              <Icona n="lucchetto" /> L’attività si presenta in modo riservato, solo a compratori seri e verificati.
            </li>
            <li>
              <Icona n="documento" /> Seguiamo cessione, subingresso e licenze fino all’atto dal notaio.
            </li>
          </ul>
          {o.email && (
            <p className="contatto-riga">
              <small>Preferisci scrivere?</small>
              <a href={`mailto:${o.email}`}>{o.email}</a>
            </p>
          )}
        </div>
        <div className="foglio">
          <div className="foglio-testa">
            <b>Richiesta di valutazione</b>
            <small>Riservata, senza impegno</small>
          </div>
          <Modulo />
        </div>
      </div>
    </section>
  )
}

// Testata, piede e (se richiesta) la richiesta di valutazione in fondo alla pagina.
export default function Cornice({ html, children, modulo = true, titoloModulo, attiva }: { html?: string; children?: React.ReactNode; modulo?: boolean; titoloModulo?: string; attiva?: string }) {
  const haLuoghi = tutti('luogo').length > 0
  const haGuide = tutti('guida').length > 0
  const haArticoli = tutti('articolo').length > 0
  const o = C.organizzazione
  const voce = (href: string, nome: string) => (
    <Link href={href} aria-current={attiva === href ? 'page' : undefined}>
      {nome}
    </Link>
  )
  return (
    <>
      <a href="#contenuto" className="skip">
        Vai al contenuto
      </a>
      <header className="testata">
        <div className="w">
          <Link href="/" className="marchio" aria-label={`${C.nome}, pagina iniziale`}>
            <span className="marchio-nome">{C.nome}</span>
            <span className="marchio-sotto">cessione di aziende</span>
          </Link>
          <nav aria-label="Menu principale" className="menu">
            {voce('/attivita', 'Attività')}
            {voce('/guide/come-valutare-un-attivita', 'Valutazione')}
            {voce('/guide', 'Guide')}
            {haLuoghi && voce(`/${C.luoghi.base}`, 'Città')}
            {voce('/contatti', 'Contatti')}
            <a href="#preventivo" className="btn btn-pieno btn-piccolo">
              <span className="solo-largo">Valutazione gratuita</span>
              <span className="solo-stretto">Valutazione</span>
            </a>
          </nav>
          <MenuMobile
            voci={[
              { href: '/attivita', nome: 'Vendere per tipo di attività' },
              { href: '/guide/come-valutare-un-attivita', nome: 'Valutazione' },
              { href: '/guide', nome: 'Guide' },
              { href: '/guide/come-vendere-un-attivita', nome: 'Come vendere un’attività' },
              { href: '/guide/imposte-sulla-cessione-d-azienda', nome: 'Imposte' },
              { href: '/calcolo-imposta-registro-cessione', nome: 'Calcolo imposta di registro' },
              ...(haLuoghi ? [{ href: `/${C.luoghi.base}`, nome: 'Città' }] : []),
              { href: '/contatti', nome: 'Contatti' },
            ]}
          />
        </div>
      </header>
      <main id="contenuto">
        {html && <div dangerouslySetInnerHTML={{ __html: html }} />}
        {children}
        {modulo && <Richiesta titolo={titoloModulo} />}
      </main>
      <footer className="piede">
        <div className="w">
          <div className="piede-griglia">
            <div>
              <Link href="/" className="marchio">
                <span className="marchio-nome">{C.nome}</span>
                <span className="marchio-sotto">cessione di aziende</span>
              </Link>
              <p>
                Valutiamo l’attività, mettiamo in ordine numeri e documenti e la presentiamo ai compratori, fino all’atto dal notaio e al subingresso. Sede a{' '}
                {o.citta}, attività seguite in tutta Italia.
              </p>
            </div>
            <div>
              <h2 className="piede-h">Il sito</h2>
              <ul>
                <li>
                  <Link href="/attivita">Vendere per tipo di attività</Link>
                </li>
                <li>
                  <Link href="/guide/come-vendere-un-attivita">Come vendere un’attività</Link>
                </li>
                <li>
                  <Link href="/guide/come-valutare-un-attivita">Quanto vale un’attività</Link>
                </li>
                <li>
                  <Link href="/guide/cessione-d-azienda">Cessione d’azienda</Link>
                </li>
                <li>
                  <Link href="/guide/imposte-sulla-cessione-d-azienda">Imposte sulla cessione</Link>
                </li>
                <li>
                  <Link href="/calcolo-imposta-registro-cessione">Calcolo dell’imposta di registro</Link>
                </li>
                {C.servizi.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/${s.slug}`}>{s.nome}</Link>
                  </li>
                ))}
                {haLuoghi && (
                  <li>
                    <Link href={`/${C.luoghi.base}`}>{C.luoghi.titoloElenco}</Link>
                  </li>
                )}
                {haGuide && (
                  <li>
                    <Link href="/guide">Tutte le guide</Link>
                  </li>
                )}
                {haArticoli && (
                  <li>
                    <Link href="/blog">Domande frequenti</Link>
                  </li>
                )}
              </ul>
            </div>
            <div>
              <h2 className="piede-h">Contatti</h2>
              <ul>
                {o.email && (
                  <li>
                    <a href={`mailto:${o.email}`}>{o.email}</a>
                  </li>
                )}
                <li>{o.indirizzo}</li>
                <li>
                  <Link href="/contatti">Scrivici dal modulo</Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="piede-legale">
            <span>
              {o.ragioneSociale}
              {o.piva && <>, P.IVA {o.piva}</>}
            </span>
            <span>
              <Link href="/privacy">Privacy</Link>
              <a href="/llms.txt">llms.txt</a>
            </span>
          </div>
          <p className="piede-crediti">
            Fotografie da Wikimedia Commons:{' '}
            {CREDITI.map((f, i) => (
              <span key={f.pagina}>
                {i > 0 && ', '}
                <a href={f.pagina} target="_blank" rel="noopener">
                  {f.autore}
                </a>{' '}
                ({f.licenza})
              </span>
            ))}
            .
          </p>
        </div>
      </footer>
      <div className="barra-mobile">
        <span>Valutazione gratuita</span>
        <a href="#preventivo" className="btn btn-ottone">
          Richiedi
        </a>
      </div>
    </>
  )
}
