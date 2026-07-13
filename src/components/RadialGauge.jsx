export default function RadialGauge({ value, max = 100, label, unit = '%', size = 120, color = '#e8a33d' }) {
  const radius = (size - 12) / 2
  const circumference = 2 * Math.PI * radius
  const pct = Math.min(value / max, 1)
  const offset = circumference * (1 - pct)
  const display = typeof value === 'number'
    ? (unit === '°C' || unit === 'h' ? value.toFixed(1) : value.toFixed(0))
    : value

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={6}
            className="text-cacao-800/30 dark:text-cacao-700/40"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={6}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-1000"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-bold">{display}{unit}</span>
        </div>
      </div>
      {label && <span className="mt-2 text-center text-xs text-cacao-700 dark:text-cream/50">{label}</span>}
    </div>
  )
}
