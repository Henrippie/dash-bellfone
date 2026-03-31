import { prisma } from '../lib/prisma'
import { MetaAdsService } from './metaAdsService'

interface SyncResult {
  success: boolean
  accountsSynced: number
  campaignsSynced: number
  errors: string[]
  duration: number
}

/**
 * Meta Ads Synchronization Service
 * Syncs accounts, campaigns, and metrics from Meta to database
 */
export class MetaSyncService {
  private metaService: MetaAdsService

  constructor(accessToken: string, businessAccountId: string) {
    this.metaService = new MetaAdsService({
      accessToken,
      businessAccountId,
    })
  }

  /**
   * Full sync: accounts -> campaigns -> insights
   */
  async syncAll(tokenId: string): Promise<SyncResult> {
    const startTime = Date.now()
    const errors: string[] = []
    let accountsSynced = 0
    let campaignsSynced = 0

    try {
      // Get all accessible accounts
      console.log('[META SYNC] Fetching accounts...')
      const accounts = await this.metaService.getAccounts()
      console.log(`[META SYNC] Found ${accounts.length} accounts`)

      for (const account of accounts) {
        try {
          // Save account to database
          const dbAccount = await prisma.metaAdAccount.upsert({
            where: { accountId: account.id },
            update: {
              accountName: account.name,
              status: String(account.status),
              lastSyncedAt: new Date(),
            },
            create: {
              accountId: account.id,
              accountName: account.name,
              businessAccountId: account.id.split('_')[0] || 'unknown',
              tokenId,
              status: String(account.status),
              currency: account.currency || 'USD',
              lastSyncedAt: new Date(),
            },
          })

          accountsSynced++
          console.log(`[META SYNC] Synced account: ${dbAccount.accountName}`)

          // Get campaigns for this account
          try {
            const campaigns = await this.metaService.getCampaigns(account.id)
            console.log(`[META SYNC] Found ${campaigns.length} campaigns for ${account.name}`)

            for (const campaign of campaigns) {
              try {
                // Sync campaign
                const dbCampaign = await prisma.metaAdCampaign.upsert({
                  where: {
                    campaignId_accountId: {
                      campaignId: campaign.id,
                      accountId: account.id,
                    },
                  },
                  update: {
                    name: campaign.name,
                    status: String(campaign.status),
                    budget: campaign.budget,
                    spent: campaign.metrics?.spend || 0,
                    impressions: campaign.metrics?.impressions || 0,
                    clicks: campaign.metrics?.clicks || 0,
                    conversions: campaign.metrics?.conversions || 0,
                    ctr: campaign.metrics?.ctr || 0,
                    roas: campaign.metrics?.roas || 0,
                    lastSyncedAt: new Date(),
                  },
                  create: {
                    campaignId: campaign.id,
                    accountId: account.id,
                    name: campaign.name,
                    status: String(campaign.status),
                    budget: campaign.budget,
                    spent: campaign.metrics?.spend || 0,
                    impressions: campaign.metrics?.impressions || 0,
                    clicks: campaign.metrics?.clicks || 0,
                    conversions: campaign.metrics?.conversions || 0,
                    ctr: campaign.metrics?.ctr || 0,
                    roas: campaign.metrics?.roas || 0,
                    startDate: new Date(campaign.startDate),
                    endDate: campaign.endDate ? new Date(campaign.endDate) : undefined,
                    lastSyncedAt: new Date(),
                  },
                })

                campaignsSynced++
                console.log(`[META SYNC] Synced campaign: ${dbCampaign.name}`)

                // Fetch detailed insights for the campaign
                try {
                  const insights = await this.metaService.getCampaignInsights(campaign.id, 'last_30d')
                  if (insights.length > 0) {
                    const latestInsight = insights[0]
                    // Update campaign with latest metrics
                    await prisma.metaAdCampaign.update({
                      where: {
                        campaignId_accountId: {
                          campaignId: campaign.id,
                          accountId: account.id,
                        },
                      },
                      data: {
                        spent: parseFloat(latestInsight.spend) || 0,
                        impressions: latestInsight.impressions || 0,
                        clicks: latestInsight.clicks || 0,
                        conversions: latestInsight.conversions || 0,
                        ctr: parseFloat(latestInsight.ctr) || 0,
                        roas: parseFloat(latestInsight.roas) || 0,
                        lastSyncedAt: new Date(),
                      },
                    })
                  }
                } catch (insightError) {
                  const msg = insightError instanceof Error ? insightError.message : 'Unknown error'
                  console.warn(`[META SYNC] Failed to sync insights for campaign ${campaign.id}: ${msg}`)
                }
              } catch (campaignError) {
                const msg = campaignError instanceof Error ? campaignError.message : 'Unknown error'
                const errorMsg = `Failed to sync campaign ${campaign.id}: ${msg}`
                console.error(`[META SYNC] ${errorMsg}`)
                errors.push(errorMsg)
              }
            }
          } catch (campaignListError) {
            const msg = campaignListError instanceof Error ? campaignListError.message : 'Unknown error'
            const errorMsg = `Failed to fetch campaigns for account ${account.id}: ${msg}`
            console.error(`[META SYNC] ${errorMsg}`)
            errors.push(errorMsg)
          }
        } catch (accountError) {
          const msg = accountError instanceof Error ? accountError.message : 'Unknown error'
          const errorMsg = `Failed to sync account: ${msg}`
          console.error(`[META SYNC] ${errorMsg}`)
          errors.push(errorMsg)
        }
      }

      const duration = Date.now() - startTime

      return {
        success: errors.length === 0,
        accountsSynced,
        campaignsSynced,
        errors,
        duration,
      }
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Unknown error'
      const duration = Date.now() - startTime

      return {
        success: false,
        accountsSynced,
        campaignsSynced,
        errors: [msg],
        duration,
      }
    }
  }

  /**
   * Sync a single account by ID
   */
  async syncAccount(accountId: string, tokenId: string): Promise<SyncResult> {
    const startTime = Date.now()
    const errors: string[] = []
    let accountsSynced = 0
    let campaignsSynced = 0

    try {
      // Get all accessible accounts and find the one we want
      console.log(`[META SYNC] Fetching account ${accountId}...`)
      const accounts = await this.metaService.getAccounts()
      const account = accounts.find(a => a.id === accountId)

      if (!account) {
        const errorMsg = `Account ${accountId} not found`
        console.error(`[META SYNC] ${errorMsg}`)
        return {
          success: false,
          accountsSynced: 0,
          campaignsSynced: 0,
          errors: [errorMsg],
          duration: Date.now() - startTime,
        }
      }

      console.log(`[META SYNC] Found account: ${account.name}`)

      // Save account to database
      const dbAccount = await prisma.metaAdAccount.upsert({
        where: { accountId: account.id },
        update: {
          accountName: account.name,
          status: String(account.status),
          lastSyncedAt: new Date(),
        },
        create: {
          accountId: account.id,
          accountName: account.name,
          businessAccountId: account.id.split('_')[0] || 'unknown',
          tokenId,
          status: String(account.status),
          currency: account.currency || 'USD',
          lastSyncedAt: new Date(),
        },
      })

      accountsSynced++
      console.log(`[META SYNC] Synced account: ${dbAccount.accountName}`)

      // Get campaigns for this account
      try {
        const campaigns = await this.metaService.getCampaigns(account.id)
        console.log(`[META SYNC] Found ${campaigns.length} campaigns for ${account.name}`)

        for (const campaign of campaigns) {
          try {
            // Sync campaign
            const dbCampaign = await prisma.metaAdCampaign.upsert({
              where: {
                campaignId_accountId: {
                  campaignId: campaign.id,
                  accountId: account.id,
                },
              },
              update: {
                name: campaign.name,
                status: String(campaign.status),
                budget: campaign.budget,
                spent: campaign.metrics?.spend || 0,
                impressions: campaign.metrics?.impressions || 0,
                clicks: campaign.metrics?.clicks || 0,
                conversions: campaign.metrics?.conversions || 0,
                ctr: campaign.metrics?.ctr || 0,
                roas: campaign.metrics?.roas || 0,
                lastSyncedAt: new Date(),
              },
              create: {
                campaignId: campaign.id,
                accountId: account.id,
                name: campaign.name,
                status: String(campaign.status),
                budget: campaign.budget,
                spent: campaign.metrics?.spend || 0,
                impressions: campaign.metrics?.impressions || 0,
                clicks: campaign.metrics?.clicks || 0,
                conversions: campaign.metrics?.conversions || 0,
                ctr: campaign.metrics?.ctr || 0,
                roas: campaign.metrics?.roas || 0,
                startDate: new Date(campaign.startDate),
                endDate: campaign.endDate ? new Date(campaign.endDate) : undefined,
                lastSyncedAt: new Date(),
              },
            })

            campaignsSynced++
            console.log(`[META SYNC] Synced campaign: ${dbCampaign.name}`)

            // Fetch detailed insights for the campaign
            try {
              const insights = await this.metaService.getCampaignInsights(campaign.id, 'last_30d')
              if (insights.length > 0) {
                const latestInsight = insights[0]
                const spent = parseFloat(latestInsight.spend) || 0
                const impressions = latestInsight.impressions || 0
                const clicks = latestInsight.clicks || 0
                const conversions = latestInsight.conversions || 0
                const ctr = parseFloat(latestInsight.ctr) || 0
                const roas = parseFloat(latestInsight.roas) || 0

                console.log(`[META SYNC] Insights: spent=${spent}, impressions=${impressions}, clicks=${clicks}, ctr=${ctr}`)

                // Update campaign with latest metrics
                await prisma.metaAdCampaign.update({
                  where: {
                    campaignId_accountId: {
                      campaignId: campaign.id,
                      accountId: account.id,
                    },
                  },
                  data: {
                    spent,
                    impressions,
                    clicks,
                    conversions,
                    ctr,
                    roas,
                    lastSyncedAt: new Date(),
                  },
                })
              }
            } catch (insightError) {
              const msg = insightError instanceof Error ? insightError.message : 'Unknown error'
              console.warn(`[META SYNC] Failed to sync insights for campaign ${campaign.id}: ${msg}`)
            }
          } catch (campaignError) {
            const msg = campaignError instanceof Error ? campaignError.message : 'Unknown error'
            const errorMsg = `Failed to sync campaign ${campaign.id}: ${msg}`
            console.error(`[META SYNC] ${errorMsg}`)
            errors.push(errorMsg)
          }
        }
      } catch (campaignListError) {
        const msg = campaignListError instanceof Error ? campaignListError.message : 'Unknown error'
        const errorMsg = `Failed to fetch campaigns for account ${account.id}: ${msg}`
        console.error(`[META SYNC] ${errorMsg}`)
        errors.push(errorMsg)
      }

      const duration = Date.now() - startTime

      return {
        success: errors.length === 0,
        accountsSynced,
        campaignsSynced,
        errors,
        duration,
      }
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Unknown error'
      const duration = Date.now() - startTime

      return {
        success: false,
        accountsSynced,
        campaignsSynced,
        errors: [msg],
        duration,
      }
    }
  }
}
