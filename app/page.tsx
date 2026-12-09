import Link from "next/link";
import Cornice, { Richiesta } from "@/components/Cornice";
import Icona from "@/components/Icona";
import Foto from "@/components/Foto";
import { SITO_CONFIG as C } from "@/sito.config";
import { ld, tutti } from "@/lib/contenuti";
import { CATEGORIE } from "@/lib/html";
import type { NomeFoto } from "@/lib/foto";

// La home è l'indirizzo principale del sito.
export const metadata = { alternates: { canonical: "/" } };

export const revalidate = 3600;

// Il percorso di una vendita, in ordine: ogni passo porta alla sua guida.
const PERCORSO: { nome: string; riga: string; href: string }[] = [
  { nome: "Valutazione", riga: "Patrimonio, utili e avviamento: quanto vale davvero, e cosa lo abbassa.", href: "/guide/come-valutare-un-attivita" },
  { nome: "Documenti in ordine", riga: "Bilanci, incassi, contratto del locale, titoli, impianti: il fascicolo per il compratore.", href: "/guide/documenti-per-vendere-un-attivita" },
  { nome: "Preliminare e caparra", riga: "Prezzo, condizioni e date, con una caparra che impegna chi compra.", href: "/guide/preliminare-e-caparra" },
  { nome: "Atto dal notaio", riga: "Atto pubblico o scrittura autenticata, depositata entro 30 giorni.", href: "/guide/atto-di-cessione-dal-notaio" },
  { nome: "Subingresso e licenze", riga: "Chi compra subentra nel titolo; licenze e concessioni con regole proprie.", href: "/guide/subingresso-e-licenze" },
  { nome: "Imposte", riga: "Registro al 3% sull’avviamento, niente IVA, plusvalenza per chi vende.", href: "/guide/imposte-sulla-cessione-d-azienda" },
  { nome: "Debiti", riga: "Restano a chi vende, ma chi compra risponde di quelli nei libri contabili.", href: "/guide/debiti-nella-cessione-d-azienda" },
];

// Il lavoro dell'agenzia, nell'ordine in cui avviene (dai passi di sito.config).
const FASI_DETTAGLIO: { link?: [string, string]; extra?: string }[] = [
  { extra: "Tipo di attività, città, da quanti anni è aperta, se il locale è in affitto o di proprietà." },
  { link: ["Come si valuta un’attività", "/guide/come-valutare-un-attivita"] },
  { extra: "Con il mandato prepariamo la scheda dell’attività con numeri e documenti, la pubblicizziamo e filtriamo chi si fa avanti." },
  { link: ["Atto dal notaio e subingresso", "/guide/atto-di-cessione-dal-notaio"] },
];

const PIU_CERCATE = ["vendere-un-bar", "vendere-un-ristorante", "vendere-una-tabaccheria", "vendere-un-taxi", "vendere-un-salone-da-parrucchiere",
  "vendere-un-centro-estetico", "vendere-un-negozio-di-abbigliamento", "vendere-un-negozio-di-alimentari", "vendere-una-pizzeria-al-taglio-o-da-asporto",
  "vendere-un-bed-and-breakfast", "vendere-una-farmacia", "vendere-uno-stabilimento-balneare", "vendere-una-palestra", "vendere-un-edicola", "vendere-una-gelateria-o-pasticceria", "vendere-un-albergo"];

// Le famiglie di attività nel mosaico: le prime tre con la fotografia, le altre in tipografia.
const FAMIGLIE: { k: string; foto?: NomeFoto; posizione?: string }[] = [
  { k: "ristorazione", foto: "bancone", posizione: "50% 45%" },
  { k: "commercio", foto: "alimentari", posizione: "50% 40%" },
  { k: "servizi", foto: "ceramiche", posizione: "60% 50%" },
  { k: "benessere" },
  { k: "turismo" },
];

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
  const nelPercorso = new Set(PERCORSO.map((p) => p.href));
  const ordineTemi = ["contratto", "fisco", "persone", "generale", "licenze"];
  const altreGuide = guide
    .filter((g) => !nelPercorso.has(g.url))
    .sort((a, b) => ordineTemi.indexOf(a.tema) - ordineTemi.indexOf(b.tema))
    .slice(0, 9);
  const nomeA = (x?: string) => (x ?? "").replace(/^(una|uno|un’|un)\s*/i, "").replace(/^./, (c) => c.toUpperCase());
  const faqLd = ld({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.d, acceptedAnswer: { "@type": "Answer", text: f.r } })),
  });
  const fascicolo = C.home.checklist;
  return (
    <Cornice modulo={false}>
      <div dangerouslySetInnerHTML={{ __html: faqLd }} />

      <section className="vetrina">
        <div className="w vetrina-griglia">
          <div>
            <h1>Vendere la tua attività, senza perdere valore.</h1>
            <p className="sotto">
              Bar, ristoranti, negozi, alberghi e B&amp;B, tabaccherie, licenze taxi e NCC. Valutiamo l’attività, mettiamo in ordine numeri e documenti, poi la
              presentiamo ai compratori giusti e ti seguiamo fino al notaio.
            </p>
            <div className="azioni">
              <a href="#preventivo" className="btn btn-pieno">
                Chiedi la valutazione gratuita
              </a>
              <Link href="/attivita" className="btn btn-contorno">
                Scegli la tua attività
              </Link>
            </div>
            <p className="vetrina-nota">
              <Icona n="lucchetto" size={18} />
              <span>La presentazione è riservata: i dati dell’attività vanno solo a compratori seri e verificati.</span>
            </p>
          </div>

          <figure className="vetrina-foto">
            <Foto n="formaggi" principale sizes="(max-width: 880px) 100vw, 56vw" posizione="50% 62%" />
            <div className="fascicolo" aria-label="Il fascicolo di vendita">
              <span className="timbro" aria-hidden="true">
                Riservato
              </span>
              <div className="fascicolo-testa">
                <b>Fascicolo di vendita</b>
                <small>{fascicolo.length} voci</small>
              </div>
              <ol>
                {fascicolo.map((v, i) => (
                  <li key={v} className={i > 3 ? "dopo" : undefined}>
                    <span>{v}</span>
                    <Icona n="check" size={16} />
                  </li>
                ))}
              </ol>
            </div>
          </figure>
        </div>
      </section>

      <section className="sezione sezione-carta" id="come-lavoriamo">
        <div className="w mandato">
          <div className="mandato-lato">
            <h2>Un mandato, quattro passaggi.</h2>
            <p>
              Il cartello in vetrina lo vedono tutti, anche i tuoi clienti. Noi partiamo dai numeri: una valutazione documentata, poi una presentazione riservata a chi ha
              i requisiti e i mezzi per comprare.
            </p>
            <figure>
              <Foto n="prosciutti" sizes="(max-width: 880px) 100vw, 40vw" />
            </figure>
          </div>
          <ol className="fasi">
            {C.home.passi.map((p, i) => {
              const x = FASI_DETTAGLIO[i] ?? {};
              return (
                <li key={p.titolo}>
                  <h3>{p.titolo}</h3>
                  <div>
                    <p>{p.testo}</p>
                    {(x.extra || x.link) && (
                      <p className="dettaglio">
                        {x.extra && <span>{x.extra}</span>}
                        {x.link && <Link href={x.link[1]}>{x.link[0]}</Link>}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="sezione" id="attivita">
        <div className="w">
          <div className="testa testa-split">
            <h2>Che attività vuoi vendere?</h2>
            <p>Un bar passa con il subingresso, una tabaccheria con l’autorizzazione dei Monopoli, uno stabilimento con la concessione demaniale. Ogni scheda dice come passa la tua.</p>
          </div>
          <div className="mosaico">
            {FAMIGLIE.map(({ k, foto, posizione }) => {
              const pos = (slug: string) => (PIU_CERCATE.includes(slug) ? PIU_CERCATE.indexOf(slug) : 99);
              const del = attivita.filter((a) => a.tema === k).sort((a, b) => pos(a.slug) - pos(b.slug));
              if (!del.length) return null;
              const nomi = del.slice(0, 4).map((a) => a.breve ?? nomeA(a.luogo)).join(", ");
              return (
                <Link href={`/attivita#${k}`} className={`tessera${foto ? "" : " tessera-testo-solo"}`} key={k}>
                  {foto && <Foto n={foto} sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 50vw" posizione={posizione} />}
                  <div className="tessera-testo">
                    <h3>{CATEGORIE[k]}</h3>
                    <p>
                      {nomi}
                      {del.length > 4 ? ` e altre ${del.length - 4}` : ""}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="piu-cercate">
            <p>Le più cercate</p>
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
        </div>
      </section>

      <section className="sezione sezione-verde" id="legge">
        <div className="w legge">
          <figure>
            <Foto n="tabacchi" sizes="(max-width: 880px) 100vw, 40vw" posizione="50% 35%" />
          </figure>
          <div>
            <h2>Quello che dice la legge, prima di firmare.</h2>
            <p>La cessione d’azienda ha regole precise nel codice civile. Le teniamo presenti dalla prima telefonata.</p>
            <dl className="registro">
              {C.home.fatti.map((f) => (
                <div key={f.valore}>
                  <dt>{f.valore}</dt>
                  <dd>{f.testo.replace(/^./, (c) => c.toUpperCase())}.</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="sezione" id="guide">
        <div className="w indice-griglia">
          <div>
            <div className="testa">
              <h2>Dalla valutazione al notaio, in ordine.</h2>
              <p>Ogni guida spiega cosa dice la norma, cosa preparare e cosa controllerà chi compra.</p>
            </div>
            <ol className="indice">
              {PERCORSO.map((x) => (
                <li key={x.nome}>
                  <Link href={x.href}>
                    <b>{x.nome}</b>
                    <span>{x.riga}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
          <div className="altre-guide">
            <h3>Altre guide</h3>
            <ul>
              {altreGuide.map((g) => (
                <li key={g.url}>
                  <Link href={g.url}>{g.breve ?? g.titolo.split(":")[0]}</Link>
                </li>
              ))}
            </ul>
            <Link href="/guide" className="tutte">
              Tutte le {guide.length} guide
            </Link>
            <p className="sub" style={{ marginTop: 18, fontSize: 15.5 }}>
              Licenza taxi o NCC? Si trasferisce con regole proprie: <Link href="/guide/vendere-la-licenza-taxi-o-ncc">ecco come</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="sezione sezione-carta" id="domande">
        <div className="w faq-griglia">
          <div className="testa">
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
