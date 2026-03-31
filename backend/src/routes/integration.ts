import { Router, Request, Response } from 'express'
import { AdsIntegrationService } from '../services/adsIntegrationService'
import { MetaAdsService } from '../services/metaAdsService'
import { MetaSyncService } from '../services/metaSyncService'
import { prisma } from '../lib/prisma'

const router = Router()

// Initialize integration service with environment variables
// In production, these would come from database or secure config
const integrationConfig = {
  googleAds: {
    developerId: process.env.GOOGLE_ADS_DEVELOPER_ID || '',
    customerId: process.env.GOOGLE_ADS_CUSTOMER_ID || '',
    accessToken: process.env.GOOGLE_ADS_ACCESS_TOKEN || '',
  },
  metaAds: {
    accessToken: process.env.META_ADS_ACCESS_TOKEN || '',
    businessAccountId: process.env.META_ADS_BUSINESS_ACCOUNT_ID || '',
  },
}

const adsService = new AdsIntegrationService(integrationConfig)

/**
 * GET /api/integration/campaigns
 * Get all campaigns from connected ad platforms
 */
router.get('/campaigns', async (_req: Request, res: Response) => {
  try {
    const campaigns = await adsService.getAllCampaigns()
    res.json({
      data: campaigns,
      count: campaigns.length,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Error fetching campaigns:', error)
    res.status(500).json({
      error: 'Failed to fetch campaigns from ad platforms',
      details: error instanceof Error ? error.message : 'Unknown error',
    })
  }
})

/**
 * GET /api/integration/accounts
 * Get all ad accounts from connected platforms
 */
router.get('/accounts', async (_req: Request, res: Response) => {
  try {
    const accounts = await adsService.getAllAccounts()
    res.json({
      data: accounts,
      count: accounts.length,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Error fetching accounts:', error)
    res.status(500).json({
      error: 'Failed to fetch accounts from ad platforms',
      details: error instanceof Error ? error.message : 'Unknown error',
    })
  }
})

/**
 * GET /api/integration/campaigns/:campaignId/metrics
 * Get metrics for a specific campaign
 */
router.get('/campaigns/:campaignId/metrics', async (req: Request, res: Response) => {
  try {
    const campaignId = typeof req.params.campaignId === 'string'
      ? req.params.campaignId
      : Array.isArray(req.params.campaignId)
      ? req.params.campaignId[0]
      : ''

    const { platform, dateRange } = req.query

    // Convert to string if array, default to google_ads
    const platformStr = Array.isArray(platform)
      ? platform[0]
      : typeof platform === 'string' ? platform : 'google_ads'

    const dateRangeStr = Array.isArray(dateRange)
      ? dateRange[0]
      : typeof dateRange === 'string' ? dateRange : undefined

    const metrics = await adsService.getCampaignMetrics(
      campaignId,
      platformStr as 'google_ads' | 'meta_ads',
      dateRangeStr as string | undefined
    )

    res.json({
      data: metrics,
      count: metrics.length,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Error fetching campaign metrics:', error)
    res.status(500).json({
      error: 'Failed to fetch campaign metrics',
      details: error instanceof Error ? error.message : 'Unknown error',
    })
  }
})

/**
 * GET /api/integration/metrics
 * Get consolidated metrics from all platforms
 */
router.get('/metrics', async (_req: Request, res: Response) => {
  try {
    const metrics = await adsService.getConsolidatedMetrics()
    res.json({
      data: metrics,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Error fetching consolidated metrics:', error)
    res.status(500).json({
      error: 'Failed to fetch consolidated metrics',
      details: error instanceof Error ? error.message : 'Unknown error',
    })
  }
})

/**
 * POST /api/integration/sync
 * Trigger a sync of campaigns from external APIs
 */
router.post('/sync', async (_req: Request, res: Response) => {
  try {
    const syncResults = await adsService.syncCampaigns()
    res.json({
      data: syncResults,
      message: 'Sync completed',
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Error syncing campaigns:', error)
    res.status(500).json({
      error: 'Failed to sync campaigns',
      details: error instanceof Error ? error.message : 'Unknown error',
    })
  }
})

/**
 * POST /api/integration/meta/sync
 * Sync Meta Ads data (accounts, campaigns, metrics) to database
 */
router.post('/meta/sync', async (req: Request, res: Response) => {
  try {
    const tokenId = typeof req.query.tokenId === 'string' ? req.query.tokenId : null
    const businessAccountId = process.env.META_BUSINESS_ACCOUNT_ID

    if (!tokenId || !businessAccountId) {
      return res.status(400).json({
        error: 'Missing tokenId or business account ID',
      })
    }

    // Fetch token from database
    const authToken = await prisma.metaAuthToken.findUnique({
      where: { id: tokenId },
    })

    if (!authToken) {
      return res.status(401).json({
        error: 'Invalid or expired token',
      })
    }

    // Check if token has expired
    if (new Date() > authToken.expiresAt) {
      return res.status(401).json({
        error: 'Token has expired',
        expiresAt: authToken.expiresAt,
      })
    }

    console.log(`[META SYNC] Starting sync with token ${tokenId}...`)
    const syncService = new MetaSyncService(authToken.accessToken, businessAccountId)
    const result = await syncService.syncAll(tokenId)

    res.json({
      success: result.success,
      accountsSynced: result.accountsSynced,
      campaignsSynced: result.campaignsSynced,
      duration: `${result.duration}ms`,
      errors: result.errors.length > 0 ? result.errors : undefined,
      message: `Synced ${result.accountsSynced} accounts and ${result.campaignsSynced} campaigns`,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Error syncing Meta data:', error)
    res.status(500).json({
      error: 'Failed to sync Meta data',
      details: error instanceof Error ? error.message : 'Unknown error',
    })
  }
})

/**
 * POST /api/integration/meta/sync-account
 * Sync a specific account by ID
 */
router.post('/meta/sync-account', async (req: Request, res: Response) => {
  try {
    const accountId = typeof req.query.accountId === 'string' ? req.query.accountId : null
    const tokenId = typeof req.query.tokenId === 'string' ? req.query.tokenId : null
    const businessAccountId = process.env.META_BUSINESS_ACCOUNT_ID

    if (!accountId || !tokenId || !businessAccountId) {
      return res.status(400).json({
        error: 'Missing accountId, tokenId, or business account ID',
      })
    }

    // Fetch token from database
    const authToken = await prisma.metaAuthToken.findUnique({
      where: { id: tokenId },
    })

    if (!authToken) {
      return res.status(401).json({
        error: 'Invalid or expired token',
      })
    }

    // Check if token has expired
    if (new Date() > authToken.expiresAt) {
      return res.status(401).json({
        error: 'Token has expired',
        expiresAt: authToken.expiresAt,
      })
    }

    console.log(`[META SYNC] Starting sync for account ${accountId}...`)
    const syncService = new MetaSyncService(authToken.accessToken, businessAccountId)
    const result = await syncService.syncAccount(accountId, tokenId)

    res.json({
      success: result.success,
      accountsSynced: result.accountsSynced,
      campaignsSynced: result.campaignsSynced,
      duration: `${result.duration}ms`,
      errors: result.errors.length > 0 ? result.errors : undefined,
      message: `Synced ${result.accountsSynced} accounts and ${result.campaignsSynced} campaigns`,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Error syncing Meta account:', error)
    res.status(500).json({
      error: 'Failed to sync Meta account',
      details: error instanceof Error ? error.message : 'Unknown error',
    })
  }
})

/**
 * GET /api/integration/status
 * Check integration status and connected platforms
 */
router.get('/status', (_req: Request, res: Response) => {
  const status = {
    googleAds: {
      connected: !!integrationConfig.googleAds.accessToken,
      configured: !!(
        integrationConfig.googleAds.developerId &&
        integrationConfig.googleAds.customerId &&
        integrationConfig.googleAds.accessToken
      ),
    },
    metaAds: {
      connected: !!integrationConfig.metaAds.accessToken,
      configured: !!(
        integrationConfig.metaAds.accessToken &&
        integrationConfig.metaAds.businessAccountId
      ),
    },
    timestamp: new Date().toISOString(),
  }

  res.json(status)
})

/**
 * GET /api/integration/meta/diagnose
 * Diagnose Meta API access and permissions
 */
router.get('/meta/diagnose', async (req: Request, res: Response) => {
  try {
    const accessToken = typeof req.query.token === 'string' ? req.query.token : null

    if (!accessToken) {
      return res.status(400).json({
        error: 'Missing access token',
      })
    }

    // Check /me endpoint to see what user/app has access
    const meResponse = await fetch(
      `https://graph.facebook.com/v19.0/me?fields=id,name,email&access_token=${accessToken}`
    )
    const meData = await meResponse.json() as any

    // Also try to get businesses
    const businessesResponse = await fetch(
      `https://graph.facebook.com/v19.0/me/businesses?access_token=${accessToken}`
    )
    const businessesData = await businessesResponse.json() as any

    // Try to get ad accounts directly
    const adAccountsResponse = await fetch(
      `https://graph.facebook.com/v19.0/me/adaccounts?access_token=${accessToken}`
    )
    const adAccountsData = await adAccountsResponse.json() as any

    res.json({
      me: meData,
      businesses: businessesData,
      adaccounts: adAccountsData,
      token_valid: !!meData.id,
    })
  } catch (error) {
    res.status(500).json({
      error: 'Diagnostic failed',
      details: error instanceof Error ? error.message : 'Unknown error',
    })
  }
})

/**
 * GET /api/integration/meta/test
 * Test Meta API with provided access token
 */
router.get('/meta/test', async (req: Request, res: Response) => {
  try {
    const accessToken = typeof req.query.token === 'string' ? req.query.token : null

    if (!accessToken) {
      return res.status(400).json({
        error: 'Missing access token',
        message: 'Provide token as query parameter: ?token=your_token',
      })
    }

    // Method 1: Get ad accounts directly accessible to this token
    console.log('[META TEST] Fetching accessible ad accounts...')
    const accountsResponse = await fetch(
      `https://graph.facebook.com/v19.0/me/adaccounts?access_token=${accessToken}&fields=id,name,currency,account_status`
    )

    const accountsData = await accountsResponse.json() as any

    if (!accountsResponse.ok || accountsData.error) {
      console.error('[META TEST] Ad Accounts Error:', accountsData.error || accountsData)
      return res.status(400).json({
        error: 'Failed to fetch accounts from Meta API',
        details: accountsData.error || accountsData,
        hint: 'Verify token has ads_management and ads_read permissions',
      })
    }

    // Method 2: Also try to get business accounts to understand structure
    const businessesResponse = await fetch(
      `https://graph.facebook.com/v19.0/me/businesses?access_token=${accessToken}&fields=id,name,owned_ad_accounts{id,name,currency}`
    )
    const businessesData = await businessesResponse.json() as any

    res.json({
      success: true,
      adAccounts: {
        data: accountsData.data || [],
        count: (accountsData.data || []).length,
        paging: accountsData.paging,
      },
      businessAccounts: {
        data: businessesData.data || [],
        count: (businessesData.data || []).length,
        note: 'Shows businesses and their owned ad accounts',
      },
      message: 'Successfully fetched Meta Ads data',
    })
  } catch (error) {
    console.error('[META TEST] Error:', error)
    const errorMessage = error instanceof Error ? error.message : JSON.stringify(error)
    res.status(500).json({
      error: 'Failed to fetch Meta data',
      details: errorMessage,
    })
  }
})

/**
 * GET /api/integration/meta/auth
 * Initiate Meta Ads OAuth flow
 */
router.get('/meta/auth', (_req: Request, res: Response) => {
  const appId = process.env.META_APP_ID
  const redirectUri = process.env.META_REDIRECT_URI || 'http://localhost:4000/api/integration/meta/callback'

  if (!appId) {
    return res.status(400).json({
      error: 'Meta App ID not configured',
    })
  }

  const scope = [
    'ads_management',
    'ads_read',
    'business_management',
    'pages_manage_metadata',
  ].join(',')

  const authUrl = `https://www.facebook.com/v19.0/dialog/oauth?client_id=${appId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${encodeURIComponent(scope)}&state=${Date.now()}`

  res.json({
    authUrl,
  })
})

/**
 * GET /api/integration/meta/callback
 * Handle Meta Ads OAuth callback - saves token to database
 */
router.get('/meta/callback', async (req: Request, res: Response) => {
  const code = typeof req.query.code === 'string' ? req.query.code : null
  const error = typeof req.query.error === 'string' ? req.query.error : null

  if (error) {
    return res.status(400).json({
      error: `OAuth failed: ${error}`,
      error_description: req.query.error_description,
    })
  }

  if (!code) {
    return res.status(400).json({
      error: 'No authorization code received',
    })
  }

  try {
    const appId = process.env.META_APP_ID
    const appSecret = process.env.META_APP_SECRET
    const redirectUri = process.env.META_REDIRECT_URI || 'http://localhost:4000/api/integration/meta/callback'

    if (!appId || !appSecret) {
      throw new Error('Meta credentials not configured')
    }

    // Exchange code for access token
    const tokenResponse = await fetch(
      `https://graph.facebook.com/v19.0/oauth/access_token?client_id=${appId}&client_secret=${appSecret}&redirect_uri=${encodeURIComponent(redirectUri)}&code=${code}`
    )

    if (!tokenResponse.ok) {
      throw new Error(`Token exchange failed: ${tokenResponse.statusText}`)
    }

    const tokenData = await tokenResponse.json() as { access_token: string }
    const accessToken = tokenData.access_token

    // Get long-lived token (valid for ~60 days)
    const longLivedResponse = await fetch(
      `https://graph.facebook.com/v19.0/oauth/access_token?grant_type=fb_exchange_token&client_id=${appId}&client_secret=${appSecret}&fb_exchange_token=${accessToken}`
    )

    if (!longLivedResponse.ok) {
      throw new Error(`Long-lived token exchange failed: ${longLivedResponse.statusText}`)
    }

    const longLivedData = await longLivedResponse.json() as { access_token: string, expires_in?: number }
    const longLivedToken = longLivedData.access_token
    const expiresIn = longLivedData.expires_in || 5184000 // 60 days default

    // Save token to database
    const savedToken = await prisma.metaAuthToken.create({
      data: {
        accessToken: longLivedToken,
        expiresAt: new Date(Date.now() + expiresIn * 1000),
        scope: 'ads_management,ads_read,business_management',
      },
    })

    console.log(`[META OAuth] Token saved to database with ID: ${savedToken.id}`)

    // Redirect to frontend with token ID
    const frontendCallbackUrl = `http://localhost:3001/integrations/meta/success?tokenId=${savedToken.id}`
    res.redirect(frontendCallbackUrl)
  } catch (error) {
    console.error('Meta OAuth callback error:', error)
    const frontendErrorUrl = `http://localhost:3001/integrations/meta/error?message=${encodeURIComponent(error instanceof Error ? error.message : 'Unknown error')}`
    res.redirect(frontendErrorUrl)
  }
})

/**
 * GET /api/integration/meta/accounts
 * Get Meta Ads accounts using stored token from database
 */
router.get('/meta/accounts', async (req: Request, res: Response) => {
  try {
    const tokenId = typeof req.query.tokenId === 'string' ? req.query.tokenId : null
    const businessAccountId = process.env.META_BUSINESS_ACCOUNT_ID

    if (!tokenId || !businessAccountId) {
      return res.status(400).json({
        error: 'Missing tokenId or business account ID',
      })
    }

    // Fetch token from database
    const authToken = await prisma.metaAuthToken.findUnique({
      where: { id: tokenId },
    })

    if (!authToken) {
      return res.status(401).json({
        error: 'Invalid or expired token',
      })
    }

    // Check if token has expired
    if (new Date() > authToken.expiresAt) {
      return res.status(401).json({
        error: 'Token has expired',
        expiresAt: authToken.expiresAt,
      })
    }

    const metaService = new MetaAdsService({
      accessToken: authToken.accessToken,
      businessAccountId,
    })

    const accounts = await metaService.getAccounts()
    res.json({
      data: accounts,
      count: accounts.length,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Error fetching Meta accounts:', error)
    res.status(500).json({
      error: 'Failed to fetch Meta accounts',
      details: error instanceof Error ? error.message : 'Unknown error',
    })
  }
})

/**
 * GET /api/integration/meta/campaigns
 * Get Meta Ads campaigns using stored token from database
 */
router.get('/meta/campaigns', async (req: Request, res: Response) => {
  try {
    const tokenId = typeof req.query.tokenId === 'string' ? req.query.tokenId : null
    const accountId = typeof req.query.accountId === 'string' ? req.query.accountId : null
    const businessAccountId = process.env.META_BUSINESS_ACCOUNT_ID

    if (!tokenId || !accountId || !businessAccountId) {
      return res.status(400).json({
        error: 'Missing tokenId, accountId, or business account ID',
      })
    }

    // Fetch token from database
    const authToken = await prisma.metaAuthToken.findUnique({
      where: { id: tokenId },
    })

    if (!authToken) {
      return res.status(401).json({
        error: 'Invalid or expired token',
      })
    }

    // Check if token has expired
    if (new Date() > authToken.expiresAt) {
      return res.status(401).json({
        error: 'Token has expired',
        expiresAt: authToken.expiresAt,
      })
    }

    const metaService = new MetaAdsService({
      accessToken: authToken.accessToken,
      businessAccountId,
    })

    const campaigns = await metaService.getCampaigns(accountId)
    res.json({
      data: campaigns,
      count: campaigns.length,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Error fetching Meta campaigns:', error)
    res.status(500).json({
      error: 'Failed to fetch Meta campaigns',
      details: error instanceof Error ? error.message : 'Unknown error',
    })
  }
})

/**
 * GET /api/integration/meta/insights
 * Get Meta Ads campaign insights using stored token from database
 */
router.get('/meta/insights', async (req: Request, res: Response) => {
  try {
    const tokenId = typeof req.query.tokenId === 'string' ? req.query.tokenId : null
    const campaignId = typeof req.query.campaignId === 'string' ? req.query.campaignId : null
    const timeRange = typeof req.query.timeRange === 'string' ? req.query.timeRange : 'last_30d'
    const businessAccountId = process.env.META_BUSINESS_ACCOUNT_ID

    if (!tokenId || !campaignId || !businessAccountId) {
      return res.status(400).json({
        error: 'Missing required parameters',
      })
    }

    // Fetch token from database
    const authToken = await prisma.metaAuthToken.findUnique({
      where: { id: tokenId },
    })

    if (!authToken) {
      return res.status(401).json({
        error: 'Invalid or expired token',
      })
    }

    // Check if token has expired
    if (new Date() > authToken.expiresAt) {
      return res.status(401).json({
        error: 'Token has expired',
        expiresAt: authToken.expiresAt,
      })
    }

    const metaService = new MetaAdsService({
      accessToken: authToken.accessToken,
      businessAccountId,
    })

    const insights = await metaService.getCampaignInsights(campaignId, timeRange)
    res.json({
      data: insights,
      count: insights.length,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Error fetching campaign insights:', error)
    res.status(500).json({
      error: 'Failed to fetch campaign insights',
      details: error instanceof Error ? error.message : 'Unknown error',
    })
  }
})

/**
 * GET /api/integration/meta/accounts-db
 * Get synchronized Meta accounts from database
 */
router.get('/meta/accounts-db', async (_req: Request, res: Response) => {
  try {
    const accounts = await prisma.metaAdAccount.findMany({
      include: {
        campaigns: {
          select: {
            id: true,
            name: true,
            status: true,
            spent: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    // Calculate summary metrics
    const summary = accounts.map((account: any) => ({
      id: account.id,
      accountId: account.accountId,
      name: account.accountName,
      status: account.status,
      currency: account.currency,
      totalCampaigns: account.campaigns.length,
      totalSpent: account.campaigns.reduce((sum: number, camp: any) => sum + camp.spent, 0),
      lastSyncedAt: account.lastSyncedAt,
    }))

    res.json({
      data: summary,
      count: summary.length,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Error fetching accounts from database:', error)
    res.status(500).json({
      error: 'Failed to fetch accounts',
      details: error instanceof Error ? error.message : 'Unknown error',
    })
  }
})

/**
 * GET /api/integration/meta/campaigns-db
 * Get synchronized Meta campaigns from database with filters
 */
router.get('/meta/campaigns-db', async (req: Request, res: Response) => {
  try {
    const accountId = typeof req.query.accountId === 'string' ? req.query.accountId : null
    const status = typeof req.query.status === 'string' ? req.query.status : null
    const minSpend = req.query.minSpend ? parseFloat(req.query.minSpend as string) : null
    const maxSpend = req.query.maxSpend ? parseFloat(req.query.maxSpend as string) : null
    const sortBy = typeof req.query.sortBy === 'string' ? req.query.sortBy : 'createdAt'
    const order = (typeof req.query.order === 'string' ? req.query.order : 'desc') as 'asc' | 'desc'

    // Build where clause
    const where: any = {}

    if (accountId) {
      where.accountId = accountId
    }

    if (status) {
      where.status = status
    }

    if (minSpend !== null || maxSpend !== null) {
      where.spent = {}
      if (minSpend !== null) where.spent.gte = minSpend
      if (maxSpend !== null) where.spent.lte = maxSpend
    }

    // Map sortBy field
    const sortMap: Record<string, string> = {
      spend: 'spent',
      impressions: 'impressions',
      clicks: 'clicks',
      roas: 'roas',
      ctr: 'ctr',
      createdAt: 'createdAt',
    }

    const sortField = sortMap[sortBy] || 'createdAt'

    // Fetch campaigns
    const campaigns = await prisma.metaAdCampaign.findMany({
      where,
      include: {
        metaAdAccount: {
          select: {
            accountName: true,
          },
        },
      },
      orderBy: {
        [sortField]: order,
      },
    })

    // Format response
    const formatted = campaigns.map((camp: any) => ({
      id: camp.id,
      campaignId: camp.campaignId,
      name: camp.name,
      accountName: camp.metaAdAccount.accountName,
      status: camp.status,
      budget: camp.budget,
      spent: camp.spent,
      impressions: camp.impressions,
      clicks: camp.clicks,
      conversions: camp.conversions,
      ctr: camp.ctr,
      cpc: camp.cpc,
      cpa: camp.cpa,
      roas: camp.roas,
      startDate: camp.startDate,
      endDate: camp.endDate,
      lastSyncedAt: camp.lastSyncedAt,
    }))

    // Calculate aggregates
    const totals = {
      totalCampaigns: formatted.length,
      totalBudget: formatted.reduce((sum: number, c: any) => sum + c.budget, 0),
      totalSpent: formatted.reduce((sum: number, c: any) => sum + c.spent, 0),
      avgROAS: formatted.length > 0
        ? formatted.reduce((sum: number, c: any) => sum + c.roas, 0) / formatted.length
        : 0,
      avgCTR: formatted.length > 0
        ? formatted.reduce((sum: number, c: any) => sum + c.ctr, 0) / formatted.length
        : 0,
    }

    res.json({
      data: formatted,
      totals,
      count: formatted.length,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Error fetching campaigns from database:', error)
    res.status(500).json({
      error: 'Failed to fetch campaigns',
      details: error instanceof Error ? error.message : 'Unknown error',
    })
  }
})

export default router
