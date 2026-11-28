# Foglie attività × regione (/attivita/vendere-<x>/<regione>): le regole regionali che il compratore dovrà rispettare,
# prese dalle foglie regionali verificate di aprireattivita.com. Uso: python3 gen/regioni.py
import glob, os, re, yaml, hashlib
from comune import scrivi, fonti, APRIRE

QUI = os.path.dirname(os.path.abspath(__file__))
MIE = os.path.join(QUI, '..', 'content', 'attivita')
REGIONI = {'abruzzo': 'Abruzzo', 'basilicata': 'Basilicata', 'calabria': 'Calabria', 'campania': 'Campania', 'emilia-romagna': 'Emilia-Romagna', 'friuli-venezia-giulia': 'Friuli-Venezia Giulia',
           'lazio': 'Lazio', 'liguria': 'Liguria', 'lombardia': 'Lombardia', 'marche': 'Marche', 'molise': 'Molise', 'piemonte': 'Piemonte', 'puglia': 'Puglia', 'sardegna': 'Sardegna',
           'sicilia': 'Sicilia', 'toscana': 'Toscana', 'trentino-alto-adige': 'Trentino-Alto Adige', 'umbria': 'Umbria', 'valle-d-aosta': 'Valle d’Aosta', 'veneto': 'Veneto'}

def leggi(p):
    s = open(p).read()
    _, fm, corpo = re.split(r'^---\s*$', s, maxsplit=2, flags=re.M)
    return yaml.safe_load(fm), corpo

def piano(s):
    return re.sub(r'\[([^\]]+)\]\([^)]+\)', r'\1', s)

def sezioni(corpo):
    return [(t.strip(), piano(b.strip())) for t, b in re.findall(r'^## ([^\n]+)\n\n(.*?)(?=^## |\Z)', corpo, re.S | re.M)]

def main():
    n = 0
    for f in sorted(glob.glob(os.path.join(APRIRE, 'foglie', '*--*.md'))):
        base, rs = os.path.basename(f)[:-3].split('--')
        if rs not in REGIONI: continue
        mia = os.path.join(MIE, base.replace('aprire-', 'vendere-', 1) + '.md')
        if not os.path.exists(mia): continue
        am, ac = leggi(f)
        mm, mc = leggi(mia)
        R = REGIONI[rs]
        prep = {'lazio': 'nel Lazio', 'marche': 'nelle Marche'}.get(rs, 'in ' + R)
        luogo, il = mm['luogo'], None
        il = luogo.replace('un’', 'l’').replace('una ', 'la ').replace('uno ', 'lo ').replace('un ', 'il ')
        if il.startswith('il ') and il[3] in 'aeiou': il = 'l’' + il[3:]
        sale = [0]
        def v(*x):
            sale[0] += 1
            return x[int(hashlib.md5(f'{base}{rs}{sale[0]}'.encode()).hexdigest(), 16) % len(x)]
        secs = sezioni(ac)
        regole = next((b for t, b in secs if t.lower().startswith('le regole')), '')
        dati = {k: str(x) for k, x in (am.get('dati') or {}).items() if k != 'Regione'}
        passaggio = mm['dati'].get('Passaggio del titolo', '')
        corpo = [f'# Vendere {luogo} {prep}',
                 f'**Vendere {luogo} {prep} significa passare a un nuovo titolare un’attività con regole regionali proprie, oltre a quelle nazionali. ' + (f'Per il titolo: {passaggio[0].lower() + passaggio[1:]}. ' if passaggio else '') + 'Ecco cosa prevede la Regione e cosa verificherà il compratore prima di firmare.**',
                 v(f'## Le regole regionali che passano al compratore', f'## Cosa prevede la Regione {R}', f'## Le norme {prep}')]
        if dati:
            corpo.append('\n'.join(f'- **{k}**: {x}' for k, x in dati.items()))
        if regole:
            corpo += [v('## Nel dettaglio', '## I punti da controllare', f'## Le regole di dettaglio {prep}'), regole]
        corpo += [v('## Cosa verificherà chi compra', '## Le verifiche prima della firma', '## Il controllo del compratore'),
                  v(f'Che {il} rispetti oggi le regole regionali: un’irregolarità passa al nuovo titolare con il subingresso, e abbassa il prezzo.',
                    f'Chi compra controlla che titoli, requisiti dei locali e classificazione siano in regola con la normativa {prep}: è il modo per non ereditare problemi.',
                    f'Il compratore chiede la documentazione che dimostra il rispetto delle regole regionali: se manca qualcosa, conviene sistemarlo prima di vendere.'),
                  v('## Il resto della vendita', '## Gli altri passaggi', '## Dalla trattativa al notaio'),
                  f'Contratto, imposte, debiti e passaggio del titolo valgono in tutta Italia: sono nella scheda [vendere {luogo}](/attivita/{mm["slug"]}). Le regole complete per chi apre sono su [Aprire Attività](https://www.aprireattivita.com/attivita/{base}/{rs}).',
                  v(f'## Vendi {luogo} {prep}?', '## Una valutazione gratuita', '## Quanto vale la tua attività?'),
                  v('Raccontaci l’attività con il modulo qui sotto: la prima valutazione è gratuita e riservata.', 'Compila il modulo: ti diamo una stima gratuita, tenendo conto delle regole della tua Regione.', 'Scrivici con il modulo: valutiamo senza impegno.')]
        faq = [{'d': f'Quali regole regionali deve rispettare chi compra {luogo} {prep}?', 'r': '; '.join(f'{k}: {x}' for k, x in list(dati.items())[:3]) + '.' if dati else 'Quelle indicate nella pagina, oltre alle regole nazionali.'}]
        fnt = fonti('cc2555', 'cc2556') + (am.get('fonti') or [])[:3]
        meta = dict(titolo=f'Vendere {luogo} {prep}: regole regionali e passaggio al compratore', descrizione=f'Come vendere {luogo} {prep}: le regole della Regione {R} che il compratore dovrà rispettare, le verifiche prima della firma e il passaggio del titolo.',
                    madre=mm['slug'], regione=rs, luogo=R, breve=R, tema=mm['tema'], dati={'Regione': R} | dati, faq=faq, fonti=fnt)
        scrivi('foglie', f'{mm["slug"]}--{rs}', meta, '\n\n'.join(corpo))
        n += 1
    print(n, 'foglie attività × regione')

if __name__ == '__main__':
    main()
