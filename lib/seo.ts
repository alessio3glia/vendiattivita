// Titoli e descrizioni per i risultati di ricerca.
// Google mostra circa 60 caratteri di titolo e 155-160 di descrizione: oltre, taglia a caso.
import type { Metadata } from 'next'
import { SITO_CONFIG as C } from '@/sito.config'

const SUFFISSO = ` – ${C.nome}`

// Il nome del sito va in coda solo se ci sta; altrimenti resta il titolo della pagina, intero.
export const titolo = (t: string): Metadata['title'] => (t.length + SUFFISSO.length <= 62 ? t : { absolute: t })

// Descrizione entro 158 caratteri: si chiude a fine frase se possibile, altrimenti a fine parola.
export function descrizione(d: string, max = 158) {
  const s = d.replace(/\s+/g, ' ').trim()
  if (s.length <= max) return s
  const t = s.slice(0, max)
  const fine = Math.max(t.lastIndexOf('. '), t.lastIndexOf('? '), t.lastIndexOf('! '))
  if (fine > 90) return t.slice(0, fine + 1)
  return t.slice(0, t.lastIndexOf(' ')).replace(/[\s,;:–-]+$/, '') + '…'
}
