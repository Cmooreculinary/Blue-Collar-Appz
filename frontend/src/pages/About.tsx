import { LinkButton } from '../components/ui/Button'

const contacts = [
  { label: 'General Inquiries', detail: 'Use the Get In form', to: '/get-in' },
  { label: 'Partnerships', detail: 'Use the Get In form', to: '/get-in' },
  { label: 'Press / Media', detail: 'Use the Get In form', to: '/get-in' },
  { label: 'Investor Relations', detail: 'Use the Get In form', to: '/get-in' },
]

const faqs = [
  {
    q: 'What is Blue Collar Apps Co.?',
    a: "A software company that builds hospitality and lifestyle apps from the operator's perspective. Every product in the house starts with a real problem lived by real operators — not a market analysis.",
  },
  {
    q: 'What is Trench Design?',
    a: 'Trench Design is the philosophy behind every product we ship. Software built bottom-up from real operational experience — where the person who built it has actually worked the trench. If it breaks, someone in the weeds pays for it — so it does not break.',
  },
  {
    q: 'Who is the founder?',
    a: "Chef Christopher Moore. CIA-trained with 40+ years in professional kitchens. He started Blue Collar Apps Co. because he was tired of watching operators struggle with tools built by people who had never stood in their kitchen.",
  },
  {
    q: 'How many products do you have?',
    a: 'We have multiple live products, several in active development, and a full pipeline of concepts. See the complete lineup on the Products page.',
  },
  {
    q: 'Can I partner or invest?',
    a: "Yes. Use the Get In form and select 'Partner' or 'Invest' as your intent. We'll be in touch within one business day.",
  },
]

export default function About() {
  return (
    <div className="min-h-screen">
      {/* HERO */}
      <section className="grain relative bg-obsidian px-6 md:px-16 py-24 hairline-b overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-orange" aria-hidden="true" />
        <div className="max-w-4xl">
          <p className="font-display text-orange text-sm tracking-[0.25em] mb-6 reveal">COMPANY</p>
          <h1 className="font-display text-6xl md:text-8xl text-cream leading-none tracking-tightest mb-6 reveal">
            ABOUT BCA
          </h1>
          <p className="text-xl text-muted leading-relaxed max-w-2xl reveal">
            Blue Collar Apps Co. is the software house for the working operator. Built from the trench. For the trench.
          </p>
        </div>
      </section>

      {/* MISSION */}
      <section className="px-6 md:px-16 py-20 bg-s1 hairline-b">
        <div className="max-w-4xl mx-auto">
          <div className="w-12 h-0.5 bg-orange mb-8 reveal" aria-hidden="true" />
          <div className="space-y-6 text-muted text-lg leading-relaxed">
            <p className="text-cream text-xl reveal">
              Blue Collar Apps Co. exists because the operators who work the hardest have historically been the last to get good software.
            </p>
            <p className="reveal">
              Hospitality tech has been dominated by big-ticket POS systems, clunky legacy platforms, and venture-backed apps built by people who have never worked a service. The people who actually run kitchens, food trucks, venues, and bars have been making do with tools that do not understand their reality.
            </p>
            <p className="reveal">
              We are changing that — one operator-built product at a time.
            </p>
          </div>
        </div>
      </section>

      {/* FAST FACTS */}
      <section className="px-6 md:px-16 py-20">
        <div className="max-w-6xl mx-auto">
          <p className="font-display text-orange text-sm tracking-[0.25em] mb-10 reveal">BY THE NUMBERS</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { stat: '40+', label: 'Years on the line' },
              { stat: 'CIA', label: 'Culinary training' },
              { stat: '16+', label: 'Products in pipeline' },
              { stat: '1', label: 'Unified ecosystem' },
            ].map(({ stat, label }, i) => (
              <div
                key={label}
                className="bg-s1 border border-s3 rounded-lg p-6 reveal"
                style={{ transitionDelay: `${i * 0.07}s` }}
              >
                <p className="font-display text-5xl text-orange tracking-tight">{stat}</p>
                <p className="text-muted text-sm mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 md:px-16 py-20 bg-s1 hairline-t hairline-b">
        <div className="max-w-4xl mx-auto">
          <p className="font-display text-orange text-sm tracking-[0.25em] mb-10 reveal">FAQ</p>
          <div className="space-y-0 divide-y divide-s3">
            {faqs.map(({ q, a }, i) => (
              <div key={q} className="py-8 reveal" style={{ transitionDelay: `${i * 0.05}s` }}>
                <h3 className="font-display text-xl text-cream tracking-tight mb-3">{q}</h3>
                <p className="text-muted leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="px-6 md:px-16 py-20">
        <div className="max-w-6xl mx-auto">
          <p className="font-display text-orange text-sm tracking-[0.25em] mb-10 reveal">CONTACT</p>
          <div className="grid sm:grid-cols-2 gap-5 mb-10">
            {contacts.map(({ label, detail, to }) => (
              <a
                key={label}
                href={to}
                className="block bg-s1 border border-s3 rounded-lg p-5 hover:border-orange transition-colors group reveal"
              >
                <p className="font-display text-xl text-cream tracking-tight group-hover:text-orange transition-colors">
                  {label}
                </p>
                <p className="text-muted text-sm mt-1">{detail}</p>
              </a>
            ))}
          </div>
          <div className="reveal">
            <LinkButton to="/get-in" size="lg">
              Open the Get In Form
            </LinkButton>
          </div>
        </div>
      </section>

      {/* PRESS NOTE */}
      <section className="bg-s1 hairline-t px-6 md:px-16 py-12">
        <div className="max-w-4xl mx-auto">
          <p className="font-display text-sm text-muted tracking-[0.2em] uppercase mb-2">Press & Media</p>
          <p className="text-muted text-sm leading-relaxed max-w-xl">
            For press inquiries, interview requests, or media kits — use the Get In form with "Press / Media" in the message field. We respond to all press requests within 24 hours.
          </p>
        </div>
      </section>
    </div>
  )
}
