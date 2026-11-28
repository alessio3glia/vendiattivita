// Immagine di condivisione di questa pagina: titolo della pagina sul modello del sito (lib/og.tsx).
import { og } from '@/lib/og'
import { trova } from '@/lib/contenuti'

export { alt, size, contentType } from '@/lib/og'

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const c = trova('guida', (await params).slug)
  return og(c?.titolo ?? '', 'Guida')
}
