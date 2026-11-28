import type { NextConfig } from 'next'
import { SITO_CONFIG } from './sito.config'

const conWww = SITO_CONFIG.dominio
const senzaWww = conWww.replace(/^www\./, '')

const nextConfig: NextConfig = {
  // I font delle immagini di condivisione (lib/og.tsx) vanno inclusi nelle funzioni che le generano.
  outputFileTracingIncludes: { '/**/opengraph-image*': ['./assets/**/*'] },
  // Un solo indirizzo per Google: dominio.com porta sempre a www.dominio.com.
  async redirects() {
    return conWww === senzaWww
      ? []
      : [{ source: '/:path*', has: [{ type: 'host', value: senzaWww }], destination: `https://${conWww}/:path*`, permanent: true }]
  },
}

export default nextConfig
