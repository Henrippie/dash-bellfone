'use client'

import { MetaAccount } from '@/hooks/useMetaData'
import { formatCurrency, formatDate } from '@/lib/utils'

interface MetaAccountCardProps {
  account: MetaAccount
  onSelect?: (accountId: string) => void
  isSelected?: boolean
}

export function MetaAccountCard({
  account,
  onSelect,
  isSelected = false,
}: MetaAccountCardProps) {
  const statusColorMap: Record<string, string> = {
    active: 'bg-green-100 text-green-800',
    paused: 'bg-yellow-100 text-yellow-800',
    closed: 'bg-red-100 text-red-800',
  }
  const statusColor = statusColorMap[account.status] || 'bg-gray-100 text-gray-800'

  return (
    <div
      onClick={() => onSelect?.(account.accountId)}
      className={`
        p-4 rounded-lg border-2 cursor-pointer transition-all
        ${isSelected
          ? 'border-blue-500 bg-blue-50'
          : 'border-gray-200 hover:border-gray-300 bg-white'
        }
      `}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900">{account.name}</h3>
          <p className="text-xs text-gray-500 mt-1">{account.accountId}</p>
        </div>
        <span className={`px-2 py-1 rounded text-xs font-medium ${statusColor}`}>
          {account.status}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 text-sm">
        <div>
          <p className="text-gray-500">Campanhas</p>
          <p className="font-semibold text-lg text-gray-900">{account.totalCampaigns}</p>
        </div>
        <div>
          <p className="text-gray-500">Gasto Total</p>
          <p className="font-semibold text-lg text-gray-900">
            {formatCurrency(account.totalSpent, account.currency)}
          </p>
        </div>
        <div>
          <p className="text-gray-500">Moeda</p>
          <p className="font-semibold text-gray-900">{account.currency}</p>
        </div>
      </div>

      {account.lastSyncedAt && (
        <p className="text-xs text-gray-400 mt-3">
          Sincronizado: {formatDate(new Date(account.lastSyncedAt))}
        </p>
      )}
    </div>
  )
}
