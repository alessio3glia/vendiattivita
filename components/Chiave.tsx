// La chiave che passa di mano, in ottone, con il cartellino prugna appeso all'anello.
// Solo decorativa (aria-hidden). Il cartellino oscilla piano; con prefers-reduced-motion resta fermo.
export default function Chiave({ size = 240 }: { size?: number }) {
  return (
    <div className="chiave" style={{ width: size, height: size * 0.9 }} aria-hidden="true">
      <svg viewBox="0 0 220 198">
        <defs>
          <radialGradient id="k-anello" cx="35%" cy="30%" r="80%">
            <stop offset="0" stopColor="#fff4cf" />
            <stop offset=".35" stopColor="#f2c14e" />
            <stop offset=".75" stopColor="#a8741a" />
            <stop offset="1" stopColor="#6e4a0f" />
          </radialGradient>
          <linearGradient id="k-asta" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff1c4" />
            <stop offset=".35" stopColor="#e9b44c" />
            <stop offset=".8" stopColor="#9a6512" />
            <stop offset="1" stopColor="#6e4a0f" />
          </linearGradient>
          <linearGradient id="k-cartellino" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#9a6cc0" />
            <stop offset=".5" stopColor="#6b3e8e" />
            <stop offset="1" stopColor="#3f2457" />
          </linearGradient>
          <radialGradient id="k-ombra" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#1f2433" stopOpacity=".32" />
            <stop offset="1" stopColor="#1f2433" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="112" cy="184" rx="92" ry="10" fill="url(#k-ombra)" />

        {/* il cartellino, appeso all'anello con il filo */}
        <g className="chiave-cartellino">
          <path d="M50 96 C 40 112, 38 124, 44 134" fill="none" stroke="#c9b8d8" strokeWidth="2" strokeLinecap="round" />
          <g transform="rotate(14 46 140)">
            <path d="M34 134 H58 A5 5 0 0 1 63 139 V178 A6 6 0 0 1 57 184 H35 A6 6 0 0 1 29 178 V139 A5 5 0 0 1 34 134 Z" fill="url(#k-cartellino)" />
            <path d="M34 134 H58 A5 5 0 0 1 63 139 V142 H29 V139 A5 5 0 0 1 34 134 Z" fill="#fff" opacity=".18" />
            <circle cx="46" cy="142" r="3.4" fill="#f2c14e" stroke="#fff4cf" strokeWidth="1" />
            <rect x="36" y="154" width="20" height="3" rx="1.5" fill="#fff" opacity=".85" />
            <rect x="36" y="162" width="14" height="3" rx="1.5" fill="#fff" opacity=".55" />
            <rect x="36" y="170" width="17" height="3" rx="1.5" fill="#fff" opacity=".55" />
          </g>
        </g>

        {/* la chiave */}
        <g transform="rotate(-10 110 100)">
          <g transform="translate(2 6)" opacity=".18" fill="#1f2433">
            <path fillRule="evenodd" d="M60 66 a34 34 0 1 0 0.01 0 Z M60 86 a14 14 0 1 1 -0.01 0 Z" />
            <rect x="90" y="92" width="100" height="16" rx="3" />
          </g>
          <path fillRule="evenodd" d="M60 66 a34 34 0 1 0 0.01 0 Z M60 86 a14 14 0 1 1 -0.01 0 Z" fill="url(#k-anello)" />
          <circle cx="60" cy="100" r="27" fill="none" stroke="#fff4cf" strokeOpacity=".35" strokeWidth="1.5" />
          <circle cx="60" cy="100" r="14" fill="none" stroke="#6e4a0f" strokeOpacity=".6" strokeWidth="1.5" />
          <rect x="90" y="92" width="100" height="16" rx="3" fill="url(#k-asta)" />
          <rect x="88" y="85" width="12" height="30" rx="4" fill="url(#k-asta)" />
          <path d="M148 107 H188 V121 H181 V130 H173 V121 H166 V134 H158 V121 H148 Z" fill="url(#k-asta)" />
          <rect x="102" y="94" width="84" height="3" rx="1.5" fill="#fff" opacity=".55" />
          <rect x="104" y="100" width="80" height="1.2" fill="#6e4a0f" opacity=".35" />
          <ellipse cx="46" cy="80" rx="12" ry="6" fill="#fff" opacity=".45" transform="rotate(-35 46 80)" />
        </g>
      </svg>
    </div>
  )
}
