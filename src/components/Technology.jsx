import { useInView } from '../hooks/useInView.js'
import { AIIcon, CloudIcon, GearIcon, SensorIcon } from './Icons.jsx'

const cards = [
  {
    icon: SensorIcon,
    title: 'IoT Architecture',
    description: 'ESP32-based sensor network collects fermentation parameters and sends data to the monitoring platform.',
  },
  {
    icon: AIIcon,
    title: 'Artificial Intelligence',
    description: 'Computer vision and machine learning models analyze cacao bean appearance and classify quality levels.',
  },
  {
    icon: CloudIcon,
    title: 'Cloud Database',
    description: 'Centralized storage enables historical analysis and production optimization.',
  },
  {
    icon: GearIcon,
    title: 'Automation',
    description: 'Smart actuators automatically separate beans according to AI classification.',
  },
]

export default function Technology() {
  const [ref, visible] = useInView()

  return (
    <section id="technology" className="section-padding">
      <div ref={ref} className={`mx-auto max-w-7xl ${visible ? 'reveal visible' : 'reveal'}`}>
        <div className="mb-16 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-amber-gold">Technology</span>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Powered by Advanced Tech Stack</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group glass rounded-2xl p-6 transition hover:border-amber-gold/30 hover:glow-amber"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-gold/10 text-amber-gold transition group-hover:bg-amber-gold/20">
                <Icon />
              </div>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-cacao-700 dark:text-cream/60">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
