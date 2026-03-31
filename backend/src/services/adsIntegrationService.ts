import { GoogleAdsService } from './googleAdsService'
import { MetaAdsService } from './metaAdsService'

/**
 * Unified Ads Integration Service
 * Combines Google Ads and Meta Ads APIs into a single interface
 */
export class AdsIntegrationService {
  private googleAds: GoogleAdsService | null = null
  private metaAds: MetaAdsService | null = null

  constructor(config: any) {
    // Initialize Google Ads if credentials are provided
    if (
      config.googleAds?.developerId &&
      config.googleAds?.customerId &&
      config.googleAds?.accessToken
    ) {
      this.googleAds = new GoogleAdsService(config.googleAds)
    }

    // Initialize Meta Ads if credentials are provided
    if (
      config.metaAds?.accessToken &&
      config.metaAds?.businessAccountId
    ) {
      this.metaAds = new MetaAdsService(config.metaAds)
    }
  }

  /**
   * Get all campaigns from all connected platforms
   */
  async getAllCampaigns(): Promise<any[]> {
    const campaigns: any[] = []

    try {
      if (this.googleAds) {
        const googleCampaigns = await this.googleAds.getCampaigns()
        campaigns.push(...googleCampaigns)
      }
    } catch (error) {
      console.warn('Failed to fetch Google Ads campaigns:', error)
    }

    try {
      if (this.metaAds) {
        // Note: Meta requires account ID, so we'd need to fetch accounts first
        // For now, returning empty array
        // const metaCampaigns = await this.metaAds.getCampaigns(accountId)
        // campaigns.push(...metaCampaigns)
      }
    } catch (error) {
      console.warn('Failed to fetch Meta Ads campaigns:', error)
    }

    return campaigns
  }

  /**
   * Get all accounts from all connected platforms
   */
  async getAllAccounts(): Promise<any[]> {
    const accounts: any[] = []

    try {
      if (this.googleAds) {
        const googleAccounts = await this.googleAds.getAccounts()
        accounts.push(...googleAccounts)
      }
    } catch (error) {
      console.warn('Failed to fetch Google Ads accounts:', error)
    }

    try {
      if (this.metaAds) {
        const metaAccounts = await this.metaAds.getAccounts()
        accounts.push(...metaAccounts)
      }
    } catch (error) {
      console.warn('Failed to fetch Meta Ads accounts:', error)
    }

    return accounts
  }

  /**
   * Get metrics for a specific campaign
   */
  async getCampaignMetrics(
    campaignId: string,
    platform: 'google_ads' | 'meta_ads',
    dateRange?: string
  ): Promise<any[]> {
    if (platform === 'google_ads' && this.googleAds) {
      return await this.googleAds.getCampaignMetrics(campaignId, dateRange)
    } else if (platform === 'meta_ads' && this.metaAds) {
      return await this.metaAds.getCampaignInsights(campaignId)
    }

    throw new Error(`Unsupported platform: ${platform}`)
  }

  /**
   * Get consolidated metrics across all platforms
   */
  async getConsolidatedMetrics(): Promise<any> {
    const metrics = {
      google_ads: {
        totalSpend: 0,
        totalImpressions: 0,
        totalClicks: 0,
        totalConversions: 0,
        ctr: 0,
        cpa: 0,
        roas: 0,
      },
      meta_ads: {
        totalSpend: 0,
        totalImpressions: 0,
        totalClicks: 0,
        totalConversions: 0,
        ctr: 0,
        cpa: 0,
        roas: 0,
      },
    }

    try {
      const campaigns = await this.getAllCampaigns()

      campaigns.forEach((campaign) => {
        const platform = campaign.platform === 'google_ads' ? 'google_ads' : 'meta_ads'
        metrics[platform].totalSpend += campaign.metrics?.spend || 0
        metrics[platform].totalImpressions += campaign.metrics?.impressions || 0
        metrics[platform].totalClicks += campaign.metrics?.clicks || 0
        metrics[platform].totalConversions += campaign.metrics?.conversions || 0
      })

      // Calculate aggregated metrics
      Object.keys(metrics).forEach((platform: string) => {
        const p = metrics[platform as keyof typeof metrics]
        if (p.totalImpressions > 0) {
          p.ctr = parseFloat(((p.totalClicks / p.totalImpressions) * 100).toFixed(2))
        }
        if (p.totalConversions > 0 && p.totalSpend > 0) {
          p.cpa = parseFloat((p.totalSpend / p.totalConversions).toFixed(2))
        }
        if (p.totalSpend > 0) {
          p.roas = parseFloat((p.totalConversions / p.totalSpend).toFixed(2))
        }
      })
    } catch (error) {
      console.warn('Failed to calculate consolidated metrics:', error)
    }

    return metrics
  }

  /**
   * Sync campaigns with external APIs and save to database
   * This will be used for periodic background sync
   */
  async syncCampaigns(): Promise<{ google_ads: number; meta_ads: number }> {
    const syncResults = {
      google_ads: 0,
      meta_ads: 0,
    }

    try {
      const campaigns = await this.getAllCampaigns()

      // TODO: Save to database
      syncResults.google_ads = campaigns.filter(
        (c) => c.platform === 'google_ads'
      ).length
      syncResults.meta_ads = campaigns.filter(
        (c) => c.platform === 'meta_ads'
      ).length
    } catch (error) {
      console.error('Failed to sync campaigns:', error)
    }

    return syncResults
  }
}
