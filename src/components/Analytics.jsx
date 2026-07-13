import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, LineChart, Line,
} from 'recharts'
import { qualityDistribution, batchComparison, efficiencyTrend } from '../hooks/useLiveData.js'

const tooltipStyle = {
  background: 'rgba(43,26,18,0.9)',
  border: '1px solid rgba(232,163,61,0.2)',
  borderRadius: '8px',
  fontSize: '12px',
}

export default function Analytics() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass rounded-2xl p-6">
          <h3 className="mb-4 font-semibold">Quality Distribution</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={qualityDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, value }) => `${name} ${value}%`}
                >
                  {qualityDistribution.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <h3 className="mb-4 font-semibold">Batch Comparison</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={batchComparison}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(138,122,106,0.2)" />
                <XAxis dataKey="batch" tick={{ fontSize: 10 }} stroke="#8a7a6a" />
                <YAxis tick={{ fontSize: 11 }} stroke="#8a7a6a" />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="premium" fill="#e8a33d" name="Premium" stackId="a" />
                <Bar dataKey="standard" fill="#2f6b3f" name="Standard" stackId="a" />
                <Bar dataKey="rejected" fill="#8a7a6a" name="Rejected" stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="glass rounded-2xl p-6 lg:col-span-2">
          <h3 className="mb-4 font-semibold">Production Efficiency & Rejection Rate</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={efficiencyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(138,122,106,0.2)" />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="#8a7a6a" />
                <YAxis tick={{ fontSize: 11 }} stroke="#8a7a6a" />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Line type="monotone" dataKey="efficiency" stroke="#2f6b3f" strokeWidth={2} name="Efficiency (%)" />
                <Line type="monotone" dataKey="rejection" stroke="#e8a33d" strokeWidth={2} name="Rejection (%)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-2xl p-6 glow-amber">
          <h3 className="mb-4 font-semibold">Batch Quality Report</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between border-b border-cacao-800/20 pb-2">
              <span className="text-cacao-700 dark:text-cream/50">Batch ID</span>
              <span className="font-mono font-semibold text-amber-gold">CACAO-2026-001</span>
            </div>
            <div className="flex justify-between">
              <span className="text-cacao-700 dark:text-cream/50">Total Beans</span>
              <span className="font-semibold">10,000</span>
            </div>
            {qualityDistribution.map((q) => (
              <div key={q.name} className="flex justify-between">
                <span className="text-cacao-700 dark:text-cream/50">{q.name} Quality</span>
                <span className="font-semibold" style={{ color: q.color }}>{q.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
