import { Link } from 'react-router-dom'
import Logo from '../icons/Logo'

export default function Footer() {
  return (
    <footer className="hidden md:block bg-s1 hairline-t mt-auto">
      <div className="max-w-6xl mx-auto px-8 py-12">
        <div className="grid grid-cols-4 gap-8 mb-10">
          <div className="col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <Logo size={28} />
              <span className="font-display text-lg tracking-widest text-cream">BCA</span>
            </Link>
            <p className="text-muted text-sm leading-relaxed">
              Hospitality software built from the trenches.
            </p>
            <p className="text-orange text-xs tracking-label uppercase mt-3">
              Operator-built. From the trench.
            </p>
          </div>

          <div>
            <h3 className="font-display tracking-widest text-sm text-cream mb-4">Products</h3>
            <ul className="space-y-2 text-sm text-muted">
              {['Footruck Apollo', 'CapKids', 'AllergenShield', 'Venue IQ', 'FUSEBOX', 'DUSK'].map((p) => (
                <li key={p}>
                  <Link to="/products" className="hover:text-cream transition-colors">{p}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display tracking-widest text-sm text-cream mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-muted">
              {[
                { label: 'The Trench', to: '/trench' },
                { label: 'The Founder', to: '/founder' },
                { label: 'The Engine', to: '/engine' },
                { label: 'What We Believe', to: '/believe' },
                { label: 'About / Press', to: '/about' },
              ].map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className="hover:text-cream transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display tracking-widest text-sm text-cream mb-4">Connect</h3>
            <ul className="space-y-2 text-sm text-muted">
              {[
                { label: 'Request a Demo', to: '/get-in' },
                { label: 'Partner With Us', to: '/get-in' },
                { label: 'Invest', to: '/get-in' },
                { label: 'Contact', to: '/about' },
              ].map(({ label, to }) => (
                <li key={label}>
                  <Link to={to} className="hover:text-cream transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="hairline-t pt-6 flex items-center justify-between text-muted text-xs">
          <span>&copy; {new Date().getFullYear()} Blue Collar Apps Co. All rights reserved.</span>
          <span className="font-display tracking-widest text-orange/60">TRENCH DESIGN</span>
        </div>
      </div>
    </footer>
  )
}
