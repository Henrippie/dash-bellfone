import { useState, useEffect } from 'react'

export interface MetaAccount {
  id: string
  accountId: string
  name: string
  status: string
  currency: string
  totalCampaigns: number
  totalSpent: number
  lastSyncedAt: string | null
}

export interface MetaCampaign {
  id: string
  campaignId: string
  name: string
  accountName: string
  status: string
  budget: number
  spent: number
  impressions: number
  clicks: number
  conversions: number
  ctr: number
  cpc: number
  cpa: number
  roas: number
  startDate: string
  endDate: string | null
  lastSyncedAt: string | null
}

interface CampaignTotals {
  totalCampaigns: number
  totalBudget: number
  totalSpent: number
  avgROAS: number
  avgCTR: number
}

interface UseMetaDataOptions {
  accountId?: string
  status?: string
  minSpend?: number
  maxSpend?: number
  sortBy?: string
  order?: 'asc' | 'desc'
}

export function useMetaAccounts() {
  const [accounts, setAccounts] = useState<MetaAccount[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        setLoading(true)
        const response = await fetch('/api/meta/accounts')
        if (!response.ok) throw new Error('Failed to fetch accounts')
        const json = await response.json()
        setAccounts(json.data || [])
        setError(null)
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error'
        setError(message)
        setAccounts([])
      } finally {
        setLoading(false)
      }
    }

    fetchAccounts()
  }, [])

  return { accounts, loading, error }
}

export function useMetaCampaigns(options?: UseMetaDataOptions) {
  const [campaigns, setCampaigns] = useState<MetaCampaign[]>([])
  const [totals, setTotals] = useState<CampaignTotals | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        setLoading(true)
        const params = new URLSearchParams()

        if (options?.accountId) params.append('accountId', options.accountId)
        if (options?.status) params.append('status', options.status)
        if (options?.minSpend !== undefined) params.append('minSpend', options.minSpend.toString())
        if (options?.maxSpend !== undefined) params.append('maxSpend', options.maxSpend.toString())
        if (options?.sortBy) params.append('sortBy', options.sortBy)
        if (options?.order) params.append('order', options.order)

        const url = `/api/meta/campaigns${params.toString() ? '?' + params.toString() : ''}`
        const response = await fetch(url)
        if (!response.ok) throw new Error('Failed to fetch campaigns')
        const json = await response.json()
        setCampaigns(json.data || [])
        setTotals(json.totals || null)
        setError(null)
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error'
        setError(message)
        setCampaigns([])
        setTotals(null)
      } finally {
        setLoading(false)
      }
    }

    fetchCampaigns()
  }, [options?.accountId, options?.status, options?.minSpend, options?.maxSpend, options?.sortBy, options?.order])

  return { campaigns, totals, loading, error }
}
