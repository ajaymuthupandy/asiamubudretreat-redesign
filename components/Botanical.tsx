// Decorative botanical accent for the page margins. Always aria-hidden.

type Props = { className?: string; style?: React.CSSProperties };

/** A frangipani bloom resting on two leaves. */
export function Frangipani({ className = "", style }: Props) {
  const petal = "M0 0 C 22 -6, 44 -30, 40 -60 C 36 -78, 14 -80, 4 -64 C -4 -48, -6 -22, 0 0 Z";
  return (
    <svg viewBox="-110 -110 220 220" className={`botanical ${className}`} style={style} aria-hidden>
      <defs>
        <radialGradient id="frangipani-heart" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="78">
          <stop offset="0" stopColor="#f2b544" />
          <stop offset=".28" stopColor="#f8e2a6" />
          <stop offset=".6" stopColor="#fffaf0" />
          <stop offset="1" stopColor="#fffdf7" />
        </radialGradient>
      </defs>
      <g fill="#a9b294" stroke="#7d8a68" strokeWidth=".8" opacity=".9">
        <path d="M-6 6 C -40 30, -80 40, -106 92 C -60 84, -24 54, -6 6 Z" />
        <path d="M8 -4 C 40 -30, 70 -36, 104 -86 C 50 -78, 24 -48, 8 -4 Z" />
      </g>
      <g stroke="#e3d6bf" strokeWidth=".8">
        {[0, 72, 144, 216, 288].map((r) => (
          <path key={r} d={petal} transform={`rotate(${r})`} fill="url(#frangipani-heart)" />
        ))}
      </g>
      <circle r="5" fill="#e8a63a" opacity=".85" />
    </svg>
  );
}
