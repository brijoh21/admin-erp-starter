'use client'

import { useState } from 'react'
import { Card, Title, BarChart, TabGroup, Tab } from '@tremor/react'

interface InvoiceChartProps {
  data: {
    IT: number[]
    Finance: number[]
    Operations: number[]
  }
}

export default function InvoiceChart({ data }: InvoiceChartProps) {
  const [selectedPeriod, setSelectedPeriod] = useState('monthly')

  // Monthly data (using the first 12 entries)
  const monthlyData = [
    { month: 'Jan', Sales: 145000 },
    { month: 'Feb', Sales: 160000 },
    { month: 'Mar', Sales: 155000 },
    { month: 'Apr', Sales: 175000 },
    { month: 'May', Sales: 165000 },
    { month: 'Jun', Sales: 185000 },
    { month: 'Jul', Sales: 175000 },
    { month: 'Aug', Sales: 190000 },
    { month: 'Sep', Sales: 185000 },
    { month: 'Oct', Sales: 195000 },
    { month: 'Nov', Sales: 190000 },
    { month: 'Dec', Sales: 200000 },
  ]

  // Weekly data
  const weeklyData = data.IT.map((_, index) => ({
    month: `Week ${index + 1}`,
    Sales: data.IT[index] + data.Finance[index] + data.Operations[index],
  }))

  const chartData = selectedPeriod === 'monthly' ? monthlyData : weeklyData

  return (
    <Card className="h-full">
      <div className="flex items-center justify-between mb-8">
        <div>
          <Title>Invoice Overview</Title>
          <p className="mt-1 text-sm text-gray-600">
            Number of invoices processed by department
          </p>
        </div>
        <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setSelectedPeriod('monthly')}
            className={`px-4 py-2 text-sm rounded-md transition-all ${
              selectedPeriod === 'monthly'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setSelectedPeriod('weekly')}
            className={`px-4 py-2 text-sm rounded-md transition-all ${
              selectedPeriod === 'weekly'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Weekly
          </button>
        </div>
      </div>
      <BarChart
        className="mt-4 h-[300px]"
        data={chartData}
        index="month"
        categories={['Sales']}
        colors={["blue-500"]}
        valueFormatter={(value) => `$${value.toLocaleString()}`}
        yAxisWidth={100}
        showAnimation={true}
        showLegend={false}
        customTooltip={({ payload }) => {
          if (!payload?.[0]) return null;
          return (
            <div className="bg-white p-2 border border-gray-200 rounded-lg shadow-lg">
              <div className="text-gray-900 font-medium">
                {payload[0]?.payload?.month}
              </div>
              <div className="text-blue-600">
                ${payload[0]?.value?.toLocaleString()}
              </div>
            </div>
          );
        }}
      />
    </Card>
  )
} 