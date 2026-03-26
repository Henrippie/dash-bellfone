'use client'

import { DashboardLayout } from '@/components/templates/DashboardLayout'
import { Text, Button, Badge } from '@/components/atoms'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

interface MetricCard {
  title: string
  value: string | number
  change: number
  icon: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [userName] = useState('John Doe')

  const handleLogout = () => {
    // TODO: Implement NextAuth logout in Phase 1.3
    alert('Logout functionality coming in Phase 1.3 (NextAuth.js)')
    router.push('/login')
  }

  const metrics: MetricCard[] = [
    {
      title: 'Total Spend',
      value: '$12,458.50',
      change: 12.5,
      icon: '💰',
    },
    {
      title: 'Impressions',
      value: '2.4M',
      change: 8.2,
      icon: '👁️',
    },
    {
      title: 'Clicks',
      value: '18,432',
      change: -2.4,
      icon: '👆',
    },
    {
      title: 'Conversions',
      value: '892',
      change: 15.8,
      icon: '✅',
    },
  ]

  const accounts = [
    {
      id: 1,
      name: 'Google Ads - Main Account',
      platform: 'google_ads',
      campaigns: 12,
      status: 'active',
    },
    {
      id: 2,
      name: 'Meta Ads - E-commerce',
      platform: 'meta_ads',
      campaigns: 8,
      status: 'active',
    },
  ]

  return (
    <DashboardLayout
      title="Dashboard"
      userName={userName}
      onLogout={handleLogout}
    >
      {/* Welcome Section */}
      <div className="mb-8">
        <Text level="h2" className="text-gray-900 mb-2">
          Welcome back, {userName}! 👋
        </Text>
        <Text level="body" className="text-gray-600">
          Here&apos;s what&apos;s happening with your ads today
        </Text>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, idx) => (
          <div
            key={idx}
            className="bg-white rounded-lg shadow p-6 border border-gray-200"
          >
            <div className="flex items-center justify-between mb-4">
              <Text level="small" className="text-gray-600">
                {metric.title}
              </Text>
              <span className="text-2xl">{metric.icon}</span>
            </div>
            <Text level="h3" className="text-gray-900 mb-2">
              {metric.value}
            </Text>
            <div className="flex items-center gap-2">
              {metric.change >= 0 ? (
                <span className="text-green-600 text-sm font-semibold">
                  ↑ {metric.change}%
                </span>
              ) : (
                <span className="text-red-600 text-sm font-semibold">
                  ↓ {Math.abs(metric.change)}%
                </span>
              )}
              <Text level="small" className="text-gray-500">
                vs last week
              </Text>
            </div>
          </div>
        ))}
      </div>

      {/* Connected Accounts */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <Text level="h4" className="text-gray-900">
            Connected Accounts
          </Text>
          <Button variant="primary" size="sm">
            Add Account
          </Button>
        </div>

        <div className="grid gap-4">
          {accounts.map((account) => (
            <div
              key={account.id}
              className="bg-white rounded-lg shadow p-6 border border-gray-200"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">
                      {account.platform === 'google_ads' ? '🔵' : '📱'}
                    </span>
                    <div>
                      <Text level="h5" className="text-gray-900">
                        {account.name}
                      </Text>
                      <Text level="small" className="text-gray-600">
                        {account.campaigns} active campaigns
                      </Text>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge color="success">Active</Badge>
                  <Button variant="secondary" size="sm">
                    View Campaigns
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Demo Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <Text level="h5" className="text-blue-900 mb-2">
          📌 Demo Dashboard
        </Text>
        <Text level="body" className="text-blue-800 mb-4">
          This is a fully functional dashboard UI with:
        </Text>
        <ul className="list-disc list-inside space-y-2 text-blue-800">
          <li>Responsive metrics cards with trend indicators</li>
          <li>Connected accounts section with status badges</li>
          <li>User menu with logout functionality (simulated)</li>
          <li>Sidebar navigation with active state tracking</li>
          <li>Ready for API integration in Phase 1.2</li>
        </ul>
        <Text level="small" className="text-blue-700 mt-4">
          Next: Phase 1.3 - NextAuth.js integration for real authentication
        </Text>
      </div>
    </DashboardLayout>
  )
}
