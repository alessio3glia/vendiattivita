# Schede "vendere un <attività>": una per tipo, costruite dai dati verificati di aprireattivita.com
# (requisiti, regole del settore, locale, documenti, ATECO) riletti dal lato di chi vende.
# Uso: python3 gen/attivita.py
import glob, os, re, yaml, hashlib, collections
from comune import scrivi, fonti, APRIRE

ESCLUSE = {'diventare-agente-assicurativo', 'diventare-agente-di-commercio', 'diventare-mediatore-creditizio',
           'aprire-uno-studio-di-psicologia', 'aprire-uno-studio-professionale-o-un-ufficio', 'aprire-un-home-restaurant',
           'aprire-uno-studio-medico-o-dentistico', 'aprire-uno-studio-di-fisioterapia', 'aprire-un-attivita-di-affitti-brevi',
           'aprire-un-agenzia-investigativa'}
COMUNI = {'Documento d’identità e codice fiscale del titolare e dei soci', 'Firma digitale e indirizzo PEC, obbligatori per le imprese',
          'Contratto di affitto registrato o altro titolo che dimostri la disponibilità del locale', 'Dati catastali, destinazione d’uso e agibilità del locale',
          'Dichiarazioni di conformità degli impianti (D.M. 37/2008)'}

def sezione(t, titolo):
    m = re.search(r'\n## ' + re.escape(titolo) + r'[^\n]*\n\n(.*?)(?=\n## |\n<!--|\Z)', t, re.S)
    return piano(m.group(1).strip()) if m else ''

def piano(s):
    return re.sub(r'\[([^\]]+)\]\([^)]+\)', r'\1', s)

def elenco(s):
    return [piano(l[2:].strip()) for l in s.splitlines() if l.startswith('- ')]

# Come passa il titolo: i casi con regole proprie. Per gli altri si usa il titolo indicato nei dati della scheda.
SPECIALI = {
    'tabaccheria': ('''La rivendita di tabacchi è una **concessione dell’Agenzia delle Dogane e dei Monopoli**: non passa con il solo atto. Si firma la cessione d’azienda dal notaio **sottoposta alla condizione** che l’ADM autorizzi il trasferimento della titolarità, poi chi compra presenta la domanda all’Ufficio dei Monopoli territoriale con i requisiti richiesti. Le concessioni collegate (giochi, lotto, servizi di pagamento) si volturano una per una con il rispettivo concessionario.

Il valore di una tabaccheria dipende molto dagli **aggi** degli ultimi anni: sono il primo documento che chi compra ti chiederà. E poiché le nuove rivendite sono limitate dalle distanze minime del D.M. 38/2013 (300, 250 o 200 metri secondo gli abitanti), chi vuole entrare nel settore di solito compra una rivendita esistente.''', ['dm38']),
    'taxi': ('''La licenza taxi si trasferisce solo nei casi dell’**articolo 9 della legge 21/1992**: sei titolare da almeno cinque anni, hai compiuto sessant’anni, oppure sei diventato inabile al servizio in modo permanente. Chi la riceve deve essere **iscritto al ruolo dei conducenti** della Camera di Commercio e avere i requisiti; il **Comune** autorizza il passaggio secondo il proprio regolamento.

Dopo aver ceduto la licenza non potrai averne un’altra con un concorso pubblico, né riceverne una per trasferimento prima di cinque anni. Tutti i dettagli sono in [vendere una licenza taxi o NCC](/guide/vendere-la-licenza-taxi-o-ncc).''', ['l21']),
    'ncc': ('''Anche l’autorizzazione NCC si trasferisce solo nei casi dell’**articolo 9 della legge 21/1992**: titolarità da almeno cinque anni, sessant’anni compiuti o inabilità permanente. Chi la riceve deve essere **iscritto al ruolo dei conducenti** e avere i requisiti; il **Comune** che l’ha rilasciata autorizza il passaggio. Con l’autorizzazione si cede di solito anche il veicolo, che va indicato nell’atto.

Chi cede non può ottenere un’altra autorizzazione con un concorso, né riceverne una per trasferimento prima di cinque anni: [vendere una licenza taxi o NCC](/guide/vendere-la-licenza-taxi-o-ncc).''', ['l21']),
    'farmacia': ('''La farmacia è legata a una **sede della pianta organica** e il trasferimento della titolarità segue le regole della **legge 475/1968**, con l’autorizzazione dell’autorità sanitaria competente secondo la legge regionale. Chi compra deve avere i requisiti previsti per la titolarità di una farmacia. L’atto di cessione si firma di solito sottoposto alla condizione che il trasferimento sia autorizzato.''', []),
    'stabilimento-balneare': ('''Lo stabilimento lavora su una **concessione demaniale marittima**. Il subingresso nella concessione richiede l’**autorizzazione dell’autorità concedente** (art. 46 del Codice della navigazione), di solito il Comune: senza quell’autorizzazione chi compra non può gestire. Prima di trattare controlla la **durata residua** della concessione, perché le concessioni esistenti sono prorogate fino al 30 settembre 2027 e poi andranno a gara: incide molto sul prezzo.''', []),
}

def chiave(slug):
    for k in SPECIALI:
        if slug.endswith(k) or ('-' + k + '-') in slug:
            return k
    return None

def titolo_pratica(d):
    for k in ('Pratica al Comune', 'Pratica', 'Titolo', 'Licenza', 'Autorizzazione', 'Iscrizione'):
        if k in d:
            return k, d[k]
    return None, None

def articolo(luogo):
    # "un bar" -> ("un bar", "il bar"); "una farmacia" -> "la farmacia"; "un’agenzia" -> "l’agenzia"
    if luogo.startswith('un’'): return 'l’' + luogo[3:]
    if luogo.startswith('una '): return 'la ' + luogo[4:]
    if luogo.startswith('uno '): return 'lo ' + luogo[4:]
    if luogo.startswith('un '):
        n = luogo[3:]
        return ('l’' if n[0] in 'aeiouh' else 'il ') + n
    return luogo

def una(luogo):
    return luogo

def pagina(f):
    t = open(f).read()
    _, fm, corpo = t.split('---', 2)
    m = yaml.safe_load(fm)
    slug_a = m['slug']
    luogo = m.get('luogo') or m['breve'].lower()
    il = articolo(luogo)
    nome = m['breve']
    d = m.get('dati') or {}
    req = sezione(corpo, 'Requisiti del titolare')
    regole = elenco(sezione(corpo, 'Le regole specifiche di questa attività'))
    locale = sezione(corpo, 'Il locale')
    docs = [x for x in elenco(sezione(corpo, 'I documenti da preparare')) if x not in COMUNI]
    ateco = sezione(corpo, 'Il codice ATECO 2025')
    tab = '\n'.join(l for l in ateco.splitlines() if l.startswith('|'))
    k = chiave(slug_a.replace('aprire-', '').replace('-noleggio-con-conducente', ''))
    tk, tv = titolo_pratica(d)
    slug = 'vendere-' + slug_a.split('-', 1)[1]
    slug = slug.replace('vendere-la-vendita-diretta', 'vendere-un-attivita-di-vendita-diretta')

    sale = [0]
    def v(*x):
        sale[0] += 1
        return x[int(hashlib.md5(f'{slug}{sale[0]}'.encode()).hexdigest(), 16) % len(x)]
    if k:
        passa, fk = SPECIALI[k]
        sintesi = {'tabaccheria': 'serve l’autorizzazione dell’ADM al trasferimento della rivendita',
                   'taxi': 'la licenza passa solo nei casi dell’art. 9 della legge 21/1992',
                   'ncc': 'l’autorizzazione passa solo nei casi dell’art. 9 della legge 21/1992',
                   'farmacia': 'il trasferimento della titolarità va autorizzato',
                   'stabilimento-balneare': 'il subingresso nella concessione demaniale va autorizzato'}[k]
    else:
        fk = ['dlgs222']
        tv_txt = f' Oggi {il} lavora con questo titolo: **{tv}**.' if tv else ''
        passa = v(f'''Il titolo per lavorare non si vende da solo: resta legato all’azienda.{tv_txt} Dopo l’atto chi compra comunica il **subingresso** (di solito al SUAP del Comune) con i propri requisiti e lavora a suo nome. Eventuali irregolarità del titolo originario passano con lui, per questo le cercherà prima di firmare.''',
                  f'''{("Il titolo attuale è " + tv + ". ") if tv else ""}Non è un bene separato dall’azienda: con la cessione, il compratore presenta la comunicazione di **subingresso** all’ente che lo aveva ricevuto, quasi sempre il SUAP, dichiarando di avere i requisiti. Da quel giorno l’attività è sua.''',
                  f'''Chi compra non apre da zero: subentra.{(" Il titolo da volturare è " + tv + ".") if tv else ""} Firmato l’atto, presenta il **subingresso** al SUAP del Comune (o all’ente competente) con i suoi requisiti; il titolo resta valido così com’è, con i suoi pregi e i suoi difetti.''')
        sintesi = 'chi compra presenta il subingresso con i propri requisiti'
    if d.get('Sanitario'):
        passa += f'\n\nPer la parte sanitaria ({d["Sanitario"].split(";")[0]}) chi subentra aggiorna la notifica a proprio nome e tiene il piano di autocontrollo.'

    descr = f'Per vendere {luogo} si cede l’azienda con atto dal notaio, depositato entro 30 giorni al Registro delle imprese; {sintesi}. Requisiti di chi compra, verifiche, documenti e imposte.'
    dati = {'Contratto': 'cessione d’azienda dal notaio', 'Passaggio del titolo': sintesi[0].upper() + sintesi[1:]}
    if 'Requisiti' in d: dati['Chi compra deve avere'] = d['Requisiti']
    dati['Imposta di registro'] = '3% su avviamento e beni mobili'

    errori = elenco(sezione(corpo, 'Gli errori da evitare'))
    obblighi = [x for x in elenco(sezione(corpo, 'Dopo l’apertura')) if FREQ_OB[x[:60]] < 25]
    p = [f'# Come vendere {luogo}: cessione, passaggio del titolo e requisiti di chi compra',
         v(f'**Vendere {luogo} significa cedere l’azienda: attrezzature, avviamento, contratti e il titolo con cui lavori. Si firma dal notaio, che deposita l’atto al Registro delle imprese entro 30 giorni; poi {sintesi}.**',
           f'**Per vendere {luogo} si firma una cessione d’azienda dal notaio e l’atto va al Registro delle imprese entro 30 giorni. Il passaggio vero, però, è un altro: {sintesi}.**',
           f'**{nome}: la vendita passa da due momenti. Il primo è l’atto di cessione d’azienda dal notaio, depositato entro 30 giorni; il secondo è il passaggio del titolo, perché {sintesi}.**'),
         f'## Come passa {il} al nuovo titolare', passa]
    if req:
        if FREQ_REQ[req] > 2 and 'Requisiti' in d:
            p += [f'## Chi può comprare {luogo}', v(f'In breve: {d["Requisiti"]}. Chi non li ha può nominare un preposto.', f'Chi compra deve avere {d["Requisiti"]}, oppure un preposto che li possieda.', f'Requisiti richiesti a chi subentra: {d["Requisiti"]}; in alternativa serve un preposto.') + f' Il dettaglio è nella scheda di [Aprire Attività](https://www.aprireattivita.com/attivita/{slug_a}#requisiti-del-titolare).']
        else:
            p += [f'## Chi può comprare {luogo}', v('Prima della caparra chiedi al compratore se ha questi requisiti:', 'Il compratore, o un suo preposto, deve rispondere a questi requisiti:', 'Non tutti possono subentrare. Questo è quanto si chiede a chi compra:'), req.replace('\n', ' ')]
    if regole:
        p += [v('## Cosa controllerà chi compra', f'## Le verifiche su {il}', '## Le domande che ti farà il compratore'), v(f'Per {il} le regole del settore sono queste: ognuna diventa una verifica in trattativa.', 'Ogni regola qui sotto è un controllo che il compratore farà prima di firmare.', ''), '\n'.join('- ' + r for r in regole)]
    if errori:
        p += [v('## I problemi da sistemare prima di vendere', '## Le irregolarità che abbassano il prezzo', '## Cosa può far saltare la trattativa'), v('Se uno di questi errori è stato fatto all’apertura, emergerà nelle verifiche del compratore:', 'Errori fatti all’avvio che chi compra cerca, perché li erediterebbe:', 'Sono gli sbagli più comuni di chi ha aperto. Se ne hai fatto uno, sistemalo prima di vendere:'), '\n'.join('- ' + e for e in errori if 'subingresso' not in e.lower())]
    if obblighi:
        p += [f'## Gli obblighi che passano a chi compra', '\n'.join('- ' + o for o in obblighi)]
    if locale:
        p += ['## Il locale', locale.replace('\n', ' ') + ' ' + v('Se è in affitto, il contratto si cede con l’azienda con una raccomandata al proprietario: [contratto del locale](/guide/contratto-di-affitto-del-locale).', 'Il contratto d’affitto passa con l’azienda anche senza consenso del proprietario ([le regole](/guide/contratto-di-affitto-del-locale)).', 'Per la locazione vedi [il contratto d’affitto del locale](/guide/contratto-di-affitto-del-locale).')]
    if docs:
        p += [v('## I documenti specifici da preparare', f'## Documenti per vendere {luogo}', '## Cosa mettere nel fascicolo per il compratore'), '\n'.join('- ' + x for x in docs) + f'\n\nPiù quelli comuni a ogni vendita: [documenti per vendere](/guide/documenti-per-vendere-un-attivita).']
    if tab:
        p += ['## Il codice ATECO', tab]
    tasse = ('Il prezzo della licenza lo concordano le parti: la legge regola solo le condizioni del trasferimento. Come si tassa per chi cede, e se insieme si vende il veicolo, va verificato con il commercialista prima di firmare.' if k in ('taxi', 'ncc') else
             v('Imposta di registro del 3% su avviamento e beni mobili ([imposte](/guide/imposte-sulla-cessione-d-azienda)), possibile [plusvalenza](/guide/plusvalenza-vendita-attivita) per chi vende, [debiti](/guide/debiti-nella-cessione-d-azienda) che restano al venditore.',
               'Niente IVA, ma imposta di registro: le aliquote sono in [imposte sulla cessione](/guide/imposte-sulla-cessione-d-azienda). Sul guadagno si calcola la [plusvalenza](/guide/plusvalenza-vendita-attivita).',
               'Per le tasse vedi [imposte sulla cessione](/guide/imposte-sulla-cessione-d-azienda) e [plusvalenza](/guide/plusvalenza-vendita-attivita); per i debiti, [chi paga cosa](/guide/debiti-nella-cessione-d-azienda).'))
    p += [v('## Tasse e debiti', '## Imposte', '## Fisco'), tasse,
          v(f'Vuoi sapere quanto vale {il} che hai? Chiedi una valutazione gratuita con il modulo qui sotto.', 'La prima valutazione è gratuita e riservata: usa il modulo qui sotto.', f'Per una stima di {il}, scrivici con il modulo: è gratis.')]
    faq = [{'d': f'Si può vendere solo la licenza di {luogo}?',
            'r': {'taxi': 'La licenza taxi si trasferisce con le regole dell’art. 9 della legge 21/1992, insieme al veicolo se lo prevedete; non serve cedere un’azienda con un locale.',
                  'ncc': 'L’autorizzazione NCC si trasferisce con le regole dell’art. 9 della legge 21/1992, di solito insieme al veicolo.'}.get(k, f'No: il titolo per lavorare passa con l’azienda. Si vende {il} come azienda e chi compra presenta il passaggio del titolo a suo nome.')},
           {'d': f'Chi compra {luogo} deve avere dei requisiti?', 'r': (f'Sì: {d["Requisiti"]}. In mancanza può nominare un preposto che li ha.' if 'Requisiti' in d else 'Sì, quelli morali e quelli previsti per il settore: vedi la sezione “Chi può comprare” in questa pagina.')},
           {'d': f'Quanto vale {luogo}?', 'r': 'Dipende da utili documentati, locale, durata del contratto d’affitto e titoli in regola. Con il modulo puoi chiederci una prima valutazione gratuita e riservata.'}]
    fnt = fonti('cc2555', 'cc2556', *fk, 'dpr131') + [f for f in (m.get('fonti') or [])[:2]]
    meta = dict(titolo=f'Vendere {luogo}: cessione, requisiti del compratore e passaggio del titolo', descrizione=descr, slug=slug,
                tema=m['tema'], breve=nome, icona=m.get('icona', 'negozio'), luogo=luogo, dati=dati, faq=faq, fonti=fnt)
    return slug, meta, '\n\n'.join(p)

TUTTI = sorted(glob.glob(os.path.join(APRIRE, 'attivita', '*.md')))
FREQ_REQ = collections.Counter(sezione(open(f).read(), 'Requisiti del titolare') for f in TUTTI)
FREQ_OB = collections.Counter(x[:60] for f in TUTTI for x in elenco(sezione(open(f).read(), 'Dopo l’apertura')))

if __name__ == '__main__':
    n = 0
    for f in sorted(glob.glob(os.path.join(APRIRE, 'attivita', '*.md'))):
        if os.path.basename(f)[:-3] in ESCLUSE: continue
        slug, meta, corpo = pagina(f)
        scrivi('attivita', slug, meta, corpo)
        n += 1
    print(n, 'schede')
