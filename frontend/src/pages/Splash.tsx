import { useState, useEffect } from 'react'
import Logo from '../components/icons/Logo'

export default function Splash() {
  const [phase, setPhase] = useState<'flare' | 'logo' | 'out'>('flare')

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('logo'), 300)
    const t2 = setTimeout(() => setPhase('out'), 1500)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  return (
    <div
      className={`fixed inset-0 bg-obsidian flex items-center justify-center z-50 transition-opacity duration-500 ${
        phase === 'out' ? 'opacity-0' : 'opacity-100'
      }`}
      aria-label="Loading Blue Collar Apps Co."
      role="status"
    >
      {/* Ignition flare */}
      <div
        className={`absolute w-40 h-40 rounded-full bg-orange/20 transition-all duration-700 ${
          phase === 'flare'
            ? 'scale-0 opacity-100'
            : 'scale-[4] opacity-0'
        }`}
        aria-hidden="true"
      />

      <div
        className={`flex flex-col items-center gap-5 transition-all duration-500 ${
          phase === 'flare' ? 'opacity-0 scale-90' : 'opacity-100 scale-100'
        }`}
      >
        <Logo size={64} />

        <div className="flex flex-col items-center gap-2">
          <span className="font-display text-5xl tracking-widest text-cream">
            BLUE COLLAR APPS
          </span>
          <span className="font-display text-2xl tracking-[0.4em] text-orange">CO.</span>
        </div>

        <div className="h-px w-20 bg-orange/60 mt-1" />

        <p className="text-muted text-xs tracking-label uppercase">
          From the trench
        </p>
      </div>
    </div>
  )
}
