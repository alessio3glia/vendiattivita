'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

// Menu a tendina per i telefoni: sotto gli 880 px le voci del menu non stanno nella testata.
export default function MenuMobile({ voci }: { voci: { href: string; nome: string }[] }) {
  const [aperto, setAperto] = useState(false)
  const pagina = usePathname()
  useEffect(() => setAperto(false), [pagina])
  useEffect(() => {
    if (!aperto) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setAperto(false)
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [aperto])
  return (
    <>
      <button type="button" className="menu-apri" aria-expanded={aperto} aria-controls="menu-mobile" aria-label={aperto ? 'Chiudi il menu' : 'Apri il menu'} onClick={() => setAperto(!aperto)}>
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>
      <div id="menu-mobile" className={`menu-pannello${aperto ? ' aperto' : ''}`} hidden={!aperto}>
        <nav aria-label="Menu">
          {voci.map((v) => (
            <Link key={v.href} href={v.href} onClick={() => setAperto(false)}>
              {v.nome}
            </Link>
          ))}
        </nav>
      </div>
    </>
  )
}
