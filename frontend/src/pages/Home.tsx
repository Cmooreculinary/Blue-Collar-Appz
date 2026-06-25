import { Link } from 'react-router-dom'
import { LinkButton } from '../components/ui/Button'

const proofTiles = [
  {
    label: 'Operator-built',
    body: 'Every product starts with a real problem lived in a real kitchen — not a market deck.',
  },
  {
    label: 'Live products shipping',
    body: 'Multiple apps in the wild today, more in active development.',
  },
  {
    label: 'One ecosystem',
    body: 'EXPO OS ties every product together. One platform, one brain, one house.',
  },
]

const categoryChips = [
  { label: 'Professional', to: '/products?cat=Professional' },
  { label: 'Life Management', to: '/products?cat=Life+Management' },
  { label: 'Consumer · DUSK Hub', to: '/products?cat=Consumer+%C2%B7+DUSK+Hub' },
  { label: 'Platform · Agents', to: '/products?cat=Platform+%C2%B7+Agents' },
]

export default function Home() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative grain overflow-hidden bg-obsidian min-h-[92vh] flex flex-col justify-center px-6 md:px-16 py-24">
        {/* Accent line */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-orange" aria-hidden="true" />

        {/* Background gantry graphic */}
        <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-[0.03] pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 600 800" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <rect x="0" y="400" width="600" height="8" fill="#EC5B13" />
            <rect x="0" y="450" width="600" height="5" fill="#EC5B13" />
            <rect x="0" y="490" width="600" height="3" fill="#EC5B13" />
            <line x1="100" y1="0" x2="100" y2="800" stroke="#EC5B13" strokeWidth="2" />
            <line x1="250" y1="0" x2="250" y2="800" stroke="#EC5B13" strokeWidth="2" />
            <line x1="400" y1="0" x2="400" y2="800" stroke="#EC5B13" strokeWidth="2" />
            <line x1="550" y1="0" x2="550" y2="800" stroke="#EC5B13" strokeWidth="2" />
          </svg>
        </div>

        <div className="relative z-[2] max-w-4xl">
          <p className="font-display text-orange text-lg tracking-[0.25em] mb-6 reveal">
            BLUE COLLAR APPS CO.
          </p>

          <h1 className="font-display text-6xl md:text-8xl lg:text-[104px] text-cream leading-none tracking-tightest mb-8 reveal" style={{ animationDelay: '0.1s' }}>
            THERE HAS TO BE A BETTER WAY.
          </h1>

          <p className="text-muted text-lg md:text-xl max-w-xl leading-relaxed mb-10 reveal" style={{ animationDelay: '0.2s' }}>
            Hospitality software built from the trenches — 40+ years on the line, not in a boardroom.
          </p>

          <div className="flex flex-wrap gap-4 reveal" style={{ animationDelay: '0.3s' }}>
            <LinkButton to="/products" size="lg">
              See the Lineup
            </LinkButton>
            <LinkButton to="/get-in" variant="ghost" size="lg">
              Request a Demo
            </LinkButton>
          </div>
        </div>
      </section>

      {/* ── PROOF TILES ──────────────────────────────────────────── */}
      <section className="bg-s1 hairline-t hairline-b py-16 px-6 md:px-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {proofTiles.map(({ label, body }, i) => (
            <div
              key={label}
              className="reveal border border-s3 rounded-lg p-6 bg-s2"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="w-8 h-0.5 bg-orange mb-4" aria-hidden="true" />
              <h3 className="font-display text-2xl tracking-tight text-cream mb-2">{label}</h3>
              <p className="text-muted text-sm leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CATEGORY CHIPS ───────────────────────────────────────── */}
      <section className="py-14 px-6 md:px-16">
        <div className="max-w-6xl mx-auto">
          <p className="font-display text-orange text-sm tracking-[0.2em] mb-6 reveal">EXPLORE BY CATEGORY</p>
          <div className="flex flex-wrap gap-3 reveal">
            <Link
              to="/products"
              className="px-5 py-2.5 border border-s3 rounded text-cream text-sm tracking-label uppercase hover:border-orange hover:text-orange transition-colors"
            >
              All Products
            </Link>
            {categoryChips.map(({ label, to }) => (
              <Link
                key={label}
                to={to}
                className="px-5 py-2.5 border border-s3 rounded text-cream text-sm tracking-label uppercase hover:border-orange hover:text-orange transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRENCH TEASER ────────────────────────────────────────── */}
      <section className="bg-s1 hairline-t py-20 px-6 md:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="w-12 h-0.5 bg-orange mb-8 reveal" aria-hidden="true" />
          <blockquote className="font-display text-4xl md:text-5xl text-cream leading-tight tracking-tight mb-8 reveal">
            "BUILT BOTTOM-UP FROM THE TRENCH. IF IT BREAKS, SOMEONE IN THE WEEDS PAYS FOR IT — SO IT DOESN'T BREAK."
          </blockquote>
          <div className="flex items-center gap-4 reveal">
            <span className="text-muted text-sm">Trench Design</span>
            <div className="flex-1 h-px bg-s3" />
            <Link to="/trench" className="text-orange text-sm tracking-label uppercase hover:underline">
              The Philosophy →
            </Link>
          </div>
        </div>
      </section>

      {/* ── ENGINE TEASER ────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="font-display text-orange text-sm tracking-[0.2em] mb-4 reveal">THE ENGINE</p>
            <h2 className="font-display text-5xl md:text-6xl text-cream leading-none tracking-tight mb-6 reveal">
              EXPO OS + CONRAD
            </h2>
            <p className="text-muted leading-relaxed mb-8 reveal">
              One kernel under every app. Conrad — the master brain — knows your operation, remembers everything, and keeps the whole house running.
            </p>
            <LinkButton to="/engine" variant="outline" className="reveal">
              Explore the Platform
            </LinkButton>
          </div>

          <div className="relative reveal">
            <div className="bg-s1 border border-s3 rounded-lg p-6 font-mono text-sm">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-orange" />
                <span className="text-muted text-xs tracking-label">EXPO OS · ACTIVE</span>
              </div>
              <div className="space-y-2 text-muted">
                <p><span className="text-orange">→</span> Conrad initialized</p>
                <p><span className="text-orange">→</span> 16 apps connected</p>
                <p><span className="text-orange">→</span> Operator context loaded</p>
                <p><span className="text-orange">→</span> Cross-app intelligence: ON</p>
                <p className="mt-4 text-cream">
                  <span className="text-orange">$</span> How can I help today?
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BAND ─────────────────────────────────────────────── */}
      <section className="bg-orange py-16 px-6 md:px-16">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="font-display text-4xl md:text-5xl text-obsidian leading-none tracking-tight mb-2">
              READY TO GET IN?
            </h2>
            <p className="text-obsidian/70 text-sm">Demo · Partner · Invest · Just look around.</p>
          </div>
          <LinkButton to="/get-in" variant="ghost" size="lg" className="border-obsidian text-obsidian hover:bg-obsidian hover:text-orange">
            Get In Touch
          </LinkButton>
        </div>
      </section>
    </>
  )
}
