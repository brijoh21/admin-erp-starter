'use client'

import { Card, Title, DonutChart } from '@tremor/react'

interface PaymentMethod {
  name: string
  value: number
}

interface PaymentMethodsChartProps {
  data: PaymentMethod[]
}

export default function PaymentMethodsChart({ data }: PaymentMethodsChartProps) {
  return (
    <Card className="h-full">
      <Title>Payment Methods</Title>
      <DonutChart
        className="mt-6 h-[300px]"
        data={data}
        category="value"
        index="name"
        colors={["blue-500", "blue-400", "blue-300", "blue-200"]}
        valueFormatter={(value) => `$${value.toLocaleString()}`}
        customTooltip={({ payload }) => {
          if (!payload?.[0]) return null;
          return (
            <div className="bg-white p-2 border border-gray-200 rounded-lg shadow-lg">
              <div className="text-gray-900 font-medium">
                {payload[0]?.payload?.name}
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