import { Router, Request, Response } from 'express'

const router = Router()

// Mock data
const mockAccounts = [
  {
    id: 'acc-google-1',
    userId: 'user-123',
    platform: 'google_ads',
    accountId: 'GAD123456789',
    accountName: 'Google Ads - Main Account',
    accountEmail: 'ads@company.com',
    isActive: true,
    lastSyncAt: '2026-03-26T15:30:00Z',
    createdAt: '2026-02-15T10:00:00Z',
    updatedAt: '2026-03-26T15:30:00Z',
  },
  {
    id: 'acc-meta-1',
    userId: 'user-123',
    platform: 'meta_ads',
    accountId: 'META987654321',
    accountName: 'Meta Ads - E-commerce',
    accountEmail: 'ecommerce@company.com',
    isActive: true,
    lastSyncAt: '2026-03-26T15:25:00Z',
    createdAt: '2026-02-20T10:00:00Z',
    updatedAt: '2026-03-26T15:25:00Z',
  },
]

// GET all accounts
router.get('/', (_req: Request, res: Response) => {
  try {
    res.json({
      data: mockAccounts,
      count: mockAccounts.length,
    })
  } catch (error) {
    console.error('Error fetching accounts:', error)
    res.status(500).json({
      error: 'Failed to fetch accounts',
    })
  }
})

// GET accounts by user
router.get('/user/:userId', (req: Request, res: Response) => {
  try {
    const userId = req.params.userId as string
    const accounts = mockAccounts.filter((a) => a.userId === userId)
    res.json({
      data: accounts,
      count: accounts.length,
    })
  } catch (error) {
    console.error('Error fetching user accounts:', error)
    res.status(500).json({
      error: 'Failed to fetch accounts',
    })
  }
})

// GET account by ID
router.get('/:accountId', (req: Request, res: Response) => {
  try {
    const accountId = req.params.accountId as string
    const account = mockAccounts.find((a) => a.id === accountId)
    if (!account) {
      return res.status(404).json({
        error: 'Account not found',
      })
    }
    res.json({
      data: account,
    })
  } catch (error) {
    console.error('Error fetching account:', error)
    res.status(500).json({
      error: 'Failed to fetch account',
    })
  }
})

// GET account stats
router.get('/:accountId/stats', (req: Request, res: Response) => {
  try {
    const accountId = req.params.accountId as string
    const stats = {
      accountId,
      totalSpend: 12361.5,
      totalImpressions: 358600,
      totalClicks: 25351,
      totalConversions: 679,
      averageCTR: 7.07,
      averageCPA: 14.73,
      averageROAS: 3.38,
    }
    res.json({
      data: stats,
    })
  } catch (error) {
    console.error('Error fetching account stats:', error)
    res.status(500).json({
      error: 'Failed to fetch stats',
    })
  }
})

export default router
