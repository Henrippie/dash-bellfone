'use client'

import { useState } from 'react'
import { useMetaAccounts } from '@/hooks/useMetaData'
import { MetaAccountCard } from '@/components/MetaAccountCard'
import { MetaCampaignTable } from '@/components/MetaCampaignTable'

export default function MetaAdsPage() {
  const [selectedAccountId, setSelectedAccountId] = useState<string | undefined>()
  const { accounts, loading, error } = useMetaAccounts()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-3xl font-bold text-gray-900">Meta Ads Manager</h1>
          <p className="text-gray-600 mt-2">Gerenciar contas e campanhas do Meta Ads com dados em tempo real</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-flex items-center gap-2">
              <div className="animate-spin h-5 w-5 border-2 border-blue-600 border-t-transparent rounded-full"></div>
              <span className="text-gray-600">Carregando dados...</span>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800 mb-6">
            <p className="font-semibold">Erro ao carregar dados</p>
            <p className="text-sm mt-1">{error}</p>
          </div>
        )}

        {/* Contas Section */}
        {!loading && accounts.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900">
                Contas Conectadas ({accounts.length})
              </h2>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                + Conectar Nova Conta
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {accounts.map((account) => (
                <MetaAccountCard
                  key={account.id}
                  account={account}
                  onSelect={setSelectedAccountId}
                  isSelected={selectedAccountId === account.accountId}
                />
              ))}
            </div>
          </div>
        )}

        {/* Campanhas Section */}
        {!loading && (
          <div>
            <div className="mb-4">
              <h2 className="text-2xl font-bold text-gray-900">
                {selectedAccountId ? 'Campanhas da Conta' : 'Todas as Campanhas'}
              </h2>
              {selectedAccountId && (
                <button
                  onClick={() => setSelectedAccountId(undefined)}
                  className="text-sm text-blue-600 hover:text-blue-700 mt-2"
                >
                  ← Limpar filtro
                </button>
              )}
            </div>
            <MetaCampaignTable accountId={selectedAccountId} />
          </div>
        )}

        {/* Empty State */}
        {!loading && accounts.length === 0 && !error && (
          <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
            <div className="text-5xl mb-4">📊</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Nenhuma conta conectada</h3>
            <p className="text-gray-600 mb-6">
              Conecte sua conta do Meta Ads para começar a gerenciar campanhas
            </p>
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Conectar Conta Meta Ads
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
