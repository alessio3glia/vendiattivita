// Controlla quanto si somigliano le pagine dello stesso tipo (es. servizio × città).
// Google lascia fuori dall'indice le pagine quasi uguali ("scansionata, ma non indicizzata"):
// su aprireattivita le foglie regione per regione si somigliano in media l'11-18%, sugli altri siti
// le pagine servizio × luogo arrivavano al 54-62%. Sopra il 40% la pagina va arricchita con dati
// suoi (norme, uffici, distanze, porti, prezzi locali, con fonte) o unita alla pagina madre.
// Uso: node scripts/somiglianza.mjs [cartella di content/] [soglia, default 0.3]   (con soglia 0 elenca tutte le famiglie)
import fs from 'node:fs'
import path from 'node:path'

const radice = new URL('../content/', import.meta.url).pathname
const arg = process.argv.slice(2)
const soglia = Number(arg.find((a) => /^[0-9.]+$/.test(a)) ?? 0.3)
const scelta = arg.find((a) => !/^[0-9.]+$/.test(a))
const cartelle = scelta ? [scelta] : fs.readdirSync(radice).filter((d) => fs.statSync(path.join(radice, d)).isDirectory())

const corpo = (f) => fs.readFileSync(f, 'utf8').split(/^---\s*$/m).slice(2).join('---')
const parole = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9]+/g) ?? []
const tegole = (t, k = 8) => { const w = parole(t); const s = new Set(); for (let i = 0; i + k <= w.length; i++) s.add(w.slice(i, i + k).join(' ')); return s }
const jaccard = (a, b) => { let n = 0; for (const x of a) if (b.has(x)) n++; return n / Math.max(1, a.size + b.size - n) }

// Famiglia = la stessa pagina ripetuta per luoghi diversi: "servizio--luogo", "sezione--luogo--servizio"
// oppure "servizio-<regione>". Le altre pagine (schede, guide) non si confrontano tra loro.
const REGIONI = ['abruzzo', 'basilicata', 'calabria', 'campania', 'emilia-romagna', 'friuli-venezia-giulia', 'lazio', 'liguria', 'lombardia', 'marche', 'molise', 'piemonte', 'puglia', 'sardegna', 'sicilia', 'toscana', 'trentino-alto-adige', 'umbria', 'valle-d-aosta', 'veneto']
const famiglia = (nome) => {
  const p = nome.split('--')
  if (p.length === 3) return p[0] + '/' + p[2]
  if (p.length === 2) return p[0]
  const r = REGIONI.find((x) => nome.endsWith('-' + x))
  return r ? nome.slice(0, -r.length - 1) : null
}
let problemi = 0
for (const d of cartelle) {
  const dir = path.join(radice, d)
  if (!fs.statSync(dir).isDirectory()) continue
  const file = fs.readdirSync(dir).filter((f) => f.endsWith('.md') && !f.startsWith('_'))
  const gruppi = {}
  for (const f of file) { const g = famiglia(f.replace(/\.md$/, '')); if (g) (gruppi[g] ??= []).push(f) }
  for (const [g, fs_] of Object.entries(gruppi)) {
    if (fs_.length < 3) continue
    const campione = fs_.slice(0, 20).map((f) => tegole(corpo(path.join(dir, f))))
    let tot = 0, n = 0
    for (let i = 0; i < campione.length; i++) for (let j = i + 1; j < campione.length; j++) { tot += jaccard(campione[i], campione[j]); n++ }
    const media = tot / n
    if (media >= soglia) { problemi++; console.log(`${d}/${g}: ${fs_.length} pagine, somiglianza media ${(media * 100).toFixed(0)}%${media > 0.3 ? ' (troppo simili)' : ''}`) }
  }
}
console.log(problemi ? `\n${problemi} famiglie di pagine sopra il ${Math.round(soglia * 100)}%: arricchiscile con dati propri o uniscile alla pagina madre.` : 'Nessuna famiglia di pagine troppo simile.')
