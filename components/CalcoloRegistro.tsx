'use client'
import { useState } from 'react'

const euro = (n: number) => Math.round(Math.max(0, n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' €'
const num = (s: string) => Math.max(0, Number(String(s).replace(/\./g, '').replace(',', '.')) || 0)

// Imposta di registro sulla cessione d'azienda: aliquote per categoria di bene (D.P.R. 131/1986, Tariffa, art. 1 e art. 23 c. 4).
const VOCI = [
  { id: 'avv', nome: 'Avviamento, attrezzature, arredi, merci', aliquota: 0.03 },
  { id: 'fab', nome: 'Fabbricati e pertinenze', aliquota: 0.09 },
  { id: 'abi', nome: 'Fabbricati abitativi non di lusso', aliquota: 0.02 },
  { id: 'edi', nome: 'Terreni edificabili', aliquota: 0.09 },
  { id: 'agr', nome: 'Terreni agricoli (a chi non è IAP)', aliquota: 0.12 },
]

export default function CalcoloRegistro() {
  const [v, setV] = useState<Record<string, string>>({ avv: '80000' })
  const [ripartito, setRipartito] = useState(true)
  const val = VOCI.map((x) => ({ ...x, base: num(v[x.id] ?? '') }))
  const totale = val.reduce((s, x) => s + x.base, 0)
  const max = Math.max(...val.filter((x) => x.base > 0).map((x) => x.aliquota), 0.03)
  const imposta = ripartito ? val.reduce((s, x) => s + x.base * x.aliquota, 0) : totale * max
  return (
    <div className="calcolo">
      <div className="calcolo-testa">
        Imposta di registro sulla cessione d’azienda <span>Stima</span>
      </div>
      <div className="stima">
        {VOCI.map((x) => (
          <label className="campo-sel" key={x.id}>
            <span>
              {x.nome} – {String(x.aliquota * 100).replace('.', ',')}% (€)
            </span>
            <input inputMode="decimal" value={v[x.id] ?? ''} placeholder="0" onChange={(e) => setV({ ...v, [x.id]: e.target.value })} />
          </label>
        ))}
        <label className="campo-spunta">
          <input type="checkbox" checked={ripartito} onChange={(e) => setRipartito(e.target.checked)} />
          <span>Il prezzo è ripartito nell’atto tra le categorie di beni (senza ripartizione si applica a tutto l’aliquota più alta)</span>
        </label>
      </div>
      <div className="voce">
        <div>
          <b>Prezzo totale</b>
        </div>
        <span />
        <span className="importo">{euro(totale)}</span>
      </div>
      <div className="totale">
        <div>
          <b>Imposta di registro</b>
          <small>{ripartito ? 'aliquota per ogni categoria di bene' : `aliquota più alta, ${String(max * 100).replace('.', ',')}%, su tutto il prezzo`}</small>
        </div>
        <strong aria-live="polite">{euro(imposta)}</strong>
      </div>
      <p className="calcolo-nota">
        Stima indicativa sul prezzo, senza deduzione delle passività e senza imposte ipotecarie e catastali sugli immobili. La base imponibile è il valore venale o il
        prezzo, se più alto, al netto delle passività: il calcolo esatto lo fa il notaio.
      </p>
    </div>
  )
}
