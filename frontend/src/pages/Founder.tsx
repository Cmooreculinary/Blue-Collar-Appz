import { useState } from 'react'
import { LinkButton } from '../components/ui/Button'

const timeline = [
  { year: '1980s', event: 'Entered professional kitchens. Began the Trench.' },
  { year: 'CIA', event: 'Culinary Institute of America. CIA-trained technique meets operator reality.' },
  { year: '2000s', event: 'Decades of operation across restaurant, catering, hotel F&B, and food truck formats.' },
  { year: '2020s', event: 'Founded Blue Collar Apps Co. Built the software the industry should have had all along.' },
  { year: 'Now', event: 'A growing house of operator-built apps. One ecosystem. All from the Trench.' },
]

export default function Founder() {
  const [memoirOpen, setMemoirOpen] = useState(false)

  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section className="grain relative bg-obsidian px-6 md:px-16 py-24 hairline-b overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-orange" aria-hidden="true" />

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="font-display text-orange text-sm tracking-[0.25em] mb-6 reveal">THE FOUNDER</p>
            <h1 className="font-display text-6xl md:text-7xl text-cream leading-none tracking-tightest mb-6 reveal">
              CHEF CHRISTOPHER MOORE
            </h1>
            <p className="text-xl text-muted leading-relaxed reveal">
              CIA-trained. 40+ years on the line. Blue Collar Apps Co. is what happens when the person building the software has actually worked the Trench.
            </p>
          </div>

          {/* Portrait slot */}
          <div className="reveal">
            <div className="aspect-[3/4] bg-s1 border border-s3 rounded-lg flex items-end p-6 relative overflow-hidden">
              {/* Placeholder portrait treatment */}
              <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                <svg viewBox="0 0 200 260" className="w-48 opacity-10" fill="none">
                  <circle cx="100" cy="80" r="50" fill="#EC5B13" />
                  <path d="M20 260 Q100 160 180 260Z" fill="#EC5B13" />
                </svg>
              </div>
              <div className="relative z-10">
                <p className="font-display text-3xl text-cream">CHEF CHRISTOPHER MOORE</p>
                <p className="text-muted text-sm mt-1">CIA-trained · 40+ years</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BIO */}
      <section className="px-6 md:px-16 py-20 bg-s1 hairline-b">
        <div className="max-w-3xl mx-auto">
          <div className="w-12 h-0.5 bg-orange mb-10 reveal" aria-hidden="true" />
          <div className="space-y-6 text-lg text-muted leading-relaxed">
            <p className="text-cream text-xl font-medium reveal">
              Every product starts with a real problem Christopher has lived — not a market deck.
            </p>
            <p className="reveal">
              Chef Christopher Moore spent four decades in professional kitchens before writing a single line of code. CIA-trained, with experience ranging from independent restaurants to catering at scale to mobile food operations — he has worked every station in the house.
            </p>
            <p className="reveal">
              That background is not a differentiator. It is the product. Blue Collar Apps Co. exists because Christopher got tired of watching operators fail due to tools built by people who had never stood in a walk-in at midnight, never run a food truck window in August, never read a ticket rail that was four deep on a Saturday.
            </p>
            <p className="reveal">
              The software in this house is built with the same standard he holds in the kitchen: if it is not ready, it does not go out.
            </p>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="px-6 md:px-16 py-20">
        <div className="max-w-4xl mx-auto">
          <p className="font-display text-orange text-sm tracking-[0.25em] mb-12 reveal">THE LINE</p>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[3.5rem] top-0 bottom-0 w-px bg-s3 hidden md:block" aria-hidden="true" />

            <div className="space-y-8">
              {timeline.map(({ year, event }, i) => (
                <div
                  key={year}
                  className="grid md:grid-cols-[112px_1fr] gap-4 md:gap-8 items-start reveal"
                  style={{ transitionDelay: `${i * 0.07}s` }}
                >
                  <div className="flex md:flex-col items-center md:items-end gap-3 md:gap-0">
                    <span className="font-display text-xl text-orange">{year}</span>
                    <div className="md:hidden flex-1 h-px bg-s3" aria-hidden="true" />
                  </div>
                  <div className="relative md:pl-8">
                    <div className="hidden md:block absolute left-[-1px] top-2.5 w-3 h-3 rounded-full border-2 border-orange bg-obsidian" aria-hidden="true" />
                    <p className="text-cream leading-relaxed">{event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MEMOIR TEASER */}
      <section className="px-6 md:px-16 pb-20">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => setMemoirOpen(!memoirOpen)}
            className="w-full text-left bg-s1 border border-s3 rounded-lg p-6 hover:border-orange transition-colors group"
            aria-expanded={memoirOpen}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-display text-orange text-xs tracking-[0.2em] mb-1">COMING SOON</p>
                <h3 className="font-display text-3xl text-cream group-hover:text-orange transition-colors">
                  The Hole in the Wall
                </h3>
                <p className="text-muted text-sm mt-1">A memoir from the Trench</p>
              </div>
              <span
                className={`text-orange transition-transform duration-300 ${memoirOpen ? 'rotate-45' : ''}`}
                aria-hidden="true"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </span>
            </div>
          </button>

          {memoirOpen && (
            <div className="bg-s2 border border-s3 border-t-0 rounded-b-lg p-6 -mt-px">
              <p className="text-muted leading-relaxed mb-6">
                <em>The Hole in the Wall</em> is Christopher Moore's memoir — 40 years of kitchens, operators, failures, and the lessons you can only learn by working the line. From CIA training to founding Blue Collar Apps Co., it's the story behind every product in this house. Coming soon.
              </p>
              <LinkButton to="/get-in" variant="outline" size="sm">
                Get Notified at Launch
              </LinkButton>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
