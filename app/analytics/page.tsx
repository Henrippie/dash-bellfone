'use client'

import { DashboardLayout } from '@/components/templates/DashboardLayout'
import { Text, Button } from '@/components/atoms'
import { useState } from 'react'

export default function AnalyticsPage() {
  const [userName] = useState('John Doe')
  const [dateRange, setDateRange] = useState('last7days')

  const chartData = [
    { day: 'Mon', spend: 850, conversions: 32, roas: 2.8 },
    { day: 'Tue', spend: 920, conversions: 38, roas: 3.1 },
    { day: 'Wed', spend: 780, conversions: 28, roas: 2.9 },
    { day: 'Thu', spend: 1050, conversions: 45, roas: 3.4 },
    { day: 'Fri', spend: 1200, conversions: 52, roas: 3.8 },
    { day: 'Sat', spend: 950, conversions: 42, roas: 3.2 },
    { day: 'Sun', spend: 800, conversions: 35, roas: 3.1 },
  ]

  const getMaxValue = () => Math.max(...chartData.map((d) => d.spend))
  const maxValue = getMaxValue()

  return (
    <DashboardLayout
      title="Analytics"
      userName={userName}
    >
      {/* Header */}
      <div className="mb-8">
        <Text level="h2" className="text-gray-900 mb-2">
          Analytics & Performance
        </Text>
        <Text level="body" className="text-gray-600 mb-6">
          Detailed insights into your advertising performance
        </Text>

        {/* Date Range Selector */}
        <div className="flex gap-3">
          {[
            { value: 'last7days', label: 'Last 7 Days' },
            { value: 'last30days', label: 'Last 30 Days' },
            { value: 'lastquarter', label: 'Last Quarter' },
          ].map((option) => (
            <Button
              key={option.value}
              variant={dateRange === option.value ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setDateRange(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Spend Trend */}
      <div className="bg-white rounded-lg shadow p-6 border border-gray-200 mb-8">
        <Text level="h4" className="text-gray-900 mb-4">
          Daily Spend Trend
        </Text>
        <div className="h-64 flex items-end gap-3 mb-4">
          {chartData.map((data, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center gap-2">
              <div
                className="w-full bg-blue-600 rounded-t opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
                style={{ height: `${(data.spend / maxValue) * 240}px` }}
                title={`$${data.spend}`}
              />
              <Text level="small" className="text-gray-600">
                {data.day}
              </Text>
            </div>
          ))}
        </div>
        <Text level="small" className="text-gray-500">
          Total Spend: ${chartData.reduce((sum, d) => sum + d.spend, 0).toLocaleString()}
        </Text>
      </div>

      {/* Performance Metrics Table */}
      <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <Text level="h4" className="text-gray-900">
            Daily Performance Breakdown
          </Text>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-6 py-4 text-left">
                  <Text level="label" className="text-gray-700">
                    Day
                  </Text>
                </th>
                <th className="px-6 py-4 text-right">
                  <Text level="label" className="text-gray-700">
                    Spend
                  </Text>
                </th>
                <th className="px-6 py-4 text-right">
                  <Text level="label" className="text-gray-700">
                    Conversions
                  </Text>
                </th>
                <th className="px-6 py-4 text-right">
                  <Text level="label" className="text-gray-700">
                    Cost per Conversion
                  </Text>
                </th>
                <th className="px-6 py-4 text-right">
                  <Text level="label" className="text-gray-700">
                    ROAS
                  </Text>
                </th>
              </tr>
            </thead>
            <tbody>
              {chartData.map((data, idx) => (
                <tr
                  key={idx}
                  className={`border-b border-gray-200 hover:bg-gray-50 ${
                    idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                  }`}
                >
                  <td className="px-6 py-4">
                    <Text level="body" className="text-gray-900 font-medium">
                      {data.day}
                    </Text>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Text level="body" className="text-gray-900 font-medium">
                      ${data.spend.toLocaleString()}
                    </Text>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Text level="body" className="text-gray-900 font-medium">
                      {data.conversions}
                    </Text>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Text level="body" className="text-gray-900 font-medium">
                      ${(data.spend / data.conversions).toFixed(2)}
                    </Text>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Text
                      level="body"
                      className="text-green-600 font-medium"
                    >
                      {data.roas.toFixed(2)}x
                    </Text>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Platform Comparison */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
          <Text level="h4" className="text-gray-900 mb-4">
            Google Ads Performance
          </Text>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <Text level="body" className="text-gray-600">
                Campaigns
              </Text>
              <Text level="h5" className="text-gray-900">
                12
              </Text>
            </div>
            <div className="flex justify-between items-center">
              <Text level="body" className="text-gray-600">
                Total Spend
              </Text>
              <Text level="h5" className="text-gray-900">
                $8,250.50
              </Text>
            </div>
            <div className="flex justify-between items-center">
              <Text level="body" className="text-gray-600">
                Conversions
              </Text>
              <Text level="h5" className="text-green-600">
                1,234
              </Text>
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-gray-200">
              <Text level="body" className="text-gray-600">
                Avg ROAS
              </Text>
              <Text level="h5" className="text-green-600">
                3.42x
              </Text>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
          <Text level="h4" className="text-gray-900 mb-4">
            Meta Ads Performance
          </Text>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <Text level="body" className="text-gray-600">
                Campaigns
              </Text>
              <Text level="h5" className="text-gray-900">
                8
              </Text>
            </div>
            <div className="flex justify-between items-center">
              <Text level="body" className="text-gray-600">
                Total Spend
              </Text>
              <Text level="h5" className="text-gray-900">
                $4,208.00
              </Text>
            </div>
            <div className="flex justify-between items-center">
              <Text level="body" className="text-gray-600">
                Conversions
              </Text>
              <Text level="h5" className="text-green-600">
                678
              </Text>
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-gray-200">
              <Text level="body" className="text-gray-600">
                Avg ROAS
              </Text>
              <Text level="h5" className="text-green-600">
                2.89x
              </Text>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
