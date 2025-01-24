'use client'

import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ChartData,
  ChartOptions,
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

interface InvoiceChartProps {
  data: number[]
}

export default function InvoiceChart({ data }: InvoiceChartProps) {
  const months = ['Jan 17', 'Jan 18', 'Jan 19', 'Jan 20', 'Jan 21', 'Jan 22', 'Jan 23']

  const chartData: ChartData<'line'> = {
    labels: months,
    datasets: [
      {
        label: 'Paid Invoices',
        data: data,
        borderColor: '#4318FF',
        backgroundColor: '#4318FF',
        tension: 0.4,
      },
      {
        label: 'Pending Invoices',
        data: data.map(val => val * 0.3), // Example: 30% of paid invoices are pending
        borderColor: '#05CD99',
        backgroundColor: '#05CD99',
        tension: 0.4,
      },
    ],
  }

  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: true,
    aspectRatio: 2,
    plugins: {
      legend: {
        position: 'top' as const,
        align: 'end',
        labels: {
          boxWidth: 8,
          usePointStyle: true,
          pointStyle: 'circle'
        }
      },
      title: {
        display: false
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return `AED ${value}`
          }
        },
        grid: {
          display: true,
          drawBorder: false,
        }
      },
      x: {
        grid: {
          display: false,
          drawBorder: false,
        }
      }
    },
    elements: {
      point: {
        radius: 4,
        hoverRadius: 6,
      }
    }
  }

  return (
    <div className="w-full h-[400px]">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Invoice Overview</h2>
      <div className="h-[calc(100%-2rem)]">
        <Line data={chartData} options={options} />
      </div>
    </div>
  )
} 