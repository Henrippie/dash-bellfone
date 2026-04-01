'use client'

import { DashboardLayout } from '@/components/templates/DashboardLayout'
import { useMetaAccounts } from '@/hooks/useMetaData'
import { formatCurrency, formatDate } from '@/lib/utils'
import { Smartphone } from 'lucide-react'
import { useState } from 'react'

interface Account {
  id: string
  accountId: string
  name: string
  platform: 'meta_ads'
  status: string
  currency: string
  totalCampaigns: number
  totalSpent: number
  lastSyncedAt: string
}

export default function AccountsPage() {
  const [userName] = useState('John Doe')
  const { accounts: metaAccounts, loading } = useMetaAccounts()

  // Use the specific Bellfone account ID
  const BELLFONE_ACCOUNT_ID = 'act_572522605053173'

  // Transform meta accounts to match interface and filter to Bellfone only
  const accounts: Account[] = metaAccounts
    .filter((acc: any) => acc.accountId === BELLFONE_ACCOUNT_ID)
    .map((acc: any) => ({
      id: acc.id,
      accountId: acc.accountId,
      name: acc.name,
      platform: 'meta_ads',
      status: acc.status === '1' ? 'connected' : 'paused',
      currency: acc.currency,
      totalCampaigns: acc.totalCampaigns || 0,
      totalSpent: acc.totalSpent || 0,
      lastSyncedAt: acc.lastSyncedAt,
    }))


  return (
    <DashboardLayout
      title="Connected Accounts"
      userName={userName}
    >
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[hsl(0_0%_95%)] mb-2" style={{ fontFamily: 'Outfit' }}>
            Contas Conectadas
          </h1>
          <p className="text-[hsl(0_0%_70%)]">
            Gerencie suas conexões de contas do Google Ads e Meta Ads
          </p>
        </div>
      </div>

      {/* Account Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {loading ? (
          // Loading skeleton
          Array.from({ length: 2 }).map((_, idx) => (
            <div key={idx} className="h-64 rounded-xl backdrop-blur-sm border animate-pulse" style={{ background: 'rgba(255, 255, 255, 0.03)', borderColor: 'rgba(255, 255, 255, 0.1)' }} />
          ))
        ) : accounts.length === 0 ? (
          <div className="col-span-full p-6 text-center text-[hsl(0_0%_70%)]">
            Nenhuma conta conectada ainda
          </div>
        ) : (
          accounts.map((account) => (
            <div
              key={account.id}
              className="rounded-xl backdrop-blur-sm border transition-all duration-300"
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                borderColor: 'rgba(255, 255, 255, 0.1)',
                boxShadow: 'inset 0 1px 1px rgba(255, 255, 255, 0.1)',
              }}
            >
              {/* Header */}
              <div className="px-6 py-4 border-b" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg" style={{ background: 'rgba(255, 255, 255, 0.05)' }}>
                      <Smartphone className="w-6 h-6 text-[hsl(220_90%_55%)]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[hsl(0_0%_95%)]" style={{ fontFamily: 'Outfit' }}>
                        {account.name}
                      </h3>
                      <p className="text-sm text-[hsl(0_0%_65%)]">
                        {account.accountId}
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: 'rgba(34, 197, 94, 0.2)', color: 'hsl(142 71% 45%)' }}>
                    {account.status === 'connected' ? 'Conectada' : 'Pausada'}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="px-6 py-4">
                <div className="space-y-4">
                  {/* Stats Row 1 */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-[hsl(0_0%_70%)] mb-1">
                        Campanhas Ativas
                      </p>
                      <p className="text-2xl font-bold text-[hsl(0_0%_95%)]">
                        {account.totalCampaigns}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[hsl(0_0%_70%)] mb-1">
                        Gasto Total
                      </p>
                      <p className="text-2xl font-bold text-[hsl(0_0%_95%)]">
                        {formatCurrency(account.totalSpent, account.currency)}
                      </p>
                    </div>
                  </div>

                  {/* Last Sync */}
                  <div className="pt-4" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
                    <p className="text-sm font-medium text-[hsl(0_0%_70%)] mb-1">
                      Última Sincronização
                    </p>
                    <p className="text-sm font-semibold text-[hsl(0_0%_95%)]">
                      {account.lastSyncedAt ? formatDate(new Date(account.lastSyncedAt)) : 'Nunca'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t flex gap-3" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
                <button
                  className="flex-1 px-4 py-2 rounded-lg text-xs font-medium transition-all"
                  style={{
                    background: 'rgba(255, 255, 255, 0.08)',
                    color: 'hsl(0 0% 95%)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                >
                  Visualizar Detalhes
                </button>
                <button
                  className="flex-1 px-4 py-2 rounded-lg text-xs font-medium transition-all"
                  style={{
                    background: 'rgba(255, 255, 255, 0.08)',
                    color: 'hsl(0 0% 95%)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                >
                  Desconectar
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Connection Instructions */}
      <div className="rounded-xl backdrop-blur-sm border p-6 mb-8" style={{ borderColor: 'rgba(220, 100, 255, 0.3)', background: 'rgba(255, 255, 255, 0.02)', boxShadow: '0 0 60px rgba(220, 100, 255, 0.1), inset 0 1px 1px rgba(255, 255, 255, 0.05)' }}>
        <h3 className="text-xl font-bold text-[hsl(0_0%_95%)] mb-4" style={{ fontFamily: 'Outfit' }}>
          💡 Dicas de Conexão
        </h3>
        <ul className="space-y-2 text-[hsl(0_0%_70%)]">
          <li className="flex gap-3">
            <span>•</span>
            <span>
              Certifique-se de ter acesso de administrador às contas que deseja conectar
            </span>
          </li>
          <li className="flex gap-3">
            <span>•</span>
            <span>
              As permissões OAuth são concedidas com segurança através do Google e Meta
            </span>
          </li>
          <li className="flex gap-3">
            <span>•</span>
            <span>
              Os dados são sincronizados automaticamente a cada hora - você pode atualizar manualmente a qualquer momento
            </span>
          </li>
          <li className="flex gap-3">
            <span>•</span>
            <span>
              Desconecte contas a qualquer momento a partir da página de detalhes da conta
            </span>
          </li>
        </ul>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-xl backdrop-blur-sm border p-6" style={{ background: 'rgba(255, 255, 255, 0.03)', borderColor: 'rgba(255, 255, 255, 0.1)', boxShadow: 'inset 0 1px 1px rgba(255, 255, 255, 0.1)' }}>
          <p className="text-sm text-[hsl(0_0%_70%)] mb-2">
            Contas Conectadas
          </p>
          <p className="text-3xl font-bold text-[hsl(142_71%_45%)]">
            {accounts.filter((a) => a.status === 'connected').length}
          </p>
        </div>
        <div className="rounded-xl backdrop-blur-sm border p-6" style={{ background: 'rgba(255, 255, 255, 0.03)', borderColor: 'rgba(255, 255, 255, 0.1)', boxShadow: 'inset 0 1px 1px rgba(255, 255, 255, 0.1)' }}>
          <p className="text-sm text-[hsl(0_0%_70%)] mb-2">
            Total de Campanhas
          </p>
          <p className="text-3xl font-bold text-[hsl(45_93%_51%)]">
            {accounts.reduce((sum, a) => sum + a.totalCampaigns, 0)}
          </p>
        </div>
        <div className="rounded-xl backdrop-blur-sm border p-6" style={{ background: 'rgba(255, 255, 255, 0.03)', borderColor: 'rgba(255, 255, 255, 0.1)', boxShadow: 'inset 0 1px 1px rgba(255, 255, 255, 0.1)' }}>
          <p className="text-sm text-[hsl(0_0%_70%)] mb-2">
            Gasto Total
          </p>
          <p className="text-3xl font-bold text-[hsl(220_90%_55%)]">
            {formatCurrency(accounts.reduce((sum, a) => sum + a.totalSpent, 0))}
          </p>
        </div>
      </div>
    </DashboardLayout>
  )
}
