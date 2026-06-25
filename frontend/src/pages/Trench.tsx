const pillars = [
  {
    number: '01',
    title: 'Bottom-Up, Always',
    body: 'Every feature starts with a real constraint from a real kitchen. We do not design for a theoretical operator — we design for the person who built the Trench.',
  },
  {
    number: '02',
    title: 'Perfection as Responsibility',
    body: "If the software fails, someone in the weeds pays for it. The dishwasher misses a ticket. The line cook sends the wrong allergen. The owner eats the comp. That's not abstract — it's the actual cost of bad software. So we build like our name is on the line. Because it is.",
  },
  {
    number: '03',
    title: 'The Operator is the Expert',
    body: "We are not here to tell operators how to run their kitchens. We are here to give them tools worthy of what they already know. The software adapts to the Trench — the Trench does not adapt to the software.",
  },
  {
    number: '04',
    title: "No Feature for Feature's Sake",
    body: 'A line cook does not have time to learn a new paradigm between tickets. Every tap, every screen, every workflow must earn its place. If it does not make the operator faster, safer, or more profitable — it does not ship.',
  },
  {
    number: '05',
    title: 'The Whole House, Not the Corner Office',
    body: "Most hospitality software is built for ownership and management. Trench Design builds for the person working the station. When the person on the line wins, the whole house wins.",
  },
]

export default function Trench() {
  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section className="grain relative bg-obsidian px-6 md:px-16 py-24 hairline-b overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-orange" aria-hidden="true" />
        <div className="max-w-4xl">
          <p className="font-display text-orange text-sm tracking-[0.25em] mb-6 reveal">PHILOSOPHY</p>
          <h1 className="font-display text-6xl md:text-8xl text-cream leading-none tracking-tightest mb-8 reveal">
            THE TRENCH
          </h1>
          <p className="text-xl text-muted leading-relaxed max-w-2xl reveal">
            Trench Design is not a methodology. It is a commitment. Software built by people who have stood where the operator stands — and who have to live with what they ship.
          </p>
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="px-6 md:px-16 py-20 bg-s1 hairline-b">
        <div className="max-w-3xl mx-auto">
          <div className="w-12 h-0.5 bg-orange mb-10 reveal" aria-hidden="true" />
          <div className="space-y-6 text-lg text-muted leading-relaxed">
            <p className="text-cream text-2xl font-medium reveal">
              The trench is real.
            </p>
            <p className="reveal">
              Not a metaphor. Not a branding choice. The trench is the prep kitchen at 9 AM when you are 47 covers deep and the walk-in thermometer is reading wrong. It is the food truck window at noon in July with a line to the parking lot and a printer jam. It is the POS that freezes on Friday night because someone updated the firmware.
            </p>
            <p className="reveal">
              Most hospitality software is built by people who have never stood in it.
            </p>
            <p className="reveal">
              They understand the market. They understand the category. They have done the user research. They have built a clean product with a beautiful onboarding flow and a great demo.
            </p>
            <p className="reveal">
              And then Friday night hits, and it fails. And nobody in that office has to clean up the mess.
            </p>
            <p className="text-cream text-xl font-medium reveal">
              We build like we are still in the weeds. Because we were.
            </p>
            <p className="reveal">
              Blue Collar Apps Co. was founded by someone who has 40+ years on the line. CIA-trained. Every product in this house starts with a problem that has been lived, not imagined. That is what Trench Design means.
            </p>
            <p className="reveal">
              Built bottom-up from the trench. If it breaks, someone in the weeds pays for it — so it does not break.
            </p>
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="px-6 md:px-16 py-20">
        <div className="max-w-6xl mx-auto">
          <p className="font-display text-orange text-sm tracking-[0.25em] mb-12 reveal">THE PILLARS</p>

          <div className="space-y-0 divide-y divide-s3">
            {pillars.map(({ number, title, body }, i) => (
              <div
                key={number}
                className="py-10 grid md:grid-cols-[120px_1fr] gap-6 reveal"
                style={{ transitionDelay: `${i * 0.06}s` }}
              >
                <span className="font-display text-5xl text-s3 leading-none">{number}</span>
                <div>
                  <h3 className="font-display text-3xl text-cream tracking-tight mb-3">{title}</h3>
                  <p className="text-muted leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PULL QUOTE */}
      <section className="bg-orange py-20 px-6 md:px-16">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-display text-5xl md:text-6xl text-obsidian leading-tight tracking-tight">
            "THE PERSON WHO BUILT IT HAS ACTUALLY WORKED THE TRENCH."
          </p>
          <p className="text-obsidian/60 mt-6 text-sm tracking-label uppercase">
            Trench Design — Blue Collar Apps Co.
          </p>
        </div>
      </section>
    </div>
  )
}
