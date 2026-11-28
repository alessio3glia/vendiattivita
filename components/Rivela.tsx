'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Animazioni di comparsa (.rv → .in). Osserva anche gli elementi che arrivano con la
// navigazione interna e con il tasto indietro, così nessuna sezione resta invisibile.
export default function Rivela() {
  const pagina = usePathname()
  useEffect(() => {
    const mostra = (e: Element) => e.classList.add('in')
    const io =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            (l) =>
              l.forEach((x) => {
                if (x.isIntersecting) {
                  mostra(x.target)
                  io?.unobserve(x.target)
                }
              }),
            { rootMargin: '0px 0px 12% 0px' },
          )
        : null
    const cerca = () =>
      document.querySelectorAll('.rv:not(.in)').forEach((e) => {
        if (!io) return mostra(e)
        io.observe(e)
      })
    cerca()
    const mo = new MutationObserver(cerca)
    mo.observe(document.body, { childList: true, subtree: true })
    // Rete di sicurezza: ciò che è già nello schermo compare comunque.
    const t = window.setTimeout(() => {
      document.querySelectorAll('.rv:not(.in)').forEach((e) => {
        const r = e.getBoundingClientRect()
        if (r.top < window.innerHeight && r.bottom > 0) mostra(e)
      })
    }, 900)
    return () => {
      io?.disconnect()
      mo.disconnect()
      window.clearTimeout(t)
    }
  }, [pagina])
  return null
}
