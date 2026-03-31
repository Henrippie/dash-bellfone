'use client'

import { useMetaAccounts, useMetaCampaigns } from '@/hooks/useMetaData'
import { formatNumber } from '@/lib/utils'
import Link from 'next/link'

/**
 * Widget for dashboard showing Meta Ads summary
 */
export function MetaAdsWidget() {
  const { accounts, loading: accountsLoading } = useMetaAccounts()
  const { campaigns, totals, loading: campaignsLoading } = useMetaCampaigns()

  const loading = accountsLoading || campaignsLoading

  if (loading) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="animate-pulse space-y-3">
          <div className="h-4 bg-gray-200 rounded w-1/3"></div>
          <div className="h-8 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    )
  }

  const totalSpent = totals?.totalSpent || 0
  const totalImpressions = campaigns.reduce((sum, c) => sum + c.impressions, 0)
  const totalClicks = campaigns.reduce((sum, c) => sum + c.clicks, 0)
  const avgROAS = totals?.avgROAS || 0

  return (
    <Link href="/meta-ads">
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200 p-6 cursor-pointer hover:shadow-lg transition-shadow">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Meta Ads</h3>
            <p className="text-sm text-gray-600 mt-1">
              {accounts.length} conta{accounts.length !== 1 ? 's' : ''} | {campaigns.length} campanha{campaigns.length !== 1 ? 's' : ''}
            </p>
          </div>
          <div className="text-3xl">📊</div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
          <div>
            <p className="text-gray-600">Gasto Total</p>
            <p className="font-bold text-gray-900">
              {totalSpent > 0 ? `$${totalSpent.toFixed(0)}` : '—'}
            </p>
          </div>
          <div>
            <p className="text-gray-600">Impressões</p>
            <p className="font-bold text-gray-900">
              {totalImpressions > 0 ? formatNumber(totalImpressions) : '—'}
            </p>
          </div>
          <div>
            <p className="text-gray-600">Clicks</p>
            <p className="font-bold text-gray-900">
              {totalClicks > 0 ? formatNumber(totalClicks) : '—'}
            </p>
          </div>
          <div>
            <p className="text-gray-600">ROAS Médio</p>
            <p className="font-bold text-gray-900">
              {avgROAS > 0 ? avgROAS.toFixed(2) : '—'}
            </p>
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <span className="text-xs font-semibold text-blue-600 inline-flex items-center gap-1">
            Ver detalhes →
          </span>
        </div>
      </div>
    </Link>
  )
}
