'use client'

import { DashboardLayout } from '@/components/templates/DashboardLayout'
import { useMetaCampaigns, useMetaAccounts } from '@/hooks/useMetaData'
import { formatCurrency, formatNumber } from '@/lib/utils'
import { useState } from 'react'

interface Campaign {
  id: string
  campaignId: string
  name: string
  platform: 'meta_ads'
  status: string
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
  const { accounts } = useMetaAccounts()

  // Get the first account (BlessAd/Bellfone)
  const primaryAccount = accounts && accounts.length > 0 ? accounts[0] : null

  const { campaigns: metaCampaigns, loading } = useMetaCampaigns({
    accountId: primaryAccount?.accountId,
  })

  // Transform campaigns to match interface
  const campaigns: Campaign[] = metaCampaigns.map((camp: any) => ({
    id: camp.id,
    campaignId: camp.campaignId,
    name: camp.name,
    platform: 'meta_ads',
    status: camp.status,
    budget: camp.budget || 0,
    spent: camp.spent || 0,
    impressions: camp.impressions || 0,
    clicks: camp.clicks || 0,
    conversions: camp.conversions || 0,
    ctr: camp.ctr || 0,
    roas: camp.roas || 0,
  }))

  const filteredCampaigns = campaigns.filter((campaign) =>
    campaign.name.toLowerCase().includes(searchQuery.toLowerCase())
  )


  return (
    <DashboardLayout
      title="Campaigns"
      userName={userName}
    >
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[hsl(0_0%_95%)] mb-2" style={{ fontFamily: 'Outfit' }}>
            Todas as Campanhas
          </h1>
          <p className="text-[hsl(0_0%_70%)]">
            Gerencie e monitore suas campanhas publicitárias em todas as plataformas
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Pesquisar campanhas..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 transition-all"
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            borderColor: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            color: 'hsl(0 0% 95%)',
          }}
        />
      </div>

      {/* Campaigns Table */}
      <div className="rounded-xl backdrop-blur-sm border overflow-hidden mb-8" style={{ background: 'rgba(255, 255, 255, 0.03)', borderColor: 'rgba(255, 255, 255, 0.1)' }}>
        {loading ? (
          <div className="p-8 text-center text-[hsl(0_0%_70%)]">
            <div className="animate-spin inline-block w-8 h-8 border-4 border-[hsl(220_90%_55%)] border-t-transparent rounded-full mb-4" />
            <p>Carregando campanhas...</p>
          </div>
        ) : filteredCampaigns.length === 0 ? (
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
                      Nome da Campanha
                    </span>
                  </th>
                  <th className="px-6 py-4 text-center">
                    <span className="text-sm font-semibold text-[hsl(0_0%_70%)] uppercase tracking-wide">
                      Status
                    </span>
                  </th>
                  <th className="px-6 py-4 text-right">
                    <span className="text-sm font-semibold text-[hsl(0_0%_70%)] uppercase tracking-wide">
                      Orçamento / Gasto
                    </span>
                  </th>
                  <th className="px-6 py-4 text-right">
                    <span className="text-sm font-semibold text-[hsl(0_0%_70%)] uppercase tracking-wide">
                      Impressões
                    </span>
                  </th>
                  <th className="px-6 py-4 text-right">
                    <span className="text-sm font-semibold text-[hsl(0_0%_70%)] uppercase tracking-wide">
                      Cliques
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
                  <th className="px-6 py-4 text-center">
                    <span className="text-sm font-semibold text-[hsl(0_0%_70%)] uppercase tracking-wide">
                      Ações
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredCampaigns.map((campaign, idx) => (
                  <tr
                    key={campaign.id}
                    style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', background: idx % 2 === 0 ? 'transparent' : 'rgba(255, 255, 255, 0.02)' }}
                  >
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-[hsl(0_0%_95%)]">
                        {campaign.name}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: campaign.status === '2' ? 'rgba(34, 197, 94, 0.2)' : campaign.status === '3' ? 'rgba(234, 179, 8, 0.2)' : 'rgba(255, 0, 0, 0.2)', color: campaign.status === '2' ? 'hsl(142 71% 45%)' : campaign.status === '3' ? 'hsl(45 93% 51%)' : 'hsl(0 84% 60%)' }}>
                        {campaign.status === '2' ? 'Ativa' : campaign.status === '3' ? 'Pausada' : 'Encerrada'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-sm font-medium text-[hsl(0_0%_95%)] block">
                        {formatCurrency(campaign.budget)} / {formatCurrency(campaign.spent)}
                      </span>
                      {campaign.budget > 0 && (
                        <div className="w-full rounded-full h-2 mt-2" style={{ background: 'rgba(255, 255, 255, 0.1)' }}>
                          <div
                            className="h-2 rounded-full transition-all"
                            style={{
                              width: `${Math.min((campaign.spent / campaign.budget) * 100, 100)}%`,
                              background: 'hsl(220 90% 55%)',
                            }}
                          />
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-sm font-medium text-[hsl(0_0%_95%)]">
                        {formatNumber(campaign.impressions)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-sm font-medium text-[hsl(0_0%_95%)]">
                        {formatNumber(campaign.clicks)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-sm font-medium text-[hsl(0_0%_95%)]">
                        {campaign.ctr.toFixed(2)}%
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span
                        className="text-sm font-medium"
                        style={{
                          color: campaign.roas >= 3 ? 'hsl(142 71% 45%)' : campaign.roas >= 2 ? 'hsl(220 90% 55%)' : 'hsl(45 93% 51%)',
                        }}
                      >
                        {campaign.roas.toFixed(2)}x
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button className="text-[hsl(220_90%_55%)] hover:text-[hsl(220_90%_65%)] font-medium text-sm transition-colors">
                        Detalhes
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-xl backdrop-blur-sm border p-6" style={{ background: 'rgba(255, 255, 255, 0.03)', borderColor: 'rgba(255, 255, 255, 0.1)', boxShadow: 'inset 0 1px 1px rgba(255, 255, 255, 0.1)' }}>
          <p className="text-sm text-[hsl(0_0%_70%)] mb-2">
            Total de Campanhas
          </p>
          <p className="text-3xl font-bold text-[hsl(0_0%_95%)]">
            {campaigns.length}
          </p>
        </div>
        <div className="rounded-xl backdrop-blur-sm border p-6" style={{ background: 'rgba(255, 255, 255, 0.03)', borderColor: 'rgba(255, 255, 255, 0.1)', boxShadow: 'inset 0 1px 1px rgba(255, 255, 255, 0.1)' }}>
          <p className="text-sm text-[hsl(0_0%_70%)] mb-2">
            Gasto Total
          </p>
          <p className="text-3xl font-bold text-[hsl(0_0%_95%)]">
            {formatCurrency(campaigns.reduce((sum, c) => sum + c.spent, 0))}
          </p>
        </div>
        <div className="rounded-xl backdrop-blur-sm border p-6" style={{ background: 'rgba(255, 255, 255, 0.03)', borderColor: 'rgba(255, 255, 255, 0.1)', boxShadow: 'inset 0 1px 1px rgba(255, 255, 255, 0.1)' }}>
          <p className="text-sm text-[hsl(0_0%_70%)] mb-2">
            ROAS Médio
          </p>
          <p className="text-3xl font-bold text-[hsl(142_71%_45%)]">
            {campaigns.length > 0 ? (campaigns.reduce((sum, c) => sum + c.roas, 0) / campaigns.length).toFixed(2) : '0.00'}x
          </p>
        </div>
      </div>
    </DashboardLayout>
  )
}
