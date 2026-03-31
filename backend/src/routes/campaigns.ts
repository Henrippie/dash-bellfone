import { Router, Request, Response } from 'express'

const router = Router()

// Mock data - temporary for development
const mockCampaigns = [
  {
    id: 'camp-1',
    connectedAccountId: 'acc-google-1',
    campaignId: 'CAM001',
    campaignName: 'Summer Sale - Google Search',
    platform: 'google_ads',
    status: 'ENABLED',
    budget: 5000,
    startDate: '2026-03-01T00:00:00Z',
    endDate: null,
    createdAt: '2026-03-01T10:00:00Z',
    updatedAt: '2026-03-26T15:00:00Z',
  },
  {
    id: 'camp-2',
    connectedAccountId: 'acc-google-1',
    campaignId: 'CAM002',
    campaignName: 'Brand Awareness - Google Display',
    platform: 'google_ads',
    status: 'ENABLED',
    budget: 2500,
    startDate: '2026-02-15T00:00:00Z',
    endDate: null,
    createdAt: '2026-02-15T10:00:00Z',
    updatedAt: '2026-03-26T14:00:00Z',
  },
  {
    id: 'camp-3',
    connectedAccountId: 'acc-meta-1',
    campaignId: 'MCAM001',
    campaignName: 'Product Launch - Meta',
    platform: 'meta_ads',
    status: 'ENABLED',
    budget: 3000,
    startDate: '2026-03-10T00:00:00Z',
    endDate: null,
    createdAt: '2026-03-10T10:00:00Z',
    updatedAt: '2026-03-26T15:00:00Z',
  },
  {
    id: 'camp-4',
    connectedAccountId: 'acc-meta-1',
    campaignId: 'MCAM002',
    campaignName: 'Retargeting - Meta Dynamic',
    platform: 'meta_ads',
    status: 'PAUSED',
    budget: 2000,
    startDate: '2026-02-01T00:00:00Z',
    endDate: null,
    createdAt: '2026-02-01T10:00:00Z',
    updatedAt: '2026-03-26T10:00:00Z',
  },
]

// GET all campaigns
router.get('/', (_req: Request, res: Response) => {
  try {
    res.json({
      data: mockCampaigns,
      count: mockCampaigns.length,
    })
  } catch (error) {
    console.error('Error fetching campaigns:', error)
    res.status(500).json({
      error: 'Failed to fetch campaigns',
    })
  }
})

// GET campaigns by account
router.get('/account/:accountId', (req: Request, res: Response) => {
  try {
    const accountId = req.params.accountId as string
    const campaigns = mockCampaigns.filter(
      (c) => c.connectedAccountId === accountId
    )
    res.json({
      data: campaigns,
      count: campaigns.length,
    })
  } catch (error) {
    console.error('Error fetching account campaigns:', error)
    res.status(500).json({
      error: 'Failed to fetch campaigns',
    })
  }
})

// GET campaign metrics
router.get('/:campaignId/metrics', (req: Request, res: Response) => {
  try {
    const campaignId = req.params.campaignId as string
    // Return mock metrics data
    const metrics = [
      {
        date: '2026-03-19',
        impressions: 124500,
        clicks: 8932,
        conversions: 234,
        spend: 3420.5,
        ctr: 7.18,
        cpc: 0.38,
        cpa: 14.62,
        roas: 3.45,
      },
      {
        date: '2026-03-20',
        impressions: 135200,
        clicks: 9876,
        conversions: 256,
        spend: 3650.75,
        ctr: 7.31,
        cpc: 0.37,
        cpa: 14.26,
        roas: 3.52,
      },
      {
        date: '2026-03-21',
        impressions: 98900,
        clicks: 6543,
        conversions: 189,
        spend: 2890.25,
        ctr: 6.61,
        cpc: 0.44,
        cpa: 15.3,
        roas: 3.18,
      },
    ]
    res.json({
      data: metrics,
      count: metrics.length,
    })
  } catch (error) {
    console.error('Error fetching campaign metrics:', error)
    res.status(500).json({
      error: 'Failed to fetch metrics',
    })
  }
})

export default router
