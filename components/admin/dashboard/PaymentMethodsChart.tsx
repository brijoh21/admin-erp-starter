'use client'

import { Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  ChartData,
  ChartOptions
} from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

interface PaymentMethodsChartProps {
  data: {
    name: string
    value: number
    percentage: number
    color: string
  }[]
}

export default function PaymentMethodsChart({ data }: PaymentMethodsChartProps) {
  const chartData: ChartData<'doughnut'> = {
    labels: data.map(item => item.name),
    datasets: [
      {
        data: data.map(item => item.value),
        backgroundColor: data.map(item => item.color),
        borderWidth: 0,
      },
    ],
  }

  const options: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: true,
    aspectRatio: 1.5,
    plugins: {
      legend: {
        position: 'bottom' as const,
        align: 'center',
        labels: {
          boxWidth: 8,
          usePointStyle: true,
          pointStyle: 'circle',
          padding: 20
        }
      }
    },
    cutout: '70%',
  }

  return (
    <div className="w-full h-[400px]">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment Methods Distribution</h2>
      <div className="h-[calc(100%-2rem)]">
        <Doughnut data={chartData} options={options} />
      </div>
    </div>
  )
} 