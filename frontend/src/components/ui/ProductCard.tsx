import { Link } from 'react-router-dom'
import type { Product } from '../../types'
import StatusBadge from './StatusBadge'

interface ProductCardProps {
  product: Product
}

const categoryColors: Record<string, string> = {
  Professional: 'text-orange',
  'Life Management': 'text-cyan-400',
  'Consumer · DUSK Hub': 'text-purple-400',
  'Platform · Agents': 'text-emerald-400',
}

export default function ProductCard({ product }: ProductCardProps) {
  const { slug, name, tagline, category, status, badge } = product

  return (
    <Link
      to={`/products/${slug}`}
      className="group block bg-s1 border border-s3 rounded-lg p-5 card-hover relative overflow-hidden"
    >
      {badge && (
        <span className="absolute top-3 right-3 font-display text-[9px] tracking-widest text-obsidian bg-orange px-2 py-0.5 rounded-sm">
          {badge}
        </span>
      )}

      <div className="flex items-start justify-between gap-2 mb-3">
        <span
          className={`text-[10px] font-medium tracking-label uppercase ${categoryColors[category] ?? 'text-muted'}`}
        >
          {category}
        </span>
        <StatusBadge status={status} />
      </div>

      <h3 className="font-display text-2xl tracking-tight text-cream group-hover:text-orange transition-colors mb-1">
        {name}
      </h3>

      <p className="text-muted text-sm leading-relaxed line-clamp-2">{tagline}</p>

      <div className="mt-4 flex items-center gap-1.5 text-orange text-xs font-medium tracking-label uppercase opacity-0 group-hover:opacity-100 transition-opacity">
        View Details
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </Link>
  )
}
