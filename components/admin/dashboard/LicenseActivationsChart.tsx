'use client'

import { useEffect, useState } from 'react'
import { Doughnut } from 'react-chartjs-2'
import { Info, Shield } from 'phosphor-react'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

interface LicenseStatusData {
  activeLicenses: number
  inactiveLicenses: number
}

interface LicenseActivationsChartProps {
  onInfoClick: () => void
}

export default function LicenseActivationsChart({ onInfoClick }: LicenseActivationsChartProps) {
  const [licenseData, setLicenseData] = useState<LicenseStatusData>({
    activeLicenses: 0,
    inactiveLicenses: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading and set dummy data
    setTimeout(() => {
      setLicenseData({
        activeLicenses: 12,
        inactiveLicenses: 3
      })
      setLoading(false)
    }, 800)
  }, [])

  const totalLicenses = licenseData.activeLicenses + licenseData.inactiveLicenses

  const data = {
    labels: ['Active Licenses', 'Inactive Licenses'],
    datasets: [
      {
        data: [licenseData.activeLicenses, licenseData.inactiveLicenses],
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)',
          'rgba(249, 115, 22, 0.8)',
        ],
        borderColor: [
          'rgba(34, 197, 94, 1)',
          'rgba(249, 115, 22, 1)',
        ],
        borderWidth: 3,
        cutout: '65%',
        borderRadius: 8,
        spacing: 2,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          usePointStyle: true,
          pointStyle: 'circle',
          padding: 20,
          font: {
            size: 14,
            weight: 'bold' as const,
            family: "'RedHatDisplay', sans-serif",
          },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: 'white',
        bodyColor: 'white',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        cornerRadius: 8,
        padding: 12,
        callbacks: {
          label: function(context: any) {
            const label = context.label || '';
            const value = context.parsed;
            const percentage = ((value / totalLicenses) * 100).toFixed(1);
            return `${label}: ${value} (${percentage}%)`;
          }
        }
      },
    },
    animation: {
      animateRotate: true,
      animateScale: true,
      duration: 1000,
      easing: 'easeOutQuart' as const,
    },
    elements: {
      arc: {
        hoverOffset: 8,
      },
    },
  }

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
            <Shield size={20} className="text-green-600" weight="duotone" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-green-900 transition-colors">License Activations</h3>
            <div className="flex items-center gap-2">
              <p className="text-sm text-gray-500 group-hover:text-green-600 transition-colors">Active vs inactive licenses</p>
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
            {totalLicenses}
          </div>
          <div className="text-sm text-gray-500 group-hover:text-green-600 transition-colors">Total Licenses</div>
        </div>
      </div>
      
      <div className="h-px bg-gray-100 mb-6"></div>
      
      <div className="relative h-80">
        <Doughnut data={data} options={options} />
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div className="text-3xl font-bold text-gray-900 group-hover:text-green-900 transition-colors">{totalLicenses}</div>
          <div className="text-sm text-gray-500 group-hover:text-green-600 transition-colors">Total Licenses</div>
        </div>
      </div>
    </div>
  )
}
