// Immagine di condivisione di questa pagina: titolo della pagina sul modello del sito (lib/og.tsx).
import { og } from '@/lib/og'
import { trova } from '@/lib/contenuti'
import { SITO_CONFIG as C } from '@/sito.config'

export { alt, size, contentType } from '@/lib/og'

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return og(trova('luogo', (await params).slug)?.titolo ?? '', C.luoghi.nome)
}
