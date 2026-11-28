# Strumenti comuni ai generatori di vendiattivita.com: scrittura dei file Markdown e fonti.
import os, yaml
QUI = os.path.dirname(os.path.abspath(__file__))
CONTENT = os.path.join(QUI, '..', 'content')
OGGI = '2026-11-28'
APRIRE = os.path.join(QUI, '..', '..', 'aprireattivita', 'content')

def scrivi(cartella, slug, meta, corpo):
    os.makedirs(os.path.join(CONTENT, cartella), exist_ok=True)
    meta = dict(meta)
    meta.setdefault('pubblicato', OGGI)
    meta.setdefault('aggiornato', OGGI)
    fm = yaml.safe_dump(meta, allow_unicode=True, sort_keys=False, width=1000)
    with open(os.path.join(CONTENT, cartella, slug + '.md'), 'w') as f:
        f.write('---\n' + fm + '---\n\n' + corpo.strip() + '\n')

NT = 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:'
CC = NT + 'stato:regio.decreto:1942-03-16;262'
F = {
    'cc768bis': ('Codice civile, artt. 768-bis e seguenti (patto di famiglia)', CC + '~art768bis'),
    'tus3': ('D.Lgs. 31 ottobre 1990, n. 346, art. 3, comma 4-ter (esenzione per i trasferimenti d’azienda ai discendenti)', NT + 'stato:decreto.legislativo:1990-10-31;346~art3'),
    'iva35': ('D.P.R. 26 ottobre 1972, n. 633, art. 35 (dichiarazione di cessazione attività)', NT + 'stato:decreto.del.presidente.della.repubblica:1972-10-26;633~art35'),
    'dl112': ('D.L. 25 giugno 2008, n. 112, art. 36, comma 1-bis (cessione di quote con firma digitale)', NT + 'stato:decreto.legge:2008-06-25;112~art36'),
    'cc1523': ('Codice civile, artt. 1523-1526 (vendita con riserva della proprietà)', NT + 'stato:regio.decreto:1942-03-16;262~art1523'),
    'l392art34': ('Legge 27 luglio 1978, n. 392, artt. 34 e 35 (indennità per la perdita dell’avviamento)', NT + 'stato:legge:1978-07-27;392~art34'),
    'cc2555': ('Codice civile, artt. 2555-2562 (azienda e trasferimento)', CC + '~art2555'),
    'cc2556': ('Codice civile, art. 2556 (forma e deposito del contratto)', CC + '~art2556'),
    'cc2557': ('Codice civile, art. 2557 (divieto di concorrenza)', CC + '~art2557'),
    'cc2558': ('Codice civile, art. 2558 (successione nei contratti)', CC + '~art2558'),
    'cc2559': ('Codice civile, art. 2559 (crediti dell’azienda)', CC + '~art2559'),
    'cc2560': ('Codice civile, art. 2560 (debiti dell’azienda)', CC + '~art2560'),
    'cc2562': ('Codice civile, art. 2562 (affitto dell’azienda)', CC + '~art2562'),
    'cc2112': ('Codice civile, art. 2112 (lavoratori nel trasferimento d’azienda)', CC + '~art2112'),
    'cc1385': ('Codice civile, art. 1385 (caparra confirmatoria)', CC + '~art1385'),
    'cc1351': ('Codice civile, art. 1351 (contratto preliminare)', CC + '~art1351'),
    'cc2470': ('Codice civile, art. 2470 (trasferimento delle quote di S.r.l.)', CC + '~art2470'),
    'l428': ('Legge 29 dicembre 1990, n. 428, art. 47 (informazione ai sindacati)', NT + 'stato:legge:1990-12-29;428~art47'),
    'l392': ('Legge 27 luglio 1978, n. 392, art. 36 (cessione del contratto di locazione con l’azienda)', NT + 'stato:legge:1978-07-27;392~art36'),
    'l392_34': ('Legge 27 luglio 1978, n. 392, art. 34 (indennità per la perdita dell’avviamento)', NT + 'stato:legge:1978-07-27;392~art34'),
    'dlgs472': ('D.Lgs. 18 dicembre 1997, n. 472, art. 14 (responsabilità del cessionario per i debiti fiscali)', NT + 'stato:decreto.legislativo:1997-12-18;472~art14'),
    'dpr131': ('D.P.R. 26 aprile 1986, n. 131 (imposta di registro), art. 23 e Tariffa', NT + 'presidente.repubblica:decreto:1986-04-26;131'),
    'dpr633': ('D.P.R. 26 ottobre 1972, n. 633, art. 2, comma 3 (cessioni di azienda fuori campo IVA)', NT + 'presidente.repubblica:decreto:1972-10-26;633~art2'),
    'tuir': ('D.P.R. 22 dicembre 1986, n. 917 (TUIR), artt. 17, 58 e 86', NT + 'presidente.repubblica:decreto:1986-12-22;917'),
    'dlgs222': ('D.Lgs. 25 novembre 2016, n. 222 (regimi amministrativi, subingresso)', NT + 'stato:decreto.legislativo:2016-11-25;222'),
    'dlgs59': ('D.Lgs. 26 marzo 2010, n. 59, art. 71 (requisiti morali e professionali)', NT + 'stato:decreto.legislativo:2010-03-26;59~art71'),
    'l21': ('Legge 15 gennaio 1992, n. 21, art. 9 (trasferimento delle licenze taxi e NCC)', NT + 'stato:legge:1992-01-15;21~art9'),
    'dm38': ('D.M. 21 febbraio 2013, n. 38 (rivendite di generi di monopolio)', 'https://www.fiscoetasse.com/index.php/files/3284/decreto-21022013-38.pdf'),
    'iug': ('impresainungiorno.gov.it, portale nazionale dei SUAP', 'https://www.impresainungiorno.gov.it'),
    'ade_registro': ('Fiscomania, cessione d’azienda e imposta di registro', 'https://fiscomania.com/cessione-dazienda-e-imposta-di-registro'),
    'ecnews_plus': ('EC News, plusvalenza da cessione d’azienda individuale', 'https://www.ecnews.it/fiscale/fisco-e-patrimonio/operazioni-straordinarie/plusvalenza-cessione-azienda-individuale/'),
    'bo_mediatori': ('Camera di Commercio di Bologna, guida agli agenti d’affari in mediazione', 'https://www.bo.camcom.it/sites/default/files/Albi-e-ruoli/Mediatori/Guide/GuidaMediatori-17mar2016-ER.pdf'),
    'l39': ('Legge 3 febbraio 1989, n. 39 (agenti d’affari in mediazione)', NT + 'stato:legge:1989-02-03;39'),
}
def fonti(*k):
    return [{'nome': F[x][0], 'url': F[x][1]} for x in k]
