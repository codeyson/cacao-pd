import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

export default function LiveChart({ data }) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(138,122,106,0.2)" />
          <XAxis dataKey="time" tick={{ fontSize: 11 }} stroke="#8a7a6a" />
          <YAxis tick={{ fontSize: 11 }} stroke="#8a7a6a" />
          <Tooltip
            contentStyle={{
              background: 'rgba(43,26,18,0.9)',
              border: '1px solid rgba(232,163,61,0.2)',
              borderRadius: '8px',
              fontSize: '12px',
            }}
          />
          <Legend wrapperStyle={{ fontSize: '12px' }} />
          <Line type="monotone" dataKey="temperature" stroke="#e8a33d" strokeWidth={2} dot={false} name="Temp (°C)" />
          <Line type="monotone" dataKey="humidity" stroke="#2f6b3f" strokeWidth={2} dot={false} name="Humidity (%)" />
          <Line type="monotone" dataKey="ph" stroke="#8a7a6a" strokeWidth={2} dot={false} name="pH" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
