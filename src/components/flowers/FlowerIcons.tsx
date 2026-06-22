type Props = { size?: number; className?: string }

/** Stylized lily — white or pink */
export function Lily({ size = 40, variant = 'white', className = '' }: Props & { variant?: 'white' | 'pink' }) {
  const petal = variant === 'pink' ? '#f4a5c8' : '#faf8f5'
  const petalEdge = variant === 'pink' ? '#e8899f' : '#e8e4df'
  const center = variant === 'pink' ? '#ffd166' : '#f5d76e'

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 56"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="24" cy="18" rx="5" ry="14" fill={petal} stroke={petalEdge} strokeWidth="0.5" transform="rotate(0 24 28)" />
      <ellipse cx="24" cy="18" rx="5" ry="14" fill={petal} stroke={petalEdge} strokeWidth="0.5" transform="rotate(72 24 28)" />
      <ellipse cx="24" cy="18" rx="5" ry="14" fill={petal} stroke={petalEdge} strokeWidth="0.5" transform="rotate(144 24 28)" />
      <ellipse cx="24" cy="18" rx="5" ry="14" fill={petal} stroke={petalEdge} strokeWidth="0.5" transform="rotate(216 24 28)" />
      <ellipse cx="24" cy="18" rx="5" ry="14" fill={petal} stroke={petalEdge} strokeWidth="0.5" transform="rotate(288 24 28)" />
      <circle cx="24" cy="26" r="4" fill={center} />
      <line x1="24" y1="30" x2="24" y2="52" stroke="#6b9e6b" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="20" cy="40" rx="6" ry="3" fill="#7cb87c" transform="rotate(-30 20 40)" />
    </svg>
  )
}

/** Red rose / flower accent */
export function RedFlower({ size = 36, className = '' }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="20" r="6" fill="#c0392b" />
      <circle cx="18" cy="16" r="5" fill="#e74c3c" />
      <circle cx="30" cy="16" r="5" fill="#e74c3c" />
      <circle cx="16" cy="22" r="4.5" fill="#c0392b" />
      <circle cx="32" cy="22" r="4.5" fill="#c0392b" />
      <circle cx="20" cy="26" r="4" fill="#e74c3c" />
      <circle cx="28" cy="26" r="4" fill="#e74c3c" />
      <circle cx="24" cy="20" r="3" fill="#922b21" />
      <line x1="24" y1="26" x2="24" y2="44" stroke="#2d6a2d" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export type FlowerKind = 'white-lily' | 'pink-lily' | 'red-flower'

export function FlowerIcon({ kind, size = 40, className = '' }: { kind: FlowerKind; size?: number; className?: string }) {
  if (kind === 'red-flower') return <RedFlower size={size} className={className} />
  return <Lily size={size} variant={kind === 'pink-lily' ? 'pink' : 'white'} className={className} />
}
