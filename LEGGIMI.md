# Modello per i siti GEO (progetti side)

Un sito per ogni nicchia, tutti con lo stesso codice. Cambiano solo `sito.config.ts` e la cartella `content/`.
Tecnologia: Next.js 16 su Vercel, come il sito Kapitaly. I lead vanno nel **CRM Progetti side**.

## Creare un sito nuovo

1. Copia questa cartella in un repository nuovo (es. `aprireattivita`).
2. Riscrivi `sito.config.ts`: nome, dominio, testi, dati della società, pipeline del CRM, temi, servizi, domande del modulo.
3. Crea la chiave IndexNow: un file `public/<32 caratteri esadecimali>.txt` che contiene la stessa stringa.
4. Scrivi i contenuti in `content/` (vedi sotto) e lancia `npm run controlla`: segnala segnaposto `[COSÌ]` ancora da compilare,
   fonti mancanti e testi troppo corti.
5. Su Vercel: nuovo progetto dal repository, variabile `CRM_LEAD_URL`, dominio collegato.

## Contenuti

| Cartella | Indirizzo | A cosa serve |
|---|---|---|
| `content/pagine/home.md` | `/` | testo della home (la prima frase è quella che le AI citano) |
| `content/pagine/<slug>.md` | `/<slug>` | pagine servizio (vanno elencate anche in `servizi` nel config) |
| `content/articoli/<slug>.md` | `/blog/<slug>` | una domanda reale per articolo |
| `content/guide/<slug>.md` | `/guide/<slug>` | guide lunghe e complete |
| `content/luoghi/<slug>.md` | `/<luoghi.base>/<slug>` | una pagina per città, porto o zona, con dati locali veri |

Il modello di articolo è `content/articoli/_esempio.md` (i file che iniziano con `_` non vengono pubblicati).

Regole di scrittura per essere citati dalle AI:
- il titolo è la domanda esatta che la persona fa a ChatGPT;
- il primo paragrafo risponde subito, con il numero chiave;
- ogni sezione H2 è una sotto-domanda che sta in piedi da sola;
- numeri sempre con fonte; le fonti vanno nel campo `fonti` (la pagina le mostra in fondo);
- le pagine luogo devono avere dati diversi davvero (costi, uffici, regole locali): copie con il nome cambiato non vengono citate;
- mai inventare numeri, clienti o esperienze: dove manca un dato si mette un segnaposto `[DATO]` e si chiede.

Online solo dalla data `pubblicato` (ora italiana); nelle anteprime Vercel si vede tutto.
Sitemap, `llms.txt`, feed RSS e dati strutturati (Organization, Article/Service, FAQPage, BreadcrumbList) si aggiornano da soli.
Dopo la pubblicazione: `npm run indexnow` avvisa Bing e gli altri motori IndexNow.

## Modulo e CRM

Il modulo chiede nome, email, telefono e le domande di `campiModulo`, e invia a `/api/lead`, che inoltra al CRM
(`CRM_LEAD_URL`, con `categoria` = nome della pipeline). Nel CRM il lead entra nella pipeline con quel nome.
Le etichette delle domande non devono contenere "nome", "tel", "numero", "cell": il CRM le scambierebbe per contatti.
Senza `CRM_LEAD_URL` il lead viene solo scritto nei log di Vercel (utile per le prove).
