import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Bodoni_Moda, Instrument_Sans } from 'next/font/google'
import { SITO_CONFIG as C, URL_SITO } from '@/sito.config'
import './globals.css'
import Rivela from '@/components/Rivela'

// Caratteri scaricati al momento della build e serviti dal sito (nessuna richiesta a Google dal browser).
// Bodoni per i titoli, come le insegne e le targhe delle botteghe italiane; Instrument Sans per leggere.
const testo = Instrument_Sans({ subsets: ['latin'], display: 'swap', variable: '--f-testo' })
const titolo = Bodoni_Moda({ subsets: ['latin'], axes: ['opsz'], display: 'swap', variable: '--f-bodoni' })

export const metadata: Metadata = {
  metadataBase: new URL(URL_SITO),
  title: { default: 'Vendere un’attività: valutazione, cessione e licenze – Vendi Attività', template: `%s – ${C.nome}` },
  description: 'Come vendere un’attività: valutazione, cessione d’azienda dal notaio, imposte, debiti, contratto del locale e passaggio delle licenze, tipo per tipo, con norme e fonti ufficiali.',
  twitter: { card: 'summary_large_image' },
  robots: C.inCostruzione ? { index: false, follow: false } : undefined,
  openGraph: { siteName: C.nome, locale: 'it_IT', type: 'website' },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : undefined,
  },
}

// Colore della barra del browser sul telefono.
export const viewport: Viewport = { themeColor: '#1e3a30' }

// Chi siamo, in formato leggibile da Google e dai motori AI (schema.org).
const o = C.organizzazione
const ORG = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'LocalBusiness'],
      '@id': URL_SITO + '/#org',
      name: C.nome,
      legalName: o.ragioneSociale || undefined,
      vatID: o.piva || undefined,
      url: URL_SITO + '/',
      email: o.email || undefined,
      telephone: o.telefono || undefined,
      description: C.descrizione,
      areaServed: o.areaServita,
      address: { '@type': 'PostalAddress', streetAddress: o.indirizzo, addressLocality: o.citta, addressCountry: 'IT' },
      makesOffer: C.servizi.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.nome, url: `${URL_SITO}/${s.slug}` } })),
    },
    { '@type': 'WebSite', '@id': URL_SITO + '/#sito', url: URL_SITO + '/', name: C.nome, inLanguage: 'it-IT', publisher: { '@id': URL_SITO + '/#org' } },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className={`${testo.variable} ${titolo.variable}`}>
      <body>
        {/* Animazioni di comparsa: attive solo con JavaScript, il contenuto resta visibile senza. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "var d=document.documentElement;d.classList.add('js');addEventListener('keydown',function(e){if(e.key==='Tab')d.classList.add('tastiera')});addEventListener('pointerdown',function(){d.classList.remove('tastiera')})",
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG).replace(/</g, '\\u003c') }} />
        {children}
        <Rivela />
        {/* Vercel Web Analytics: senza cookie */}
        <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
      </body>
    </html>
  )
}
