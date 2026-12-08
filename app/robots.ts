import type { MetadataRoute } from 'next'
import { SITO_CONFIG, URL_SITO } from '@/sito.config'

// Accesso aperto a motori di ricerca e motori AI (ChatGPT, Perplexity, Claude, Gemini).
export default function robots(): MetadataRoute.Robots {
  // Le richieste ?_rsc= sono i dati di navigazione interna di Next.js: non servono a Google e consumano scansioni.
  const chiuso = ['/api/', '/*?_rsc=']
  // Sito in costruzione: nessun motore lo indicizza finché i contenuti non sono pronti.
  if (SITO_CONFIG.inCostruzione) return { rules: [{ userAgent: '*', disallow: '/' }] }
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: chiuso },
      {
        userAgent: ['OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'PerplexityBot', 'Perplexity-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'Google-Extended', 'Bingbot', 'Applebot-Extended'],
        allow: '/',
        disallow: chiuso,
      },
    ],
    sitemap: [`${URL_SITO}/sitemap.xml`, ...['attivita', 'foglie', 'regioni', 'citta', 'pratiche', 'guide', 'blog'].map((r) => `${URL_SITO}/sitemaps/${r}.xml`)],
  }
}
