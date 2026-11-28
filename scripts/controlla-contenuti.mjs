// Controllo prima della pubblicazione: segnala segnaposto non compilati, fonti mancanti e date sbagliate.
// Uso: npm run controlla
import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const radice = path.join(process.cwd(), 'content')
let problemi = 0
const segnala = (f, msg) => {
  problemi++
  console.log(`✗ ${f}: ${msg}`)
}

for (const cartella of fs.readdirSync(radice)) {
  const dir = path.join(radice, cartella)
  if (!fs.statSync(dir).isDirectory()) continue
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.md') && !f.startsWith('_'))) {
    const rel = `${cartella}/${file}`
    const raw = fs.readFileSync(path.join(dir, file), 'utf8')
    const { data: m, content } = matter(raw)
    const segnaposto = [...raw.matchAll(/\[[A-ZÀ-Ü][A-ZÀ-Ü0-9 _/'’.,:-]{2,}\](?!\()/g)].map((x) => x[0])
    if (segnaposto.length) segnala(rel, `segnaposto da compilare: ${[...new Set(segnaposto)].join(', ')}`)
    if (!m.titolo) segnala(rel, 'manca il titolo')
    if (cartella !== 'pagine' && !m.pubblicato) segnala(rel, 'manca la data "pubblicato"')
    if (cartella !== 'pagine' && (!Array.isArray(m.fonti) || !m.fonti.length)) segnala(rel, 'nessuna fonte: le AI citano chi cita')
    const parole = content.split(/\s+/).filter(Boolean).length
    if (cartella === 'articoli' && parole < 600) segnala(rel, `testo corto (${parole} parole)`)
  }
}
const cfg = fs.readFileSync(path.join(process.cwd(), 'sito.config.ts'), 'utf8')
const segnapostoCfg = [...cfg.matchAll(/'\[[A-Z .]+\]'/g)].map((x) => x[0])
if (segnapostoCfg.length) segnala('sito.config.ts', `dati da compilare: ${segnapostoCfg.join(', ')}`)

console.log(problemi ? `\n${problemi} cose da sistemare prima di andare online.` : 'Tutto a posto.')
process.exitCode = problemi ? 1 : 0
