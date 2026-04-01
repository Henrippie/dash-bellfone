'use client'

import { DashboardLayout } from '@/components/templates/DashboardLayout'
import { useMetaCampaigns } from '@/hooks/useMetaData'
import { formatCurrency, formatNumber } from '@/lib/utils'
import { useState } from 'react'

export default function AnalyticsPage() {
  const [userName] = useState('John Doe')
  const [dateRange, setDateRange] = useState('last7days')

  // Use the specific Bellfone account ID
  const BELLFONE_ACCOUNT_ID = 'act_572522605053173'

  const { campaigns, totals, loading } = useMetaCampaigns({
    accountId: BELLFONE_ACCOUNT_ID,
  })

  // Calculate summary metrics from real campaigns
  const totalSpent = totals?.totalSpent || 0
  const totalImpressions = campaigns.reduce((sum, c) => sum + (c.impressions || 0), 0)
  const totalClicks = campaigns.reduce((sum, c) => sum + (c.clicks || 0), 0)
  const totalConversions = campaigns.reduce((sum, c) => sum + (c.conversions || 0), 0)
  const avgROAS = campaigns.length > 0 ? campaigns.reduce((sum, c) => sum + (c.roas || 0), 0) / campaigns.length : 0
  const avgCTR = campaigns.length > 0 ? campaigns.reduce((sum, c) => sum + (c.ctr || 0), 0) / campaigns.length : 0

  return (
    <DashboardLayout
      title="Analytics"
      userName={userName}
    >
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[hsl(0_0%_95%)] mb-2" style={{ fontFamily: 'Outfit' }}>
          Analytics e Desempenho
        </h1>
        <p className="text-[hsl(0_0%_70%)] mb-6">
          Insights detalhados sobre o desempenho de seus anúncios
        </p>

        {/* Date Range Selector */}
        <div className="flex gap-3">
          {[
            { value: 'last7days', label: 'Últimos 7 Dias' },
            { value: 'last30days', label: 'Últimos 30 Dias' },
            { value: 'lastquarter', label: 'Último Trimestre' },
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => setDateRange(option.value)}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
              style={{
                background: dateRange === option.value ? 'hsl(220 90% 55%)' : 'rgba(255, 255, 255, 0.08)',
                color: 'hsl(0 0% 95%)',
                border: dateRange === option.value ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="rounded-xl backdrop-blur-sm border p-6" style={{ background: 'rgba(255, 255, 255, 0.03)', borderColor: 'rgba(255, 255, 255, 0.1)' }}>
          <p className="text-sm text-[hsl(0_0%_70%)] mb-2">Gasto Total</p>
          <p className="text-3xl font-bold text-[hsl(0_0%_95%)]">{formatCurrency(totalSpent)}</p>
        </div>
        <div className="rounded-xl backdrop-blur-sm border p-6" style={{ background: 'rgba(255, 255, 255, 0.03)', borderColor: 'rgba(255, 255, 255, 0.1)' }}>
          <p className="text-sm text-[hsl(0_0%_70%)] mb-2">Impressões</p>
          <p className="text-3xl font-bold text-[hsl(0_0%_95%)]">{formatNumber(totalImpressions)}</p>
        </div>
        <div className="rounded-xl backdrop-blur-sm border p-6" style={{ background: 'rgba(255, 255, 255, 0.03)', borderColor: 'rgba(255, 255, 255, 0.1)' }}>
          <p className="text-sm text-[hsl(0_0%_70%)] mb-2">Conversões</p>
          <p className="text-3xl font-bold text-[hsl(0_0%_95%)]">{formatNumber(totalConversions)}</p>
        </div>
        <div className="rounded-xl backdrop-blur-sm border p-6" style={{ background: 'rgba(255, 255, 255, 0.03)', borderColor: 'rgba(255, 255, 255, 0.1)' }}>
          <p className="text-sm text-[hsl(0_0%_70%)] mb-2">ROAS Médio</p>
          <p className="text-3xl font-bold text-[hsl(142_71%_45%)]">{avgROAS.toFixed(2)}x</p>
        </div>
      </div>

      {/* Campaign Performance Table */}
      <div className="rounded-xl backdrop-blur-sm border overflow-hidden mb-8" style={{ background: 'rgba(255, 255, 255, 0.03)', borderColor: 'rgba(255, 255, 255, 0.1)' }}>
        <div className="px-6 py-4" style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', background: 'rgba(255, 255, 255, 0.02)' }}>
          <h3 className="text-lg font-bold text-[hsl(0_0%_95%)]" style={{ fontFamily: 'Outfit' }}>
            Análise de Desempenho de Campanhas
          </h3>
        </div>
        {loading ? (
          <div className="p-8 text-center text-[hsl(0_0%_70%)]">
            <div className="animate-spin inline-block w-8 h-8 border-4 border-[hsl(220_90%_55%)] border-t-transparent rounded-full mb-4" />
            <p>Carregando dados de campanhas...</p>
          </div>
        ) : campaigns.length === 0 ? (
          <div className="p-8 text-center text-[hsl(0_0%_70%)]">
            Nenhuma campanha encontrada
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', background: 'rgba(255, 255, 255, 0.02)' }}>
                  <th className="px-6 py-4 text-left">
                    <span className="text-sm font-semibold text-[hsl(0_0%_70%)] uppercase tracking-wide">
                      Campanha
                    </span>
                  </th>
                  <th className="px-6 py-4 text-right">
                    <span className="text-sm font-semibold text-[hsl(0_0%_70%)] uppercase tracking-wide">
                      Gasto
                    </span>
                  </th>
                  <th className="px-6 py-4 text-right">
                    <span className="text-sm font-semibold text-[hsl(0_0%_70%)] uppercase tracking-wide">
                      Conversões
                    </span>
                  </th>
                  <th className="px-6 py-4 text-right">
                    <span className="text-sm font-semibold text-[hsl(0_0%_70%)] uppercase tracking-wide">
                      CTR
                    </span>
                  </th>
                  <th className="px-6 py-4 text-right">
                    <span className="text-sm font-semibold text-[hsl(0_0%_70%)] uppercase tracking-wide">
                      ROAS
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {campaigns.map((campaign: any, idx: number) => (
                  <tr
                    key={campaign.id}
                    style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', background: idx % 2 === 0 ? 'transparent' : 'rgba(255, 255, 255, 0.02)' }}
                  >
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-[hsl(0_0%_95%)]">
                        {campaign.name}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-sm font-medium text-[hsl(0_0%_95%)]">
                        {formatCurrency(campaign.spent || 0)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-sm font-medium text-[hsl(0_0%_95%)]">
                        {formatNumber(campaign.conversions || 0)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-sm font-medium text-[hsl(0_0%_95%)]">
                        {(campaign.ctr || 0).toFixed(2)}%
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span
                        className="text-sm font-medium"
                        style={{ color: campaign.roas >= 3 ? 'hsl(142 71% 45%)' : campaign.roas >= 2 ? 'hsl(220 90% 55%)' : 'hsl(45 93% 51%)' }}
                      >
                        {(campaign.roas || 0).toFixed(2)}x
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Meta Ads Summary */}
      <div className="rounded-xl backdrop-blur-sm border p-6" style={{ background: 'rgba(255, 255, 255, 0.03)', borderColor: 'rgba(255, 255, 255, 0.1)', boxShadow: 'inset 0 1px 1px rgba(255, 255, 255, 0.1)' }}>
        <h3 className="text-lg font-bold text-[hsl(0_0%_95%)] mb-6" style={{ fontFamily: 'Outfit' }}>
          Resumo de Desempenho Meta Ads
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-[hsl(0_0%_70%)] mb-2">
              Total de Campanhas
            </p>
            <p className="text-2xl font-bold text-[hsl(0_0%_95%)]">
              {campaigns.length}
            </p>
          </div>
          <div>
            <p className="text-sm text-[hsl(0_0%_70%)] mb-2">
              Total de Cliques
            </p>
            <p className="text-2xl font-bold text-[hsl(0_0%_95%)]">
              {formatNumber(totalClicks)}
            </p>
          </div>
          <div>
            <p className="text-sm text-[hsl(0_0%_70%)] mb-2">
              CTR Médio
            </p>
            <p className="text-2xl font-bold text-[hsl(0_0%_95%)]">
              {avgCTR.toFixed(2)}%
            </p>
          </div>
          <div>
            <p className="text-sm text-[hsl(0_0%_70%)] mb-2">
              ROAS Médio
            </p>
            <p className="text-2xl font-bold" style={{ color: 'hsl(142 71% 45%)' }}>
              {avgROAS.toFixed(2)}x
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
