# Guide di vendiattivita.com sulla vendita di un'attività: una domanda per guida, norme citate con fonte.
# Uso: python3 gen/guide.py
from comune import scrivi, fonti

G = []
def g(slug, titolo, descr, tema, breve, dati, faq, fnt, corpo):
    G.append(dict(slug=slug, titolo=titolo, descrizione=descr, tema=tema, breve=breve, dati=dati, faq=[{'d': d, 'r': r} for d, r in faq], fonti=fonti(*fnt), corpo=corpo))

g('come-vendere-un-attivita', 'Come vendere un’attività commerciale: i passaggi dalla valutazione al notaio',
  'Per vendere un’attività si cede l’azienda: valutazione, ricerca del compratore, preliminare, atto dal notaio depositato entro 30 giorni al Registro delle imprese e subingresso del nuovo titolare al Comune. Ecco l’ordine giusto e cosa controllare a ogni passo.',
  'generale', 'Come vendere un’attività',
  {'Cosa si vende': 'l’azienda: beni, avviamento, contratti, licenze collegate', 'Forma': 'atto pubblico o scrittura privata autenticata (art. 2556 c.c.)', 'Deposito': 'al Registro delle imprese entro 30 giorni, a cura del notaio', 'Chi subentra': 'deve avere i requisiti per esercitare'},
  [('Si può vendere solo la licenza di un’attività?', 'Di solito no: la SCIA o l’autorizzazione sono legate all’azienda e alla persona che la gestisce. Si vende l’azienda, e chi compra presenta il subingresso con i propri requisiti. Fanno eccezione alcuni titoli che si trasferiscono con regole proprie, come le licenze taxi.'),
   ('Quanto tempo ci vuole per vendere un’attività?', 'Dipende soprattutto da quanto ci vuole a trovare il compratore. La parte formale, dal preliminare all’atto e al subingresso, si chiude di solito in poche settimane se i documenti sono in ordine.'),
   ('Serve un intermediario per vendere un’attività?', 'Non è obbligatorio. Chi fa da intermediario a pagamento nella vendita di aziende deve però essere iscritto come agente d’affari in mediazione alla Camera di Commercio (legge 39/1989).')],
  ['cc2555', 'cc2556', 'cc2560', 'cc2112', 'l392', 'dlgs222', 'l39'],
  '''
# Come vendere un’attività commerciale: i passaggi dalla valutazione al notaio

**Vendere un’attività significa cedere l’azienda: l’insieme di beni, avviamento, contratti e autorizzazioni con cui lavori (art. 2555 del Codice civile). Il contratto va fatto con atto pubblico o scrittura privata autenticata e il notaio lo deposita al Registro delle imprese entro 30 giorni (art. 2556). Chi compra poi presenta al Comune il subingresso con i propri requisiti.**

## I passaggi, in ordine

1. **Valutazione**: quanto vale l’attività, con quale metodo e cosa sistemare prima di proporla. Vedi [come valutare un’attività](/guide/come-valutare-un-attivita).
2. **Documenti in ordine**: bilanci o dichiarazioni, incassi, contratto del locale, titoli dell’attività, certificazioni degli impianti. L’elenco completo è in [documenti per vendere un’attività](/guide/documenti-per-vendere-un-attivita).
3. **Ricerca del compratore**, con una presentazione riservata e un accordo di riservatezza prima di mostrare i numeri.
4. **Trattativa e preliminare**, spesso con caparra: [preliminare e caparra](/guide/preliminare-e-caparra).
5. **Verifiche del compratore** su debiti, contratti e licenze: è il momento in cui si scoprono i problemi, meglio averli risolti prima.
6. **Atto di cessione dal notaio**, con prezzo, beni ceduti, contratti che passano e garanzie: [l’atto di cessione](/guide/atto-di-cessione-dal-notaio).
7. **Subingresso**: chi compra presenta al SUAP la segnalazione per continuare l’attività a suo nome: [subingresso e licenze](/guide/subingresso-e-licenze).

## Cosa passa al compratore

Con l’azienda passano i contratti non personali, come le forniture (art. 2558), i dipendenti con i loro diritti (art. 2112) e, se lo prevede l’atto, il contratto d’affitto del locale, che si può cedere insieme all’azienda anche senza il consenso del proprietario, con una comunicazione per raccomandata (legge 392/1978, art. 36). I **debiti** restano a chi vende, ma chi compra ne risponde se risultano dai libri contabili obbligatori (art. 2560).

## Le tre domande da farsi prima di mettere in vendita

- **Il compratore potrà continuare l’attività?** Deve avere i requisiti morali e, per molte attività, quelli professionali. Se non li ha, può nominare un preposto.
- **Il locale resta?** Senza il locale, molte attività valgono poco: controlla la durata residua del contratto d’affitto.
- **I titoli sono regolari?** SCIA, autorizzazioni, agibilità e impianti: un’irregolarità scoperta dal compratore abbassa il prezzo o fa saltare la vendita.

## Vendere o affittare l’azienda

Se non vuoi vendere subito, puoi **affittare l’azienda** e valutare la vendita più avanti, anche con un’opzione di acquisto per chi la gestisce: le differenze sono in [affitto d’azienda o vendita](/guide/affitto-d-azienda-o-vendita).

## Tipo per tipo

Ogni attività ha i suoi passaggi in più: licenze contingentate, concessioni, requisiti del compratore. Trovi la scheda per la tua nell’[elenco delle attività](/attivita).
''')

g('cessione-d-azienda', 'Cessione d’azienda: cos’è, cosa comprende e cosa dice il Codice civile',
  'La cessione d’azienda trasferisce l’insieme dei beni organizzati per l’impresa: attrezzature, avviamento, contratti e crediti se previsti. Il Codice civile (artt. 2555-2562) regola forma, divieto di concorrenza, contratti, crediti e debiti.',
  'contratto', 'Cessione d’azienda',
  {'Definizione': 'complesso dei beni organizzati per l’esercizio dell’impresa (art. 2555 c.c.)', 'Contratti': 'passano quelli non personali (art. 2558)', 'Crediti': 'efficaci verso terzi dall’iscrizione (art. 2559)', 'Debiti': 'chi compra risponde di quelli nei libri contabili (art. 2560)'},
  [('Che differenza c’è tra cessione d’azienda e cessione di ramo d’azienda?', 'Il ramo è una parte dell’azienda capace di funzionare da sola, per esempio uno dei due negozi. Le regole del Codice civile sono le stesse.'),
   ('La cessione d’azienda è soggetta a IVA?', 'No: le cessioni di aziende o rami d’azienda sono fuori dal campo dell’IVA (D.P.R. 633/1972, art. 2, comma 3) e pagano l’imposta di registro.'),
   ('I fornitori possono rifiutare il nuovo titolare?', 'Il terzo contraente può recedere dal contratto entro tre mesi dalla notizia del trasferimento, se c’è una giusta causa (art. 2558 c.c.).')],
  ['cc2555', 'cc2556', 'cc2557', 'cc2558', 'cc2559', 'cc2560', 'dpr633'],
  '''
# Cessione d’azienda: cos’è, cosa comprende e cosa dice il Codice civile

**L’azienda è il complesso dei beni organizzati dall’imprenditore per esercitare l’impresa (art. 2555 del Codice civile). Cederla significa trasferire tutto ciò che serve a farla funzionare: attrezzature, merci, avviamento e, salvo patto contrario, i contratti in corso. Gli articoli dal 2556 al 2562 dicono come.**

## Cosa comprende

| Elemento | Cosa prevede la legge |
|---|---|
| Beni materiali | arredi, attrezzature, merci: si elencano nell’atto o nell’inventario allegato |
| Avviamento | la capacità dell’azienda di produrre utili; è spesso la parte più importante del prezzo |
| Contratti | passano quelli non personali, come forniture e utenze (art. 2558) |
| Crediti | la cessione vale verso i terzi dall’iscrizione al Registro delle imprese (art. 2559) |
| Debiti | restano a chi vende, ma chi compra ne risponde se sono nei libri contabili obbligatori (art. 2560) |
| Dipendenti | i rapporti continuano con chi compra (art. 2112) |

## La forma

Per le imprese iscritte al Registro delle imprese, il contratto si fa con **atto pubblico o scrittura privata autenticata** e va depositato al Registro **entro 30 giorni**, a cura del notaio che lo ha ricevuto o autenticato (art. 2556). Approfondisci in [atto di cessione dal notaio](/guide/atto-di-cessione-dal-notaio).

## Il divieto di concorrenza

Chi vende deve astenersi per **cinque anni** dall’avviare un’impresa che possa sviare la clientela dell’azienda ceduta (art. 2557). Le parti possono ridurre o escludere il divieto; non possono estenderlo oltre i cinque anni. Dettagli in [divieto di concorrenza](/guide/divieto-di-concorrenza).

## Fisco

La cessione d’azienda è **fuori campo IVA** e paga l’imposta di registro, con aliquote diverse per avviamento e immobili: [imposte sulla cessione d’azienda](/guide/imposte-sulla-cessione-d-azienda). Per chi vende può nascere una plusvalenza: [plusvalenza](/guide/plusvalenza-vendita-attivita).

## Cessione di quote o di azienda

Se l’attività è di una società, si può vendere l’azienda (la società incassa) oppure le quote (il socio vende la sua partecipazione e la società resta com’è). Il confronto è in [cessione di quote o di azienda](/guide/cessione-quote-o-cessione-azienda).
''')

g('atto-di-cessione-dal-notaio', 'L’atto di cessione d’azienda dal notaio: forma, contenuto e deposito',
  'La cessione d’azienda si fa con atto pubblico o scrittura privata autenticata dal notaio, che la deposita al Registro delle imprese entro 30 giorni. Ecco cosa scrivere nell’atto: prezzo e sua ripartizione, beni, contratti, debiti, garanzie e divieto di concorrenza.',
  'contratto', 'Atto dal notaio',
  {'Forma': 'atto pubblico o scrittura privata autenticata (art. 2556 c.c.)', 'Deposito': 'Registro delle imprese, entro 30 giorni, a cura del notaio', 'Imposta': 'di registro; prezzo ripartito per categoria di beni (D.P.R. 131/1986, art. 23)'},
  [('Basta una scrittura privata per vendere un’attività?', 'No, se l’impresa è iscritta al Registro delle imprese: serve l’atto pubblico o la scrittura privata autenticata dal notaio, che poi la deposita (art. 2556 c.c.).'),
   ('Conviene indicare il prezzo separato per avviamento e beni?', 'Sì: con il prezzo ripartito per categoria si applica a ciascun bene la sua aliquota dell’imposta di registro; senza ripartizione si applica a tutto l’aliquota più alta (D.P.R. 131/1986, art. 23, comma 4).')],
  ['cc2556', 'cc2557', 'cc2558', 'cc2560', 'dpr131', 'ade_registro'],
  '''
# L’atto di cessione d’azienda dal notaio: forma, contenuto e deposito

**Per le imprese iscritte al Registro delle imprese, la cessione d’azienda si fa con atto pubblico o con scrittura privata autenticata. Il notaio deposita l’atto al Registro delle imprese entro 30 giorni (art. 2556 del Codice civile). Da quel momento la cessione è conoscibile da tutti, anche da creditori e fornitori.**

## Cosa scrivere nell’atto

- **Le parti** e l’azienda ceduta, con la sede e i titoli con cui opera.
- **Il prezzo**, meglio se **ripartito** tra avviamento, beni mobili ed eventuali immobili: cambia l’imposta di registro, come spiegato in [imposte sulla cessione](/guide/imposte-sulla-cessione-d-azienda).
- **L’inventario** di arredi, attrezzature e merci, con la data a cui si riferisce.
- **I contratti che passano** (forniture, utenze, locazione del locale) e quelli esclusi.
- **I debiti**: quali restano a chi vende, quali si accolla chi compra, e la garanzia che non ce ne siano altri.
- **I dipendenti** che passano con l’azienda.
- **Il divieto di concorrenza**: confermato, ridotto o escluso, entro il limite di cinque anni.
- **Le condizioni**: per esempio che l’ente competente autorizzi il trasferimento di una concessione.

## Il pagamento

Il prezzo si paga di solito in parte alla firma del preliminare, come caparra, e il resto all’atto. Se si concorda un pagamento a rate, l’atto deve dire cosa succede se una rata non viene pagata.

## Dopo la firma

1. Il notaio **deposita** l’atto al Registro delle imprese entro 30 giorni e registra l’atto all’Agenzia delle Entrate.
2. Chi compra presenta il **subingresso** al SUAP del Comune: [subingresso e licenze](/guide/subingresso-e-licenze).
3. Si comunicano al proprietario del locale la **cessione della locazione** (legge 392/1978, art. 36) e ai fornitori il cambio di titolare.
4. Chi vende **chiude o modifica la propria posizione**: cessazione dell’impresa o dell’unità locale, partita IVA, INPS.
''')

g('preliminare-e-caparra', 'Preliminare di cessione d’azienda e caparra: come tutelarsi prima del notaio',
  'Il preliminare impegna venditore e compratore a firmare la cessione dell’azienda a condizioni già fissate. Deve avere la stessa forma del definitivo e spesso prevede una caparra confirmatoria: se una parte si tira indietro, l’altra trattiene la caparra o ne chiede il doppio (art. 1385 c.c.).',
  'contratto', 'Preliminare e caparra',
  {'Forma': 'la stessa richiesta per il contratto definitivo (art. 1351 c.c.)', 'Caparra confirmatoria': 'si trattiene o si restituisce il doppio in caso di inadempimento (art. 1385 c.c.)'},
  [('Il preliminare di cessione d’azienda va fatto dal notaio?', 'Il preliminare deve avere la stessa forma del contratto definitivo (art. 1351 c.c.), che per le imprese iscritte al Registro è l’atto pubblico o la scrittura privata autenticata. Per questo di solito lo si fa autenticare.'),
   ('Cosa succede se il compratore non si presenta dal notaio?', 'Con la caparra confirmatoria chi vende può recedere e trattenerla, oppure chiedere l’esecuzione del contratto o la risoluzione con il risarcimento del danno (art. 1385 c.c.).')],
  ['cc1351', 'cc1385', 'cc2556'],
  '''
# Preliminare di cessione d’azienda e caparra: come tutelarsi prima del notaio

**Il preliminare è il contratto con cui venditore e compratore si impegnano a firmare la cessione dell’azienda a condizioni già decise: prezzo, data, beni, contratti. Deve avere la stessa forma del contratto definitivo (art. 1351 del Codice civile). Di solito il compratore versa una caparra.**

## Cosa mettere nel preliminare

- Prezzo e **ripartizione** tra avviamento e beni.
- **Data** entro cui firmare l’atto definitivo.
- **Condizioni**: verifiche positive su debiti e titoli, autorizzazione dell’ente per le concessioni, finanziamento ottenuto dal compratore.
- Cosa succede alle **merci** e agli incassi tra preliminare e atto.
- La **caparra** e la sua natura.

## Caparra confirmatoria

Se una parte non adempie, l’altra può recedere e **trattenere la caparra** ricevuta oppure, se l’ha versata, chiedere **il doppio**; in alternativa può chiedere l’esecuzione o la risoluzione del contratto con il risarcimento del danno (art. 1385 c.c.). Se il contratto si conclude, la caparra si imputa al prezzo.

## Perché il preliminare protegge chi vende

Il compratore ha bisogno di tempo per le verifiche e per il finanziamento; chi vende, nel frattempo, smette di cercare altri acquirenti. Un preliminare con caparra e date precise evita che la trattativa resti aperta per mesi.

## Prima del preliminare: l’accordo di riservatezza

Prima di mostrare bilanci, incassi e contratti è utile far firmare al potenziale compratore un **accordo di riservatezza**: i numeri dell’attività e la notizia che è in vendita non devono arrivare a dipendenti, fornitori e concorrenti.
''')

g('affitto-d-azienda-o-vendita', 'Affitto d’azienda o vendita: differenze, vantaggi e rischi per chi cede',
  'Con l’affitto d’azienda resti proprietario e incassi un canone; con la vendita incassi il prezzo e chiudi. L’affitto segue le regole dell’usufrutto (art. 2562 c.c.), ha la stessa forma della cessione e passa anche lui dal subingresso al Comune.',
  'contratto', 'Affitto o vendita',
  {'Affitto d’azienda': 'canone periodico, l’azienda torna alla fine del contratto', 'Vendita': 'prezzo, l’azienda passa per sempre', 'Forma': 'per entrambi atto pubblico o scrittura autenticata (art. 2556 c.c.)'},
  [('Chi affitta l’azienda deve avere i requisiti?', 'Sì: chi gestisce l’attività deve avere i requisiti per esercitarla e presenta il subingresso al Comune, come chi compra.'),
   ('Si può affittare l’azienda con un’opzione di acquisto?', 'Sì, è frequente: il contratto può prevedere che chi gestisce possa comprare l’azienda a un prezzo fissato, scalando in tutto o in parte i canoni pagati.')],
  ['cc2556', 'cc2562', 'cc2112', 'l392'],
  '''
# Affitto d’azienda o vendita: differenze, vantaggi e rischi per chi cede

**Con l’affitto d’azienda (art. 2562 del Codice civile) resti proprietario, chi la gestisce ti paga un canone e alla scadenza l’azienda torna a te. Con la vendita incassi il prezzo e l’azienda esce dal tuo patrimonio. In entrambi i casi serve l’atto dal notaio depositato al Registro delle imprese e chi subentra presenta il subingresso al Comune.**

## Il confronto

| | Affitto d’azienda | Vendita |
|---|---|---|
| Cosa incassi | un canone periodico | il prezzo, in una o più rate |
| Proprietà | resta tua | passa al compratore |
| Rischio | che il gestore rovini clientela e attrezzature | che il prezzo sia pagato a rate e non arrivi |
| Dipendenti | passano al gestore e tornano alla fine (art. 2112) | passano al compratore |
| Locale | il contratto d’affitto si può cedere con l’azienda (legge 392/1978, art. 36) | uguale |

## Quando conviene l’affitto

- Se il compratore non ha ancora i soldi e vuoi provarlo sul campo.
- Se vuoi tenere l’azienda per un figlio o per venderla più avanti.
- Se il valore oggi è basso e pensi che salirà.

## I rischi da gestire nel contratto

- **Stato delle attrezzature**: inventario con foto e obbligo di manutenzione.
- **Clientela**: chi gestisce deve conservare l’efficienza dell’azienda, come prevedono le regole dell’usufrutto richiamate dall’art. 2562.
- **Debiti** fatti dal gestore: devono restare a lui.
- **Opzione di acquisto**: prezzo e termini chiari, per evitare liti alla scadenza.
''')

g('cessione-quote-o-cessione-azienda', 'Vendere le quote della società o l’azienda: cosa cambia',
  'Se l’attività è di una S.r.l. puoi vendere le quote (cambia il socio, la società resta con i suoi debiti e contratti) o far vendere l’azienda dalla società. Le quote di S.r.l. si trasferiscono con atto autenticato depositato al Registro delle imprese entro 30 giorni (art. 2470 c.c.).',
  'contratto', 'Quote o azienda',
  {'Cessione di quote': 'cambia il socio; la società resta titolare di tutto', 'Cessione d’azienda': 'la società vende i beni e incassa il prezzo', 'Quote di S.r.l.': 'deposito al Registro delle imprese entro 30 giorni (art. 2470 c.c.)'},
  [('Con la cessione delle quote serve il subingresso al Comune?', 'Di norma no, perché il titolare dell’attività resta la società. Va però comunicato il cambio dei legali rappresentanti e, se cambia, del preposto con i requisiti professionali.'),
   ('Chi compra le quote si prende anche i debiti?', 'Sì, indirettamente: la società resta la stessa, con tutti i debiti e i contenziosi. Per questo chi compra le quote chiede verifiche più approfondite e garanzie.')],
  ['cc2470', 'cc2555', 'cc2560', 'dpr131'],
  '''
# Vendere le quote della società o l’azienda: cosa cambia

**Se l’attività è intestata a una società hai due strade. Con la cessione delle quote vendi la tua partecipazione: la società resta titolare dell’attività, con i suoi contratti, licenze e debiti. Con la cessione d’azienda è la società a vendere l’attività e a incassare il prezzo.**

## Il confronto

| | Cessione di quote | Cessione d’azienda |
|---|---|---|
| Chi vende | il socio | la società |
| Chi incassa | il socio | la società |
| Licenze e SCIA | restano alla società | passano con il subingresso |
| Debiti | restano nella società che il compratore acquista | restano a chi vende, ma chi compra risponde di quelli nei libri contabili (art. 2560 c.c.) |
| Forma per la S.r.l. | atto con firma autenticata depositato entro 30 giorni (art. 2470 c.c.) | atto pubblico o scrittura autenticata depositata entro 30 giorni (art. 2556 c.c.) |

## Quando conviene vendere le quote

- Quando licenze o concessioni sono difficili da trasferire e cambiare titolare richiederebbe nuove autorizzazioni.
- Quando la società ha contratti importanti che il terzo potrebbe non accettare con un nuovo titolare.

## Quando conviene vendere l’azienda

- Quando la società ha debiti o contenziosi che il compratore non vuole.
- Quando si vende solo una parte dell’attività, per esempio uno dei punti vendita.

## La parte fiscale

Le due strade hanno tasse diverse per chi vende e per chi compra: imposta di registro proporzionale nella cessione d’azienda, regole proprie per le plusvalenze sulle partecipazioni. Va fatto un confronto con il commercialista prima della trattativa, perché cambia il prezzo netto.
''')

g('imposte-sulla-cessione-d-azienda', 'Imposte sulla cessione d’azienda: registro, aliquote e base imponibile',
  'La cessione d’azienda è fuori campo IVA e paga l’imposta di registro: 3% sull’avviamento, 9% sui fabbricati (2% se abitativi non di lusso), 9% o 12% sui terreni. Senza ripartire il prezzo per categoria di beni si applica a tutto l’aliquota più alta (D.P.R. 131/1986, art. 23).',
  'fisco', 'Imposte sulla cessione',
  {'IVA': 'no, operazione fuori campo (D.P.R. 633/1972, art. 2)', 'Avviamento': 'imposta di registro 3%', 'Fabbricati': '9%; 2% per abitativi non di lusso', 'Terreni': 'edificabili 9%; agricoli 12%, 9% se chi compra è IAP', 'Senza ripartizione': 'aliquota più alta tra i beni ceduti'},
  [('Chi paga l’imposta di registro sulla cessione d’azienda?', 'Le parti decidono nell’atto chi la sostiene; verso l’Agenzia delle Entrate sono di regola obbligate in solido. Nella pratica, di solito, la paga chi compra.'),
   ('L’Agenzia può contestare il prezzo dell’avviamento?', 'Sì: la base imponibile è il valore venale o il prezzo, se più alto, al netto delle passività risultanti dalle scritture contabili, e l’ufficio può rettificare i valori dichiarati.')],
  ['dpr131', 'dpr633', 'ade_registro'],
  '''
# Imposte sulla cessione d’azienda: registro, aliquote e base imponibile

**La cessione d’azienda non paga l’IVA: è un’operazione fuori campo (D.P.R. 633/1972, art. 2, comma 3). Paga l’imposta di registro, con un’aliquota diversa per ogni tipo di bene ceduto. Per questo conta ripartire il prezzo nell’atto: senza ripartizione si applica a tutto l’aliquota più alta (D.P.R. 131/1986, art. 23, comma 4).**

## Le aliquote dell’imposta di registro

| Bene ceduto | Aliquota |
|---|---|
| Avviamento | 3% |
| Fabbricati e pertinenze | 9% |
| Fabbricati abitativi non di lusso | 2% |
| Terreni edificabili | 9% |
| Terreni agricoli, a chi non è imprenditore agricolo professionale | 12% |
| Terreni agricoli, a imprenditore agricolo professionale | 9% |

Se nell’azienda non ci sono immobili e il prezzo non è ripartito, l’aliquota è il 3%. Se c’è almeno un fabbricato soggetto al 9%, senza ripartizione si applica il 9% a tutto.

## La base imponibile

Si tassa il **valore venale** dell’azienda o il **prezzo**, se più alto, **al netto delle passività** che risultano dalle scritture contabili obbligatorie o da atti di data certa (D.P.R. 131/1986, artt. 43 e 51). L’ufficio può rettificare i valori, in particolare quello dell’avviamento, e ha due anni dal pagamento per farlo.

## Un esempio

Un negozio senza immobili ceduto a 80.000 euro, ripartiti tra avviamento e attrezzature: imposta di registro del 3% sul totale, quindi 2.400 euro. Se nello stesso atto si cedesse anche il locale di proprietà, conviene indicare il prezzo del locale a parte: solo quella quota sconterebbe il 9%.

## Le altre tasse

Per chi vende può nascere una **plusvalenza**, tassata come reddito: le regole sono in [plusvalenza dalla vendita dell’attività](/guide/plusvalenza-vendita-attivita). Per una stima usa il [calcolo dell’imposta di registro](/calcolo-imposta-registro-cessione). Le regole sulle imposte cambiano spesso: prima dell’atto il calcolo va confermato dal notaio o dal commercialista.
''')

g('plusvalenza-vendita-attivita', 'Plusvalenza dalla vendita di un’attività: come si calcola e come si tassa',
  'La plusvalenza è la differenza tra il prezzo di vendita e il costo fiscale dell’azienda. Per l’imprenditore individuale che la possiede da più di cinque anni si può chiedere la tassazione separata (TUIR, art. 17); altrimenti entra nel reddito d’impresa, anche a rate fino a cinque anni se l’azienda è posseduta da almeno tre.',
  'fisco', 'Plusvalenza',
  {'Calcolo': 'prezzo pattuito meno costo fiscale dell’azienda', 'Regime ordinario': 'reddito d’impresa (TUIR, art. 86), anche in 5 rate annuali se posseduta da almeno 3 anni', 'Tassazione separata': 'per l’imprenditore individuale, azienda posseduta da più di 5 anni (TUIR, art. 17)'},
  [('Nel calcolo dei cinque anni conta anche il periodo in cui l’azienda era affittata?', 'Sì: secondo la prassi richiamata da EC News, il possesso quinquennale comprende anche i periodi in cui l’azienda è stata data in affitto o in usufrutto.'),
   ('La tassazione separata conviene sempre?', 'No, va confrontata con quella ordinaria caso per caso, considerando gli altri redditi dell’anno.')],
  ['tuir', 'ecnews_plus'],
  '''
# Plusvalenza dalla vendita di un’attività: come si calcola e come si tassa

**Quando vendi l’azienda a più del suo costo fiscale nasce una plusvalenza, che è reddito. Si calcola come differenza tra il prezzo pattuito e il costo fiscale dell’azienda. Come si tassa dipende da chi vende e da quanto tempo l’ha posseduta.**

## Le strade per l’imprenditore individuale

| Regime | Quando | Come funziona |
|---|---|---|
| Ordinario, in un anno | sempre | la plusvalenza entra nel reddito d’impresa dell’anno (TUIR, art. 86) |
| Ordinario, a rate | azienda posseduta da almeno tre anni | in quote costanti fino a cinque anni |
| Tassazione separata | azienda posseduta da più di cinque anni | aliquota media del contribuente, non cumulata con gli altri redditi (TUIR, artt. 17 e 58) |

Secondo EC News, la tassazione separata si chiede nella dichiarazione dei redditi e l’imposta è poi liquidata dall’Agenzia delle Entrate; non si può combinare con la rateizzazione.

## Le società

Per le società la plusvalenza entra nel reddito d’impresa, con la possibilità di rateizzarla alle stesse condizioni di possesso.

## Cosa conviene fare prima di trattare

- Calcolare il **costo fiscale** dell’azienda con il commercialista: senza quel numero non si sa quanto resta in tasca.
- Ragionare sul **prezzo netto**, non su quello lordo.
- Considerare la differenza tra [vendere le quote o l’azienda](/guide/cessione-quote-o-cessione-azienda), che ha tasse diverse.
''')

g('debiti-nella-cessione-d-azienda', 'Debiti e vendita dell’attività: chi paga fornitori, banche e dipendenti',
  'Chi vende resta obbligato per i debiti anteriori alla cessione, salvo che i creditori lo liberino. Chi compra ne risponde in solido se risultano dai libri contabili obbligatori (art. 2560 c.c.). Per i crediti dei dipendenti c’è la solidarietà dell’art. 2112, per le tasse l’art. 14 del D.Lgs. 472/1997.',
  'fisco', 'Debiti',
  {'Debiti verso fornitori e banche': 'chi compra ne risponde se sono nei libri contabili (art. 2560 c.c.)', 'Crediti dei dipendenti': 'cedente e cessionario obbligati in solido (art. 2112 c.c.)', 'Debiti fiscali': 'responsabilità limitata del cessionario (D.Lgs. 472/1997, art. 14)'},
  [('Posso vendere un’attività che ha debiti?', 'Sì, ma i debiti non spariscono: restano a te, e chi compra ne risponde in solido se risultano dai libri contabili. Per questo i debiti si dichiarano nell’atto e di solito si pagano con una parte del prezzo.'),
   ('Il compratore può accollarsi i debiti?', 'Sì, con un accollo previsto nell’atto: il prezzo si riduce di conseguenza. Chi vende resta però obbligato verso i creditori finché questi non lo liberano.')],
  ['cc2560', 'cc2112', 'dlgs472'],
  '''
# Debiti e vendita dell’attività: chi paga fornitori, banche e dipendenti

**Vendere l’azienda non cancella i debiti. Chi vende resta obbligato per quelli anteriori alla cessione, se i creditori non lo liberano; chi compra ne risponde in solido quando risultano dai libri contabili obbligatori (art. 2560 del Codice civile). Per dipendenti e tasse ci sono regole proprie.**

## Chi risponde di cosa

| Debito | Chi vende | Chi compra |
|---|---|---|
| Fornitori, banche, altri creditori | resta obbligato, salvo liberazione | risponde in solido se il debito è nei libri contabili obbligatori |
| Crediti dei dipendenti al momento del trasferimento | in solido | in solido (art. 2112) |
| Imposte e sanzioni | resta obbligato | entro i limiti dell’art. 14 del D.Lgs. 472/1997: vedi [debiti fiscali](/guide/debiti-fiscali-nella-cessione) |

## Come si gestiscono nella pratica

- **Elenco dei debiti** allegato all’atto, con la garanzia di chi vende che non ce ne siano altri.
- **Pagamento dal prezzo**: una parte del prezzo va direttamente ai creditori o resta vincolata fino all’estinzione.
- **Accollo**: chi compra si fa carico di alcuni debiti e paga meno; chi vende resta però obbligato verso il creditore che non lo libera.

## Gli errori da evitare

- Tacere un debito: il compratore lo scoprirà nei libri contabili e potrà rivalersi.
- Incassare tutto il prezzo senza chiudere i debiti più grandi: si rischiano azioni dei creditori anche dopo la vendita.
''')

g('debiti-fiscali-nella-cessione', 'Debiti fiscali nella cessione d’azienda: responsabilità e certificato dei carichi pendenti',
  'Chi compra un’azienda risponde in solido delle imposte e sanzioni dell’anno della cessione e dei due precedenti, nei limiti del valore dell’azienda e dopo la preventiva escussione di chi vende (D.Lgs. 472/1997, art. 14). Il certificato dei carichi pendenti dell’Agenzia delle Entrate limita questa responsabilità.',
  'fisco', 'Debiti fiscali',
  {'Periodo': 'anno della cessione e i due precedenti', 'Limite': 'valore dell’azienda', 'Beneficio': 'preventiva escussione di chi vende', 'Certificato': 'dei carichi pendenti, richiesto all’Agenzia delle Entrate'},
  [('Cos’è il certificato dei carichi pendenti?', 'È il documento con cui l’Agenzia delle Entrate attesta i debiti fiscali risultanti a carico di chi vende. Se è negativo, o se non viene rilasciato entro quaranta giorni dalla richiesta, chi compra è liberato dalla responsabilità per le imposte.'),
   ('Lo deve chiedere chi vende o chi compra?', 'La richiesta si fa all’ufficio dell’Agenzia delle Entrate competente; nella pratica la prepara chi vende, perché serve a chi compra per tutelarsi, e conviene averla prima dell’atto.')],
  ['dlgs472', 'cc2560'],
  '''
# Debiti fiscali nella cessione d’azienda: responsabilità e certificato dei carichi pendenti

**Per le tasse vale una regola speciale. Chi compra l’azienda risponde in solido con chi vende del pagamento di imposte e sanzioni riferite all’anno della cessione e ai due precedenti, ma solo entro il valore dell’azienda e dopo che il fisco abbia cercato di farsi pagare da chi vende (D.Lgs. 472/1997, art. 14). Il certificato dei carichi pendenti serve a fissare questo rischio.**

## Cosa prevede l’articolo 14

- Responsabilità **solidale** di chi compra, con il **beneficio della preventiva escussione** di chi vende.
- Solo per imposte e sanzioni dell’**anno della cessione e dei due precedenti**, e per quelle già contestate in quel periodo.
- **Entro il valore dell’azienda** ceduta.
- Limitata ai debiti che risultano agli uffici alla data del trasferimento.

## Il certificato

Si chiede all’**Agenzia delle Entrate**. Se è **negativo**, o se l’ufficio **non lo rilascia entro quaranta giorni** dalla richiesta, chi compra è liberato. Se riporta debiti, chi compra risponde solo di quelli indicati.

## Come usarlo nella vendita

1. Chi vende chiede il certificato prima della firma.
2. Se ci sono debiti, si decide se pagarli prima dell’atto o con una parte del prezzo.
3. L’atto richiama il certificato e la garanzia di chi vende.

Per i debiti non fiscali vale invece l’art. 2560 del Codice civile: [debiti e vendita dell’attività](/guide/debiti-nella-cessione-d-azienda).
''')

g('contratto-di-affitto-del-locale', 'Il contratto d’affitto del locale quando vendi l’attività',
  'Chi vende l’azienda può cedere il contratto di locazione del locale insieme all’azienda anche senza il consenso del proprietario, con una raccomandata con avviso di ricevimento. Il proprietario può opporsi per gravi motivi entro 30 giorni (legge 392/1978, art. 36).',
  'persone', 'Affitto del locale',
  {'Cessione del contratto': 'insieme all’azienda, senza consenso del locatore (L. 392/1978, art. 36)', 'Comunicazione': 'raccomandata con avviso di ricevimento al proprietario', 'Opposizione': 'per gravi motivi, entro 30 giorni'},
  [('Il proprietario del locale può impedire la vendita dell’attività?', 'Non può impedire la cessione dell’azienda e del contratto, ma può opporsi alla cessione della locazione per gravi motivi entro trenta giorni dalla comunicazione.'),
   ('Dopo la vendita resto obbligato verso il proprietario?', 'Sì: se il locatore non ti ha liberato espressamente, può chiederti di pagare se il nuovo conduttore non paga (legge 392/1978, art. 36).')],
  ['l392', 'l392_34', 'cc2558'],
  '''
# Il contratto d’affitto del locale quando vendi l’attività

**Molte attività valgono soprattutto per il locale in cui si trovano. La legge sulle locazioni permette a chi vende l’azienda di cedere anche il contratto d’affitto del locale, senza il consenso del proprietario, purché lo comunichi con raccomandata con avviso di ricevimento. Il proprietario può opporsi solo per gravi motivi, entro 30 giorni (legge 392/1978, art. 36).**

## Come funziona

1. Nell’atto di cessione si prevede che il **contratto di locazione** passi con l’azienda.
2. Si invia al proprietario la **raccomandata** con la comunicazione della cessione.
3. Il proprietario ha **30 giorni** per opporsi, solo per **gravi motivi**.
4. Se non libera espressamente chi vende, questo **resta obbligato** in caso di inadempimento del nuovo conduttore.

## Cosa controllare prima di vendere

- **Scadenza** del contratto: un locale con pochi mesi di contratto residuo vale meno.
- **Destinazione d’uso** prevista dal contratto, compatibile con l’attività.
- **Clausole** sulla cessione e sulla sublocazione.
- **Canoni arretrati**: vanno pagati prima, o il proprietario avrà buoni motivi per opporsi.

## Se il locale è di tua proprietà

Puoi venderlo insieme all’azienda, con imposte diverse per la parte immobiliare (vedi [imposte sulla cessione](/guide/imposte-sulla-cessione-d-azienda)), oppure tenerlo e affittarlo a chi compra l’attività: un contratto nuovo e lungo aumenta il valore dell’azienda.

## L’indennità per l’avviamento

Quando è il proprietario a non rinnovare il contratto di un’attività a contatto con il pubblico, l’inquilino ha diritto a un’indennità per la perdita dell’avviamento (legge 392/1978, art. 34). È un elemento da conoscere anche in trattativa, perché incide sul valore del locale.
''')

g('dipendenti-nella-cessione', 'Dipendenti e vendita dell’attività: cosa succede ai contratti di lavoro',
  'Con la cessione dell’azienda i rapporti di lavoro continuano con il compratore e i dipendenti conservano tutti i diritti (art. 2112 c.c.). Venditore e compratore rispondono in solido dei crediti dei lavoratori al momento del trasferimento. Sopra i 15 dipendenti va informato il sindacato 25 giorni prima (legge 428/1990, art. 47).',
  'persone', 'Dipendenti',
  {'Contratti di lavoro': 'continuano con chi compra (art. 2112 c.c.)', 'Crediti dei lavoratori': 'venditore e compratore obbligati in solido', 'Oltre 15 dipendenti': 'comunicazione ai sindacati almeno 25 giorni prima (L. 428/1990, art. 47)'},
  [('Posso licenziare i dipendenti prima di vendere?', 'Il trasferimento d’azienda non è di per sé un motivo di licenziamento (art. 2112 c.c.). I licenziamenti seguono le regole ordinarie e vanno valutati con un consulente del lavoro.'),
   ('Il TFR maturato chi lo paga?', 'I crediti dei lavoratori al momento del trasferimento, compreso il TFR maturato, sono garantiti in solido da chi vende e da chi compra; nell’atto si stabilisce chi lo sostiene e il prezzo si adegua.')],
  ['cc2112', 'l428'],
  '''
# Dipendenti e vendita dell’attività: cosa succede ai contratti di lavoro

**Quando vendi l’azienda i dipendenti passano con lei: il rapporto di lavoro continua con chi compra e i lavoratori conservano tutti i diritti maturati (art. 2112 del Codice civile). Chi vende e chi compra rispondono insieme dei crediti dei lavoratori al momento del trasferimento.**

## Cosa prevede l’articolo 2112

- Il rapporto di lavoro **continua** con il compratore.
- Il lavoratore **conserva** anzianità, livello e diritti.
- Chi vende e chi compra sono **obbligati in solido** per i crediti del lavoratore al tempo del trasferimento.
- Il trasferimento **non è di per sé motivo di licenziamento**.

## Se hai più di 15 dipendenti

Almeno **25 giorni prima** dell’atto, chi vende e chi compra devono comunicarlo per iscritto alle rappresentanze sindacali e ai sindacati di categoria (legge 428/1990, art. 47).

## Come si gestisce nel prezzo

- **TFR e ferie maturate**: si decide nell’atto chi li sostiene; spesso il prezzo si riduce dell’importo maturato.
- **Elenco del personale** con livelli, anzianità e contratti applicati: serve al compratore per capire il costo reale.
- **Preposto**: se il dipendente che ha i requisiti professionali resta, il compratore può nominarlo preposto. Vedi le schede per tipo di attività nell’[elenco](/attivita).
''')

g('divieto-di-concorrenza', 'Divieto di concorrenza dopo la vendita dell’attività: cinque anni e cosa si può fare',
  'Chi vende l’azienda deve astenersi per cinque anni dall’avviare un’impresa che possa sviare la clientela di quella ceduta (art. 2557 c.c.). Le parti possono ridurre o escludere il divieto, non estenderlo oltre i cinque anni.',
  'persone', 'Divieto di concorrenza',
  {'Durata': 'cinque anni dalla cessione (art. 2557 c.c.)', 'Cosa vieta': 'una nuova impresa che possa sviare la clientela ceduta', 'Patti diversi': 'si può ridurre o escludere; non estendere oltre cinque anni'},
  [('Dopo aver venduto il bar posso lavorare come dipendente in un altro bar?', 'L’art. 2557 riguarda l’avvio di una nuova impresa che possa sviare la clientela. Lavorare come dipendente non è un’impresa, ma un patto più ampio nell’atto potrebbe limitarlo: va letto con attenzione.'),
   ('Il divieto vale in tutta Italia?', 'Vale dove la nuova impresa può davvero sviare la clientela dell’azienda venduta: per un negozio di quartiere la zona è limitata, per un e-commerce può essere molto più ampia.')],
  ['cc2557'],
  '''
# Divieto di concorrenza dopo la vendita dell’attività: cinque anni e cosa si può fare

**Chi vende l’azienda non può, per cinque anni, avviare una nuova impresa che per oggetto, ubicazione o altre circostanze possa sviare la clientela dell’azienda ceduta (art. 2557 del Codice civile). Le parti possono ridurre o escludere il divieto con un patto, ma non possono superare i cinque anni.**

## Cosa vieta e cosa no

| Situazione | Divieto |
|---|---|
| Aprire un’attività uguale nella stessa zona | sì, per cinque anni |
| Aprire un’attività diversa, che non attira gli stessi clienti | no |
| Aprire un’attività uguale molto lontano, con clientela diversa | di regola no |
| Patto più ampio nell’atto | valido se non impedisce ogni attività professionale, e mai oltre cinque anni |

## Perché conta nel prezzo

Il divieto protegge l’**avviamento** che il compratore paga. Se chi vende vuole restare libero di lavorare nel settore, il compratore pagherà meno; se chi vende accetta un patto chiaro, il prezzo può essere più alto.

## Come scriverlo nell’atto

- **Zona**: un’area precisa, per esempio il Comune o un raggio in chilometri.
- **Attività**: quale tipo di impresa è vietata.
- **Durata**: fino a cinque anni.
- **Eccezioni**: per esempio un’altra attività che chi vende ha già.
''')

g('subingresso-e-licenze', 'Subingresso e licenze: come passa l’attività al nuovo titolare',
  'Dopo l’atto di cessione, chi compra presenta al SUAP del Comune la SCIA di subingresso con i propri requisiti. Le licenze contingentate o in concessione (taxi, tabaccherie, farmacie, stabilimenti balneari) passano solo con l’autorizzazione dell’ente che le rilascia.',
  'licenze', 'Subingresso',
  {'Attività con SCIA': 'il compratore presenta la SCIA di subingresso al SUAP', 'Alimentari': 'aggiornamento della notifica sanitaria all’ASL', 'Licenze contingentate': 'serve l’autorizzazione dell’ente (Comune, ADM, Regione, demanio)'},
  [('Quanto tempo ha il compratore per presentare il subingresso?', 'I termini li fissano le leggi regionali e i regolamenti comunali; in ogni caso finché il subingresso non è presentato il compratore non può esercitare a suo nome. Conviene presentarlo subito dopo l’atto.'),
   ('Se il compratore non ha i requisiti professionali?', 'Può nominare un preposto che li ha, per esempio un dipendente che resta nell’attività.')],
  ['dlgs222', 'dlgs59', 'l21', 'dm38', 'iug'],
  '''
# Subingresso e licenze: come passa l’attività al nuovo titolare

**Il titolo per esercitare non si vende da solo: passa con l’azienda. Dopo l’atto di cessione, chi compra presenta al SUAP del Comune la SCIA di subingresso, dichiarando i propri requisiti. Per le attività alimentari si aggiorna anche la notifica sanitaria. Le licenze contingentate o in concessione richiedono invece l’autorizzazione dell’ente che le gestisce.**

## Le due situazioni

| Tipo di attività | Come passa | Esempi |
|---|---|---|
| Attività con SCIA | subingresso del compratore al SUAP (D.Lgs. 222/2016) | bar, ristoranti, negozi, parrucchieri, centri estetici |
| Licenze contingentate o concessioni | autorizzazione dell’ente al trasferimento | taxi e NCC, tabaccherie, farmacie, stabilimenti balneari |

## I requisiti del compratore

Chi subentra deve avere i **requisiti morali** e, per alimentari e somministrazione, i **requisiti professionali** dell’art. 71 del D.Lgs. 59/2010, oppure nominare un **preposto** che li possieda. Per alcune attività servono abilitazioni specifiche: parrucchieri, estetisti, ottici, agenzie di viaggio.

## I casi speciali

- **Taxi e NCC**: la licenza si trasferisce solo nei casi dell’art. 9 della legge 21/1992 (titolarità da cinque anni, 60 anni d’età o inabilità): [vendere una licenza taxi o NCC](/guide/vendere-la-licenza-taxi-o-ncc).
- **Tabaccherie**: la rivendita passa con l’autorizzazione dell’Ufficio dei Monopoli al trasferimento della titolarità; vedi la scheda [vendere una tabaccheria](/attivita/vendere-una-tabaccheria).
- **Farmacie** e **stabilimenti balneari**: serve l’autorizzazione dell’ente che ha rilasciato titolo o concessione.

## Cosa controlla chi compra

- Che i **titoli originari** siano regolari: SCIA o autorizzazioni, agibilità, destinazione d’uso.
- Che il locale abbia i **requisiti igienici** e la **prevenzione incendi** se serve.
- Che non ci siano **sanzioni o sospensioni** in corso.

Chi vende fa bene a raccogliere questi documenti prima di cercare il compratore: [documenti per vendere un’attività](/guide/documenti-per-vendere-un-attivita).
''')

g('come-valutare-un-attivita', 'Come valutare un’attività commerciale prima di venderla',
  'Il valore di un’attività si stima partendo dai beni (metodo patrimoniale) e dagli utili che produce (metodo reddituale); la differenza è l’avviamento. Incidono anche locale, contratto d’affitto, licenze e quanto l’attività dipende dal titolare.',
  'generale', 'Valutazione',
  {'Metodo patrimoniale': 'valore dei beni meno i debiti', 'Metodo reddituale': 'valore attuale degli utili attesi', 'Avviamento': 'la parte di valore che deriva dalla capacità di produrre utili'},
  [('Quanto vale la mia attività?', 'Dipende da utili reali, locale, contratto d’affitto, licenze e dipendenza dal titolare. Una stima seria parte dai numeri degli ultimi anni: con il modulo puoi chiederci una valutazione gratuita.'),
   ('Gli incassi in nero contano nella valutazione?', 'No: chi compra e il notaio considerano solo i numeri documentati. Per questo un’attività con incassi dichiarati bassi vale meno.')],
  ['cc2555', 'dpr131', 'ade_registro'],
  '''
# Come valutare un’attività commerciale prima di venderla

**Il valore di un’attività è la somma di due parti: quello che possiedi (attrezzature, merci, eventuali immobili, al netto dei debiti) e la capacità di produrre utili negli anni a venire, che si chiama avviamento. I professionisti la stimano combinando metodo patrimoniale e metodo reddituale, poi la correggono con gli elementi che contano davvero per chi compra.**

## I metodi

| Metodo | Cosa misura | Quando si usa |
|---|---|---|
| Patrimoniale | beni meno debiti | attività con molte attrezzature o merci |
| Reddituale | utili attesi, riportati al valore di oggi | attività con utili stabili |
| Misto | patrimonio più avviamento | è il più usato per le piccole attività |

L’avviamento è anche il valore che l’Agenzia delle Entrate può controllare ai fini dell’[imposta di registro](/guide/imposte-sulla-cessione-d-azienda).

## Cosa alza il valore

- **Utili documentati** e stabili negli ultimi anni.
- **Contratto d’affitto lungo** e canone sostenibile.
- **Posizione** e flusso di clienti.
- **Licenze rare** o contingentate.
- **Personale** che resta e sa lavorare senza il titolare.

## Cosa lo abbassa

- **Incassi non documentati**: per chi compra non esistono.
- Attività che **dipende dal titolare**, dai suoi clienti personali o dalla sua abilitazione.
- **Impianti non a norma** o titoli da regolarizzare.
- Contratto del locale **in scadenza**.

## Prima di fissare il prezzo

Calcola cosa ti resta **dopo le tasse** ([plusvalenza](/guide/plusvalenza-vendita-attivita)) e dopo aver pagato i **debiti** ([debiti](/guide/debiti-nella-cessione-d-azienda)). Se vuoi un parere sui tuoi numeri, la prima valutazione è gratuita.
''')

g('documenti-per-vendere-un-attivita', 'Documenti per vendere un’attività: l’elenco completo',
  'Per vendere un’attività servono i documenti che il compratore e il notaio chiederanno: visura, bilanci o dichiarazioni, incassi, contratto del locale, titoli dell’attività, certificazioni degli impianti, elenco dei dipendenti e dei debiti, certificato dei carichi pendenti.',
  'generale', 'Documenti',
  {'Impresa': 'visura camerale, statuto se società', 'Numeri': 'bilanci o dichiarazioni degli ultimi anni, corrispettivi', 'Locale': 'contratto di locazione, agibilità, planimetria', 'Titoli': 'SCIA o autorizzazioni, notifica sanitaria', 'Debiti': 'elenco e certificato dei carichi pendenti'},
  [('Quali documenti chiede il notaio per la cessione d’azienda?', 'Documenti delle parti, visura dell’impresa, titoli di provenienza dell’azienda, inventario dei beni, contratti che passano, e per le parti fiscali le informazioni sul prezzo e sulla sua ripartizione.'),
   ('Devo mostrare i bilanci prima della firma?', 'Sì, ma solo dopo un accordo di riservatezza e a un compratore serio: sono la base della trattativa.')],
  ['cc2556', 'dlgs472', 'l392', 'cc2112'],
  '''
# Documenti per vendere un’attività: l’elenco completo

**Prepararli prima di cercare il compratore fa risparmiare mesi e alza il prezzo: un’attività con i documenti in ordine si vende più in fretta. Ecco cosa chiederanno il compratore, il suo commercialista e il notaio.**

## L’impresa

- **Visura camerale** aggiornata.
- **Statuto e atto costitutivo**, se è una società.
- **Codici ATECO** delle attività svolte.

## I numeri

- **Bilanci** o dichiarazioni dei redditi degli ultimi tre anni.
- **Corrispettivi** e incassi mensili, per mostrare la stagionalità.
- **Costi fissi**: affitto, personale, utenze, fornitori principali.

## Il locale

- **Contratto di locazione**, con scadenza e canone; oppure titolo di proprietà.
- **Agibilità** e **destinazione d’uso**.
- **Planimetria** e certificazioni degli **impianti**.

## I titoli dell’attività

- **SCIA** o autorizzazioni originarie, con le eventuali modifiche.
- **Notifica sanitaria** e piano **HACCP** per gli alimentari.
- **Prevenzione incendi**, se l’attività la richiede.
- Licenze e concessioni speciali, con le regole per trasferirle: [subingresso e licenze](/guide/subingresso-e-licenze).

## Persone e debiti

- **Elenco dei dipendenti**, con contratti, livelli e TFR maturato: [dipendenti](/guide/dipendenti-nella-cessione).
- **Elenco dei debiti** verso fornitori, banche, enti.
- **Certificato dei carichi pendenti** dell’Agenzia delle Entrate: [debiti fiscali](/guide/debiti-fiscali-nella-cessione).

## Per la trattativa

- **Inventario** di arredi, attrezzature e merci.
- **Accordo di riservatezza** da far firmare a chi vuole vedere i numeri.
''')

g('vendere-la-licenza-taxi-o-ncc', 'Vendere una licenza taxi o NCC: quando si può e come funziona',
  'La licenza taxi o l’autorizzazione NCC si trasferisce a una persona indicata dal titolare solo se questo è titolare da cinque anni, ha compiuto 60 anni o è diventato inabile, e chi subentra è iscritto al ruolo dei conducenti (legge 21/1992, art. 9). Chi la cede non può averne un’altra con un concorso.',
  'licenze', 'Licenza taxi o NCC',
  {'Quando': 'titolare da 5 anni, oppure 60 anni d’età, oppure inabilità', 'Chi subentra': 'iscritto al ruolo dei conducenti e con i requisiti', 'Morte del titolare': 'a un erede del nucleo familiare o, entro due anni, a chi designano gli eredi', 'Dopo la cessione': 'niente nuova licenza da concorso; altro trasferimento solo dopo 5 anni'},
  [('Si può vendere una licenza taxi appena ottenuta?', 'No, salvo inabilità: bisogna esserne titolari da almeno cinque anni o aver compiuto sessant’anni (legge 21/1992, art. 9).'),
   ('Il prezzo della licenza taxi è libero?', 'La legge regola le condizioni del trasferimento, non fissa un prezzo: lo concordano le parti. Il Comune verifica i requisiti di chi subentra.')],
  ['l21'],
  '''
# Vendere una licenza taxi o NCC: quando si può e come funziona

**Le licenze taxi e le autorizzazioni NCC sono a numero chiuso e si trasferiscono solo nei casi previsti dall’articolo 9 della legge 21/1992. Il titolare può trasferirle a una persona da lui indicata, iscritta al ruolo dei conducenti e con i requisiti, se è titolare da cinque anni, se ha compiuto 60 anni o se è diventato inabile al servizio.**

## Le tre condizioni (basta una)

| Condizione | Cosa dice la legge |
|---|---|
| Anzianità | titolare della licenza o dell’autorizzazione da cinque anni |
| Età | sessant’anni compiuti |
| Inabilità | inabile o inidoneo in modo permanente per malattia, infortunio o ritiro definitivo della patente |

## In caso di morte del titolare

La licenza può passare a un **erede del nucleo familiare** con i requisiti, oppure, entro **due anni** e con l’autorizzazione del Comune, a un’altra persona indicata dagli eredi, iscritta al ruolo e con i requisiti.

## I limiti per chi cede

- Non può ottenere un’altra licenza o autorizzazione **con un concorso pubblico**.
- Non può riceverne un’altra per trasferimento **prima di cinque anni** dal primo trasferimento.

## Come si procede

1. Chi subentra verifica di essere **iscritto al ruolo dei conducenti** presso la Camera di Commercio.
2. Le parti concordano il **prezzo** e lo mettono per iscritto.
3. Si presenta al **Comune** la richiesta di trasferimento, secondo il regolamento comunale.
4. Il Comune verifica i requisiti e **intesta** la licenza al nuovo titolare.

I dettagli cambiano da Comune a Comune: il regolamento comunale del servizio taxi indica documenti e tempi. Vedi anche la scheda [vendere un taxi](/attivita/vendere-un-taxi).
''')

g('mediatore-per-vendere-un-attivita', 'Chi può fare da intermediario nella vendita di un’attività',
  'Chi mette in contatto venditore e compratore di un’azienda dietro compenso è un agente d’affari in mediazione: deve essere iscritto alla Camera di Commercio, con corso ed esame, nella sezione degli agenti con mandato a titolo oneroso per immobili e aziende (legge 39/1989).',
  'generale', 'Intermediario',
  {'Norma': 'legge 3 febbraio 1989, n. 39', 'Iscrizione': 'Registro delle imprese o REA, dopo corso ed esame', 'Sezione per le aziende': 'agenti con mandato a titolo oneroso per immobili e aziende'},
  [('Un commercialista può vendere la mia attività?', 'Può assisterti nella valutazione e nella trattativa come consulente. Se però fa da intermediario e chiede una provvigione per aver trovato il compratore, quella è mediazione e richiede l’iscrizione.'),
   ('Cosa succede se pago un mediatore non abilitato?', 'Secondo la legge 39/1989, chi esercita la mediazione senza iscrizione non ha diritto alla provvigione.')],
  ['l39', 'bo_mediatori'],
  '''
# Chi può fare da intermediario nella vendita di un’attività

**Chi mette in contatto venditore e compratore di un’azienda per un compenso fa mediazione, e per farla deve essere abilitato come agente d’affari in mediazione (legge 39/1989). Secondo la guida della Camera di Commercio di Bologna, le aziende rientrano nella sezione degli agenti con mandato a titolo oneroso per immobili e aziende, con un esame uguale a quello degli agenti immobiliari.**

## I requisiti di chi fa mediazione

- **Corso** di formazione ed **esame** alla Camera di Commercio, nella sezione scelta.
- **Requisiti morali** e polizza di **responsabilità civile** professionale.
- Iscrizione al **Registro delle imprese** o al **REA**.

## Perché conta per chi vende

- Un intermediario abilitato è **assicurato** e risponde del suo lavoro.
- Senza iscrizione **non ha diritto alla provvigione**.
- Un buon intermediario porta **compratori verificati** e tiene riservata la vendita.

## Cosa fa chi segue la vendita

1. **Valutazione** e presentazione riservata dell’attività.
2. **Ricerca** e verifica dei compratori, con accordo di riservatezza.
3. **Trattativa** fino al preliminare.
4. **Coordinamento** con notaio e commercialista fino all’atto e al subingresso.

Con il modulo di questa pagina puoi chiederci una valutazione gratuita e decidere poi se affidarci la vendita.
''')

g('cessione-di-ramo-d-azienda', 'Cessione di ramo d’azienda: vendere solo una parte dell’attività',
  'Si può vendere solo una parte dell’attività, per esempio uno dei punti vendita, purché sia un’articolazione funzionalmente autonoma (art. 2112, comma 5, c.c.). Valgono le stesse regole della cessione d’azienda: atto dal notaio, deposito entro 30 giorni, imposta di registro.',
  'contratto', 'Ramo d’azienda',
  {'Definizione': 'articolazione funzionalmente autonoma (art. 2112, c. 5, c.c.)', 'Forma': 'come la cessione d’azienda (art. 2556 c.c.)', 'Dipendenti': 'passano quelli addetti al ramo'},
  [('Posso vendere uno solo dei miei due negozi?', 'Sì: un punto vendita con i suoi beni, contratti e personale è il caso tipico di ramo d’azienda.'),
   ('I debiti del ramo passano al compratore?', 'Restano a chi vende, ma chi compra risponde di quelli del ramo che risultano dai libri contabili (art. 2560 c.c.).')],
  ['cc2112', 'cc2556', 'cc2560', 'dpr131'],
  '''
# Cessione di ramo d’azienda: vendere solo una parte dell’attività

**Non serve vendere tutto. Un ramo d’azienda, cioè un’articolazione dell’attività capace di funzionare da sola (art. 2112, comma 5, del Codice civile), si può cedere come un’azienda intera: atto dal notaio, deposito al Registro delle imprese entro 30 giorni, imposta di registro.**

## Esempi di ramo

- Uno dei **punti vendita** di una catena.
- Il **laboratorio** separato dalla vendita.
- Una **linea di prodotti** con il suo personale e i suoi contratti.

## Cosa passa

| Elemento | Regola |
|---|---|
| Beni e contratti del ramo | passano al compratore |
| Dipendenti addetti al ramo | continuano con il compratore (art. 2112) |
| Debiti del ramo | restano a chi vende; chi compra risponde di quelli nei libri contabili (art. 2560) |
| Titoli e licenze del punto vendita | subingresso del compratore |

## Cosa scrivere nell’atto

Il perimetro esatto: beni, contratti, dipendenti e crediti che fanno parte del ramo, e cosa resta a chi vende. Le imposte si calcolano come per la [cessione d’azienda](/guide/imposte-sulla-cessione-d-azienda).
''')

g('passare-l-attivita-ai-figli', 'Passare l’attività ai figli: patto di famiglia, donazione o vendita',
  'L’imprenditore può trasferire l’azienda ai figli con il patto di famiglia (art. 768-bis c.c.), con atto pubblico e la partecipazione del coniuge e degli altri legittimari. I trasferimenti d’azienda a discendenti e coniuge sono esenti dall’imposta di donazione se chi riceve prosegue l’attività per almeno cinque anni.',
  'contratto', 'Passaggio ai figli',
  {'Patto di famiglia': 'artt. 768-bis e seguenti c.c., atto pubblico', 'Esenzione imposta di donazione': 'a discendenti e coniuge, se proseguono l’attività per 5 anni (D.Lgs. 346/1990, art. 3, c. 4-ter)', 'Alternativa': 'vendita o affitto d’azienda al figlio'},
  [('Il patto di famiglia esclude liti tra fratelli?', 'È pensato per questo: gli altri legittimari partecipano e vengono liquidati, e quanto ricevuto non è soggetto a collazione o riduzione.'),
   ('Posso vendere l’attività a mio figlio?', 'Sì, come a qualsiasi compratore, con atto dal notaio e imposta di registro; il prezzo deve essere reale.')],
  ['cc768bis', 'tus3', 'cc2556'],
  '''
# Passare l’attività ai figli: patto di famiglia, donazione o vendita

**Per trasferire l’attività di famiglia ai figli ci sono tre strade: venderla, donarla o usare il patto di famiglia (artt. 768-bis e seguenti del Codice civile), lo strumento pensato apposta per passare l’impresa a uno o più discendenti senza liti future con gli altri eredi.**

## Le tre strade

| Strada | Come funziona | Imposte |
|---|---|---|
| Patto di famiglia | atto pubblico, con il coniuge e gli altri legittimari che vengono liquidati | esenzione se chi riceve prosegue l’attività per 5 anni |
| Donazione dell’azienda | atto pubblico di donazione | stessa esenzione, alle stesse condizioni |
| Vendita | come a un estraneo, con un prezzo reale | imposta di registro |

## L’esenzione

I trasferimenti di aziende a favore di discendenti e coniuge non pagano l’imposta di successione e donazione se chi riceve prosegue l’esercizio dell’attività per almeno cinque anni (D.Lgs. 346/1990, art. 3, comma 4-ter).

## Cosa valutare

- Se il figlio ha i **requisiti** per l’attività o deve nominare un preposto.
- Gli **altri figli**: il patto di famiglia serve proprio a regolare la loro posizione.
- Il **subingresso** al Comune resta necessario: [subingresso e licenze](/guide/subingresso-e-licenze).
''')

g('chiudere-partita-iva-dopo-la-vendita', 'Dopo la vendita dell’attività: chiusura della partita IVA e cancellazione',
  'Se vendi l’unica azienda e smetti di lavorare come imprenditore, devi comunicare la cessazione: chiusura della partita IVA entro 30 giorni (D.P.R. 633/1972, art. 35) e cancellazione dal Registro delle imprese e dall’INPS con la Comunicazione Unica.',
  'fisco', 'Dopo la vendita',
  {'Partita IVA': 'cessazione entro 30 giorni (art. 35 D.P.R. 633/1972)', 'Registro delle imprese': 'cancellazione con la Comunicazione Unica', 'Ultima dichiarazione': 'quella dell’anno della cessazione'},
  [('Devo chiudere la partita IVA subito dopo il rogito?', 'Se cessi l’attività, la comunicazione va fatta entro 30 giorni dalla cessazione. Se hai altre attività, si comunica solo la variazione.'),
   ('Chi compra usa la mia partita IVA?', 'No: chi compra lavora con la propria partita IVA e la propria posizione al Registro delle imprese.')],
  ['iva35', 'cc2556'],
  '''
# Dopo la vendita dell’attività: chiusura della partita IVA e cancellazione

**Con il rogito l’azienda passa al compratore, ma la tua posizione fiscale e previdenziale resta aperta finché non la chiudi. Se smetti di fare impresa, la cessazione della partita IVA va comunicata entro 30 giorni (D.P.R. 633/1972, art. 35).**

## Le comunicazioni

1. **Comunicazione Unica** alla Camera di Commercio: cancellazione dal Registro delle imprese o variazione, se resti in attività con altro.
2. **Partita IVA**: cessazione entro 30 giorni, anche con la stessa Comunicazione Unica.
3. **INPS**: chiusura della posizione da artigiano o commerciante.
4. **Comune e SUAP**: il compratore presenta il subingresso; tu non devi più nulla per quel titolo.

## Gli ultimi adempimenti fiscali

- Ultima **liquidazione IVA** e dichiarazione dell’anno.
- La **plusvalenza** della vendita va in dichiarazione: [come si tassa](/guide/plusvalenza-vendita-attivita).
- Conserva l’**atto** e la documentazione per i controlli dell’Agenzia delle Entrate.
''')

if __name__ == '__main__':
    for x in G:
        meta = {k: x[k] for k in ('titolo', 'descrizione', 'tema', 'breve', 'dati', 'faq', 'fonti')}
        meta['slug'] = x['slug']
        scrivi('guide', x['slug'], meta, x['corpo'])
    print(len(G), 'guide')
