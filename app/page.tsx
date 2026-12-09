import Link from "next/link";
import Cornice, { Richiesta } from "@/components/Cornice";
import Icona from "@/components/Icona";
import Chiave from "@/components/Chiave";
import { FOTO, src, srcSet, type Foto } from "@/lib/foto";
import { SITO_CONFIG as C } from "@/sito.config";
import { ld, tutti } from "@/lib/contenuti";
import { CATEGORIE } from "@/lib/html";

// La home è l'indirizzo principale del sito.
export const metadata = { alternates: { canonical: "/" } };

export const revalidate = 3600;

// Il percorso di una vendita, in ordine: ogni passo porta alla sua guida.
const PERCORSO: { nome: string; riga: string; ico: string; href: string }[] = [
  { nome: "Valutazione", riga: "Patrimonio, utili e avviamento: quanto vale davvero, e cosa lo abbassa.", ico: "lampo", href: "/guide/come-valutare-un-attivita" },
  { nome: "Documenti in ordine", riga: "Bilanci, incassi, contratto del locale, titoli, impianti: il fascicolo per il compratore.", ico: "documento", href: "/guide/documenti-per-vendere-un-attivita" },
  { nome: "Preliminare e caparra", riga: "Prezzo, condizioni e date, con una caparra che impegna chi compra.", ico: "check", href: "/guide/preliminare-e-caparra" },
  { nome: "Atto dal notaio", riga: "Atto pubblico o scrittura autenticata, depositata entro 30 giorni.", ico: "edificio", href: "/guide/atto-di-cessione-dal-notaio" },
  { nome: "Subingresso e licenze", riga: "Chi compra subentra nel titolo; licenze e concessioni con regole proprie.", ico: "pin", href: "/guide/subingresso-e-licenze" },
  { nome: "Imposte", riga: "Registro al 3% sull’avviamento, niente IVA, plusvalenza per chi vende.", ico: "calendario", href: "/guide/imposte-sulla-cessione-d-azienda" },
  { nome: "Debiti", riga: "Restano a chi vende, ma chi compra risponde di quelli nei libri contabili.", ico: "persona", href: "/guide/debiti-nella-cessione-d-azienda" },
];

const PIU_CERCATE = ["vendere-un-bar", "vendere-un-ristorante", "vendere-una-tabaccheria", "vendere-un-taxi", "vendere-un-salone-da-parrucchiere",
  "vendere-un-centro-estetico", "vendere-un-negozio-di-abbigliamento", "vendere-un-negozio-di-alimentari", "vendere-una-pizzeria-al-taglio-o-da-asporto",
  "vendere-un-bed-and-breakfast", "vendere-una-farmacia", "vendere-uno-stabilimento-balneare", "vendere-una-palestra", "vendere-un-edicola", "vendere-una-gelateria-o-pasticceria", "vendere-un-albergo"];

const PRINCIPALI = ["roma", "milano", "napoli", "torino", "palermo", "genova", "bologna", "firenze", "bari", "catania", "venezia", "verona"];

const FAQ = [
  { d: "Come si vende un’attività commerciale?", r: "Si cede l’azienda con atto pubblico o scrittura privata autenticata dal notaio, che la deposita al Registro delle imprese entro 30 giorni (art. 2556 c.c.). Poi chi compra presenta il subingresso al Comune con i propri requisiti." },
  { d: "Quanto si paga di tasse quando si vende un’attività?", r: "La cessione è fuori campo IVA e paga l’imposta di registro, di regola a carico di chi compra: 3% sull’avviamento e sui beni mobili, di più sugli immobili. Chi vende può avere una plusvalenza tassata come reddito." },
  { d: "Si può vendere un’attività con dei debiti?", r: "Sì, ma i debiti restano a chi vende e chi compra ne risponde se risultano dai libri contabili (art. 2560 c.c.). Per le imposte vale l’art. 14 del D.Lgs. 472/1997 e serve il certificato dei carichi pendenti." },
  { d: "Il proprietario del locale può bloccare la vendita?", r: "Il contratto d’affitto si cede con l’azienda anche senza il suo consenso, con una raccomandata; può opporsi solo per gravi motivi entro 30 giorni (legge 392/1978, art. 36)." },
  { d: "Dopo aver venduto posso riaprire la stessa attività?", r: "Non per cinque anni, se la nuova impresa può sviare la clientela di quella venduta (art. 2557 c.c.), salvo un patto diverso nell’atto." },
];

export default function Home() {
  const attivita = tutti("attivita");
  const guide = tutti("guida");
  const nomeA = (x?: string) => (x ?? "").replace(/^(una|uno|un’|un)\s*/i, "").replace(/^./, (c) => c.toUpperCase());
  const ICO_CAT: Record<string, string> = { ristorazione: "posate", commercio: "negozio", benessere: "forbici", servizi: "chiave", turismo: "edificio" };
  const FOTO_CAT: Record<string, Foto> = { ristorazione: FOTO.gastronomia, commercio: FOTO.bottega, benessere: FOTO.barbiere, servizi: FOTO.ufficio, turismo: FOTO.camera };
  const citta = tutti("luogo");
  const url = (slug: string) => attivita.find((a) => a.slug === slug)?.url ?? "/attivita";
  // Il nastro: attività più cercate e città principali, prese dai contenuti del sito.
  const nastro = [
    ...PIU_CERCATE.map((slug) => attivita.find((a) => a.slug === slug)).filter((a): a is NonNullable<typeof a> => Boolean(a)).map((a) => ({ t: a.breve ?? nomeA(a.luogo), ico: "negozio" })),
    ...PRINCIPALI.map((slug) => citta.find((c) => c.slug === slug)).filter((c): c is NonNullable<typeof c> => Boolean(c)).map((c) => ({ t: c.luogo ?? "", ico: "pin" })),
  ].filter((x) => x.t);
  const faqLd = ld({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.d, acceptedAnswer: { "@type": "Answer", text: f.r } })),
  });
  return (
    <Cornice modulo={false}>
      <div dangerouslySetInnerHTML={{ __html: faqLd }} />

      <section className="ap-apertura">
        <img className="ap-foto" data-parallax="0.1" src={src(FOTO.borgo)} srcSet={srcSet(FOTO.borgo)} sizes="100vw" alt="" fetchPriority="high" style={{ objectPosition: FOTO.borgo.pos }} />
        <div className="w ap-griglia">
          <div className="ap-testo">
            <span className="occhiello">Valutazione gratuita e riservata</span>
            <h1>
              Vendere un’attività,
              <br />
              <span className="verde">senza perdere valore.</span>
            </h1>
            <p className="sotto">{C.sottotitolo}</p>
            <div className="azioni">
              <a href="#preventivo" className="btn btn-pieno">
                Chiedi una valutazione <Icona n="freccia" size={18} />
              </a>
              <Link href="/attivita" className="btn btn-contorno">
                Scegli la tua attività
              </Link>
            </div>
            <ul className="ap-fiducia">
              <li>
                <Icona n="documento" size={18} /> Norme e fonti ufficiali citate
              </li>
              <li>
                <Icona n="calendario" size={18} /> Aggiornato a novembre 2026
              </li>
            </ul>
          </div>

          <div className="checklist" data-tilt="4" aria-label="Il percorso di una vendita">
            <div className="checklist-testa">
              <b>Il percorso di una vendita</b>
              <span>{PERCORSO.length} passaggi</span>
            </div>
            <ol className="passi-lista">
              {PERCORSO.map((x, i) => (
                <li key={x.nome}>
                  <Link href={x.href}>
                    <span className="num">{i + 1}</span>
                    <span className="nome">{x.nome}</span>
                  </Link>
                </li>
              ))}
            </ol>
            <p className="checklist-nota">
              <Icona n="lampo" size={15} />
              <span>
                Licenza taxi o NCC? Si trasferisce con regole proprie: <Link href="/guide/vendere-la-licenza-taxi-o-ncc">vedi come</Link>.
              </span>
            </p>
          </div>
        </div>
      </section>

      <section className="vetrine" aria-labelledby="vetrine-titolo">
        <div className="w">
          <div className="testa testa-split">
            <div>
              <span className="occhiello">Dal bancone alla vetrina</span>
              <h2 id="vetrine-titolo">Ogni attività passa di mano a modo suo.</h2>
            </div>
            <p>L’atto dal notaio è lo stesso per tutti. Cambiano i requisiti di chi compra e il modo in cui passano i titoli.</p>
          </div>
          <div className="vetrine-griglia">
            {[
              { f: FOTO.bar, t: "Bar", p: "Chi compra presenta il subingresso e deve avere i requisiti morali e professionali.", href: url("vendere-un-bar") },
              { f: FOTO.trattorie, t: "Ristorante e pizzeria", p: "Cessione d’azienda dal notaio; registro al 3% su avviamento e beni mobili.", href: url("vendere-un-ristorante") },
              { f: FOTO.grucce, t: "Negozio di abbigliamento", p: "A chi compra bastano i requisiti morali; il titolo passa con il subingresso.", href: url("vendere-un-negozio-di-abbigliamento") },
            ].map((b, i) => (
              <div className="rv" key={b.t} style={{ ["--d" as string]: i }}>
                <Link href={b.href} className="vetrina" data-tilt="7">
                  <img src={src(b.f)} srcSet={srcSet(b.f)} sizes="(max-width: 900px) 100vw, 480px" alt={b.f.alt} loading="lazy" style={{ objectPosition: b.f.pos }} />
                  <span className="vetrina-testo">
                    <b>{b.t}</b>
                    <span>{b.p}</span>
                    <span className="vetrina-vai">
                      Come si vende <Icona n="freccia" size={16} />
                    </span>
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {nastro.length > 8 && (
        <section className="nastro" aria-label="Alcune attività e città delle nostre guide">
          <div className="nastro-scorre">
            {[0, 1].map((k) => (
              <ul key={k} aria-hidden={k === 1 ? true : undefined}>
                {nastro.map((x) => (
                  <li key={x.t}>
                    <Icona n={x.ico} size={16} /> {x.t}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </section>
      )}

      <section className="sezione" id="percorso">
        <div className="w">
          <div className="testa testa-split">
            <div>
              <span className="occhiello">Passo per passo</span>
              <h2>Dalla valutazione al notaio.</h2>
            </div>
            <p>Ogni guida spiega cosa dice la norma, cosa preparare e cosa controllerà chi compra. Nell’ordine in cui li incontrerai.</p>
          </div>
          <div className="ademp-griglia">
            {PERCORSO.map((x, i) => (
              <Link href={x.href} className={`ademp rv${i === 0 ? " ademp-principale" : ""}`} key={x.nome} style={{ ["--d" as string]: i % 4 }}>
                {i === 0 && <img className="ademp-foto" src={src(FOTO.borgo)} srcSet={srcSet(FOTO.borgo)} sizes="(max-width: 600px) 100vw, 320px" alt="" loading="lazy" style={{ objectPosition: "78% 60%" }} />}
                <span className="ademp-testa">
                  <span className="ico">
                    <Icona n={x.ico} />
                  </span>
                  <span className="ademp-num">{String(i + 1).padStart(2, "0")}</span>
                </span>
                <h3>{x.nome}</h3>
                <p>{x.riga}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sezione sezione-cielo" id="attivita">
        <div className="w">
          <div className="testa testa-split">
            <div>
              <span className="occhiello">Per tipo di attività</span>
              <h2>Che attività vuoi vendere?</h2>
            </div>
            <p>Un bar passa con il subingresso, una tabaccheria con l’autorizzazione dei Monopoli, uno stabilimento con quella del demanio. Scegli la tua.</p>
          </div>
          <div className="categorie">
            {Object.entries(CATEGORIE).map(([k, t], i) => {
              const del = attivita.filter((a) => a.tema === k);
              if (!del.length) return null;
              return (
                <Link href={`/attivita#${k}`} className="categoria categoria-foto rv" key={k} style={{ ["--d" as string]: i }}>
                  {FOTO_CAT[k] && (
                    <span className="categoria-img">
                      <img src={src(FOTO_CAT[k])} srcSet={srcSet(FOTO_CAT[k])} sizes="(max-width: 600px) 100vw, 260px" alt="" loading="lazy" style={{ objectPosition: FOTO_CAT[k].pos }} />
                    </span>
                  )}
                  <span className="ico">
                    <Icona n={ICO_CAT[k] ?? "negozio"} />
                  </span>
                  <h3>{t}</h3>
                  <ul>
                    {del.slice(0, 4).map((a) => (
                      <li key={a.url}>{a.breve ?? nomeA(a.luogo)}</li>
                    ))}
                  </ul>
                  {del.length > 4 && <span className="categoria-altre">e altre {del.length - 4}</span>}
                </Link>
              );
            })}
          </div>
          <div className="attivita-chip">
            {PIU_CERCATE.map((slug) => attivita.find((a) => a.slug === slug))
              .filter((a): a is NonNullable<typeof a> => Boolean(a))
              .map((a) => (
                <Link href={a.url} key={a.url}>
                  {a.breve ?? nomeA(a.luogo)}
                </Link>
              ))}
            <Link href="/attivita" className="chip-tutte">
              Tutte le {attivita.length} attività
            </Link>
          </div>
        </div>
      </section>

      <section className="sezione" id="guide">
        <div className="w">
          <div className="scia-testa">
            <div className="testa">
              <span className="occhiello">Le guide</span>
              <h2>Tutto quello che passa con l’azienda.</h2>
              <p>Contratti, dipendenti, locale, divieto di concorrenza, debiti: cosa prevede la legge e come si scrive nell’atto.</p>
            </div>
            <div className="timbro-scena">
              <Chiave size={230} />
            </div>
          </div>
          <div className="pratiche-lista">
            {guide.map((g, i) => (
              <Link href={g.url} className="pratica-riga rv" key={g.url} style={{ ["--d" as string]: i % 5 }}>
                <span className="ico">
                  <Icona n="documento" />
                </span>
                <span>
                  <b>{g.breve ?? g.titolo}</b>
                  <small>{g.titolo.split(":")[0]}</small>
                </span>
                <Icona n="freccia" size={16} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sezione sezione-cielo" id="domande">
        <div className="w faq-griglia">
          <div className="testa">
            <span className="occhiello">Domande frequenti</span>
            <h2>Le domande di chi sta per vendere.</h2>
            <p>Risposte brevi. Per i dettagli, ogni tema ha la sua guida.</p>
          </div>
          <div className="faq-lista">
            {FAQ.map((f) => (
              <details key={f.d}>
                <summary>{f.d}</summary>
                <p>{f.r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Richiesta />
    </Cornice>
  );
}
