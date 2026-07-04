import type { ProductStatus } from '../../types'

interface StatusBadgeProps {
  status: ProductStatus
  size?: 'sm' | 'md'
}

export default function StatusBadge({ status, size = 'sm' }: StatusBadgeProps) {
  const configs: Record<ProductStatus, { dot: string; label: string; ring: string }> = {
    Live: {
      dot: 'bg-orange',
      label: 'text-orange',
      ring: 'border-orange/30 bg-orange/10',
    },
    'In Build': {
      dot: 'bg-amber-400 animate-pulse-amber',
      label: 'text-amber-400',
      ring: 'border-amber-400/30 bg-amber-400/10',
    },
    Concept: {
      dot: 'bg-muted',
      label: 'text-muted',
      ring: 'border-s3 bg-s2',
    },
  }

  const c = configs[status]
  const textSize = size === 'md' ? 'text-xs' : 'text-[10px]'
  const padding = size === 'md' ? 'px-2.5 py-1' : 'px-2 py-0.5'
  const dotSize = size === 'md' ? 'w-2 h-2' : 'w-1.5 h-1.5'

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border font-body font-medium tracking-label uppercase ${textSize} ${padding} ${c.ring}`}
    >
      <span className={`rounded-full flex-shrink-0 ${dotSize} ${c.dot}`} aria-hidden="true" />
      <span className={c.label}>{status}</span>
    </span>
  )
}
