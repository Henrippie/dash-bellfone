import { Router, Request, Response } from 'express'
import { campaignService } from '../services/campaignService'

const router = Router()

// GET all campaigns
router.get('/', async (_req: Request, res: Response) => {
  try {
    const campaigns = await campaignService.getAllCampaigns()
    res.json({
      success: true,
      data: campaigns,
      count: campaigns.length,
    })
  } catch (error) {
    console.error('Error fetching campaigns:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to fetch campaigns',
    })
  }
})

// GET campaigns by account
router.get('/account/:accountId', async (req: Request, res: Response) => {
  try {
    const accountId = req.params.accountId as string
    const campaigns = await campaignService.getCampaignsByAccountId(accountId)
    res.json({
      success: true,
      data: campaigns,
      count: campaigns.length,
    })
  } catch (error) {
    console.error('Error fetching account campaigns:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to fetch campaigns',
    })
  }
})

// GET campaign metrics
router.get('/:campaignId/metrics', async (req: Request, res: Response) => {
  try {
    const campaignId = req.params.campaignId as string
    const { days = '30' } = req.query
    const metrics = await campaignService.getCampaignMetrics(
      campaignId,
      parseInt(days as string)
    )
    res.json({
      success: true,
      data: metrics,
      count: metrics.length,
    })
  } catch (error) {
    console.error('Error fetching campaign metrics:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to fetch metrics',
    })
  }
})

// POST create campaign
router.post('/', async (req: Request, res: Response) => {
  try {
    const campaign = await campaignService.createCampaign(req.body)
    res.status(201).json({
      success: true,
      data: campaign,
    })
  } catch (error) {
    console.error('Error creating campaign:', error)
    res.status(400).json({
      success: false,
      error: 'Failed to create campaign',
    })
  }
})

// PUT update campaign
router.put('/:campaignId', async (req: Request, res: Response) => {
  try {
    const campaignId = req.params.campaignId as string
    const campaign = await campaignService.updateCampaign(
      campaignId,
      req.body
    )
    res.json({
      success: true,
      data: campaign,
    })
  } catch (error) {
    console.error('Error updating campaign:', error)
    res.status(400).json({
      success: false,
      error: 'Failed to update campaign',
    })
  }
})

// POST add metric
router.post('/:campaignId/metrics', async (req: Request, res: Response) => {
  try {
    const campaignId = req.params.campaignId as string
    const metric = await campaignService.addMetric({
      campaignId,
      ...req.body,
    })
    res.status(201).json({
      success: true,
      data: metric,
    })
  } catch (error) {
    console.error('Error adding metric:', error)
    res.status(400).json({
      success: false,
      error: 'Failed to add metric',
    })
  }
})

// DELETE campaign
router.delete('/:campaignId', async (req: Request, res: Response) => {
  try {
    const campaignId = req.params.campaignId as string
    await campaignService.deleteCampaign(campaignId)
    res.json({
      success: true,
      message: 'Campaign deleted successfully',
    })
  } catch (error) {
    console.error('Error deleting campaign:', error)
    res.status(400).json({
      success: false,
      error: 'Failed to delete campaign',
    })
  }
})

export default router
