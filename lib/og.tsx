// Immagine di condivisione (Open Graph): quella che compare quando un link del sito
// viene incollato su WhatsApp, LinkedIn, Facebook, X. Una per pagina, con il suo titolo.
import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { SITO_CONFIG as C } from '@/sito.config'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = `${C.nome}: come vendere un’attività in Italia`

const font = (f: string) => readFile(join(process.cwd(), 'assets', f))

export async function og(titolo: string, sopra?: string) {
  const [medio, grassetto] = await Promise.all([font('ibm-plex-sans-latin-500-normal.woff'), font('ibm-plex-sans-latin-700-normal.woff')])
  const corpo = titolo.length > 90 ? 54 : titolo.length > 55 ? 64 : 76
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          color: '#1b1f1c',
          fontFamily: 'Plex',
          backgroundColor: '#f4f3ef',
          backgroundImage: 'linear-gradient(rgba(27,31,28,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(27,31,28,.045) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          borderBottom: '14px solid #6b3e8e',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ width: 60, height: 60, borderRadius: 14, background: '#6b3e8e', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: -0.5 }}>{C.nome}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          {sopra && <div style={{ fontSize: 28, fontWeight: 500, color: '#6b3e8e' }}>{sopra}</div>}
          <div style={{ fontSize: corpo, fontWeight: 700, lineHeight: 1.06, letterSpacing: -1.5, maxWidth: 1020 }}>{titolo}</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 26, fontWeight: 500, color: '#4f554f' }}>
          <span>{C.dominio.replace(/^www\./, '')}</span>
          <span>Con le norme e le fonti ufficiali</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Plex', data: medio, weight: 500, style: 'normal' },
        { name: 'Plex', data: grassetto, weight: 700, style: 'normal' },
      ],
    },
  )
}
