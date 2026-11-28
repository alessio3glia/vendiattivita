// Immagine di condivisione di questa pagina: titolo della pagina sul modello del sito (lib/og.tsx).
import { og } from '@/lib/og'

export { alt, size, contentType } from '@/lib/og'

export default async function Image() {
  return og('Vendere un’attività senza perdere valore', 'Cessione, imposte e licenze, con le fonti ufficiali')
}
