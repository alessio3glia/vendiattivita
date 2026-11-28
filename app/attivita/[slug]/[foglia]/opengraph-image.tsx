// Immagine di condivisione della foglia: titolo della pagina sul modello del sito (lib/og.tsx).
import { og } from '@/lib/og'
import { foglia } from '@/lib/contenuti'

export { alt, size, contentType } from '@/lib/og'

export default async function Image({ params }: { params: Promise<{ slug: string; foglia: string }> }) {
  const p = await params
  return og(foglia(p.slug, p.foglia)?.titolo ?? '', 'Vendere un’attività')
}
