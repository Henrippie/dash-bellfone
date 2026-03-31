import cron from 'node-cron'
import { prisma } from '../lib/prisma'
import { MetaSyncService } from '../services/metaSyncService'

/**
 * Auto-sync Meta Ads data every hour
 * Syncs all connected Meta accounts
 */
export function startMetaSyncJob() {
  // Run every hour at minute 0
  cron.schedule('0 * * * *', async () => {
    console.log('[META SYNC JOB] Starting hourly sync...')

    try {
      // Get all active tokens
      const tokens = await prisma.metaAuthToken.findMany({
        where: {
          expiresAt: {
            gt: new Date(), // Only non-expired tokens
          },
        },
      })

      console.log(`[META SYNC JOB] Found ${tokens.length} active tokens`)

      for (const token of tokens) {
        try {
          // Get business account ID from first associated account
          const businessAccountId = process.env.META_BUSINESS_ACCOUNT_ID

          if (!businessAccountId) {
            console.warn('[META SYNC JOB] No business account ID configured, skipping sync')
            continue
          }

          console.log(`[META SYNC JOB] Syncing token ${token.id}...`)
          const syncService = new MetaSyncService(token.accessToken, businessAccountId)
          const result = await syncService.syncAll(token.id)

          if (result.success) {
            console.log(
              `[META SYNC JOB] ✅ Synced ${result.accountsSynced} accounts, ${result.campaignsSynced} campaigns in ${result.duration}ms`
            )
          } else {
            console.error(
              `[META SYNC JOB] ❌ Sync failed for token ${token.id}: ${result.errors.join(', ')}`
            )
          }
        } catch (error) {
          const msg = error instanceof Error ? error.message : 'Unknown error'
          console.error(`[META SYNC JOB] Error syncing token: ${msg}`)
        }
      }

      console.log('[META SYNC JOB] Hourly sync completed')
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Unknown error'
      console.error(`[META SYNC JOB] Fatal error: ${msg}`)
    }
  })

  console.log('[META SYNC JOB] Scheduled - runs every hour at :00')
}

/**
 * Manual sync trigger for testing
 */
export async function syncMetaNow(tokenId?: string): Promise<any> {
  console.log('[META SYNC] Manual sync triggered...')

  try {
    const tokens = tokenId
      ? await prisma.metaAuthToken.findMany({
          where: { id: tokenId },
        })
      : await prisma.metaAuthToken.findMany({
          where: {
            expiresAt: {
              gt: new Date(),
            },
          },
        })

    const results = []

    for (const token of tokens) {
      const businessAccountId = process.env.META_BUSINESS_ACCOUNT_ID

      if (!businessAccountId) {
        console.warn('[META SYNC] No business account ID configured')
        continue
      }

      const syncService = new MetaSyncService(token.accessToken, businessAccountId)
      const result = await syncService.syncAll(token.id)
      results.push({
        tokenId: token.id,
        ...result,
      })
    }

    return results
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Unknown error'
    console.error(`[META SYNC] Error: ${msg}`)
    throw error
  }
}
