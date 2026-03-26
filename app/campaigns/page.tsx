'use client'

import { DashboardLayout } from '@/components/templates/DashboardLayout'
import { Text, Button, Badge } from '@/components/atoms'
import { useState } from 'react'

interface Campaign {
  id: number
  name: string
  platform: 'google_ads' | 'meta_ads'
  status: 'active' | 'paused' | 'ended'
  budget: number
  spent: number
  impressions: number
  clicks: number
  conversions: number
  ctr: number
  roas: number
}

export default function CampaignsPage() {
  const [userName] = useState('John Doe')
  const [searchQuery, setSearchQuery] = useState('')

  const campaigns: Campaign[] = [
    {
      id: 1,
      name: 'Summer Sale - Google Search',
      platform: 'google_ads',
      status: 'active',
      budget: 5000,
      spent: 3420.50,
      impressions: 124500,
      clicks: 8932,
      conversions: 234,
      ctr: 7.18,
      roas: 3.45,
    },
    {
      id: 2,
      name: 'Product Launch - Meta',
      platform: 'meta_ads',
      status: 'active',
      budget: 3000,
      spent: 2180.25,
      impressions: 89300,
      clicks: 4521,
      conversions: 156,
      ctr: 5.07,
      roas: 2.89,
    },
    {
      id: 3,
      name: 'Brand Awareness - Google Display',
      platform: 'google_ads',
      status: 'active',
      budget: 2500,
      spent: 1857.75,
      impressions: 450000,
      clicks: 2340,
      conversions: 89,
      ctr: 0.52,
      roas: 1.23,
    },
    {
      id: 4,
      name: 'Retargeting - Meta Dynamic',
      platform: 'meta_ads',
      status: 'paused',
      budget: 2000,
      spent: 1200,
      impressions: 75600,
      clicks: 1890,
      conversions: 112,
      ctr: 2.5,
      roas: 4.12,
    },
  ]

  const filteredCampaigns = campaigns.filter((campaign) =>
    campaign.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getStatusColor = (status: Campaign['status']) => {
    switch (status) {
      case 'active':
        return 'success'
      case 'paused':
        return 'warning'
      case 'ended':
        return 'error'
      default:
        return 'neutral'
    }
  }

  const getPlatformIcon = (platform: Campaign['platform']) => {
    return platform === 'google_ads' ? '🔵' : '📱'
  }

  return (
    <DashboardLayout
      title="Campaigns"
      userName={userName}
    >
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <Text level="h2" className="text-gray-900 mb-2">
            All Campaigns
          </Text>
          <Text level="body" className="text-gray-600">
            Manage and monitor your advertising campaigns across all platforms
          </Text>
        </div>
        <Button variant="primary">Create Campaign</Button>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search campaigns..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Campaigns Table */}
      <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-6 py-4 text-left">
                  <Text level="label" className="text-gray-700">
                    Campaign Name
                  </Text>
                </th>
                <th className="px-6 py-4 text-left">
                  <Text level="label" className="text-gray-700">
                    Platform
                  </Text>
                </th>
                <th className="px-6 py-4 text-center">
                  <Text level="label" className="text-gray-700">
                    Status
                  </Text>
                </th>
                <th className="px-6 py-4 text-right">
                  <Text level="label" className="text-gray-700">
                    Budget / Spent
                  </Text>
                </th>
                <th className="px-6 py-4 text-right">
                  <Text level="label" className="text-gray-700">
                    Impressions
                  </Text>
                </th>
                <th className="px-6 py-4 text-right">
                  <Text level="label" className="text-gray-700">
                    CTR
                  </Text>
                </th>
                <th className="px-6 py-4 text-right">
                  <Text level="label" className="text-gray-700">
                    ROAS
                  </Text>
                </th>
                <th className="px-6 py-4 text-center">
                  <Text level="label" className="text-gray-700">
                    Actions
                  </Text>
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredCampaigns.map((campaign, idx) => (
                <tr
                  key={campaign.id}
                  className={`border-b border-gray-200 hover:bg-gray-50 transition-colors ${
                    idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                  }`}
                >
                  <td className="px-6 py-4">
                    <Text level="body" className="text-gray-900 font-medium">
                      {campaign.name}
                    </Text>
                  </td>
                  <td className="px-6 py-4">
                    <Text level="small" className="text-gray-600">
                      {getPlatformIcon(campaign.platform)}{' '}
                      {campaign.platform === 'google_ads'
                        ? 'Google Ads'
                        : 'Meta Ads'}
                    </Text>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Badge color={getStatusColor(campaign.status)}>
                      {campaign.status.charAt(0).toUpperCase() +
                        campaign.status.slice(1)}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Text level="small" className="text-gray-900 font-medium">
                      ${campaign.budget.toLocaleString()} / $
                      {campaign.spent.toLocaleString()}
                    </Text>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{
                          width: `${(campaign.spent / campaign.budget) * 100}%`,
                        }}
                      />
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Text level="small" className="text-gray-900 font-medium">
                      {(campaign.impressions / 1000).toFixed(0)}K
                    </Text>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Text level="small" className="text-gray-900 font-medium">
                      {campaign.ctr.toFixed(2)}%
                    </Text>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Text
                      level="small"
                      className={`font-medium ${
                        campaign.roas >= 3
                          ? 'text-green-600'
                          : campaign.roas >= 2
                            ? 'text-blue-600'
                            : 'text-orange-600'
                      }`}
                    >
                      {campaign.roas.toFixed(2)}x
                    </Text>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button className="text-blue-600 hover:text-blue-800 font-medium text-sm">
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
          <Text level="small" className="text-gray-600 mb-2">
            Total Budget
          </Text>
          <Text level="h3" className="text-gray-900">
            ${campaigns.reduce((sum, c) => sum + c.budget, 0).toLocaleString()}
          </Text>
        </div>
        <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
          <Text level="small" className="text-gray-600 mb-2">
            Total Spent
          </Text>
          <Text level="h3" className="text-gray-900">
            ${campaigns.reduce((sum, c) => sum + c.spent, 0).toLocaleString()}
          </Text>
        </div>
        <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
          <Text level="small" className="text-gray-600 mb-2">
            Avg ROAS
          </Text>
          <Text level="h3" className="text-green-600">
            {(
              campaigns.reduce((sum, c) => sum + c.roas, 0) / campaigns.length
            ).toFixed(2)}
            x
          </Text>
        </div>
      </div>
    </DashboardLayout>
  )
}
