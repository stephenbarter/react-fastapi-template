import { useQuery } from '@tanstack/react-query'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

type ChartData = { labels: string[]; values: number[] }

async function fetchData(): Promise<ChartData> {
  const res = await fetch('/api/data')
  if (!res.ok) throw new Error('Failed to fetch')
  return res.json()
}

export default function App() {
  const { data, isLoading, error } = useQuery({ queryKey: ['data'], queryFn: fetchData })

  if (isLoading) return <p>Loading...</p>
  if (error) return <p>Error loading data</p>

  const chartData = data!.labels.map((label, i) => ({ label, value: data!.values[i] }))

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Dashboard</h1>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="label" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#8884d8" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
