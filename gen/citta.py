# Pagine città (/citta/<città>) e foglie attività × città (/attivita/vendere-<x>/<città>), sullo schema di aprireattivita.com.
# Dati locali presi dalle pagine città di Aprire Attività (SUAP, Camera di Commercio, uffici, note sul SUAP) e dalle
# foglie regionali per attività; nessun fatto nuovo.
# Uso: python3 gen/citta.py
import glob, os, re, yaml, hashlib
from comune import scrivi, fonti, APRIRE

ATTIVITA = ['bar', 'ristorante', 'pizzeria-al-taglio-o-da-asporto', 'gelateria-o-pasticceria', 'negozio-di-alimentari', 'negozio-di-abbigliamento',
            'salone-da-parrucchiere', 'barbiere', 'centro-estetico', 'nail-bar', 'palestra', 'bed-and-breakfast', 'affittacamere-o-casa-vacanze',
            'agenzia-immobiliare', 'tabaccheria', 'edicola', 'taxi', 'albergo', 'lavanderia', 'panificio']

def leggi(p):
    s = open(p).read()
    _, fm, corpo = re.split(r'^---\s*$', s, maxsplit=2, flags=re.M)
    return yaml.safe_load(fm), corpo

def sezione(corpo, titolo):
    m = re.search(r'^## ' + re.escape(titolo) + r'[^\n]*\n(.*?)(?=^## |^<!--|\Z)', corpo, re.S | re.M)
    return re.sub(r'\[([^\]]+)\]\([^)]+\)', r'\1', m.group(1).strip()) if m else ''

def art(n):
    if n == 'L’Aquila': return 'all’Aquila'
    if n == 'La Spezia': return 'alla Spezia'
    return ('ad ' if n[0] in 'AEIOU' else 'a ') + n

def di(n):
    if n == 'L’Aquila': return 'dell’Aquila'
    if n == 'La Spezia': return 'della Spezia'
    return 'di ' + n

def slug(s):
    s = s.lower().replace('’', '-').replace("'", '-')
    for a, b in (('à', 'a'), ('è', 'e'), ('é', 'e'), ('ì', 'i'), ('ò', 'o'), ('ù', 'u')):
        s = s.replace(a, b)
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')

def fonte_madre(ms):
    for p in glob.glob(os.path.join(APRIRE, 'attivita', '*-' + ms + '.md')):
        if re.match(r'aprire-(un|una|uno)-' + re.escape(ms) + r'\.md$', os.path.basename(p)):
            return p

QUI = os.path.dirname(os.path.abspath(__file__))
MIE = os.path.join(QUI, '..', 'content', 'attivita')

def citta_dati(cs):
    cm, cc = leggi(os.path.join(APRIRE, 'luoghi', cs + '.md'))
    citta = cm['luogo']
    reg = re.search(r'\((.+)\)', cm['dati']['Comune']).group(1)
    return dict(slug=cs, nome=citta, A=art(citta), D=di(citta), regione=reg, rs=slug(reg),
                suap=cm['dati']['Sportello unico'], camera=cm['dati']['Iscrizione dell’impresa'].replace(', con la Comunicazione Unica', ''),
                note=sezione(cc, f'Cosa sapere sul SUAP {di(citta)}'), uffici=sezione(cc, f'Gli uffici di riferimento {art(citta)}').split('\n\n')[0],
                locali=sezione(cc, 'Le regole locali da verificare'), fonti=cm.get('fonti', [])[:2])

def foglia(c, ms):
    pa = fonte_madre(ms)
    am, ac = leggi(pa)
    mia = [p for p in glob.glob(os.path.join(MIE, 'vendere-*-' + ms + '.md')) if re.match(r'vendere-(un|una|uno)-' + re.escape(ms) + r'\.md$', os.path.basename(p))][0]
    mm, mc = leggi(mia)
    madre = mm['slug']
    luogo, breve = mm['luogo'], mm['breve']
    il = mm['luogo'].replace('un’', 'l’').replace('una ', 'la ').replace('uno ', 'lo ').replace('un ', 'il ')
    if il.startswith('il ') and il[3] in 'aeiou': il = 'l’' + il[3:]
    A, D, N = c['A'], c['D'], c['nome']
    sale = [0]
    def v(*x):
        sale[0] += 1
        return x[int(hashlib.md5(f'{madre}{c["slug"]}{sale[0]}'.encode()).hexdigest(), 16) % len(x)]
    camera = c['camera']
    suap = c['suap']
    passaggio = mm['dati'].get('Passaggio del titolo', '')
    rp = os.path.join(APRIRE, 'foglie', f'{os.path.basename(pa)[:-3]}--{c["rs"]}.md')
    rf = leggi(rp)[0] if os.path.exists(rp) else None

    if ms == 'taxi':
        come = f'La licenza taxi {D} è del Comune: il trasferimento a una persona da te indicata lo autorizza il Comune {D}, secondo il suo regolamento, nei casi dell’art. 9 della legge 21/1992 (titolare da cinque anni, sessant’anni compiuti o inabilità). Chi subentra deve essere iscritto al ruolo dei conducenti presso la {camera}.'
    elif ms == 'tabaccheria':
        come = f'La rivendita passa solo con l’autorizzazione dell’Ufficio dei Monopoli competente per {N}; per le altre merci del negozio chi compra presenta il subingresso al {suap}. L’atto di cessione si firma sotto la condizione che l’ADM autorizzi il trasferimento.'
    else:
        come = v(f'Firmato l’atto, chi compra presenta il **subingresso** al {suap}, con firma digitale e PEC, dichiarando i propri requisiti.',
                 f'Il titolo dell’attività resta {A}: cambia solo il titolare, con la comunicazione di **subingresso** al {suap}.',
                 f'Per continuare l’attività a suo nome, il compratore comunica il **subingresso** al {suap}: non serve una nuova apertura.')
    deposito = v(f'Il notaio deposita l’atto di cessione al Registro delle imprese della **{camera}** entro 30 giorni.',
                 f'Entro 30 giorni dalla firma l’atto va al Registro delle imprese: per un’impresa {D} è quello della **{camera}**.',
                 f'Deposito dell’atto: Registro delle imprese della **{camera}**, entro 30 giorni, a cura del notaio.')
    corpo = [f'# Vendere {luogo} {A}',
             f'**Per vendere {luogo} {A} si firma la cessione d’azienda dal notaio; {passaggio[0].lower() + passaggio[1:] if passaggio else "chi compra subentra nel titolo"}. Gli uffici sono quelli {D}: {suap.split(",")[0]} e {camera}.**',
             f'Questa pagina unisce la [scheda su come vendere {luogo}](/attivita/{madre}) e le [informazioni per vendere un’attività {A}](/citta/{c["slug"]}).',
             f'## Come passa {il} al compratore {A}', come + ' ' + deposito]
    if c['note']:
        corpo += [v(f'## Il SUAP {D}', f'## Lo sportello unico {D}', f'## Le pratiche al Comune {D}'), c['note']]
    req = mm['dati'].get('Chi compra deve avere')
    if req:
        corpo += [f'## Chi può comprare {luogo} {A}', f'Requisiti richiesti a chi subentra: {req}. In alternativa può nominare un preposto che li possieda, e li dichiara nel subingresso al SUAP {D}.']
    if rf:
        corpo += [f'## Le regole in {c["regione"]}', f'Per {breve.lower()} la Regione {c["regione"]} ha regole proprie, che il compratore dovrà rispettare:',
                  '\n'.join(f'- **{k}**: {val}' for k, val in rf['dati'].items() if k not in ('Regione',))]
    regole = sezione(mc, 'Cosa controllerà chi compra') or sezione(mc, 'Le verifiche su') or sezione(mc, 'Le domande che ti farà il compratore')
    if regole:
        corpo += [v(f'## Cosa verificherà chi compra {A}', f'## Le verifiche su {il}', '## I controlli prima della firma'), regole]
    docs = sezione(mc, 'I documenti specifici da preparare') or sezione(mc, 'Documenti per vendere') or sezione(mc, 'Cosa mettere nel fascicolo')
    if docs:
        corpo += [v('## Documenti da preparare', f'## Il fascicolo per vendere {il}', '## Cosa chiederà il compratore'), docs.split('\n\n')[0]]
    if c['uffici']:
        corpo += [f'## Gli uffici {A}', c['uffici']]
    corpo += [v('## Tasse', '## Imposte della cessione', '## Fisco'),
              v('Niente IVA; imposta di registro del 3% su avviamento e beni mobili. Dettagli in [imposte sulla cessione](/guide/imposte-sulla-cessione-d-azienda).',
                'L’imposta di registro è la stessa in tutta Italia: [aliquote e base imponibile](/guide/imposte-sulla-cessione-d-azienda).',
                'Le imposte non cambiano da città a città: vedi [imposte sulla cessione](/guide/imposte-sulla-cessione-d-azienda) e [plusvalenza](/guide/plusvalenza-vendita-attivita).'),
              f'## Vendi {luogo} {A}?', v(f'Raccontaci la tua attività con il modulo qui sotto: la prima valutazione è gratuita e riservata.', 'Ti diamo una prima valutazione gratuita: compila il modulo.', f'Scrivici con il modulo: valutiamo {il} senza impegno.')]
    dati = {'Attività': breve, 'Città': f'{N} ({c["regione"]})', 'Passaggio del titolo': passaggio, 'Sportello unico': suap, 'Deposito dell’atto': f'Registro delle imprese, {camera}'}
    if req: dati['Chi compra deve avere'] = req
    faq = [{'d': f'Dove si presenta il subingresso per {luogo} {A}?', 'r': f'Al {suap}. Servono firma digitale e PEC.' if ms != 'taxi' else f'Il trasferimento della licenza lo autorizza il Comune {D}, secondo il regolamento comunale del servizio taxi.'},
           {'d': f'Dove viene depositato l’atto di vendita {D}?', 'r': f'Al Registro delle imprese della {camera}, entro 30 giorni, a cura del notaio.'}]
    if rf:
        faq += [{'d': f['d'], 'r': f['r']} for f in rf.get('faq', [])[:1]]
    fnt = fonti('cc2556', 'dlgs222') + c['fonti'] + ((rf.get('fonti') or [])[:1] if rf else [])
    meta = dict(titolo=f'Vendere {luogo} {A}: subingresso, notaio e uffici', descrizione=f'Come vendere {luogo} {A}: atto dal notaio depositato alla {camera.split(" (")[0]}, subingresso al {suap.split(",")[0]}, requisiti di chi compra' + (f' e regole in {c["regione"]}' if rf else '') + '.',
                madre=madre, citta=[c['slug']], luogo=N, breve=N, tema=mm['tema'], dati=dati, faq=faq, fonti=fnt)
    scrivi('foglie', f'{madre}--{c["slug"]}', meta, '\n\n'.join(corpo))

def hub(c, schede):
    A, D, N = c['A'], c['D'], c['nome']
    corpo = [f'# Vendere un’attività {A}',
             f'**Per vendere un’attività {A} si cede l’azienda dal notaio, che deposita l’atto al Registro delle imprese della {c["camera"]} entro 30 giorni; poi chi compra presenta il subingresso al {c["suap"]}.**',
             f'## Gli sportelli {D}', f'- **Registro delle imprese**: {c["camera"]}\n- **Sportello unico per le attività produttive**: {c["suap"]}\n- **Regione**: {c["regione"]}']
    if c['note']: corpo += [f'## Cosa sapere sul SUAP {D}', c['note']]
    if c['uffici']: corpo += [f'## Gli uffici {A}', c['uffici']]
    corpo += [f'## Vendere {A}, tipo per tipo', '\n'.join(f'- [{nome}](/attivita/{m}/{c["slug"]})' for m, nome in schede),
              '## Il percorso', 'Valutazione, documenti, preliminare, atto dal notaio e subingresso: [come vendere un’attività](/guide/come-vendere-un-attivita).']
    meta = dict(titolo=f'Vendere un’attività {A}: notaio, Camera di Commercio e SUAP', descrizione=f'Come vendere un’attività {A}: deposito dell’atto alla {c["camera"].split(" (")[0]}, subingresso al {c["suap"].split(",")[0]} e le schede per bar, ristoranti, negozi e altre attività.',
                luogo=N, dati={'Comune': f'{N} ({c["regione"]})', 'Registro delle imprese': c['camera'], 'Sportello unico': c['suap']},
                faq=[{'d': f'Dove si deposita la vendita di un’attività {A}?', 'r': f'Al Registro delle imprese della {c["camera"]}, a cura del notaio, entro 30 giorni.'},
                     {'d': f'A chi si presenta il subingresso {A}?', 'r': f'Al {c["suap"]}.'}],
                fonti=fonti('cc2556') + c['fonti'])
    scrivi('luoghi', c['slug'], meta, '\n\n'.join(corpo))

if __name__ == '__main__':
    tutte = sorted(os.path.basename(p)[:-3] for p in glob.glob(os.path.join(APRIRE, 'luoghi', '*.md')))
    n = 0
    for cs in tutte:
        c = citta_dati(cs)
        schede = []
        for ms in ATTIVITA:
            foglia(c, ms); n += 1
            mia = [p for p in glob.glob(os.path.join(MIE, 'vendere-*-' + ms + '.md')) if re.match(r'vendere-(un|una|uno)-' + re.escape(ms) + r'\.md$', os.path.basename(p))][0]
            mm = leggi(mia)[0]
            schede.append((mm['slug'], mm['breve']))
        hub(c, schede)
    print(len(tutte), 'città,', n, 'foglie')
