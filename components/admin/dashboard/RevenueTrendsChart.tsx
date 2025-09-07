'use client';

import { useEffect, useState } from 'react'
import { Line } from 'react-chartjs-2'
import { Info, TrendUp } from 'phosphor-react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ChartOptions
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

interface RevenueData {
  month: string
  revenue: number
  licenses: number
}

interface RevenueTrendsChartProps {
  onInfoClick: () => void
}

export default function RevenueTrendsChart({ onInfoClick }: RevenueTrendsChartProps) {
  const [data, setData] = useState<RevenueData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading and set dummy data
    setTimeout(() => {
      setData([
        { month: 'Jan 2024', revenue: 8500, licenses: 5 },
        { month: 'Feb 2024', revenue: 12300, licenses: 8 },
        { month: 'Mar 2024', revenue: 15700, licenses: 12 },
        { month: 'Apr 2024', revenue: 9800, licenses: 6 },
        { month: 'May 2024', revenue: 18400, licenses: 15 },
        { month: 'Jun 2024', revenue: 22100, licenses: 18 },
      ])
      setLoading(false)
    }, 1000)
  }, [])

  const chartData = {
    labels: data.map(d => d.month),
    datasets: [
      {
        label: 'Monthly Revenue',
        data: data.map(d => d.revenue),
        borderColor: 'rgba(34, 197, 94, 1)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgba(34, 197, 94, 1)',
        pointBorderColor: '#fff',
        pointBorderWidth: 3,
        pointRadius: 6,
        pointHoverRadius: 8,
        pointHoverBackgroundColor: 'rgba(34, 197, 94, 1)',
        pointHoverBorderColor: '#fff',
        pointHoverBorderWidth: 4,
      }
    ]
  }

  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        cornerRadius: 8,
        padding: 12,
        displayColors: false,
        callbacks: {
          label: function(context) {
            const value = context.parsed.y
            const dataPoint = data[context.dataIndex]
            return [
              `Revenue: $${value.toLocaleString()}`,
              `Licenses: ${dataPoint?.licenses || 0} sold`
            ]
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        },
        border: {
          display: false
        },
        ticks: {
          color: '#6B7280',
          font: {
            size: 12,
            family: "'RedHatDisplay', sans-serif",
          }
        }
      },
      y: {
        grid: {
          color: 'rgba(229, 231, 235, 0.5)'
        },
        border: {
          display: false
        },
        ticks: {
          color: '#6B7280',
          font: {
            size: 12,
            family: "'RedHatDisplay', sans-serif",
          },
          callback: function(value: any) {
            return '$' + new Intl.NumberFormat('en-US', {
              minimumFractionDigits: 0,
              maximumFractionDigits: 0,
            }).format(value)
          },
        }
      }
    },
    animation: {
      duration: 1200,
      easing: 'easeOutQuart'
    },
    interaction: {
      intersect: false,
      mode: 'index'
    }
  }

  const totalRevenue = data.reduce((sum, d) => sum + d.revenue, 0)
  const totalLicensesSold = data.reduce((sum, d) => sum + d.licenses, 0)

  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm group hover:shadow-lg hover:scale-[1.02] transition-all duration-300 ease-out">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center animate-pulse">
              <div className="w-5 h-5 bg-green-300 rounded"></div>
            </div>
            <div>
              <div className="h-5 bg-gray-200 rounded w-32 mb-1 animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded w-48 animate-pulse"></div>
            </div>
          </div>
          <div className="text-right">
            <div className="h-8 bg-gray-200 rounded w-16 mb-1 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-20 animate-pulse"></div>
          </div>
        </div>
        <div className="h-px bg-gray-100 mb-6"></div>
        <div className="h-80 bg-gray-100 rounded-lg flex items-center justify-center animate-pulse">
          <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm group hover:shadow-xl hover:scale-[1.02] hover:border-green-300 transition-all duration-300 ease-out hover:bg-gradient-to-br hover:from-white hover:to-green-50">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors">
            <TrendUp size={20} className="text-green-600" weight="duotone" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-green-900 transition-colors">Revenue Trends</h3>
            <div className="flex items-center gap-2">
              <p className="text-sm text-gray-500 group-hover:text-green-600 transition-colors">Monthly licensing revenue growth</p>
              <button
                onClick={onInfoClick}
                className="text-gray-400 hover:text-green-600 transition-colors p-1 rounded-full hover:bg-green-100"
                title="Chart Information"
              >
                <Info size={14} />
              </button>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-900 group-hover:text-green-900 transition-colors">
            ${totalRevenue.toLocaleString()}
          </div>
          <div className="text-sm text-gray-500 group-hover:text-green-600 transition-colors">
            {totalLicensesSold} licenses sold
          </div>
        </div>
      </div>
      
      <div className="h-px bg-gray-100 mb-6"></div>
      
      <div className="relative h-80">
        <Line data={chartData} options={options} />
      </div>
    </div>
  )
}
