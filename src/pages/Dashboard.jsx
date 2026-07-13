import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import RadialGauge from '../components/RadialGauge.jsx'
import LiveChart from '../components/LiveChart.jsx'
import CameraFeed from '../components/CameraFeed.jsx'
import BeanFeed from '../components/BeanFeed.jsx'
import Analytics from '../components/Analytics.jsx'
import { useLiveData } from '../hooks/useLiveData.js'

const alertStyles = {
  warning: 'border-amber-gold/30 bg-amber-gold/10 text-amber-gold',
  success: 'border-forest/30 bg-forest/10 text-forest-light',
}

export default function Dashboard() {
  const data = useLiveData()

  return (
    <>
      <Navbar />
      <div className="min-h-screen pt-20">
        <div className="section-padding mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold">System Dashboard</h1>
              <p className="mt-1 text-sm text-cacao-700 dark:text-cream/50">
                Real-time fermentation monitoring and AI sorting analytics
              </p>
            </div>
            <Link
              to="/"
              className="rounded-lg border border-amber-gold/30 px-4 py-2 text-sm font-medium text-amber-gold transition hover:bg-amber-gold/10"
            >
              Back to Home
            </Link>
          </div>

          {/* Fermentation Panel */}
          <section className="mb-8">
            <h2 className="mb-4 text-xl font-semibold">Fermentation Monitoring</h2>
            <div className="glass rounded-2xl p-6">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
                <RadialGauge value={data.temperature} max={60} label="Temperature" unit="°C" color="#e8a33d" />
                <RadialGauge value={data.humidity} label="Humidity Level" unit="%" color="#2f6b3f" />
                <RadialGauge value={data.ph} max={7} label="pH Level" unit="" color="#8a7a6a" />
                <RadialGauge value={data.fermentationTime} max={96} label="Fermentation Time" unit="h" color="#e8a33d" />
                <RadialGauge value={data.fermentationProgress} label="Fermentation Progress" unit="%" color="#2f6b3f" />
              </div>

              <div className="mt-8">
                <h3 className="mb-3 text-sm font-medium text-cacao-700 dark:text-cream/50">Sensor Trends</h3>
                <LiveChart data={data.history} />
              </div>

              <div className="mt-6 space-y-2">
                <h3 className="text-sm font-medium text-cacao-700 dark:text-cream/50">Alerts</h3>
                {data.alerts.map((alert) => (
                  <div key={alert.message} className={`rounded-lg border px-4 py-2.5 text-sm ${alertStyles[alert.type]}`}>
                    {alert.message}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* AI Sorting Panel */}
          <section className="mb-8">
            <h2 className="mb-4 text-xl font-semibold">AI Sorting Dashboard</h2>
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="glass rounded-2xl p-6">
                <h3 className="mb-4 text-sm font-medium text-cacao-700 dark:text-cream/50">Live Camera Feed</h3>
                <CameraFeed bean={data.activeBean} />
              </div>
              <div className="glass rounded-2xl p-6">
                <h3 className="mb-4 text-sm font-medium text-cacao-700 dark:text-cream/50">Detected Beans</h3>
                <BeanFeed activeBean={data.activeBean} />
              </div>
            </div>
          </section>

          {/* Analytics */}
          <section>
            <h2 className="mb-4 text-xl font-semibold">Analytics</h2>
            <Analytics />
          </section>
        </div>
      </div>
    </>
  )
}
