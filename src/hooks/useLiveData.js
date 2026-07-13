import { useEffect, useState } from 'react'

const jitter = (base, range, decimals = 1) => {
  const val = base + (Math.random() - 0.5) * range
  return decimals === 0 ? Math.round(val) : val.toFixed(decimals)
}

const BEAN_SAMPLES = [
  { id: '001', classification: 'Fully Fermented', confidence: 96, status: 'good' },
  { id: '002', classification: 'Defective', confidence: 91, status: 'bad' },
  { id: '003', classification: 'Partially Fermented', confidence: 88, status: 'warn' },
  { id: '004', classification: 'Fully Fermented', confidence: 94, status: 'good' },
  { id: '005', classification: 'Under Fermented', confidence: 87, status: 'warn' },
  { id: '006', classification: 'Fully Fermented', confidence: 97, status: 'good' },
  { id: '007', classification: 'Defective', confidence: 89, status: 'bad' },
  { id: '008', classification: 'Fully Fermented', confidence: 95, status: 'good' },
]

const ALERTS = [
  { type: 'warning', message: 'Temperature approaching optimal limit' },
  { type: 'success', message: 'Fermentation stage completed' },
  { type: 'warning', message: 'High moisture detected' },
]

function buildHistory() {
  return Array.from({ length: 24 }, (_, i) => ({
    time: `${i}h`,
    temperature: 42 + Math.sin(i / 3) * 3 + Math.random() * 2,
    humidity: 80 + Math.cos(i / 4) * 5 + Math.random() * 3,
    ph: 5.0 + Math.sin(i / 5) * 0.3 + Math.random() * 0.1,
  }))
}

export function useLiveData() {
  const [data, setData] = useState({
    temperature: 45.0,
    humidity: 85,
    ph: 5.2,
    fermentationTime: 72,
    fermentationProgress: 85,
    fermentationIndex: 92,
    qualityScore: 88,
    activeBean: BEAN_SAMPLES[0],
    beanIndex: 0,
    alerts: ALERTS,
    history: buildHistory(),
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => {
        const nextIndex = (prev.beanIndex + 1) % BEAN_SAMPLES.length
        const newPoint = {
          time: `${prev.history.length}h`,
          temperature: parseFloat(jitter(45, 2)),
          humidity: parseFloat(jitter(85, 4, 0)),
          ph: parseFloat(jitter(5.2, 0.4)),
        }
        const history = [...prev.history.slice(1), newPoint]

        return {
          ...prev,
          temperature: parseFloat(jitter(45, 2)),
          humidity: parseFloat(jitter(85, 4, 0)),
          ph: parseFloat(jitter(5.2, 0.4)),
          fermentationProgress: Math.min(100, prev.fermentationProgress + (Math.random() > 0.7 ? 0.1 : 0)),
          fermentationIndex: parseFloat(jitter(92, 4, 0)),
          qualityScore: parseFloat(jitter(88, 6, 0)),
          activeBean: BEAN_SAMPLES[nextIndex],
          beanIndex: nextIndex,
          history,
        }
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return data
}

export const qualityDistribution = [
  { name: 'Premium', value: 82, color: '#e8a33d' },
  { name: 'Standard', value: 13, color: '#2f6b3f' },
  { name: 'Rejected', value: 5, color: '#8a7a6a' },
]

export const batchComparison = [
  { batch: 'CACAO-001', premium: 82, standard: 13, rejected: 5 },
  { batch: 'CACAO-002', premium: 78, standard: 16, rejected: 6 },
  { batch: 'CACAO-003', premium: 85, standard: 11, rejected: 4 },
  { batch: 'CACAO-004', premium: 80, standard: 14, rejected: 6 },
]

export const efficiencyTrend = [
  { day: 'Mon', efficiency: 88, rejection: 6 },
  { day: 'Tue', efficiency: 91, rejection: 5 },
  { day: 'Wed', efficiency: 89, rejection: 7 },
  { day: 'Thu', efficiency: 93, rejection: 4 },
  { day: 'Fri', efficiency: 92, rejection: 5 },
  { day: 'Sat', efficiency: 94, rejection: 3 },
  { day: 'Sun', efficiency: 90, rejection: 5 },
]
