import axios, { AxiosInstance } from 'axios'

interface GoogleAdsConfig {
  developerId: string
  customerId: string
  accessToken: string
}

/**
 * Google Ads API Client Service
 * Handles authentication and API calls to Google Ads
 */
export class GoogleAdsService {
  private client: AxiosInstance
  private config: GoogleAdsConfig

  constructor(config: GoogleAdsConfig) {
    this.config = config
    this.client = axios.create({
      baseURL: 'https://googleads.googleapis.com/v17',
      headers: {
        Authorization: `Bearer ${config.accessToken}`,
        'developer-token': config.developerId,
        'login-customer-id': config.customerId,
        'Content-Type': 'application/json',
      },
    })
  }

  /**
   * Get all campaigns for the authenticated account
   */
  async getCampaigns(): Promise<any[]> {
    try {
      const query = `
        SELECT
          campaign.id,
          campaign.name,
          campaign.status,
          campaign.advertising_channel_type,
          campaign.budget_amount_micros,
          metrics.impressions,
          metrics.clicks,
          metrics.conversions,
          metrics.cost_micros
        FROM campaign
        WHERE campaign.status != REMOVED
        ORDER BY campaign.id
        LIMIT 100
      `

      const response = await this.client.post(
        `/customers/${this.config.customerId}/googleAds:search`,
        { query }
      )

      return (
        response.data.results?.map((result: any) => ({
          id: result.campaign.id,
          name: result.campaign.name,
          status: result.campaign.status,
          channelType: result.campaign.advertising_channel_type,
          budget: result.campaign.budget_amount_micros / 1_000_000,
          metrics: {
            impressions: parseInt(result.metrics?.impressions || '0'),
            clicks: parseInt(result.metrics?.clicks || '0'),
            conversions: parseInt(result.metrics?.conversions || '0'),
            spend: parseInt(result.metrics?.cost_micros || '0') / 1_000_000,
          },
          platform: 'google_ads',
          lastSyncAt: new Date().toISOString(),
        })) || []
      )
    } catch (error) {
      console.error('Error fetching Google Ads campaigns:', error)
      throw new Error('Failed to fetch Google Ads campaigns')
    }
  }

  /**
   * Get campaign metrics with date range
   */
  async getCampaignMetrics(
    campaignId: string,
    dateRange: string = 'LAST_30_DAYS'
  ): Promise<any[]> {
    try {
      const query = `
        SELECT
          campaign.id,
          campaign.name,
          metrics.impressions,
          metrics.clicks,
          metrics.conversions,
          metrics.cost_micros,
          metrics.average_cpc,
          metrics.conversion_value,
          segments.date
        FROM campaign
        WHERE campaign.id = ${campaignId}
        AND segments.date DURING ${dateRange}
        ORDER BY segments.date DESC
      `

      const response = await this.client.post(
        `/customers/${this.config.customerId}/googleAds:search`,
        { query }
      )

      return (
        response.data.results?.map((result: any) => ({
          date: result.segments.date,
          impressions: parseInt(result.metrics?.impressions || '0'),
          clicks: parseInt(result.metrics?.clicks || '0'),
          conversions: parseInt(result.metrics?.conversions || '0'),
          spend: parseInt(result.metrics?.cost_micros || '0') / 1_000_000,
          ctr:
            parseInt(result.metrics?.impressions || '0') > 0
              ? (
                  (parseInt(result.metrics?.clicks || '0') /
                    parseInt(result.metrics?.impressions || '0')) *
                  100
                ).toFixed(2)
              : '0',
          cpc: parseFloat(
            (parseInt(result.metrics?.average_cpc || '0') / 1_000_000).toFixed(
              4
            )
          ),
          roas:
            parseInt(result.metrics?.cost_micros || '0') > 0
              ? (
                  parseInt(result.metrics?.conversion_value || '0') /
                  (parseInt(result.metrics?.cost_micros || '0') / 1_000_000)
                ).toFixed(2)
              : '0',
        })) || []
      )
    } catch (error) {
      console.error('Error fetching Google Ads metrics:', error)
      throw new Error('Failed to fetch Google Ads metrics')
    }
  }

  /**
   * Get customer accounts
   */
  async getAccounts(): Promise<any[]> {
    try {
      const query = `
        SELECT
          customer.id,
          customer.descriptive_name,
          customer.manager,
          customer.status
        FROM customer
        ORDER BY customer.id
      `

      const response = await this.client.post(
        `/customers/${this.config.customerId}/googleAds:search`,
        { query }
      )

      return (
        response.data.results?.map((result: any) => ({
          id: result.customer.id,
          name: result.customer.descriptive_name,
          email: `${result.customer.id}@google.ads`,
          platform: 'google_ads',
          isManager: result.customer.manager,
          status: result.customer.status,
          lastSyncAt: new Date().toISOString(),
        })) || []
      )
    } catch (error) {
      console.error('Error fetching Google Ads accounts:', error)
      throw new Error('Failed to fetch Google Ads accounts')
    }
  }
}
