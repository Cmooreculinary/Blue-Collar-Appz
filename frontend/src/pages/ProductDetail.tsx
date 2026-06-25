import { useState, useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { products as localProducts } from '../data/products'
import type { Product } from '../types'
import StatusBadge from '../components/ui/StatusBadge'
import { LinkButton, Button } from '../components/ui/Button'
import ProductCard from '../components/ui/ProductCard'
import { api } from '../lib/api'

const categoryColors: Record<string, string> = {
  Professional: 'text-orange',
  'Life Management': 'text-cyan-400',
  'Consumer · DUSK Hub': 'text-purple-400',
  'Platform · Agents': 'text-emerald-400',
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8l3.5 3.5L13 4" stroke="#EC5B13" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function WaitlistForm({ product }: { product: Product }) {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setState('loading')
    try {
      await api.joinWaitlist({ email, product: product.name })
      setState('success')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div className="bg-orange/10 border border-orange/40 rounded-lg p-6 text-center">
        <p className="font-display text-2xl text-orange mb-1">YOU'RE ON THE LIST</p>
        <p className="text-muted text-sm">We'll reach out when {product.name} is ready.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <label className="block">
        <span className="sr-only">Your email</span>
        <input
          type="email"
          required
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-s2 border border-s3 rounded px-4 py-3 text-cream placeholder-muted focus:outline-none focus:border-orange transition-colors"
        />
      </label>
      {state === 'error' && (
        <p className="text-red-400 text-sm">{error}</p>
      )}
      <Button type="submit" isLoading={state === 'loading'} className="w-full">
        Join the Waitlist
      </Button>
    </form>
  )
}

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>()
  const [catalog, setCatalog] = useState<Product[]>(localProducts)

  useEffect(() => {
    api.getProducts().then(setCatalog).catch(() => {})
  }, [])

  const product = catalog.find((p) => p.slug === slug)

  if (!product) return <Navigate to="/products" replace />

  const related = catalog
    .filter((p) => p.slug !== slug && p.category === product.category)
    .slice(0, 3)

  return (
    <div className="min-h-screen">
      {/* HERO BAND */}
      <section className="grain relative bg-obsidian px-6 md:px-16 py-20 hairline-b overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-orange" aria-hidden="true" />
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <Link to="/products" className="text-muted text-xs tracking-label uppercase hover:text-orange transition-colors">
              ← All Products
            </Link>
            <span className="text-s3" aria-hidden="true">/</span>
            <span className={`text-xs tracking-label uppercase ${categoryColors[product.category] ?? 'text-muted'}`}>
              {product.category}
            </span>
          </div>

          <div className="flex flex-wrap items-start gap-4 mb-4">
            <h1 className="font-display text-6xl md:text-7xl text-cream leading-none tracking-tightest flex-1">
              {product.name}
            </h1>
            {product.badge && (
              <span className="font-display text-xs tracking-widest text-obsidian bg-orange px-3 py-1.5 rounded-sm self-start mt-2">
                {product.badge}
              </span>
            )}
          </div>

          <p className="text-xl text-muted mb-6">{product.tagline}</p>
          <StatusBadge status={product.status} size="md" />
        </div>
      </section>

      {/* BODY */}
      <section className="px-6 md:px-16 py-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_340px] gap-16">
          {/* Left: content */}
          <div>
            <div className="mb-10 reveal">
              <h2 className="font-display text-2xl text-orange tracking-tight mb-3">WHAT IT DOES</h2>
              <p className="text-muted text-lg leading-relaxed">{product.blurb}</p>
            </div>

            <div className="mb-10 reveal">
              <h2 className="font-display text-2xl text-orange tracking-tight mb-3">WHO IT'S FOR</h2>
              <p className="text-muted leading-relaxed">{product.who}</p>
            </div>

            <div className="reveal">
              <h2 className="font-display text-2xl text-orange tracking-tight mb-4">WHAT'S IN IT</h2>
              <ul className="space-y-3">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-muted">
                    <span className="mt-0.5 flex-shrink-0">
                      <CheckIcon />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: CTA card */}
          <div className="reveal">
            <div className="bg-s1 border border-s3 rounded-lg p-6 sticky top-24">
              <StatusBadge status={product.status} size="md" />

              {product.status === 'Live' && product.live_url ? (
                <div className="mt-6 space-y-3">
                  <LinkButton to={product.live_url} external className="w-full">
                    Open the App ↗
                  </LinkButton>
                  <LinkButton to="/get-in" variant="ghost" className="w-full">
                    Request a Demo
                  </LinkButton>
                </div>
              ) : product.status === 'Live' ? (
                <div className="mt-6">
                  <LinkButton to="/get-in" className="w-full">
                    Request a Demo
                  </LinkButton>
                </div>
              ) : (
                <div className="mt-6">
                  <p className="text-muted text-sm mb-4">
                    {product.status === 'In Build'
                      ? `${product.name} is in active development. Get on the list for early access.`
                      : `${product.name} is in concept. Drop your email to get notified when it moves forward.`}
                  </p>
                  <WaitlistForm product={product} />
                </div>
              )}

              <div className="mt-6 pt-6 border-t border-s3">
                <p className="text-muted text-xs leading-relaxed">
                  Questions? <Link to="/get-in" className="text-orange hover:underline">Get in touch →</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED */}
      {related.length > 0 && (
        <section className="px-6 md:px-16 py-16 bg-s1 hairline-t">
          <div className="max-w-6xl mx-auto">
            <p className="font-display text-orange text-sm tracking-[0.2em] mb-6">MORE IN {product.category.toUpperCase()}</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
