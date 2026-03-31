'use client'

import { useState } from 'react'
import { useMetaCampaigns } from '@/hooks/useMetaData'
import { formatPercent } from '@/lib/utils'

interface MetaCampaignTableProps {
  accountId?: string
}

export function MetaCampaignTable({ accountId }: MetaCampaignTableProps) {
  const [status, setStatus] = useState<string>('')
  const [sortBy, setSortBy] = useState<string>('createdAt')
  const [order, setOrder] = useState<'asc' | 'desc'>('desc')
  const [minSpend, setMinSpend] = useState<number | undefined>()
  const [maxSpend, setMaxSpend] = useState<number | undefined>()

  const { campaigns, totals, loading, error } = useMetaCampaigns({
    accountId,
    status: status || undefined,
    minSpend,
    maxSpend,
    sortBy,
    order,
  })

  const handleSort = (field: string) => {
    if (sortBy === field) {
      setOrder(order === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(field)
      setOrder('desc')
    }
  }

  const SortIcon = ({ field }: { field: string }) => {
    if (sortBy !== field) return <span className="text-gray-300">⬍</span>
    return order === 'asc' ? <span className="text-blue-600">▲</span> : <span className="text-blue-600">▼</span>
  }

  return (
    <div className="space-y-4">
      {/* Filtros */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 p-4 bg-gray-50 rounded-lg">
        <div>
          <label className="text-sm font-medium text-gray-700">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
          >
            <option value="">Todos</option>
            <option value="ACTIVE">Ativo</option>
            <option value="PAUSED">Pausado</option>
            <option value="DELETED">Deletado</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Gasto Min</label>
          <input
            type="number"
            value={minSpend || ''}
            onChange={(e) => setMinSpend(e.target.value ? parseFloat(e.target.value) : undefined)}
            placeholder="0.00"
            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Gasto Max</label>
          <input
            type="number"
            value={maxSpend || ''}
            onChange={(e) => setMaxSpend(e.target.value ? parseFloat(e.target.value) : undefined)}
            placeholder="999999.00"
            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Ordenar Por</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
          >
            <option value="createdAt">Data</option>
            <option value="spent">Gasto</option>
            <option value="roas">ROAS</option>
            <option value="ctr">CTR</option>
            <option value="impressions">Impressões</option>
          </select>
        </div>
      </div>

      {/* Totais */}
      {totals && campaigns.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div>
            <p className="text-xs text-gray-600">Total Gasto</p>
            <p className="text-lg font-bold text-gray-900">${totals.totalSpent.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-600">Orçamento</p>
            <p className="text-lg font-bold text-gray-900">${totals.totalBudget.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-600">ROAS Médio</p>
            <p className="text-lg font-bold text-gray-900">{totals.avgROAS.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-600">CTR Médio</p>
            <p className="text-lg font-bold text-gray-900">{formatPercent(totals.avgCTR)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-600">Campanhas</p>
            <p className="text-lg font-bold text-gray-900">{totals.totalCampaigns}</p>
          </div>
        </div>
      )}

      {/* Tabela */}
      {loading ? (
        <div className="text-center py-8 text-gray-500">Carregando campanhas...</div>
      ) : error ? (
        <div className="text-center py-8 text-red-500">Erro: {error}</div>
      ) : campaigns.length === 0 ? (
        <div className="text-center py-8 text-gray-500">Nenhuma campanha encontrada</div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th
                  className="px-4 py-3 text-left font-medium text-gray-700 cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('createdAt')}
                >
                  Campanha <SortIcon field="createdAt" />
                </th>
                <th className="px-4 py-3 text-left font-medium text-gray-700">Conta</th>
                <th className="px-4 py-3 text-left font-medium text-gray-700">Status</th>
                <th
                  className="px-4 py-3 text-right font-medium text-gray-700 cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('spent')}
                >
                  Gasto <SortIcon field="spent" />
                </th>
                <th className="px-4 py-3 text-right font-medium text-gray-700">Impressões</th>
                <th className="px-4 py-3 text-right font-medium text-gray-700">Clicks</th>
                <th
                  className="px-4 py-3 text-right font-medium text-gray-700 cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('roas')}
                >
                  ROAS <SortIcon field="roas" />
                </th>
                <th
                  className="px-4 py-3 text-right font-medium text-gray-700 cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('ctr')}
                >
                  CTR <SortIcon field="ctr" />
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {campaigns.map((campaign) => (
                <tr key={campaign.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="font-medium text-gray-900">{campaign.name}</div>
                    <div className="text-xs text-gray-500">{campaign.campaignId}</div>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{campaign.accountName}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      campaign.status === 'ACTIVE'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {campaign.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-medium text-gray-900">
                    ${campaign.spent.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-right text-gray-600">
                    {campaign.impressions.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right text-gray-600">
                    {campaign.clicks.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-gray-900">
                    {campaign.roas.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-right text-gray-600">
                    {formatPercent(campaign.ctr)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
