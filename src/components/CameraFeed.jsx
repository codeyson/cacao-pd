import beanImage from '../assets/cacao-beans-closeup.png'

export default function CameraFeed({ bean }) {
  const statusColor = {
    good: 'text-forest-light',
    warn: 'text-amber-gold',
    bad: 'text-red-400',
  }

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-xl border border-forest/30">
        <img src={beanImage} alt="Live camera feed" className="aspect-video w-full object-cover" />
        <div className="absolute inset-0 bg-cacao-950/20" />
        <div className="absolute inset-x-0 top-0 h-0.5 bg-forest-light animate-scan-line" />

        <div className="absolute left-3 top-3 flex items-center gap-2 rounded-md bg-cacao-950/70 px-2 py-1 text-xs">
          <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse-glow" />
          LIVE
        </div>

        <div className="absolute bottom-3 left-3 right-3 glass rounded-lg p-3">
          <div className="flex items-center justify-between text-sm">
            <span>Bean #{bean.id}</span>
            <span className={statusColor[bean.status]}>{bean.classification}</span>
          </div>
          <div className="mt-1 flex items-center justify-between text-xs text-cream/50">
            <span>Confidence</span>
            <span className="font-bold text-amber-gold">{bean.confidence}%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-cacao-800">
            <div
              className="h-full rounded-full bg-amber-gold transition-all duration-500"
              style={{ width: `${bean.confidence}%` }}
            />
          </div>
        </div>

        <div className="absolute inset-8 border-2 border-dashed border-forest-light/40 rounded-lg pointer-events-none" />
      </div>
    </div>
  )
}
