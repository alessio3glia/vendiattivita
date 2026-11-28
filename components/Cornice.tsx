import Link from 'next/link'
import { SITO_CONFIG as C } from '@/sito.config'
import { tutti } from '@/lib/contenuti'
import Icona from './Icona'
import Modulo from './Modulo'
import MenuMobile from './MenuMobile'

// La richiesta di preventivo: usata in fondo alle pagine e nella home.
export function Richiesta({ titolo }: { titolo?: string }) {
  const o = C.organizzazione
  return (
    <section className="richiesta" id="preventivo">
      <div className="w">
        <div className="pannello-blu">
          <div>
            <span className="occhiello">Consulenza gratuita, senza impegno</span>
            <h2>{titolo ?? 'Fatti seguire da un professionista, evita gli errori'}</h2>
            <p className="sotto">{C.testoModulo}</p>
            <ul className="garanzie">
              <li>
                <Icona n="pin" /> Un professionista della tua città
              </li>
              <li>
                <Icona n="documento" /> Commercialisti, tecnici abilitati, agenzie per le pratiche
              </li>
              <li>
                <Icona n="scudo" /> Gratis e senza impegno
              </li>
            </ul>
            {o.email && (
              <div className="contatto-riga">
                <span className="ico">
                  <Icona n="messaggio" />
                </span>
                <div>
                  <small>Preferisci scrivere?</small>
                  <a href={`mailto:${o.email}`}>{o.email}</a>
                </div>
              </div>
            )}
          </div>
          <Modulo />
        </div>
      </div>
    </section>
  )
}

// Intestazione, piede e (se richiesto) la richiesta di preventivo in fondo alla pagina.
export default function Cornice({ html, children, modulo = true, titoloModulo }: { html?: string; children?: React.ReactNode; modulo?: boolean; titoloModulo?: string }) {
  const haLuoghi = tutti('luogo').length > 0
  const haGuide = tutti('guida').length > 0
  const haArticoli = tutti('articolo').length > 0
  const o = C.organizzazione
  return (
    <>
      <a href="#contenuto" className="skip">
        Vai al contenuto
      </a>
      <header className="testata">
        <div className="w">
          <Link href="/" className="marchio" aria-label={`${C.nome}, pagina iniziale`}>
            <span className="marchio-segno">
              <Icona n="cartellino" size={20} />
            </span>
            {C.nome}
          </Link>
          <nav aria-label="Menu principale" className="menu">
            <Link href="/attivita">Attività</Link>
            <Link href="/guide">Guide</Link>
            <Link href="/guide/come-valutare-un-attivita">Valutazione</Link>
            {haLuoghi && <Link href={`/${C.luoghi.base}`}>Città</Link>}
            <a href="#preventivo" className="btn btn-pieno btn-piccolo">
              <span className="solo-largo">Valutazione gratuita</span>
              <span className="solo-stretto">Valutazione</span>
            </a>
          </nav>
          <MenuMobile
            voci={[
              { href: '/attivita', nome: 'Vendere per tipo di attività' },
              { href: '/guide', nome: 'Guide' },
              { href: '/guide/come-vendere-un-attivita', nome: 'Come vendere un’attività' },
              { href: '/guide/come-valutare-un-attivita', nome: 'Valutazione' },
              { href: '/guide/imposte-sulla-cessione-d-azienda', nome: 'Imposte' },
              { href: '/calcolo-imposta-registro-cessione', nome: 'Calcolo imposta di registro' },
              ...(haLuoghi ? [{ href: `/${C.luoghi.base}`, nome: 'Città' }] : []),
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
                <span className="marchio-segno">
                  <Icona n="cartellino" size={20} />
                </span>
                {C.nome}
              </Link>
              <p>{C.descrizione}</p>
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
                  <Link href="/guide/cessione-d-azienda">Cessione d’azienda</Link>
                </li>
                <li>
                  <Link href="/guide/imposte-sulla-cessione-d-azienda">Imposte sulla cessione</Link>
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
                    <Link href="/guide">Guide</Link>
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
                  <Link href="/contatti">Modulo di contatto</Link>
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
          <div className="piede-firma" aria-hidden="true" data-firma={C.nome} />
        </div>
      </footer>
      <div className="barra-mobile">
        <span>Valutazione gratuita</span>
        <a href="#preventivo" className="btn btn-bianco">
          Richiedi
        </a>
      </div>
    </>
  )
}
