/** Quatro arcos em sequência: o perfil da Igrejinha da Pampulha. */
export function Simbolo({ className = 'h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 58 34" className={className} fill="currentColor" aria-hidden>
      <path d="M0 34C0 4 6 0 13 0s13 4 13 34ZM27.500 34c0-17 4-20 8-20s8 3 8 20ZM45 34c0-9 2.500-11.500 6-11.500S57 25 57 34Z" />
    </svg>
  )
}

export function Logo({ className = 'text-xl' }: { className?: string }) {
  return (
    <span className={`titulo inline-flex items-center gap-[.5em] whitespace-nowrap ${className}`}>
      <Simbolo className="h-[1em]" />
      BM STREET
    </span>
  )
}

export function DefsArco() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <clipPath id="arco" clipPathUnits="objectBoundingBox">
        <path d="M0 1C0 .2 .2 0 .5 0S1 .2 1 1Z" />
      </clipPath>
    </svg>
  )
}

/** Linhas onduladas inspiradas nos brises do Edifício Niemeyer, na Praça da Liberdade. */
export function Brises({ className = '', linhas = 14 }: { className?: string; linhas?: number }) {
  return (
    <svg viewBox={`0 0 1200 ${linhas * 20}`} preserveAspectRatio="none" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="5">
      {Array.from({ length: linhas }, (_, i) => (
        <path key={i} vectorEffect="non-scaling-stroke" d={`M-10 ${i * 20 + 30}C180 ${i * 20 - 40} 330 ${i * 20 - 20} 520 ${i * 20 + 15}S900 ${i * 20 + 60} 1210 ${i * 20 - 15}`} />
      ))}
    </svg>
  )
}
