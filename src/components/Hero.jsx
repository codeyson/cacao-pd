import { Link } from 'react-router-dom'
import heroImage from '../assets/hero-fermentation-chamber.png'
import { IconChip } from './Icons.jsx'

const indicators = [
  'AI Vision Detection',
  'IoT Sensor Monitoring',
  'Automated Quality Classification',
  'Real-Time Fermentation Analytics',
]

const hudMetrics = [
  { label: 'Temperature', value: '45°C', x: '8%', y: '18%' },
  { label: 'Humidity', value: '85%', x: '72%', y: '12%' },
  { label: 'pH Level', value: '5.2', x: '78%', y: '55%' },
  { label: 'Fermentation Index', value: '92', x: '5%', y: '62%' },
  { label: 'Quality Score', value: '88%', x: '42%', y: '78%' },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-b from-cacao-950/80 via-cacao-900/60 to-cacao-950 dark:from-cacao-950 dark:via-cacao-900/80 dark:to-cacao-950" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <div className="animate-fade-up space-y-6">
          <div className="flex flex-wrap gap-2">
            {indicators.map((item, i) => (
              <IconChip
                key={item}
                className="glass border-amber-gold/20 text-cream animate-float"
                style={{ animationDelay: `${i * 0.5}s` }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-forest-light animate-pulse-glow" />
                {item}
              </IconChip>
            ))}
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-[3.25rem]">
            Smart Cacao Fermentation Monitoring and{' '}
            <span className="text-gradient">AI-Based Quality Sorting</span> System
          </h1>

          <p className="max-w-xl text-lg text-cream/70 dark:text-cream/60">
            An intelligent agricultural automation platform that analyzes cacao fermentation conditions,
            detects bean quality, and improves consistency through IoT monitoring and artificial intelligence.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              to="/dashboard"
              className="rounded-xl bg-amber-gold px-6 py-3 font-semibold text-cacao-950 transition hover:bg-amber-light glow-amber"
            >
              View System Dashboard
            </Link>
            <a
              href="#technology"
              className="rounded-xl border border-amber-gold/30 px-6 py-3 font-semibold text-amber-gold transition hover:bg-amber-gold/10"
            >
              Explore Technology
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-2xl border border-amber-gold/20 glow-amber">
            <img
              src={heroImage}
              alt="Intelligent cacao fermentation chamber with IoT sensors"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cacao-950/60 to-transparent" />

            {hudMetrics.map((m) => (
              <div
                key={m.label}
                className="absolute glass-strong rounded-lg px-3 py-2 text-xs animate-pulse-glow"
                style={{ left: m.x, top: m.y }}
              >
                <div className="text-cream/60">{m.label}</div>
                <div className="text-lg font-bold text-amber-gold">{m.value}</div>
              </div>
            ))}

            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-forest-light to-transparent animate-scan-line opacity-60" />
          </div>
        </div>
      </div>
    </section>
  )
}
