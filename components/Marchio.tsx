// Il marchio di Vendi Attività: il cartellino del prezzo con la tenda della bottega disegnata dentro
// e il foro dorato da cui passa il filo. Lo stesso disegno è in app/icon.svg.
export function Segno({ size = 38 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className="segno">
      <rect width="48" height="48" rx="13" fill="var(--c-blu)" />
      <path d="M21 9 H36 A3 3 0 0 1 39 12 V27 L23.5 42.5 A3 3 0 0 1 19.3 42.5 L5.5 28.7 A3 3 0 0 1 5.5 24.5 Z" fill="#fff" />
      <circle cx="32" cy="16" r="3.2" fill="var(--c-segnale)" />
      <g fill="var(--c-blu)" transform="rotate(-45 21.5 27.5)">
        <rect x="14" y="22" width="15" height="4.2" />
        <circle cx="15.9" cy="26.2" r="1.9" />
        <circle cx="19.6" cy="26.2" r="1.9" fill="var(--c-blu-2)" />
        <circle cx="23.3" cy="26.2" r="1.9" />
        <circle cx="27" cy="26.2" r="1.9" fill="var(--c-blu-2)" />
        <rect x="15.5" y="29" width="12" height="5.5" rx="1" />
      </g>
    </svg>
  )
}

export default function Marchio({ chiaro = false }: { chiaro?: boolean }) {
  return (
    <span className={`marchio-forma${chiaro ? ' chiaro' : ''}`}>
      <Segno />
      <span className="marchio-parole">
        <span className="m1">Vendi</span>
        <span className="m2">Attività</span>
      </span>
    </span>
  )
}
