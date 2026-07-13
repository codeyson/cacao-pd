import { useInView } from '../hooks/useInView.js'

const benefits = [
  { title: 'Improved Cacao Quality', desc: 'Consistent fermentation leads to superior flavor profiles and higher market value.' },
  { title: 'Reduced Manual Labor', desc: 'Automated inspection eliminates repetitive manual sorting tasks.' },
  { title: 'Faster Inspection Process', desc: 'AI classification processes thousands of beans per minute.' },
  { title: 'Consistent Fermentation Results', desc: 'IoT monitoring maintains optimal conditions throughout the fermentation cycle.' },
  { title: 'Data-Driven Farming', desc: 'Historical analytics enable continuous improvement and batch optimization.' },
]

export default function About() {
  const [ref, visible] = useInView()

  return (
    <section id="about" className="section-padding bg-cacao-900/5 dark:bg-cacao-900/20">
      <div ref={ref} className={`mx-auto max-w-7xl ${visible ? 'reveal visible' : 'reveal'}`}>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-amber-gold">About System</span>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Precision Agriculture for Premium Cacao</h2>
            <p className="mt-6 text-lg leading-relaxed text-cacao-700 dark:text-cream/60">
              This system aims to help cacao farmers and processors achieve consistent fermentation quality
              by reducing manual inspection errors and providing data-driven decisions.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { stat: '99.2%', label: 'Detection Accuracy' },
                { stat: '72h', label: 'Fermentation Cycle' },
                { stat: '10K+', label: 'Beans / Batch' },
              ].map((s) => (
                <div key={s.label} className="glass rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-amber-gold">{s.stat}</div>
                  <div className="mt-1 text-xs text-cacao-700 dark:text-cream/50">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {benefits.map((b, i) => (
              <div key={b.title} className="glass flex gap-4 rounded-xl p-5 transition hover:border-amber-gold/20">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-forest/20 text-sm font-bold text-forest-light">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div>
                  <h3 className="font-semibold">{b.title}</h3>
                  <p className="mt-1 text-sm text-cacao-700 dark:text-cream/60">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
