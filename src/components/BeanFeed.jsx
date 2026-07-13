const statusStyles = {
  good: 'border-forest/30 bg-forest/10',
  warn: 'border-amber-gold/30 bg-amber-gold/10',
  bad: 'border-red-900/30 bg-red-900/10',
}

const statusText = {
  good: 'text-forest-light',
  warn: 'text-amber-gold',
  bad: 'text-red-400',
}

const BEANS = [
  { id: '001', classification: 'Fully Fermented', confidence: 96, status: 'good' },
  { id: '002', classification: 'Defective', confidence: 91, status: 'bad' },
  { id: '003', classification: 'Partially Fermented', confidence: 88, status: 'warn' },
  { id: '004', classification: 'Fully Fermented', confidence: 94, status: 'good' },
  { id: '005', classification: 'Under Fermented', confidence: 87, status: 'warn' },
]

export default function BeanFeed({ activeBean }) {
  return (
    <div className="space-y-2 max-h-64 overflow-y-auto">
      {BEANS.map((bean) => {
        const isActive = bean.id === activeBean.id
        return (
          <div
            key={bean.id}
            className={`rounded-lg border p-3 text-sm transition ${statusStyles[bean.status]} ${isActive ? 'ring-2 ring-amber-gold/50' : ''}`}
          >
            <div className="flex items-center justify-between">
              <span className="font-medium">Bean #{bean.id}</span>
              {isActive && <span className="text-xs text-amber-gold">Scanning</span>}
            </div>
            <div className="mt-1 flex items-center justify-between">
              <span className={`text-xs ${statusText[bean.status]}`}>{bean.classification}</span>
              <span className="text-xs font-bold">{bean.confidence}%</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
