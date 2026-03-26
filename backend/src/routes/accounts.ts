import { Router, Request, Response } from 'express'
import { accountService } from '../services/accountService'

const router = Router()

// GET all accounts
router.get('/', async (_req: Request, res: Response) => {
  try {
    const accounts = await accountService.getAllAccounts()
    res.json({
      success: true,
      data: accounts,
      count: accounts.length,
    })
  } catch (error) {
    console.error('Error fetching accounts:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to fetch accounts',
    })
  }
})

// GET accounts by user
router.get('/user/:userId', async (req: Request, res: Response) => {
  try {
    const userId = req.params.userId as string
    const accounts = await accountService.getAccountsByUserId(userId)
    res.json({
      success: true,
      data: accounts,
      count: accounts.length,
    })
  } catch (error) {
    console.error('Error fetching user accounts:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to fetch accounts',
    })
  }
})

// GET account by ID
router.get('/:accountId', async (req: Request, res: Response) => {
  try {
    const accountId = req.params.accountId as string
    const account = await accountService.getAccountById(accountId)
    if (!account) {
      return res.status(404).json({
        success: false,
        error: 'Account not found',
      })
    }
    res.json({
      success: true,
      data: account,
    })
  } catch (error) {
    console.error('Error fetching account:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to fetch account',
    })
  }
})

// GET account stats
router.get('/:accountId/stats', async (req: Request, res: Response) => {
  try {
    const accountId = req.params.accountId as string
    const stats = await accountService.getAccountStats(accountId)
    res.json({
      success: true,
      data: stats,
    })
  } catch (error) {
    console.error('Error fetching account stats:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to fetch stats',
    })
  }
})

// POST create account
router.post('/', async (req: Request, res: Response) => {
  try {
    const account = await accountService.createAccount(req.body)
    res.status(201).json({
      success: true,
      data: account,
    })
  } catch (error) {
    console.error('Error creating account:', error)
    res.status(400).json({
      success: false,
      error: 'Failed to create account',
    })
  }
})

// PUT update account
router.put('/:accountId', async (req: Request, res: Response) => {
  try {
    const accountId = req.params.accountId as string
    const account = await accountService.updateAccount(accountId, req.body)
    res.json({
      success: true,
      data: account,
    })
  } catch (error) {
    console.error('Error updating account:', error)
    res.status(400).json({
      success: false,
      error: 'Failed to update account',
    })
  }
})

// DELETE account
router.delete('/:accountId', async (req: Request, res: Response) => {
  try {
    const accountId = req.params.accountId as string
    await accountService.deleteAccount(accountId)
    res.json({
      success: true,
      message: 'Account deleted successfully',
    })
  } catch (error) {
    console.error('Error deleting account:', error)
    res.status(400).json({
      success: false,
      error: 'Failed to delete account',
    })
  }
})

export default router
