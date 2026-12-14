import elenco from './noindex.json'

// Pagine tenute fuori dall'indice di Google (noindex, follow) e dalle sitemap, come su aprireattivita.
// 15/12/2026: fuori indice le foglie (attività per città o regione) che in 3 mesi non hanno mai avuto
// impressioni su Google; restano online e collegate. Quando una pagina viene riscritta e diventa unica,
// si toglie da noindex.json.
export const NOINDEX = new Set<string>(elenco as string[])
export const indicizzabile = (url: string) => !NOINDEX.has(url)
