# Seconda serie di guide di vendiattivita.com. Uso: python3 gen/guide2.py
from comune import scrivi, fonti

G = []
def g(slug, titolo, descr, tema, breve, dati, faq, fnt, corpo):
    G.append(dict(slug=slug, titolo=titolo, descrizione=descr, tema=tema, breve=breve, dati=dati, faq=[{'d': d, 'r': r} for d, r in faq], fonti=fonti(*fnt), corpo=corpo))

g('contratti-nella-cessione-d-azienda', 'Contratti nella cessione d’azienda: fornitori, utenze, leasing e clienti',
  'Chi compra un’azienda subentra nei contratti stipulati per esercitarla, se non hanno carattere personale e se le parti non hanno deciso diversamente (art. 2558 c.c.). Il terzo può recedere entro tre mesi per giusta causa. Ecco come scegliere quali contratti passano e come scriverlo nell’atto.',
  'contratto', 'Contratti che passano',
  {'Regola': 'il compratore subentra nei contratti aziendali (art. 2558 c.c.)', 'Esclusi': 'contratti a carattere personale, o esclusi nell’atto', 'Recesso del terzo': 'entro 3 mesi, solo per giusta causa', 'Se il terzo recede': 'resta responsabile chi vende'},
  [('Il fornitore può rifiutarsi di lavorare con il nuovo titolare?', 'Può recedere dal contratto entro tre mesi dalla notizia del trasferimento, ma solo se c’è una giusta causa, per esempio dubbi concreti sulla solidità del compratore. In quel caso risponde ancora chi ha venduto.'),
   ('Posso tenere fuori dalla vendita un contratto?', 'Sì: l’art. 2558 vale “se non è pattuito diversamente”. Nell’atto si può elencare quali contratti passano e quali restano a chi vende.'),
   ('E il contratto d’affitto del locale?', 'Ha una regola speciale, l’art. 36 della legge 392/1978: passa con l’azienda anche senza il consenso del proprietario, che può opporsi solo per gravi motivi.')],
  ['cc2558', 'cc2556', 'l392'],
  '''
# Contratti nella cessione d’azienda: fornitori, utenze, leasing e clienti

**Un’azienda funziona grazie ai suoi contratti: forniture, noleggi, assistenza, abbonamenti, ordini dei clienti. L’art. 2558 del Codice civile stabilisce che, salvo patto contrario, chi compra subentra in quelli stipulati per l’esercizio dell’azienda che non hanno carattere personale. Conoscere la regola serve a evitare due errori: lasciare a chi compra contratti che non vuole, o perderne alcuni che danno valore all’attività.**

## Cosa passa e cosa no

| Contratto | Di regola |
|---|---|
| Forniture di merce, noleggi, manutenzioni | passano al compratore |
| Ordini e contratti con i clienti | passano al compratore |
| Incarichi basati sulla fiducia nella persona | restano a chi vende |
| Locazione del locale | passa, con la regola dell’art. 36 L. 392/1978 |
| Rapporti di lavoro | passano per legge (art. 2112 c.c.) |

## Il recesso del terzo

Il fornitore o il cliente che non vuole proseguire con il nuovo titolare può recedere **entro tre mesi** da quando ha saputo della cessione, ma solo per **giusta causa**. Se recede, chi ha venduto ne risponde. Per questo conviene avvisare per tempo i contraenti principali e, per i contratti importanti, ottenere il loro assenso prima dell’atto.

## Leasing e finanziamenti

Per leasing e finanziamenti la società concedente chiede quasi sempre di approvare il subentro: controlla le clausole prima del preliminare. Se il subentro non è accettato, va estinto il contratto o riscattato il bene, e il costo entra nella trattativa sul prezzo.

## Come scriverlo nell’atto

Allega un **elenco dei contratti** che passano, con le scadenze, e indica quelli esclusi. È il modo più semplice per evitare contestazioni dopo la firma, sia con il compratore sia con i terzi.
''')

g('crediti-nella-cessione-d-azienda', 'Crediti nella cessione d’azienda: chi incassa le fatture dopo la vendita',
  'La cessione dei crediti dell’azienda ha effetto verso i terzi dall’iscrizione del trasferimento nel Registro delle imprese, anche senza notifica ai debitori (art. 2559 c.c.). Chi paga in buona fede a chi ha venduto è liberato. Nell’atto si decide se i crediti passano al compratore o restano a chi vende.',
  'fisco', 'Crediti dell’azienda',
  {'Regola': 'i crediti possono passare con l’azienda (art. 2559 c.c.)', 'Efficacia verso i terzi': 'dall’iscrizione nel Registro delle imprese', 'Notifica ai debitori': 'non necessaria', 'Debitore che paga a chi vende': 'liberato se in buona fede'},
  [('I crediti passano automaticamente al compratore?', 'Dipende dall’atto. L’art. 2559 regola gli effetti della cessione dei crediti, ma spesso le parti decidono che i crediti già maturati restino a chi vende, che li incassa e li esclude dal prezzo.'),
   ('Un cliente mi paga dopo la vendita: i soldi sono miei?', 'Se il credito è stato ceduto, vanno girati al compratore. Il cliente che ha pagato a te in buona fede è comunque liberato.'),
   ('Conviene cedere i crediti?', 'Si valuta caso per caso: cedere crediti difficili da incassare abbassa il prezzo; tenerli permette di incassarli direttamente. Va scritto con chiarezza nell’atto.')],
  ['cc2559', 'cc2556', 'cc2560'],
  '''
# Crediti nella cessione d’azienda: chi incassa le fatture dopo la vendita

**Quando vendi un’attività ci sono quasi sempre fatture non ancora pagate. L’art. 2559 del Codice civile stabilisce che la cessione dei crediti dell’azienda ha effetto verso i terzi dal momento dell’iscrizione del trasferimento nel Registro delle imprese, anche se i debitori non sono stati avvisati e non hanno accettato.**

## Tre scelte possibili

| Scelta | Effetto sul prezzo |
|---|---|
| I crediti restano a chi vende | esclusi dal prezzo, li incassa il venditore |
| I crediti passano al compratore | il prezzo sale del loro valore, scontato del rischio |
| Passano solo alcuni crediti | elenco allegato all’atto |

## Il pagamento al vecchio titolare

Il debitore che, in buona fede, paga ancora a chi ha venduto è **liberato**: non deve pagare due volte. Se il credito era stato ceduto, chi ha incassato deve girare la somma al compratore. Per evitare passaggi inutili conviene comunicare ai clienti il cambio di titolare e il nuovo IBAN.

## Crediti e debiti non vanno confusi

I crediti seguono l’art. 2559; i debiti seguono l’art. 2560, con una regola diversa: chi compra ne risponde solo se risultano dai **libri contabili obbligatori**, e chi vende resta comunque obbligato se i creditori non lo liberano.

## Il consiglio pratico

Prima dell’atto prepara uno **scadenzario dei crediti** con importi, date e probabilità di incasso: serve sia a fissare il prezzo sia a scrivere l’elenco da allegare.
''')

g('vendere-quote-di-una-srl', 'Vendere le quote di una S.r.l.: notaio o commercialista, deposito in 30 giorni',
  'La cessione di quote di S.r.l. si fa con atto notarile oppure con firma digitale delle parti e deposito al Registro delle imprese tramite un commercialista abilitato (art. 36, comma 1-bis, D.L. 112/2008). L’atto va depositato entro 30 giorni (art. 2470 c.c.). Chi compra le quote compra la società con tutti i suoi debiti.',
  'contratto', 'Vendere quote di S.r.l.',
  {'Forma': 'atto notarile o firma digitale con deposito da intermediario abilitato', 'Deposito': 'Registro delle imprese entro 30 giorni (art. 2470 c.c.)', 'Cosa compra chi compra': 'la società, con attivi e debiti', 'Da controllare': 'statuto: prelazione dei soci e limiti al trasferimento'},
  [('Serve per forza il notaio per vendere quote di S.r.l.?', 'No. In alternativa all’atto notarile le parti possono firmare digitalmente l’atto e farlo depositare entro 30 giorni da un commercialista iscritto all’albo (art. 36, comma 1-bis, D.L. 112/2008).'),
   ('Chi vende le quote risponde dei debiti della società?', 'I debiti restano della società, che non cambia: per questo chi compra chiede verifiche approfondite e garanzie a chi vende.'),
   ('I soci hanno diritto di prelazione?', 'Se lo prevede lo statuto, sì. Va controllato prima di trattare con un compratore esterno.')],
  ['cc2470', 'dl112', 'cc2555'],
  '''
# Vendere le quote di una S.r.l.: notaio o commercialista, deposito in 30 giorni

**Se l’attività è intestata a una S.r.l., si può vendere l’azienda oppure le quote della società. Vendendo le quote non cambia il titolare dell’attività, che resta la società: cambia chi ne è socio. È un’operazione diversa, con altre regole e altre imposte.**

## La forma

- **Atto notarile**, come per la cessione d’azienda.
- **Firma digitale** delle parti e deposito tramite un **commercialista** iscritto all’albo, alternativa prevista dall’art. 36, comma 1-bis, del D.L. 112/2008.

In entrambi i casi l’atto va depositato al **Registro delle imprese entro 30 giorni** (art. 2470 c.c.): da quel momento il trasferimento ha effetto verso la società.

## Cosa controllare nello statuto

| Clausola | Effetto |
|---|---|
| Prelazione dei soci | gli altri soci comprano per primi, alle stesse condizioni |
| Gradimento | serve l’assenso della società o dei soci |
| Intrasferibilità | le quote non si possono cedere, salvo recesso |

## Debiti e garanzie

Chi compra le quote compra una società con la sua storia: debiti fiscali, contenziosi, contratti in corso. Per questo chiede la **situazione patrimoniale** aggiornata e, nel contratto, garanzie di chi vende su debiti non dichiarati, con un tetto e una durata.

## Quote o azienda?

Il confronto completo, con imposte e responsabilità, è nella guida [cessione di quote o cessione d’azienda](/guide/cessione-quote-o-cessione-azienda).
''')

g('indennita-di-avviamento', 'Indennità di avviamento: 18 mensilità se il proprietario non rinnova il locale',
  'Se il contratto di locazione di un locale aperto al pubblico finisce senza colpa, disdetta o recesso del conduttore, il proprietario deve pagare un’indennità per la perdita dell’avviamento di 18 mensilità dell’ultimo canone, 21 per gli alberghi (art. 34 L. 392/1978). Conta anche quando si vende l’attività.',
  'persone', 'Indennità di avviamento',
  {'Misura': '18 mensilità dell’ultimo canone (21 per alberghi)', 'Quando spetta': 'cessazione non dovuta a inadempimento, disdetta o recesso del conduttore', 'Esclusi': 'attività senza contatto diretto con il pubblico, professionali, transitorie (art. 35)', 'Seconda indennità': 'se entro un anno nel locale riapre la stessa attività o una affine'},
  [('Chi paga l’indennità di avviamento?', 'Il proprietario del locale, quando la locazione cessa per sua scelta e non per inadempimento, disdetta o recesso del conduttore. Il rilascio può essere eseguito solo dopo il pagamento.'),
   ('L’indennità spetta a tutte le attività?', 'No: l’art. 35 della legge 392/1978 la esclude per le attività che non comportano contatti diretti con il pubblico, per le attività professionali e per quelle transitorie, oltre che per alcuni locali in stazioni, porti, aeroporti e aree di servizio.'),
   ('Se vendo l’attività perdo il diritto all’indennità?', 'Con la cessione dell’azienda il contratto di locazione passa al compratore, e con esso la posizione di conduttore: l’eventuale indennità futura spetterà a chi sarà conduttore quando il contratto cesserà.')],
  ['l392art34', 'l392'],
  '''
# Indennità di avviamento: 18 mensilità se il proprietario non rinnova il locale

**L’avviamento di un negozio, di un bar o di un ristorante dipende molto dal locale: i clienti lo conoscono lì. Per questo la legge 392/1978 tutela chi lo perde senza colpa: se la locazione cessa non per inadempimento, disdetta o recesso del conduttore, il proprietario deve un’indennità pari a 18 mensilità dell’ultimo canone, 21 per le attività alberghiere (art. 34).**

## Quando spetta e quando no

| Situazione | Indennità |
|---|---|
| Il proprietario dà disdetta alla scadenza | spetta |
| Il conduttore dà disdetta o recede | non spetta |
| Sfratto per morosità o altro inadempimento | non spetta |
| Attività senza contatto diretto con il pubblico | non spetta (art. 35) |
| Attività professionali o transitorie | non spetta (art. 35) |

## La seconda indennità

Se entro un anno nel locale riapre **la stessa attività** o una della stessa tabella merceologica affine, chiunque la eserciti, il conduttore uscito ha diritto a un’ulteriore indennità di pari importo.

## Perché conta quando vendi

Un compratore valuta la **durata residua** del contratto d’affitto e il rischio di non rinnovo. Un contratto con molti anni davanti e la tutela dell’indennità vale di più: va messo in evidenza nella presentazione dell’attività. Il resto delle regole sul locale è nella guida sul [contratto di affitto del locale](/guide/contratto-di-affitto-del-locale).
''')

g('vendere-un-attivita-a-rate', 'Vendere un’attività con pagamento a rate: riserva di proprietà e garanzie',
  'Il prezzo di un’attività si può dilazionare. La vendita con riserva della proprietà fa passare la proprietà solo con l’ultima rata (art. 1523 c.c.) ed è opponibile ai creditori del compratore se risulta da atto scritto con data certa. Ecco le garanzie da chiedere e i rischi.',
  'contratto', 'Pagamento a rate',
  {'Strumento': 'vendita con riserva della proprietà (artt. 1523-1526 c.c.)', 'Proprietà': 'passa con l’ultima rata; i rischi passano alla consegna', 'Una rata non pagata': 'non basta per risolvere se non supera un ottavo del prezzo', 'Altre garanzie': 'fideiussione bancaria, pegno, ipoteca'},
  [('Se il compratore non paga le rate posso riprendermi l’attività?', 'Con la riserva di proprietà si può chiedere la risoluzione del contratto, ma non per il mancato pagamento di una sola rata che non superi l’ottava parte del prezzo (art. 1525 c.c.). In caso di risoluzione le rate incassate vanno restituite, salvo un equo compenso.'),
   ('Qual è la garanzia più sicura?', 'Una fideiussione bancaria a prima richiesta per il residuo prezzo: se il compratore non paga, paga la banca.'),
   ('Le rate cambiano le tasse?', 'L’imposta di registro si paga sul prezzo pattuito al momento dell’atto. Per la plusvalenza conviene chiedere al commercialista come incide la dilazione nel tuo caso.')],
  ['cc1523', 'cc2556', 'dpr131'],
  '''
# Vendere un’attività con pagamento a rate: riserva di proprietà e garanzie

**Molti compratori non hanno l’intero prezzo subito. Dilazionare il pagamento allarga il numero di interessati, ma sposta un rischio su chi vende: che le rate non vengano pagate quando l’attività è già nelle mani del compratore. Il Codice civile offre uno strumento preciso, la vendita con riserva della proprietà.**

## Come funziona la riserva di proprietà

- Il compratore prende l’attività e la gestisce subito, ma ne diventa **proprietario solo con l’ultima rata** (art. 1523 c.c.).
- I rischi passano a lui dalla consegna.
- La riserva vale anche contro i **creditori del compratore** se risulta da atto scritto con **data certa** anteriore al pignoramento (art. 1524).

## Se il compratore smette di pagare

| Regola | Dove |
|---|---|
| Una sola rata non pagata che non supera un ottavo del prezzo non basta per risolvere | art. 1525 c.c. |
| Con la risoluzione il venditore restituisce le rate, ma ha diritto a un equo compenso per l’uso | art. 1526 c.c. |
| Si può pattuire che le rate restino al venditore come indennità | art. 1526 c.c. |

## Le altre garanzie

- **Fideiussione bancaria** a prima richiesta per il residuo prezzo: la più solida.
- **Fideiussione personale** di un soggetto solvibile.
- **Anticipo** consistente all’atto e rate brevi.
- Clausola di **decadenza dal beneficio del termine**: al primo mancato pagamento diventa esigibile tutto il residuo.

## L’atto

La riserva di proprietà e il piano delle rate vanno scritti nell’**atto di cessione** dal notaio, che garantisce anche la data certa.
''')

g('due-diligence-del-compratore', 'Due diligence: cosa controlla chi compra la tua attività e come prepararsi',
  'Prima di firmare, un compratore serio chiede bilanci, dichiarazioni, contratti, titoli e situazione dei dipendenti. È la due diligence. Preparare questi documenti prima di mettere in vendita l’attività accorcia i tempi e protegge il prezzo.',
  'generale', 'Due diligence',
  {'Cosa si controlla': 'conti, fisco, contratti, dipendenti, titoli, locale', 'Quando': 'dopo la lettera d’intenti, prima del preliminare', 'Riservatezza': 'accordo di riservatezza prima di consegnare i dati', 'Esito': 'conferma del prezzo o richiesta di correzioni'},
  [('Devo dare i bilanci a chiunque si presenti?', 'No. Prima si raccolgono le informazioni generali, poi, con un compratore serio, si firma un accordo di riservatezza e solo allora si consegnano i dati riservati.'),
   ('Cosa succede se la due diligence trova un problema?', 'Il compratore chiede di sistemarlo prima dell’atto, una riduzione del prezzo o una garanzia nel contratto. Per questo conviene scoprire i problemi prima tu.'),
   ('Quanto dura la due diligence?', 'Per una piccola attività con i documenti in ordine bastano poche settimane; si allunga quando i documenti vanno cercati o ricostruiti.')],
  ['cc2556', 'cc2560', 'cc2112'],
  '''
# Due diligence: cosa controlla chi compra la tua attività e come prepararsi

**Prima di firmare il preliminare, un compratore attento verifica che l’attività sia quella che gli hai descritto: incassi, costi, debiti, contratti, dipendenti, licenze. È la due diligence. Ogni dubbio che emerge in questa fase diventa uno sconto sul prezzo o una garanzia da dare.**

## Cosa chiede il compratore

| Area | Documenti |
|---|---|
| Conti | bilanci o dichiarazioni degli ultimi tre anni, situazione contabile aggiornata |
| Fisco | cassetto fiscale, eventuali avvisi o rateizzazioni in corso |
| Debiti | elenco fornitori, finanziamenti, leasing |
| Dipendenti | contratti, buste paga, TFR maturato |
| Locale | contratto d’affitto, scadenze, conformità |
| Titoli | SCIA, autorizzazioni, requisiti |

## Perché prepararla prima

Se i documenti sono pronti, la trattativa va più veloce e il prezzo regge. Un debito che risulta dai libri contabili passa al compratore insieme a te (art. 2560 c.c.); i dipendenti passano con i loro diritti (art. 2112 c.c.): sono voci che il compratore sottrae dal prezzo, ed è meglio che le conosca da te.

## La riservatezza

Prima di consegnare dati riservati fai firmare un **accordo di riservatezza**. Le informazioni generali si possono dare a molti; i numeri completi solo a chi ha dimostrato interesse concreto, per esempio con una lettera d’intenti.
''')

if __name__ == '__main__':
    for x in G:
        meta = {k: x[k] for k in ('titolo', 'descrizione', 'tema', 'breve', 'dati', 'faq', 'fonti')}
        meta['slug'] = x['slug']
        scrivi('guide', x['slug'], meta, x['corpo'])
    print(len(G), 'guide nuove')
