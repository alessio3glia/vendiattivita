// Configurazione di vendiattivita.com. Il resto del codice viene da aprireattivita.com (modello geo-sito).

export type Tema = { nome: string; descrizione: string }
export type Servizio = { slug: string; nome: string; breve: string }
export type Campo = { nome: string; etichetta: string; tipo?: 'text' | 'select' | 'textarea'; opzioni?: string[]; obbligatorio?: boolean; inApertura?: boolean }

export const SITO_CONFIG = {
  nome: 'Vendi Attività',
  dominio: 'www.vendiattivita.com',
  descrizione:
    'Come vendere un’attività commerciale in Italia: valutazione, cessione d’azienda dal notaio, imposte, debiti, dipendenti, contratto del locale e passaggio delle licenze, tipo per tipo. Con una valutazione gratuita e la vendita seguita da noi.',
  claim: 'Vendere un’attività, senza perdere valore',
  sottotitolo:
    'Valutazione, cessione d’azienda, imposte, licenze e contratto del locale: cosa succede quando vendi la tua attività, spiegato con le fonti ufficiali. E se vuoi, ce ne occupiamo noi.',
  // true = sito online ma nascosto a Google e alle AI (noindex), finché i contenuti non sono pronti.
  inCostruzione: false,

  stile: {
    font: 'archivo' as 'archivo' | 'public-sans',
    inchiostro: '#1F2433',
    accento: '#6B3E8E',
    segnale: '#E9B44C',
    superficie: '#F5F3F7',
    linea: '#E0DAE6',
  },
  decoro: 'checklist' as 'rotta' | 'checklist',

  home: {
    fatti: [
      { valore: 'Notaio', testo: 'la cessione d’azienda si fa con atto pubblico o scrittura autenticata' },
      { valore: '30 giorni', testo: 'per depositare l’atto al Registro delle imprese' },
      { valore: '5 anni', testo: 'di divieto di concorrenza per chi vende, salvo patto diverso' },
      { valore: 'Gratis', testo: 'la prima valutazione, senza impegno' },
    ],
    passi: [
      { titolo: 'Ci racconti l’attività', testo: 'Tipo, città, numeri principali e perché vuoi vendere.' },
      { titolo: 'Valutazione gratuita', testo: 'Stimiamo un prezzo realistico e ti diciamo cosa sistemare prima.' },
      { titolo: 'Cerchiamo il compratore', testo: 'Presentazione riservata, solo a compratori seri e verificati.' },
      { titolo: 'Firmi dal notaio', testo: 'Cessione, subingresso e licenze: seguiamo i passaggi fino alla fine.' },
    ],
    prezzi: null as null | { titolo: string; righe: [string, string][]; nota: string },
    checklist: [
      'Valutazione dell’attività',
      'Bilanci e incassi in ordine',
      'Contratto del locale',
      'Licenze e titoli verificati',
      'Compratore con i requisiti',
      'Atto dal notaio',
      'Subingresso al SUAP',
    ] as string[],
  },

  autore: { nome: 'Redazione Vendi Attività', ruolo: 'Guide basate su norme e fonti ufficiali' },

  organizzazione: {
    ragioneSociale: 'AJA Consulting S.r.l.',
    piva: '17991931001',
    indirizzo: 'Via Muzio Scevola 119, 00181 Roma',
    citta: 'Roma',
    email: 'info@vendiattivita.com',
    telefono: '',
    whatsapp: '',
    areaServita: 'IT',
  },

  crm: { pipeline: 'Vendita attività', fonte: 'Sito vendiattivita.com' },

  luoghi: { base: 'citta', nome: 'Città', titoloElenco: 'Vendere un’attività, città per città' },

  temi: {
    generale: { nome: 'Per iniziare', descrizione: 'Il percorso completo: dalla valutazione all’atto dal notaio.' },
    contratto: { nome: 'Contratto e notaio', descrizione: 'Cessione d’azienda, preliminare, affitto d’azienda, quote di società.' },
    fisco: { nome: 'Tasse e debiti', descrizione: 'Imposta di registro, plusvalenza, debiti fiscali e verso i fornitori.' },
    persone: { nome: 'Locale e dipendenti', descrizione: 'Contratto d’affitto del locale, dipendenti, concorrenza.' },
    licenze: { nome: 'Licenze e Comune', descrizione: 'Subingresso, SCIA e licenze che passano al compratore.' },
  } as Record<string, Tema>,

  servizi: [] as Servizio[],

  campiModulo: [
    {
      nome: 'attivita',
      etichetta: 'Che attività vuoi vendere',
      tipo: 'select',
      opzioni: ['Bar, ristorante, pizzeria', 'Negozio alimentare', 'Negozio non alimentare', 'Tabaccheria o edicola', 'Parrucchiere o estetica', 'Struttura ricettiva', 'Licenza taxi o NCC', 'Attività artigiana', 'Altro'],
      obbligatorio: true,
      inApertura: true,
    },
    { nome: 'citta', etichetta: 'Città', obbligatorio: true, inApertura: true },
    { nome: 'anni', etichetta: 'Da quanti anni è aperta', tipo: 'select', opzioni: ['Meno di 2', 'Da 2 a 5', 'Da 5 a 10', 'Più di 10'], obbligatorio: false },
    { nome: 'locale', etichetta: 'Il locale è', tipo: 'select', opzioni: ['In affitto', 'Di proprietà', 'Non c’è un locale'], obbligatorio: false },
    { nome: 'quando', etichetta: 'Quando vuoi vendere', tipo: 'select', opzioni: ['Il prima possibile', 'Entro sei mesi', 'Entro un anno', 'Sto solo valutando'], obbligatorio: false },
    { nome: 'note', etichetta: 'Altre informazioni', tipo: 'textarea', obbligatorio: false },
  ] as Campo[],
  testoModulo: 'Dicci che attività vuoi vendere e dove: ti ricontattiamo per una valutazione gratuita e riservata.',
}

export const URL_SITO = `https://${SITO_CONFIG.dominio}`
