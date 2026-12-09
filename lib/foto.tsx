// Fotografie del sito, scaricate da Wikimedia Commons e servite da public/foto (960 e 1920 px).
// Sono locali e attività qualsiasi: non sono attività in vendita né clienti nostri.
// Ogni foto usata è accreditata nel piè di pagina, come chiede la licenza.
export type Foto = { id: string; alt: string; autore: string; licenza: string; pagina: string; pos?: string }

export const FOTO = {
  borgo: {
    id: 'borgo',
    alt: 'I tavolini di un bistrot all’aperto nel borgo antico di Ostuni, con le case bianche e il mare in fondo',
    autore: 'Benjamin Smith',
    licenza: 'CC BY-SA 4.0',
    pagina: 'https://commons.wikimedia.org/wiki/File:Ostuni_-_Borgo_Antico_Bistrot_-_1.jpg',
    pos: '60% 50%',
  },
  trattorie: {
    id: 'trattorie',
    alt: 'I dehors dei ristoranti in via della Maddalena a Roma, all’imbrunire',
    autore: 'Wilfredo Rodríguez',
    licenza: 'CC0',
    pagina: 'https://commons.wikimedia.org/wiki/File:Restaurant_terraces_on_Via_della_Maddalena_at_dusk,_Rome.jpg',
    pos: '50% 25%',
  },
  bar: {
    id: 'bar',
    alt: 'Il bancone di un bar di Roma con la macchina per l’espresso e le tazzine',
    autore: 'Wilfredo Rodríguez',
    licenza: 'CC0',
    pagina: 'https://commons.wikimedia.org/wiki/File:Espresso_machine_and_counter_of_a_coffee_bar_in_Rome.jpg',
    pos: '58% 50%',
  },
  grucce: {
    id: 'grucce',
    alt: 'Grucce di legno chiaro impilate su una mensola',
    autore: 'Mike Peel',
    licenza: 'CC BY-SA 4.0',
    pagina: 'https://commons.wikimedia.org/wiki/File:Wooden_coat_hangers.jpg',
    pos: '50% 55%',
  },
  gastronomia: {
    id: 'gastronomia',
    alt: 'La vetrina di una gastronomia di Roma con piatti pronti, arrosti e verdure',
    autore: 'Wilfredo Rodríguez',
    licenza: 'CC0',
    pagina: 'https://commons.wikimedia.org/wiki/File:Prepared_food_display_in_an_Italian_deli_in_Rome.jpg',
    pos: '50% 55%',
  },
  bottega: {
    id: 'bottega',
    alt: 'L’interno di un negozio con scaffali in legno, bancone in marmo e luci a binario',
    autore: 'Steffen Mokosch',
    licenza: 'CC BY-SA 4.0',
    pagina: 'https://commons.wikimedia.org/wiki/File:Sabor_Espana_shop_interior_Cala_Millor.jpg',
    pos: '70% 50%',
  },
  barbiere: {
    id: 'barbiere',
    alt: 'Una bottega di barbiere con poltrone d’epoca, specchi e pavimento in cementine',
    autore: 'Fiore Silvestro Barbato',
    licenza: 'CC BY-SA 2.0',
    pagina: 'https://commons.wikimedia.org/wiki/File:Braga_(P),_2011,_bottega_di_barbiere._(5931825385).jpg',
    pos: '50% 60%',
  },
  ufficio: {
    id: 'ufficio',
    alt: 'Tavoli di legno chiaro in uno spazio di coworking, con le vetrate in fondo',
    autore: 'Vitaowen',
    licenza: 'CC BY-SA 4.0',
    pagina: 'https://commons.wikimedia.org/wiki/File:COWORKING_desk_overview.JPG',
    pos: '60% 40%',
  },
  camera: {
    id: 'camera',
    alt: 'Una camera di una casa per ospiti in Sardegna, con il vassoio della colazione sul letto',
    autore: 'Carletto890',
    licenza: 'CC BY-SA 4.0',
    pagina: 'https://commons.wikimedia.org/wiki/File:Particolare_di_una_camera_di_Villa_Grazia_Country_house_Alghero_Sardegna.jpg',
    pos: '45% 50%',
  },
} satisfies Record<string, Foto>

export const src = (f: Foto) => `/foto/${f.id}-960.jpg`
export const srcSet = (f: Foto) => `/foto/${f.id}-960.jpg 960w, /foto/${f.id}-1920.jpg 1920w`

export function Crediti() {
  return (
    <p className="crediti">
      Foto da Wikimedia Commons:{' '}
      {Object.values(FOTO).map((f, i) => (
        <span key={f.id}>
          {i > 0 && ', '}
          <a href={f.pagina} rel="nofollow noopener" target="_blank">
            {f.autore}
          </a>{' '}
          ({f.licenza})
        </span>
      ))}
      .
    </p>
  )
}
