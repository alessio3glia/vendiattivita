import { FOTO, type NomeFoto, srcsetFoto, urlFoto } from '@/lib/foto'

// Fotografia da Wikimedia Commons: miniature in srcset, dimensioni vere per evitare salti.
export default function Foto({ n, sizes = '100vw', principale = false, className, posizione }: { n: NomeFoto; sizes?: string; principale?: boolean; className?: string; posizione?: string }) {
  const f = FOTO[n]
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={urlFoto(f, 960)}
      srcSet={srcsetFoto(f)}
      sizes={sizes}
      width={f.w}
      height={f.h}
      alt={f.alt}
      loading={principale ? 'eager' : 'lazy'}
      fetchPriority={principale ? 'high' : undefined}
      decoding="async"
      className={className}
      style={posizione ? { objectPosition: posizione } : undefined}
    />
  )
}
