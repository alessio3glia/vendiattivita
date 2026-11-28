// Avvisa Bing (e gli altri motori IndexNow) delle pagine nuove o cambiate.
// Uso: node scripts/indexnow.mjs [url1 url2 ...]   senza argomenti invia tutte le pagine della sitemap.
// La chiave è il nome del file .txt in public/ (lo crea scripts/nuovo-sito.mjs).
import fs from 'node:fs'

const cfg = fs.readFileSync(new URL('../sito.config.ts', import.meta.url), 'utf8')
const host = cfg.match(/dominio:\s*'([^']+)'/)?.[1]
const key = fs.readdirSync(new URL('../public', import.meta.url)).find((f) => /^[a-f0-9]{32}\.txt$/.test(f))?.replace('.txt', '')
if (!host || !key) throw new Error('Manca il dominio in sito.config.ts o la chiave IndexNow in public/')
const SITO = `https://${host}`

let urls = process.argv.slice(2)
if (!urls.length) {
  const xml = await (await fetch(`${SITO}/sitemap.xml`)).text()
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
}
const r = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `${SITO}/${key}.txt`, urlList: urls }),
})
console.log(`IndexNow: ${r.status} ${r.statusText} per ${urls.length} indirizzi`)
