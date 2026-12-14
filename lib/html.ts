// HTML delle pagine di contenuto. È HTML già pronto (server), così Google e le AI leggono tutto subito.
import { SITO_CONFIG } from '@/sito.config'
import { type Contenuto, correlati, dataIt, esc, foglie, jsonLd, ld, trova, tutti } from './contenuti'
import { CTA } from './cta'

const C = SITO_CONFIG

function tabellaDati(c: Contenuto) {
  if (!c.dati.length) return ''
  return `<section class="box-dati"><h2 class="box-titolo">In breve${c.luogo ? `: ${esc(c.luogo)}` : ''}</h2><dl>${c.dati
    .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)
    .join('')}</dl></section>`
}

// Colonna a lato: dati in breve e richiesta di preventivo, sempre a portata di mano.
function laterale(c: Contenuto) {
  return `<aside class="laterale">
  ${tabellaDati(c)}
  <div class="box-cta"><p>${esc(C.testoModulo)}</p><a class="btn btn-bianco" href="#preventivo">Trova un professionista</a></div>
</aside>`
}

function faq(c: Contenuto) {
  if (!c.faq.length) return ''
  return `<section class="faq" aria-label="Domande frequenti"><h2 id="domande-frequenti">Domande frequenti</h2>${c.faq
    .map((f) => `<details><summary>${esc(f.d)}</summary><p>${esc(f.r)}</p></details>`)
    .join('')}</section>`
}

function fonti(c: Contenuto) {
  if (!c.fonti.length) return ''
  return `<section class="fonti"><h2 id="fonti">Fonti</h2><ol>${c.fonti
    .map((f) => `<li><a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.nome)}</a></li>`)
    .join('')}</ol></section>`
}

// Accorcia un testo senza spezzare le parole.
export function accorcia(s: string, n: number) {
  if (s.length <= n) return s
  const t = s.slice(0, n)
  return t.slice(0, t.lastIndexOf(' ')).replace(/[,;:.]$/, '') + '…'
}

export function card(c: Contenuto) {
  const etichetta = c.tipo === 'luogo' ? C.luoghi.nome : c.tipo === 'guida' ? 'Guida' : C.temi[c.tema]?.nome ?? ''
  return `<a class="post" href="${c.url}"><small>${esc(etichetta)}</small><h3>${esc(c.titolo)}</h3><p>${esc(accorcia(c.descrizione, 170))}</p></a>`
}

// Indice laterale di tutte le guide: la struttura ramificata del sito, sempre visibile.
function navGuide(c: Contenuto) {
  const ordine = ['come-vendere-un-attivita', 'come-valutare-un-attivita', 'documenti-per-vendere-un-attivita', 'preliminare-e-caparra', 'atto-di-cessione-dal-notaio', 'cessione-d-azienda', 'subingresso-e-licenze', 'imposte-sulla-cessione-d-azienda', 'plusvalenza-vendita-attivita', 'debiti-nella-cessione-d-azienda']
  const pos = (slug: string) => (ordine.includes(slug) ? ordine.indexOf(slug) : 99)
  const guide = [...tutti('guida')].sort((a, b) => pos(a.slug) - pos(b.slug))
  return `<nav class="nav-guide" aria-label="Tutte le guide"><p class="nav-guide-titolo">Le guide</p><ol>${guide
    .map((g) => `<li><a href="${g.url}"${g.url === c.url ? ' aria-current="page"' : ''}>${esc(g.titolo.split(/[:?]/)[0])}</a></li>`)
    .join('')}</ol></nav>`
}

// Indice laterale delle attività della stessa famiglia, poi il rimando alle altre.
export const CATEGORIE: Record<string, string> = {
  ristorazione: 'Ristorazione e alimentare',
  commercio: 'Commercio',
  benessere: 'Benessere e persona',
  servizi: 'Servizi e artigianato',
  turismo: 'Turismo, ospitalità e svago',
}
const nomeBreve = (c: Contenuto) => c.breve ?? (c.luogo ?? c.titolo).replace(/^(una|uno|un’|un)\s*/i, '').replace(/^./, (x) => x.toUpperCase())
function navAttivita(c: Contenuto) {
  const stesse = tutti('attivita').filter((a) => a.tema === c.tema)
  return `<nav class="nav-guide" aria-label="Attività simili"><p class="nav-guide-titolo">${esc(CATEGORIE[c.tema] ?? 'Attività')}</p><ol>${stesse
    .map((g) => `<li><a href="${g.url}"${g.url === c.url ? ' aria-current="page"' : ''}>${esc(nomeBreve(g))}</a></li>`)
    .join('')}</ol><a class="nav-guide-tutte" href="/attivita">Tutte le attività</a><p class="nav-guide-titolo" style="margin-top:18px">Le guide</p><ol>${[
    ['Come vendere un’attività', '/guide/come-vendere-un-attivita'],
    ['Valutazione', '/guide/come-valutare-un-attivita'],
    ['Subingresso e licenze', '/guide/subingresso-e-licenze'],
    ['Imposte sulla cessione', '/guide/imposte-sulla-cessione-d-azienda'],
  ]
    .map(([t, u]) => `<li><a href="${u}">${t}</a></li>`)
    .join('')}</ol></nav>`
}

function navPratiche(c: Contenuto) {
  return `<nav class="nav-guide" aria-label="Pratiche tecniche"><p class="nav-guide-titolo">Pratiche tecniche</p><ol>${tutti('pratica')
    .map((g) => `<li><a href="${g.url}"${g.url === c.url ? ' aria-current="page"' : ''}>${esc(g.breve ?? g.titolo)}</a></li>`)
    .join('')}</ol><a class="nav-guide-tutte" href="/contatti">Chiedi una valutazione</a></nav>`
}

// Articolo, guida o pagina luogo. Il modulo di contatto lo aggiunge la pagina React subito dopo.
// Nella pagina di una pratica: le attività che la citano tra le pratiche collegate.
function attivitaCollegate(c: Contenuto) {
  const a = tutti('attivita').filter((x) => x.html.includes(`href="${c.url}"`))
  if (!a.length) return ''
  return `<section class="pratica-attivita"><h2>Le attività che di solito ne hanno bisogno</h2><div class="attivita-chip">${a
    .map((x) => `<a href="${x.url}">${esc(x.breve ?? x.titolo)}</a>`)
    .join('')}</div></section>`
}

// Nelle pagine città: tutte le attività, per categoria.
function attivitaInCitta(c: Contenuto) {
  const tutte = tutti('attivita')
  if (!tutte.length) return ''
  const qui = new Map(tutti('foglia').filter((f) => f.citta?.includes(c.slug)).map((f) => [f.madre, f.url]))
  const gruppi = Object.entries(CATEGORIE).map(([id, nome]) => ({ nome, voci: tutte.filter((a) => a.tema === id) })).filter((g) => g.voci.length)
  return `<section class="w blocco-citta"><h2>Che attività vuoi vendere a ${esc(c.luogo ?? '')}?</h2><p>Per ogni attività: come passa al compratore, requisiti, verifiche e documenti. Dove c’è, il link porta alla pagina dedicata a ${esc(c.luogo ?? '')}.</p>${gruppi
    .map((g) => `<h3 class="blocco-cat">${esc(g.nome)}</h3><div class="attivita-chip">${g.voci.map((a) => `<a href="${qui.get(a.slug) ?? a.url}">${esc(a.breve ?? a.titolo)}</a>`).join('')}</div>`)
    .join('')}</section>`
}

// Sotto ogni attività: le città, perché portale SUAP e regole locali cambiano da Comune a Comune.
function bloccoCitta(c: Contenuto) {
  const citta = tutti('luogo')
  if (!citta.length) return ''
  return `<section class="w blocco-citta"><h2>Aprire ${esc(c.luogo ?? '')} nella tua città</h2><p>Le leggi sono nazionali, ma portale del SUAP, diritti di istruttoria, zone tutelate e regolamenti su insegne e tavolini cambiano da Comune a Comune. Guarda le regole della tua città:</p><div class="attivita-chip">${citta
    .map((l) => `<a href="${l.url}">${esc(l.luogo ?? l.titolo)}</a>`)
    .join('')}</div></section>`
}


// Albero: madre, sorelle e figlie. Le foglie di un'attività sono domande (costi, requisiti, tempi) o regioni.
const DOMANDE = ['costi', 'requisiti', 'tempi']
const etichettaFoglia = (f: Contenuto) => f.breve ?? f.titolo
function figlieAttivita(c: Contenuto) {
  const f = foglie(c.slug)
  if (!f.length) return ''
  const dom = f.filter((x) => DOMANDE.includes(x.slug))
  const reg = f.filter((x) => x.regione).sort((a, b) => etichettaFoglia(a).localeCompare(etichettaFoglia(b), 'it'))
  const cit = f.filter((x) => x.citta?.length).sort((a, b) => etichettaFoglia(a).localeCompare(etichettaFoglia(b), 'it'))
  const parte = (titolo: string, v: Contenuto[]) =>
    v.length ? `<h3 class="blocco-cat">${titolo}</h3><div class="attivita-chip">${v.map((x) => `<a href="${x.url}">${esc(etichettaFoglia(x))}</a>`).join('')}</div>` : ''
  return `<section class="w blocco-citta"><h2>Approfondisci: ${esc(nomeBreve(c).toLowerCase())}</h2>${parte('Le domande più frequenti', dom)}${parte('Le regole regione per regione', reg)}${parte('Città per città', cit)}</section>`
}
function navFoglia(c: Contenuto) {
  const m = c.madre ? trova('attivita', c.madre) : undefined
  const sorelle = c.madre ? foglie(c.madre) : []
  const dom = sorelle.filter((x) => DOMANDE.includes(x.slug))
  const reg = sorelle.filter((x) => x.regione).sort((a, b) => etichettaFoglia(a).localeCompare(etichettaFoglia(b), 'it'))
  const cit = sorelle.filter((x) => x.citta?.length).sort((a, b) => etichettaFoglia(a).localeCompare(etichettaFoglia(b), 'it'))
  const lista = (v: Contenuto[]) => `<ol>${v.map((g) => `<li><a href="${g.url}"${g.url === c.url ? ' aria-current="page"' : ''}>${esc(etichettaFoglia(g))}</a></li>`).join('')}</ol>`
  return `<nav class="nav-guide" aria-label="Pagine collegate">${m ? `<p class="nav-guide-titolo"><a href="${m.url}">${esc(nomeBreve(m))}</a></p>` : ''}${dom.length ? lista(dom) : ''}${reg.length ? `<p class="nav-guide-titolo" style="margin-top:18px">Regione per regione</p>${lista(reg)}` : ''}${cit.length ? `<p class="nav-guide-titolo" style="margin-top:18px">Città per città</p>${lista(cit)}` : ''}<a class="nav-guide-tutte" href="/attivita">Tutte le attività</a></nav>`
}
function navRegioni(c: Contenuto) {
  return `<nav class="nav-guide" aria-label="Regioni"><p class="nav-guide-titolo">Regioni</p><ol>${tutti('regione')
    .map((g) => `<li><a href="${g.url}"${g.url === c.url ? ' aria-current="page"' : ''}>${esc(g.luogo ?? g.titolo)}</a></li>`)
    .join('')}</ol></nav>`
}
function bloccoRegione(c: Contenuto) {
  const citta = (c.citta ?? []).map((s) => trova('luogo', s)).filter(Boolean) as Contenuto[]
  const att = tutti('foglia').filter((f) => f.regione === c.slug)
  return `<section class="w blocco-citta">${citta.length ? `<h2>Le città ${esc(c.breve ?? '')}</h2><div class="attivita-chip">${citta.map((l) => `<a href="${l.url}">${esc(l.luogo ?? l.titolo)}</a>`).join('')}</div>` : ''}${att.length ? `<h3 class="blocco-cat">Attività con regole regionali</h3><div class="attivita-chip">${att.map((f) => `<a href="${f.url}">${esc(f.titolo)}</a>`).join('')}</div>` : ''}<p>Per tutte le altre attività valgono le regole nazionali: le trovi in <a href="/attivita">che attività vuoi aprire</a>.</p></section>`
}
function regioneDiCitta(c: Contenuto) {
  const r = tutti('regione').find((x) => x.citta?.includes(c.slug))
  return r ? `<p class="sub">Le regole regionali valide anche qui: <a href="${r.url}">${esc(r.titolo)}</a>.</p>` : ''
}

// Invito a metà testo: su telefono la colonna laterale scende in fondo, così il contatto arriva prima.
// Il testo si può adattare pagina per pagina in lib/cta.ts.
function conCta(c: Contenuto) {
  const h = c.html
  const primo = h.indexOf('<h2')
  const secondo = primo < 0 ? -1 : h.indexOf('<h2', primo + 3)
  if (secondo < 0) return h
  const box = `<div class="box-cta cta-dentro"><p>${esc(CTA[c.url] ?? C.testoModulo)}</p><a class="btn btn-bianco" href="#preventivo">Trova un professionista</a></div>`
  return h.slice(0, secondo) + box + h.slice(secondo)
}

export function paginaContenuto(c: Contenuto) {
  const rel = c.tipo === 'luogo' || c.tipo === 'regione' || c.tipo === 'foglia' ? [] : correlati(c)
  const toc =
    c.indice.length > 4
      ? `<nav class="toc" aria-label="Indice"><h2 class="box-titolo">In questa pagina</h2><ol>${c.indice.map((i) => `<li><a href="#${i.id}">${esc(i.testo)}</a></li>`).join('')}</ol></nav>`
      : ''
  const sezione =
    c.tipo === 'attivita'
      ? `<a href="/attivita">Attività</a>`
      : c.tipo === 'pratica'
      ? `<a href="/pratiche">Pratiche tecniche</a>`
      : c.tipo === 'luogo'
      ? `<a href="/${C.luoghi.base}">${esc(C.luoghi.titoloElenco)}</a>`
      : c.tipo === 'regione'
      ? `<a href="/regioni">Regioni</a>`
      : c.tipo === 'foglia'
      ? `<a href="/attivita">Attività</a>${c.madre && trova('attivita', c.madre) ? `<span>/</span><a href="${trova('attivita', c.madre)!.url}">${esc(nomeBreve(trova('attivita', c.madre)!))}</a>` : ''}`
      : `<a href="${c.tipo === 'guida' ? '/guide' : '/blog'}">${c.tipo === 'guida' ? 'Guide' : esc(C.temi[c.tema]?.nome ?? 'Approfondimenti')}</a>`
  const eyb = `<nav class="percorso" aria-label="Percorso"><a href="/">Home</a><span>/</span>${sezione}</nav>`
  return `${ld(jsonLd(c))}
<div class="testa-pagina"><div class="w"><div class="testa-pagina-pannello">
  ${eyb}
  <h1>${esc(c.titolo)}</h1>
  <p class="meta">${esc(c.autore)}, aggiornato il <time datetime="${c.aggiornato}">${dataIt(c.aggiornato)}</time></p>
</div></div></div>
<div class="w pagina${['guida', 'attivita', 'pratica', 'regione', 'foglia'].includes(c.tipo) ? ' pagina-guida' : ''}">
  ${c.tipo === 'guida' ? navGuide(c) : c.tipo === 'attivita' ? navAttivita(c) : c.tipo === 'pratica' ? navPratiche(c) : c.tipo === 'regione' ? navRegioni(c) : c.tipo === 'foglia' ? navFoglia(c) : ''}
  <article class="art">
    ${toc}
    <div class="corpo">${conCta(c)}</div>
    ${c.tipo === 'pratica' ? attivitaCollegate(c) : ''}
    ${faq(c)}
    ${fonti(c)}
  </article>
  ${laterale(c)}
</div>
${c.tipo === 'attivita' ? figlieAttivita(c) : ''}
${c.tipo === 'regione' ? bloccoRegione(c) : ''}
${c.tipo === 'luogo' ? `<div class="w">${regioneDiCitta(c)}</div>` + attivitaInCitta(c) : ''}
${rel.length ? `<section class="w leggi-anche"><h2>Leggi anche</h2><div class="lista">${rel.map(card).join('')}</div></section>` : ''}`
}

// Pagina servizio o chi siamo (content/pagine): testo pieno, senza firma né data.
export function paginaServizio(c: Contenuto) {
  return `${ld(jsonLd({ ...c, tipo: 'luogo', luogo: undefined }))}
<div class="testa-pagina"><div class="w"><div class="testa-pagina-pannello">
  <h1>${esc(c.titolo)}</h1>
  <p class="lead">${esc(c.descrizione)}</p>
</div></div></div>
<div class="w pagina">
  <article class="art">
    <div class="corpo">${c.html}</div>
    ${faq(c)}
    ${fonti(c)}
  </article>
  ${laterale(c)}
</div>`
}

export function paginaElenco(opts: { eyb: string; titolo: string; sotto: string; voci: Contenuto[]; filtri?: { href: string; nome: string; on: boolean }[]; percorso?: { href?: string; nome: string }[] }) {
  const filtri = opts.filtri?.length
    ? `<nav class="temi" aria-label="Temi">${opts.filtri.map((f) => `<a href="${f.href}" class="${f.on ? 'on' : ''}">${esc(f.nome)}</a>`).join('')}</nav>`
    : ''
  const percorso = `<nav class="percorso" aria-label="Percorso"><a href="/">Home</a>${(opts.percorso ?? [{ nome: opts.titolo }])
    .map((p) => `<span>/</span>${p.href ? `<a href="${p.href}">${esc(p.nome)}</a>` : `<span>${esc(p.nome)}</span>`}`)
    .join('')}</nav>`
  return `<div class="testa-pagina"><div class="w"><div class="testa-pagina-pannello">
  ${percorso}
  <h1>${esc(opts.titolo)}</h1>
  <p class="lead">${esc(opts.sotto)}</p>
</div></div></div>
<section class="w elenco-sezione">
  ${filtri}
  ${opts.voci.length ? `<h2 class="solo-lettori">${esc(opts.titolo)}: elenco</h2><div class="lista">${opts.voci.map(card).join('')}</div>` : '<p class="sub">I primi contenuti sono in arrivo.</p>'}
</section>`
}

export function filtriBlog(attivo: string) {
  const articoli = tutti('articolo').length > 0
  const f = [
    ...(articoli ? [{ href: '/blog', nome: 'Tutti', on: attivo === 'tutti' }] : []),
    ...Object.entries(C.temi)
      .filter(([k]) => tutti('articolo').some((a) => a.tema === k))
      .map(([k, t]) => ({ href: `/blog/tema/${k}`, nome: t.nome, on: attivo === k })),
    ...(tutti('guida').length ? [{ href: '/guide', nome: 'Guide', on: attivo === 'guide' }] : []),
  ]
  return f.length > 1 ? f : []
}
