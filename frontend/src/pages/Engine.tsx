import { LinkButton } from '../components/ui/Button'

const layers = [
  {
    name: 'EXPO OS',
    subtitle: 'The Kernel',
    description:
      'EXPO OS is the underlying operating system for every Blue Collar App. It provides shared infrastructure — authentication, data sync, notification routing, operator identity, and the event bus — so each app ships faster and works better together.',
    points: [
      'Unified operator identity across all apps',
      'Shared data layer — no re-entering information',
      'Cross-app event bus and notification routing',
      'Operator context: preferences, history, permissions',
      'API backbone for all product integrations',
    ],
  },
  {
    name: 'CONRAD',
    subtitle: 'The Master Brain',
    description:
      "Conrad is the AI layer named after Conrad Hilton — the hospitality pioneer who understood that a great operation runs on great systems. Conrad is the founder's assistant, the platform intelligence, and the voice that ties the whole house together.",
    points: [
      "Founder-level awareness of the operator's full business",
      'Cross-app intelligence: what happened in one app informs another',
      'Natural-language command layer for power operators',
      'Proactive alerts and recommendations, not just reactive responses',
      'Evolves with your operation — learns your patterns over time',
    ],
  },
]

export default function Engine() {
  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section className="grain relative bg-obsidian px-6 md:px-16 py-24 hairline-b overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-orange" aria-hidden="true" />

        {/* Circuit-board background art */}
        <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-[0.04] pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 500 600" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <circle cx="250" cy="300" r="120" stroke="#EC5B13" strokeWidth="1" />
            <circle cx="250" cy="300" r="80" stroke="#EC5B13" strokeWidth="1" />
            <circle cx="250" cy="300" r="40" stroke="#EC5B13" strokeWidth="1" />
            {[0,45,90,135,180,225,270,315].map((deg) => {
              const rad = deg * Math.PI / 180
              const x = 250 + 200 * Math.cos(rad)
              const y = 300 + 200 * Math.sin(rad)
              return <line key={deg} x1="250" y1="300" x2={x} y2={y} stroke="#EC5B13" strokeWidth="0.5" />
            })}
          </svg>
        </div>

        <div className="max-w-4xl relative z-[2]">
          <p className="font-display text-orange text-sm tracking-[0.25em] mb-6 reveal">PLATFORM / AGENTS</p>
          <h1 className="font-display text-6xl md:text-8xl text-cream leading-none tracking-tightest mb-6 reveal">
            THE ENGINE
          </h1>
          <p className="text-xl text-muted leading-relaxed max-w-2xl mb-10 reveal">
            Under every Blue Collar App runs a single kernel. Above it sits a single brain. Together, they are the operating system the whole house runs on.
          </p>

          {/* Terminal readout */}
          <div className="bg-s1/80 border border-s3 rounded-lg px-6 py-5 font-mono text-sm max-w-lg reveal">
            <div className="flex items-center gap-2 mb-4 border-b border-s3 pb-3">
              <div className="w-2.5 h-2.5 rounded-full bg-orange animate-pulse" aria-hidden="true" />
              <span className="text-muted text-xs tracking-label">EXPO OS v1.0 · ONLINE</span>
            </div>
            <div className="space-y-1.5 text-muted">
              <p><span className="text-orange">›</span> System boot complete</p>
              <p><span className="text-orange">›</span> Conrad: initialized</p>
              <p><span className="text-orange">›</span> Connected apps: 16</p>
              <p><span className="text-orange">›</span> Operator context: loaded</p>
              <p className="text-cream mt-3"><span className="text-orange">$</span> Conrad, ready.</p>
            </div>
          </div>
        </div>
      </section>

      {/* TWO-LAYER EXPLAINER */}
      <section className="px-6 md:px-16 py-20">
        <div className="max-w-6xl mx-auto space-y-16">
          {layers.map(({ name, subtitle, description, points }, i) => (
            <div
              key={name}
              className={`grid md:grid-cols-2 gap-12 items-start reveal ${i % 2 === 1 ? 'md:grid-flow-dense' : ''}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className={i % 2 === 1 ? 'md:col-start-2' : ''}>
                <span className="font-display text-orange text-xs tracking-[0.25em]">{subtitle}</span>
                <h2 className="font-display text-5xl text-cream tracking-tight leading-none mt-1 mb-6">{name}</h2>
                <p className="text-muted text-lg leading-relaxed mb-8">{description}</p>
                <ul className="space-y-3">
                  {points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-muted text-sm">
                      <span className="text-orange mt-0.5 flex-shrink-0" aria-hidden="true">→</span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={i % 2 === 1 ? 'md:col-start-1 md:row-start-1' : ''}>
                <div className="bg-s1 border border-s3 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-5">
                    <div className={`w-8 h-8 rounded flex items-center justify-center border ${
                      i === 0 ? 'border-orange/40 bg-orange/10' : 'border-emerald-400/40 bg-emerald-400/10'
                    }`} aria-hidden="true">
                      {i === 0 ? (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#EC5B13" strokeWidth="1.75">
                          <rect x="7" y="7" width="10" height="10" rx="1" />
                          <path d="M9 7V4M15 7V4M9 20v-3M15 20v-3M7 9H4M7 15H4M20 9h-3M20 15h-3" />
                        </svg>
                      ) : (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="1.75">
                          <circle cx="12" cy="12" r="4" />
                          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                        </svg>
                      )}
                    </div>
                    <span className="font-display text-xl text-cream tracking-tight">{name}</span>
                  </div>

                  {i === 0 ? (
                    <div className="space-y-2 text-xs font-mono text-muted">
                      <div className="flex justify-between border-b border-s3 pb-2">
                        <span>Auth</span><span className="text-orange">● active</span>
                      </div>
                      <div className="flex justify-between border-b border-s3 pb-2">
                        <span>Data sync</span><span className="text-orange">● active</span>
                      </div>
                      <div className="flex justify-between border-b border-s3 pb-2">
                        <span>Notifications</span><span className="text-orange">● active</span>
                      </div>
                      <div className="flex justify-between border-b border-s3 pb-2">
                        <span>Event bus</span><span className="text-orange">● active</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Partner APIs</span><span className="text-orange">● active</span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3 text-sm">
                      <div className="bg-s2 rounded px-3 py-2.5">
                        <span className="text-muted text-xs">Operator: </span>
                        <span className="text-cream">Chef Christopher Moore</span>
                      </div>
                      <div className="bg-s2 rounded px-3 py-2.5">
                        <span className="text-muted text-xs">Active apps: </span>
                        <span className="text-cream">Footruck Apollo, VaultSpace, FUSEBOX…</span>
                      </div>
                      <div className="bg-s2 rounded px-3 py-2.5 text-muted italic text-xs">
                        "Your food truck scored 23% higher revenue this week. Want me to update pricing recommendations?"
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ARCHITECTURE NOTE */}
      <section className="px-6 md:px-16 py-20 bg-s1 hairline-t hairline-b">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-display text-orange text-sm tracking-[0.25em] mb-6 reveal">BUILT TO LAST</p>
          <h2 className="font-display text-4xl md:text-5xl text-cream leading-tight tracking-tight mb-6 reveal">
            THE SAME STANDARD AS THE KITCHEN
          </h2>
          <p className="text-muted leading-relaxed max-w-2xl mx-auto mb-10 reveal">
            EXPO OS and Conrad are built on the same proven stack as our live products — FastAPI, MongoDB, React. Not a prototype. Not a pitch. A real architecture running real operations today.
          </p>
          <div className="flex flex-wrap justify-center gap-4 reveal">
            <LinkButton to="/products/expo-os-conrad">Learn More</LinkButton>
            <LinkButton to="/get-in" variant="ghost">Partner With Us</LinkButton>
          </div>
        </div>
      </section>
    </div>
  )
}
