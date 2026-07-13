import { useInView } from '../hooks/useInView.js'
import sortingImage from '../assets/sorting-conveyor.png'
import beanImage from '../assets/cacao-beans-closeup.png'

const steps = [
  {
    num: '01',
    title: 'Cacao Bean Fermentation Monitoring',
    description: 'Real-time environmental monitoring ensures optimal fermentation conditions.',
    sensors: ['Temperature sensors', 'Humidity sensors', 'pH monitoring', 'Gas/volatile compound sensors', 'Weight monitoring'],
    image: null,
    type: 'sensors',
  },
  {
    num: '02',
    title: 'AI Quality Inspection',
    description: 'Computer vision analyzes each bean for color, shape, defects, and fermentation level.',
    features: ['Color analysis', 'Shape detection', 'Defect identification', 'Fermentation level classification', 'Machine learning quality prediction'],
    classifications: [
      { label: 'Fully Fermented', color: 'bg-forest/20 text-forest-light border-forest/30' },
      { label: 'Partially Fermented', color: 'bg-amber-gold/20 text-amber-gold border-amber-gold/30' },
      { label: 'Under Fermented', color: 'bg-cacao-700/20 text-cream border-cacao-700/30' },
      { label: 'Defective Bean', color: 'bg-red-900/20 text-red-400 border-red-900/30' },
    ],
    image: beanImage,
    type: 'ai',
  },
  {
    num: '03',
    title: 'Automated Sorting System',
    description: 'AI-driven conveyor system routes beans to quality-based collection containers.',
    sorting: [
      { label: 'Premium Grade Beans', color: 'text-amber-gold' },
      { label: 'Standard Grade Beans', color: 'text-forest-light' },
      { label: 'Rejected Beans', color: 'text-metallic' },
    ],
    image: sortingImage,
    type: 'sorting',
  },
]

function SensorBox() {
  const sensors = steps[0].sensors
  return (
    <div className="relative mx-auto max-w-sm">
      <div className="glass rounded-2xl p-6 glow-green">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm font-medium text-forest-light">Smart Fermentation Box</span>
          <span className="flex items-center gap-1.5 text-xs text-forest-light">
            <span className="h-2 w-2 rounded-full bg-forest-light animate-pulse-glow" />
            Live
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {sensors.map((s, i) => (
            <div key={s} className="rounded-lg bg-cacao-900/30 px-3 py-2 text-xs dark:bg-cacao-950/50">
              <div className="mb-1 text-cream/50">{s}</div>
              <div className="h-1.5 overflow-hidden rounded-full bg-cacao-800">
                <div className="h-full rounded-full bg-forest-light animate-pulse-glow" style={{ width: `${[72, 85, 68, 91, 78][i]}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ConveyorAnimation() {
  const beans = Array.from({ length: 12 }, (_, i) => i)
  return (
    <div className="relative overflow-hidden rounded-xl bg-cacao-900/50 p-4 dark:bg-cacao-950/70">
      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="text-amber-gold">AI Camera Scanner</span>
        <span className="text-forest-light">Active</span>
      </div>
      <div className="relative h-16 overflow-hidden rounded-lg border border-cacao-700/50 bg-cacao-800/50">
        <div className="absolute inset-y-0 flex animate-conveyor items-center gap-6 px-4">
          {[...beans, ...beans].map((_, i) => (
            <div key={i} className="h-8 w-8 shrink-0 rounded-full bg-gradient-to-br from-cacao-700 to-cacao-900 border border-amber-gold/20" />
          ))}
        </div>
        <div className="absolute inset-y-0 left-1/2 w-0.5 bg-forest-light/60 animate-pulse-glow" />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
        {steps[2].sorting.map((s) => (
          <div key={s.label} className="rounded-lg bg-cacao-900/40 px-2 py-2 dark:bg-cacao-950/60">
            <div className={`font-semibold ${s.color}`}>{s.label.split(' ')[0]}</div>
            <div className="text-cream/40">{s.label.split(' ').slice(1).join(' ')}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Overview() {
  const [ref, visible] = useInView()

  return (
    <section id="overview" className="section-padding bg-cacao-900/5 dark:bg-cacao-900/20">
      <div ref={ref} className={`mx-auto max-w-7xl ${visible ? 'reveal visible' : 'reveal'}`}>
        <div className="mb-16 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-amber-gold">System Overview</span>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Complete Workflow Pipeline</h2>
          <p className="mx-auto mt-4 max-w-2xl text-cacao-700 dark:text-cream/60">
            From fermentation monitoring to AI inspection and automated sorting — a fully integrated quality assurance system.
          </p>
        </div>

        <div className="space-y-24">
          {steps.map((step, idx) => (
            <div key={step.num} className={`grid items-center gap-10 lg:grid-cols-2 ${idx % 2 === 1 ? 'lg:[direction:rtl]' : ''}`}>
              <div className={idx % 2 === 1 ? 'lg:[direction:ltr]' : ''}>
                <span className="text-5xl font-bold text-amber-gold/20">{step.num}</span>
                <h3 className="mt-2 text-2xl font-bold">{step.title}</h3>
                <p className="mt-3 text-cacao-700 dark:text-cream/60">{step.description}</p>

                {step.type === 'sensors' && (
                  <ul className="mt-4 space-y-2">
                    {step.sensors.map((s) => (
                      <li key={s} className="flex items-center gap-2 text-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-forest-light" />
                        {s}
                      </li>
                    ))}
                  </ul>
                )}

                {step.type === 'ai' && (
                  <>
                    <ul className="mt-4 space-y-2">
                      {step.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-gold" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {step.classifications.map((c) => (
                        <span key={c.label} className={`rounded-full border px-3 py-1 text-xs font-medium ${c.color}`}>
                          {c.label}
                        </span>
                      ))}
                    </div>
                  </>
                )}

                {step.type === 'sorting' && (
                  <ul className="mt-4 space-y-2">
                    {['AI camera scanner', 'Servo-controlled sorting gates', 'Separate collection containers', 'Quality-based classification'].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-gold" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className={idx % 2 === 1 ? 'lg:[direction:ltr]' : ''}>
                {step.type === 'sensors' && <SensorBox />}
                {step.type === 'ai' && step.image && (
                  <div className="relative overflow-hidden rounded-2xl border border-amber-gold/20">
                    <img src={step.image} alt="AI cacao bean inspection" className="aspect-video w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-cacao-950/50 to-transparent" />
                    <div className="absolute inset-x-4 top-4 h-0.5 bg-forest-light/80 animate-scan-line" />
                    <div className="absolute bottom-4 left-4 right-4 glass rounded-lg p-3 text-xs">
                      <div className="flex justify-between">
                        <span>AI Analysis</span>
                        <span className="text-forest-light">96% Confidence</span>
                      </div>
                    </div>
                  </div>
                )}
                {step.type === 'sorting' && (
                  step.image ? (
                    <div className="space-y-4">
                      <div className="overflow-hidden rounded-2xl border border-amber-gold/20">
                        <img src={step.image} alt="Automated sorting conveyor" className="aspect-video w-full object-cover" />
                      </div>
                      <ConveyorAnimation />
                    </div>
                  ) : (
                    <ConveyorAnimation />
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
