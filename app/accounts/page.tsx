'use client'

import { DashboardLayout } from '@/components/templates/DashboardLayout'
import { Text, Button, Badge } from '@/components/atoms'
import { useState } from 'react'

interface Account {
  id: number
  name: string
  email: string
  platform: 'google_ads' | 'meta_ads'
  status: 'connected' | 'disconnected' | 'pending'
  campaigns: number
  monthlySpend: number
  lastSync: string
}

export default function AccountsPage() {
  const [userName] = useState('John Doe')

  const accounts: Account[] = [
    {
      id: 1,
      name: 'Main Google Ads Account',
      email: 'ads@company.com',
      platform: 'google_ads',
      status: 'connected',
      campaigns: 12,
      monthlySpend: 8250.5,
      lastSync: '2 minutes ago',
    },
    {
      id: 2,
      name: 'Meta Ads - E-commerce',
      email: 'ecommerce@company.com',
      platform: 'meta_ads',
      status: 'connected',
      campaigns: 8,
      monthlySpend: 4208.0,
      lastSync: '5 minutes ago',
    },
    {
      id: 3,
      name: 'Google Ads - Brand Campaign',
      email: 'brand@company.com',
      platform: 'google_ads',
      status: 'connected',
      campaigns: 5,
      monthlySpend: 3100.25,
      lastSync: '1 hour ago',
    },
    {
      id: 4,
      name: 'Meta Ads - Testing Account',
      email: 'test@company.com',
      platform: 'meta_ads',
      status: 'pending',
      campaigns: 0,
      monthlySpend: 0,
      lastSync: 'Never',
    },
  ]

  const getStatusColor = (status: Account['status']) => {
    switch (status) {
      case 'connected':
        return 'success'
      case 'disconnected':
        return 'error'
      case 'pending':
        return 'warning'
      default:
        return 'neutral'
    }
  }

  return (
    <DashboardLayout
      title="Connected Accounts"
      userName={userName}
    >
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <Text level="h2" className="text-gray-900 mb-2">
            Connected Accounts
          </Text>
          <Text level="body" className="text-gray-600">
            Manage your Google Ads and Meta Ads account connections
          </Text>
        </div>
        <Button variant="primary">Add New Account</Button>
      </div>

      {/* Account Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {accounts.map((account) => (
          <div
            key={account.id}
            className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
          >
            {/* Header */}
            <div
              className={`px-6 py-4 ${
                account.platform === 'google_ads'
                  ? 'bg-blue-50 border-b border-blue-200'
                  : 'bg-purple-50 border-b border-purple-200'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">
                    {account.platform === 'google_ads' ? '🔵' : '📱'}
                  </span>
                  <div>
                    <Text level="h5" className="text-gray-900">
                      {account.name}
                    </Text>
                    <Text level="small" className="text-gray-600">
                      {account.email}
                    </Text>
                  </div>
                </div>
                <Badge color={getStatusColor(account.status)}>
                  {account.status.charAt(0).toUpperCase() +
                    account.status.slice(1)}
                </Badge>
              </div>
            </div>

            {/* Body */}
            <div className="px-6 py-4">
              <div className="space-y-4">
                {/* Stats Row 1 */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Text level="small" className="text-gray-600 mb-1">
                      Active Campaigns
                    </Text>
                    <Text level="h5" className="text-gray-900">
                      {account.campaigns}
                    </Text>
                  </div>
                  <div>
                    <Text level="small" className="text-gray-600 mb-1">
                      Monthly Spend
                    </Text>
                    <Text level="h5" className="text-gray-900">
                      ${account.monthlySpend.toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </Text>
                  </div>
                </div>

                {/* Last Sync */}
                <div className="pt-4 border-t border-gray-200">
                  <Text level="small" className="text-gray-600 mb-1">
                    Last Synced
                  </Text>
                  <Text level="small" className="text-gray-900 font-medium">
                    {account.lastSync}
                  </Text>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex gap-3">
              <Button
                variant="secondary"
                size="sm"
                className="flex-1"
                disabled={account.status !== 'connected'}
              >
                View Details
              </Button>
              {account.status === 'pending' ? (
                <Button variant="primary" size="sm" className="flex-1">
                  Complete Setup
                </Button>
              ) : (
                <Button variant="secondary" size="sm" className="flex-1">
                  Disconnect
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Connection Instructions */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <Text level="h5" className="text-yellow-900 mb-2">
          💡 Connection Tips
        </Text>
        <ul className="space-y-2 text-yellow-800">
          <li className="flex gap-3">
            <span>•</span>
            <Text level="small">
              Make sure you have admin access to the accounts you want to connect
            </Text>
          </li>
          <li className="flex gap-3">
            <span>•</span>
            <Text level="small">
              OAuth permissions are granted securely through Google and Meta
            </Text>
          </li>
          <li className="flex gap-3">
            <span>•</span>
            <Text level="small">
              Data syncs automatically every hour - you can manually refresh anytime
            </Text>
          </li>
          <li className="flex gap-3">
            <span>•</span>
            <Text level="small">
              Disconnect accounts at any time from the account details page
            </Text>
          </li>
        </ul>
      </div>

      {/* Summary */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
          <Text level="small" className="text-gray-600 mb-2">
            Connected Accounts
          </Text>
          <Text level="h3" className="text-green-600">
            {accounts.filter((a) => a.status === 'connected').length}
          </Text>
        </div>
        <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
          <Text level="small" className="text-gray-600 mb-2">
            Pending Setup
          </Text>
          <Text level="h3" className="text-yellow-600">
            {accounts.filter((a) => a.status === 'pending').length}
          </Text>
        </div>
        <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
          <Text level="small" className="text-gray-600 mb-2">
            Total Monthly Spend
          </Text>
          <Text level="h3" className="text-blue-600">
            $
            {accounts
              .reduce((sum, a) => sum + a.monthlySpend, 0)
              .toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
          </Text>
        </div>
      </div>
    </DashboardLayout>
  )
}
