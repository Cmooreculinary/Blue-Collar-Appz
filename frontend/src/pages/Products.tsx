import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { products as localProducts } from '../data/products'
import type { Product, ProductCategory, ProductStatus } from '../types'
import ProductCard from '../components/ui/ProductCard'
import { api } from '../lib/api'

const CATEGORIES: ProductCategory[] = [
  'Professional',
  'Life Management',
  'Consumer · DUSK Hub',
  'Platform · Agents',
]

const STATUSES: ProductStatus[] = ['Live', 'In Build', 'Concept']

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const [catalog, setCatalog] = useState<Product[]>(localProducts)

  const activeCat = searchParams.get('cat') as ProductCategory | null
  const activeStatus = searchParams.get('status') as ProductStatus | null

  useEffect(() => {
    api.getProducts().then(setCatalog).catch(() => {})
  }, [])

  const filtered = useMemo(() => {
    return catalog.filter((p) => {
      if (activeCat && p.category !== activeCat) return false
      if (activeStatus && p.status !== activeStatus) return false
      if (search) {
        const q = search.toLowerCase()
        return p.name.toLowerCase().includes(q) || p.tagline.toLowerCase().includes(q)
      }
      return true
    })
  }, [catalog, activeCat, activeStatus, search])

  function setCat(cat: ProductCategory | null) {
    const next = new URLSearchParams(searchParams)
    if (cat) next.set('cat', cat)
    else next.delete('cat')
    setSearchParams(next)
  }

  function setStatus(status: ProductStatus | null) {
    const next = new URLSearchParams(searchParams)
    if (status) next.set('status', status)
    else next.delete('status')
    setSearchParams(next)
  }

  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section className="grain relative bg-obsidian px-6 md:px-16 py-20 hairline-b overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-orange" aria-hidden="true" />
        <div className="max-w-4xl">
          <p className="font-display text-orange text-sm tracking-[0.25em] mb-4">PRODUCT LINEUP</p>
          <h1 className="font-display text-6xl md:text-7xl text-cream leading-none tracking-tightest mb-4">
            THE APPS
          </h1>
          <p className="text-muted text-lg max-w-xl leading-relaxed">
            Every app in this house starts from a real problem lived in a real operation. Here's the full lineup.
          </p>
        </div>
      </section>

      {/* FILTERS */}
      <section className="px-6 md:px-16 py-6 bg-s1 hairline-b sticky top-0 md:top-16 z-30">
        <div className="max-w-6xl mx-auto space-y-3">
          {/* Search */}
          <input
            type="search"
            placeholder="Search apps…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:max-w-xs bg-s2 border border-s3 rounded px-3 py-2 text-sm text-cream placeholder-muted focus:outline-none focus:border-orange transition-colors"
          />

          {/* Category filters */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setCat(null)}
              className={`px-3 py-1.5 text-xs tracking-label uppercase rounded border transition-colors ${
                !activeCat
                  ? 'border-orange text-orange bg-orange/10'
                  : 'border-s3 text-muted hover:border-orange hover:text-orange'
              }`}
            >
              All
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCat(activeCat === cat ? null : cat)}
                className={`px-3 py-1.5 text-xs tracking-label uppercase rounded border transition-colors ${
                  activeCat === cat
                    ? 'border-orange text-orange bg-orange/10'
                    : 'border-s3 text-muted hover:border-orange hover:text-orange'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Status filters */}
          <div className="flex flex-wrap gap-2">
            {STATUSES.map((status) => (
              <button
                key={status}
                onClick={() => setStatus(activeStatus === status ? null : status)}
                className={`px-3 py-1.5 text-xs tracking-label uppercase rounded border transition-colors ${
                  activeStatus === status
                    ? 'border-orange text-orange bg-orange/10'
                    : 'border-s3 text-muted hover:border-orange hover:text-orange'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* GRID */}
      <section className="px-6 md:px-16 py-12">
        <div className="max-w-6xl mx-auto">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="font-display text-4xl text-s3 mb-3">NO RESULTS</p>
              <p className="text-muted text-sm">Try adjusting your filters or search.</p>
            </div>
          ) : (
            <>
              <p className="text-muted text-xs tracking-label uppercase mb-6">
                {filtered.length} {filtered.length === 1 ? 'app' : 'apps'}
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filtered.map((product) => (
                  <ProductCard key={product.slug} product={product} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  )
}
