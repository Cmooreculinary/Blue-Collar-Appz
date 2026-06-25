import { useState } from 'react'

const FAITH_ENABLED = import.meta.env.VITE_ENABLE_VALUES_FAITH === 'true'

const coreValues = [
  {
    title: 'The Operator Comes First',
    body: 'Every decision in this house runs through one filter: does this make the operator\'s life better? Not the investor\'s deck. Not the demo. The person in the weeds at 11 PM on a Saturday.',
  },
  {
    title: 'Work Worth Doing',
    body: 'We build software that earns its place in people\'s operations. No bloatware. No features for features\' sake. Everything ships because it solves a real problem — or it does not ship.',
  },
  {
    title: 'Earned Confidence',
    body: 'We do not claim authority we have not earned. We claim it because 40+ years of professional kitchen experience earned it. If we do not know something, we say so. If we do know something, we stand behind it.',
  },
  {
    title: 'The Long Game',
    body: 'We are not building for an exit. We are building an institution — the software house for the working operator, built to outlast trends and survive the hard years.',
  },
  {
    title: 'Accountability, Always',
    body: 'When it breaks, we fix it. No finger-pointing. No excuses. The same standard we hold in the kitchen applies to the code. If it goes out under our name, it works.',
  },
]

const faithValues = [
  {
    title: 'Purpose Beyond Profit',
    body: "This work is not only about building a business. It is about giving operators — the people who work the hardest for the least recognition — tools worthy of their effort. That is a calling, not just a category.",
  },
  {
    title: 'Serving as a Form of Leadership',
    body: 'The greatest operators in any kitchen know that leadership means serving the people you lead. Blue Collar Apps Co. is built on the same principle: our job is to serve the operator, not the other way around.',
  },
  {
    title: 'Integrity Over Everything',
    body: 'Christopher Moore operates openly from a faith foundation. That means the same person shows up in the board room, the kitchen, and this page. We do not have two versions of our values.',
  },
]

export default function Believe() {
  const [faithOpen, setFaithOpen] = useState(false)

  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section className="grain relative bg-obsidian px-6 md:px-16 py-24 hairline-b overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-orange" aria-hidden="true" />
        <div className="max-w-4xl">
          <p className="font-display text-orange text-sm tracking-[0.25em] mb-6 reveal">VALUES</p>
          <h1 className="font-display text-6xl md:text-8xl text-cream leading-none tracking-tightest mb-6 reveal">
            WHAT WE BELIEVE
          </h1>
          <p className="text-xl text-muted leading-relaxed max-w-2xl reveal">
            These are not aspirational statements. They are the constraints we operate under — the things we refuse to compromise.
          </p>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="px-6 md:px-16 py-20">
        <div className="max-w-4xl mx-auto divide-y divide-s3">
          {coreValues.map(({ title, body }, i) => (
            <div
              key={title}
              className="py-10 reveal"
              style={{ transitionDelay: `${i * 0.06}s` }}
            >
              <h2 className="font-display text-3xl text-cream tracking-tight mb-3">{title}</h2>
              <p className="text-muted leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAITH SECTION — TOGGLEABLE */}
      {FAITH_ENABLED && (
        <section className="px-6 md:px-16 pb-20">
          <div className="max-w-4xl mx-auto">
            <div className="bg-s1 border border-s3 rounded-lg overflow-hidden">
              <button
                onClick={() => setFaithOpen(!faithOpen)}
                className="w-full text-left px-6 py-5 flex items-center justify-between hover:bg-s2 transition-colors"
                aria-expanded={faithOpen}
              >
                <div>
                  <span className="text-xs text-orange tracking-label uppercase block mb-1">Faith & Foundation</span>
                  <span className="font-display text-2xl text-cream tracking-tight">Christopher's Deeper Why</span>
                </div>
                <span
                  className={`text-orange transition-transform duration-300 ${faithOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 8l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>

              {faithOpen && (
                <div className="px-6 pb-8 border-t border-s3">
                  <p className="text-muted text-sm leading-relaxed my-6">
                    Christopher Moore operates openly from a faith foundation. The following values are not separate from the business — they are the reason the business exists.
                  </p>
                  <div className="space-y-6">
                    {faithValues.map(({ title, body }) => (
                      <div key={title}>
                        <h3 className="font-display text-xl text-cream tracking-tight mb-2">{title}</h3>
                        <p className="text-muted text-sm leading-relaxed">{body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* CLOSING */}
      <section className="bg-s1 hairline-t px-6 md:px-16 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-12 h-0.5 bg-orange mx-auto mb-8 reveal" aria-hidden="true" />
          <p className="font-display text-4xl md:text-5xl text-cream leading-tight tracking-tight mb-6 reveal">
            "OPERATOR-BUILT. THAT'S NOT MARKETING. THAT'S A STANDARD."
          </p>
          <p className="text-muted text-sm tracking-label uppercase reveal">
            Blue Collar Apps Co. — Christopher Moore
          </p>
        </div>
      </section>
    </div>
  )
}
