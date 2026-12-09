'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Effetti leggeri, solo con mouse e solo se l'utente non ha chiesto meno movimento:
// - [data-tilt]: l'elemento si inclina in 3D seguendo il puntatore, con un riflesso di luce;
// - [data-parallax]: la foto scorre più lenta della pagina.
export default function Effetti() {
  const pagina = usePathname()
  useEffect(() => {
    const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (calmo) return
    const fine = window.matchMedia('(pointer: fine)').matches
    const via: (() => void)[] = []

    if (fine) {
      document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
        const forza = Number(el.dataset.tilt || 6)
        const muovi = (e: PointerEvent) => {
          const r = el.getBoundingClientRect()
          const x = (e.clientX - r.left) / r.width - 0.5
          const y = (e.clientY - r.top) / r.height - 0.5
          el.style.setProperty('--rx', `${(-y * forza).toFixed(2)}deg`)
          el.style.setProperty('--ry', `${(x * forza).toFixed(2)}deg`)
          el.style.setProperty('--lx', `${((x + 0.5) * 100).toFixed(1)}%`)
          el.style.setProperty('--ly', `${((y + 0.5) * 100).toFixed(1)}%`)
          el.classList.add('inclinato')
        }
        const esci = () => {
          el.style.setProperty('--rx', '0deg')
          el.style.setProperty('--ry', '0deg')
          el.classList.remove('inclinato')
        }
        el.addEventListener('pointermove', muovi)
        el.addEventListener('pointerleave', esci)
        via.push(() => {
          el.removeEventListener('pointermove', muovi)
          el.removeEventListener('pointerleave', esci)
        })
      })
    }

    const foto = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'))
    if (foto.length) {
      let f = 0
      const scorri = () => {
        cancelAnimationFrame(f)
        f = requestAnimationFrame(() => {
          foto.forEach((el) => {
            const r = el.parentElement!.getBoundingClientRect()
            if (r.bottom < 0 || r.top > window.innerHeight) return
            const k = Number(el.dataset.parallax || 0.15)
            el.style.transform = `translate3d(0, ${(-r.top * k).toFixed(1)}px, 0) scale(1.12)`
          })
        })
      }
      scorri()
      window.addEventListener('scroll', scorri, { passive: true })
      via.push(() => window.removeEventListener('scroll', scorri))
    }
    return () => via.forEach((v) => v())
  }, [pagina])
  return null
}
