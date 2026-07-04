import { useState } from 'react'
import type { LeadPayload } from '../types'
import { Button } from '../components/ui/Button'
import { api } from '../lib/api'
import { products } from '../data/products'

type Intent = LeadPayload['intent']

const intents: Intent[] = ['Demo', 'Partner', 'Invest', 'Just curious']

const intentDescriptions: Record<Intent, string> = {
  Demo: "See a live demo of any product in the lineup.",
  Partner: "Let's build something together or integrate.",
  Invest: "Interested in the Blue Collar Apps Co. opportunity.",
  'Just curious': "Learning more. No pressure.",
}

export default function GetIn() {
  const [intent, setIntent] = useState<Intent>('Demo')
  const [form, setForm] = useState({
    name: '',
    email: '',
    org: '',
    product: '',
    message: '',
  })
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setState('loading')
    setErrorMsg('')

    try {
      await api.submitLead({
        name: form.name,
        email: form.email,
        org: form.org || undefined,
        product: form.product || undefined,
        intent,
        message: form.message || undefined,
      })
      setState('success')
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Try again.')
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-md w-full text-center">
          <div className="w-16 h-16 rounded-full bg-orange/20 border border-orange/40 flex items-center justify-center mx-auto mb-6">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#EC5B13" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 12l5 5L20 7" />
            </svg>
          </div>
          <h1 className="font-display text-5xl text-cream tracking-tight mb-3">WE'VE GOT YOU</h1>
          <p className="text-muted leading-relaxed mb-8">
            Message received. We'll be in touch — usually within one business day. If it's urgent, find us at the bottom of this page.
          </p>
          <button
            onClick={() => {
              setState('idle')
              setForm({ name: '', email: '', org: '', product: '', message: '' })
            }}
            className="text-orange text-sm tracking-label uppercase hover:underline"
          >
            Send Another
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section className="grain relative bg-obsidian px-6 md:px-16 py-20 hairline-b overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-orange" aria-hidden="true" />
        <div className="max-w-4xl">
          <p className="font-display text-orange text-sm tracking-[0.25em] mb-4 reveal">CONNECT</p>
          <h1 className="font-display text-6xl md:text-7xl text-cream leading-none tracking-tightest mb-4 reveal">
            GET IN
          </h1>
          <p className="text-muted text-lg max-w-xl leading-relaxed reveal">
            Demo, partner, invest, or just get familiar. Pick your intent and we'll take it from there.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-16 py-16">
        <div className="max-w-5xl mx-auto grid md:grid-cols-[1fr_420px] gap-16 items-start">
          {/* Left: context */}
          <div className="reveal">
            <h2 className="font-display text-3xl text-cream tracking-tight mb-6">WHAT BRINGS YOU IN?</h2>
            <div className="space-y-3 mb-10">
              {intents.map((i) => (
                <button
                  key={i}
                  onClick={() => setIntent(i)}
                  className={`w-full text-left px-5 py-4 rounded-lg border transition-all ${
                    intent === i
                      ? 'border-orange bg-orange/10 text-cream'
                      : 'border-s3 bg-s1 text-muted hover:border-orange/50 hover:text-cream'
                  }`}
                  aria-pressed={intent === i}
                >
                  <span className="font-display text-xl tracking-tight block">{i}</span>
                  <span className="text-sm mt-0.5 block opacity-70">{intentDescriptions[i]}</span>
                </button>
              ))}
            </div>

            <div className="bg-s1 border border-s3 rounded-lg p-5">
              <p className="font-display text-lg text-cream mb-2">FASTER PATH?</p>
              <p className="text-muted text-sm leading-relaxed">
                If you want a live demo right now — hit the open product links on the{' '}
                <a href="/products" className="text-orange hover:underline">Products page</a>. Footruck Apollo is live at{' '}
                <a href="https://footruck-apollo.vercel.app" target="_blank" rel="noopener noreferrer" className="text-orange hover:underline">
                  footruck-apollo.vercel.app ↗
                </a>
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div className="reveal">
            <form onSubmit={handleSubmit} noValidate className="bg-s1 border border-s3 rounded-lg p-6 space-y-5">
              <h3 className="font-display text-2xl text-cream tracking-tight">
                {intent}
              </h3>

              <div className="space-y-4">
                <label className="block">
                  <span className="text-xs text-muted tracking-label uppercase block mb-1.5">Name *</span>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Christopher Moore"
                    className="w-full bg-s2 border border-s3 rounded px-4 py-3 text-cream placeholder-muted focus:outline-none focus:border-orange transition-colors"
                  />
                </label>

                <label className="block">
                  <span className="text-xs text-muted tracking-label uppercase block mb-1.5">Email *</span>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@yourorg.com"
                    className="w-full bg-s2 border border-s3 rounded px-4 py-3 text-cream placeholder-muted focus:outline-none focus:border-orange transition-colors"
                  />
                </label>

                <label className="block">
                  <span className="text-xs text-muted tracking-label uppercase block mb-1.5">Organization</span>
                  <input
                    type="text"
                    name="org"
                    value={form.org}
                    onChange={handleChange}
                    placeholder="Your restaurant, company, fund…"
                    className="w-full bg-s2 border border-s3 rounded px-4 py-3 text-cream placeholder-muted focus:outline-none focus:border-orange transition-colors"
                  />
                </label>

                <label className="block">
                  <span className="text-xs text-muted tracking-label uppercase block mb-1.5">Which Product?</span>
                  <select
                    name="product"
                    value={form.product}
                    onChange={handleChange}
                    className="w-full bg-s2 border border-s3 rounded px-4 py-3 text-cream focus:outline-none focus:border-orange transition-colors"
                  >
                    <option value="">All / General</option>
                    {products.map((p) => (
                      <option key={p.slug} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="text-xs text-muted tracking-label uppercase block mb-1.5">Message</span>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell us what you're working on, what you need, or just say hi."
                    className="w-full bg-s2 border border-s3 rounded px-4 py-3 text-cream placeholder-muted focus:outline-none focus:border-orange transition-colors resize-none"
                  />
                </label>
              </div>

              {state === 'error' && (
                <p className="text-red-400 text-sm border border-red-400/30 bg-red-400/10 rounded px-3 py-2">
                  {errorMsg}
                </p>
              )}

              <Button type="submit" isLoading={state === 'loading'} className="w-full" size="lg">
                Send It
              </Button>

              <p className="text-muted text-xs text-center">
                No spam. Ever. Your info goes to Christopher directly.
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}
