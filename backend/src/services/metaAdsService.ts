import axios, { AxiosInstance } from 'axios'

interface MetaAdsConfig {
  accessToken: string
  businessAccountId: string
}

/**
 * Meta Ads (Facebook/Instagram) API Client Service
 * Handles authentication and API calls to Meta Ads
 */
export class MetaAdsService {
  private client: AxiosInstance
  private config: MetaAdsConfig
  private apiVersion = 'v18.0'

  constructor(config: MetaAdsConfig) {
    this.config = config
    this.client = axios.create({
      baseURL: `https://graph.facebook.com/${this.apiVersion}`,
      params: {
        access_token: config.accessToken,
      },
      headers: {
        'Content-Type': 'application/json',
      },
    })
  }

  /**
   * Get all ad accounts accessible to the token
   * Uses /me/adaccounts endpoint for reliable access
   */
  async getAccounts(): Promise<any[]> {
    try {
      const response = await this.client.get(
        '/me/adaccounts',
        {
          params: {
            fields: 'id,name,account_status,currency,timezone_name',
          },
        }
      )

      return (
        response.data.data?.map((account: any) => ({
          id: account.id,
          name: account.name,
          email: `${account.id}@meta.ads`,
          platform: 'meta_ads',
          status: account.account_status,
          currency: account.currency,
          timezone: account.timezone_name,
          lastSyncAt: new Date().toISOString(),
        })) || []
      )
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      const errorData = error && typeof error === 'object' && 'response' in error ? (error as any).response?.data : null
      console.error('Error fetching Meta Ads accounts:', errorData || errorMessage)
      throw new Error(`Failed to fetch Meta Ads accounts: ${JSON.stringify(errorData || errorMessage)}`)
    }
  }

  /**
   * Get all campaigns for an ad account
   */
  async getCampaigns(accountId: string): Promise<any[]> {
    try {
      const response = await this.client.get(`/${accountId}/campaigns`, {
        params: {
          fields: 'id,name,status,daily_budget,lifetime_budget,start_time,stop_time,insights.date_preset(last_30d){spend,impressions,clicks,actions}',
          access_token: this.config.accessToken,
        },
      })

      return (
        response.data.data?.map((campaign: any) => ({
          id: campaign.id,
          name: campaign.name,
          status: campaign.status,
          budget: campaign.daily_budget
            ? campaign.daily_budget / 100
            : campaign.lifetime_budget / 100,
          startDate: campaign.start_time,
          endDate: campaign.stop_time,
          metrics: {
            spend: campaign.insights?.data?.[0]?.spend
              ? parseFloat(campaign.insights.data[0].spend)
              : 0,
            impressions: campaign.insights?.data?.[0]?.impressions
              ? parseInt(campaign.insights.data[0].impressions)
              : 0,
            clicks: campaign.insights?.data?.[0]?.clicks
              ? parseInt(campaign.insights.data[0].clicks)
              : 0,
            conversions: campaign.insights?.data?.[0]?.actions
              ? parseInt(campaign.insights.data[0].actions[0]?.value || '0')
              : 0,
          },
          platform: 'meta_ads',
          lastSyncAt: new Date().toISOString(),
        })) || []
      )
    } catch (error) {
      console.error('Error fetching Meta Ads campaigns:', error)
      throw new Error('Failed to fetch Meta Ads campaigns')
    }
  }

  /**
   * Get detailed metrics/insights for a campaign
   */
  async getCampaignInsights(
    campaignId: string,
    timeRange: string = 'last_30d'
  ): Promise<any[]> {
    try {
      const response = await this.client.get(`/${campaignId}/insights`, {
        params: {
          time_range: timeRange,
          fields: 'date_start,date_stop,spend,impressions,clicks,actions,action_values',
          access_token: this.config.accessToken,
        },
      })

      return (
        response.data.data?.map((insight: any) => ({
          dateStart: insight.date_start,
          dateStop: insight.date_stop,
          spend: insight.spend ? parseFloat(insight.spend) : 0,
          impressions: insight.impressions ? parseInt(insight.impressions) : 0,
          clicks: insight.clicks ? parseInt(insight.clicks) : 0,
          conversions: insight.actions
            ? parseInt(insight.actions[0]?.value || '0')
            : 0,
          ctr:
            insight.impressions && parseInt(insight.impressions) > 0
              ? (
                  (parseInt(insight.clicks || '0') /
                    parseInt(insight.impressions)) *
                  100
                ).toFixed(2)
              : '0',
          cpc:
            insight.spend && parseInt(insight.clicks || '0') > 0
              ? (
                  parseFloat(insight.spend) / parseInt(insight.clicks || '0')
                ).toFixed(4)
              : '0',
          roas:
            insight.spend && parseFloat(insight.spend) > 0
              ? (
                  (insight.action_values?.[0]?.value || 0) /
                  parseFloat(insight.spend)
                ).toFixed(2)
              : '0',
        })) || []
      )
    } catch (error) {
      console.error('Error fetching Meta Ads insights:', error)
      throw new Error('Failed to fetch Meta Ads insights')
    }
  }

  /**
   * Get account insights (aggregated metrics)
   */
  async getAccountInsights(
    accountId: string,
    timeRange: string = 'last_30d'
  ): Promise<any> {
    try {
      const response = await this.client.get(`/${accountId}/insights`, {
        params: {
          time_range: timeRange,
          fields: 'spend,impressions,clicks,actions,action_values,frequency',
          access_token: this.config.accessToken,
        },
      })

      const data = response.data.data?.[0] || {}

      return {
        totalSpend: data.spend ? parseFloat(data.spend) : 0,
        totalImpressions: data.impressions ? parseInt(data.impressions) : 0,
        totalClicks: data.clicks ? parseInt(data.clicks) : 0,
        totalConversions: data.actions
          ? parseInt(data.actions[0]?.value || '0')
          : 0,
        ctr:
          data.impressions && parseInt(data.impressions) > 0
            ? (
                (parseInt(data.clicks || '0') / parseInt(data.impressions)) *
                100
              ).toFixed(2)
            : '0',
        cpa:
          data.actions &&
          parseInt(data.actions[0]?.value || '0') > 0 &&
          data.spend
            ? (
                parseFloat(data.spend) /
                parseInt(data.actions[0]?.value || '0')
              ).toFixed(2)
            : '0',
        roas:
          data.spend && parseFloat(data.spend) > 0
            ? (
                (data.action_values?.[0]?.value || 0) / parseFloat(data.spend)
              ).toFixed(2)
            : '0',
        frequency: data.frequency ? parseFloat(data.frequency) : 0,
      }
    } catch (error) {
      console.error('Error fetching Meta Ads account insights:', error)
      throw new Error('Failed to fetch Meta Ads account insights')
    }
  }
}
