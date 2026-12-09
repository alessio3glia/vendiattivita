// Fotografie da Wikimedia Commons, con licenza libera verificata sulla pagina del file.
// Si usano le miniature di upload.wikimedia.org (960, 1280, 1920 px) e ognuna è accreditata nel piè di pagina.

export type Foto = {
  dir: string // cartella della miniatura, es. 'd/d2'
  file: string // nome del file come compare nell'indirizzo (già codificato)
  w: number
  h: number
  alt: string
  autore: string
  licenza: string
  pagina: string
}

const pagina = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`

export const FOTO = {
  formaggi: {
    dir: 'd/d2',
    file: 'Rome_%28Italy%29%2C_Shop_--_2013_--_3610.jpg',
    w: 3220,
    h: 4647,
    alt: 'Vetrina di una bottega di formaggi e salumi a Roma, di sera, con l’insegna in lettere bianche sopra la porta',
    autore: 'Dietmar Rabich',
    licenza: 'CC BY-SA 4.0',
    pagina: pagina('Rome_%28Italy%29%2C_Shop_--_2013_--_3610.jpg'),
  },
  bancone: {
    dir: '2/28',
    file: 'Espresso_machine_and_counter_of_a_coffee_bar_in_Rome.jpg',
    w: 8256,
    h: 5504,
    alt: 'Bancone di un bar a Roma con la macchina del caffè a tre gruppi e le tazzine sopra a scaldare',
    autore: 'Wilfredo Rodríguez',
    licenza: 'CC0',
    pagina: pagina('Espresso_machine_and_counter_of_a_coffee_bar_in_Rome.jpg'),
  },
  alimentari: {
    dir: 'e/e0',
    file: 'Piccolo_negozio_di_alimentari_a_San_Gimignano%2C_luglio_2010.jpg',
    w: 3648,
    h: 2736,
    alt: 'Piccolo negozio di alimentari a San Gimignano, con gli scaffali pieni e un cartello scritto a mano',
    autore: 'Itto Ogami',
    licenza: 'CC BY 3.0',
    pagina: pagina('Piccolo_negozio_di_alimentari_a_San_Gimignano%2C_luglio_2010.jpg'),
  },
  ceramiche: {
    dir: 'e/ea',
    file: 'Un_negozio_tipico_locale_a_San_Gimignano_-_panoramio.jpg',
    w: 3648,
    h: 2736,
    alt: 'Bottega di ceramiche dipinte a San Gimignano, vista dalla porta d’ingresso',
    autore: 'Itto Ogami',
    licenza: 'CC BY 3.0',
    pagina: pagina('Un_negozio_tipico_locale_a_San_Gimignano_-_panoramio.jpg'),
  },
  tabacchi: {
    dir: 'e/e6',
    file: 'Italy_Tobacco_shop_sign_01.JPG',
    w: 2239,
    h: 3559,
    alt: 'Insegna nera di una rivendita di sali e tabacchi a Livorno, con la T bianca e il numero della rivendita',
    autore: 'Piergiuliano Chesi',
    licenza: 'CC BY 3.0',
    pagina: pagina('Italy_Tobacco_shop_sign_01.JPG'),
  },
  prosciutti: {
    dir: 'd/d8',
    file: 'Prosciutti%2C_banco_della_salumeria_tamburini%2C_Bologna.jpg',
    w: 4032,
    h: 3024,
    alt: 'Prosciutti e culatelli in vetrina sul banco di una salumeria di Bologna',
    autore: 'Nicola Quirico',
    licenza: 'CC BY-SA 4.0',
    pagina: pagina('Prosciutti%2C_banco_della_salumeria_tamburini%2C_Bologna.jpg'),
  },
  libri: {
    dir: '9/97',
    file: 'Rome_%28Italy%29%2C_Shop_--_2013_--_3802.jpg',
    w: 3456,
    h: 5184,
    alt: 'Scaffale di libri rilegati nella vetrina di una libreria di Roma',
    autore: 'Dietmar Rabich',
    licenza: 'CC BY-SA 4.0',
    pagina: pagina('Rome_%28Italy%29%2C_Shop_--_2013_--_3802.jpg'),
  },
  saletabacchi: {
    dir: 'b/b0',
    file: 'Asti_shop_front_%E2%80%98Sale_Tabacchi%E2%80%99_%28ijs_November_2001%29.jpg',
    w: 1600,
    h: 1070,
    alt: 'Facciata in pietra di una rivendita di sale e tabacchi ad Asti, in bianco e nero',
    autore: 'Ian Spackman',
    licenza: 'CC BY-SA 2.0 UK',
    pagina: pagina('Asti_shop_front_%E2%80%98Sale_Tabacchi%E2%80%99_%28ijs_November_2001%29.jpg'),
  },
} satisfies Record<string, Foto>

export type NomeFoto = keyof typeof FOTO

export function urlFoto(f: Foto, larghezza: number) {
  return `https://upload.wikimedia.org/wikipedia/commons/thumb/${f.dir}/${f.file}/${larghezza}px-${f.file}`
}

// Le miniature più larghe dell'originale non esistono: si offrono solo quelle possibili.
export function srcsetFoto(f: Foto) {
  return [960, 1280, 1920]
    .filter((l) => l < f.w)
    .map((l) => `${urlFoto(f, l)} ${l}w`)
    .join(', ')
}

// Crediti per il piè di pagina: tutte le foto usate dal sito, una volta sola.
export const CREDITI: Foto[] = Object.values(FOTO)
