import { prisma } from '../lib/prisma'

export interface CreateCampaignInput {
  connectedAccountId: string
  campaignId: string
  campaignName: string
  platform: 'google_ads' | 'meta_ads'
  status: string
  budget?: number
  startDate?: Date
  endDate?: Date
}

export interface CampaignMetricInput {
  campaignId: string
  date: Date
  impressions: number
  clicks: number
  conversions: number
  spend: number
  revenue?: number
}

export const campaignService = {
  async getAllCampaigns() {
    return await prisma.campaign.findMany({
      include: {
        metrics: {
          orderBy: { date: 'desc' },
          take: 7,
        },
        connectedAccount: true,
      },
    })
  },

  async getCampaignsByAccountId(accountId: string) {
    return await prisma.campaign.findMany({
      where: { connectedAccountId: accountId },
      include: {
        metrics: {
          orderBy: { date: 'desc' },
          take: 30,
        },
      },
    })
  },

  async getCampaignMetrics(campaignId: string, days: number = 30) {
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - days)

    return await prisma.campaignMetric.findMany({
      where: {
        campaignId,
        date: { gte: startDate },
      },
      orderBy: { date: 'asc' },
    })
  },

  async createCampaign(input: CreateCampaignInput) {
    return await prisma.campaign.create({
      data: input,
    })
  },

  async updateCampaign(
    campaignId: string,
    data: Partial<CreateCampaignInput>
  ) {
    return await prisma.campaign.update({
      where: { id: campaignId },
      data,
    })
  },

  async addMetric(input: CampaignMetricInput) {
    // Calculate derived metrics
    const ctr = input.clicks > 0 ? (input.clicks / input.impressions) * 100 : 0
    const cpc = input.clicks > 0 ? input.spend / input.clicks : 0
    const cpa =
      input.conversions > 0 ? input.spend / input.conversions : 0
    const roas =
      input.conversions > 0 && input.revenue
        ? input.revenue / input.spend
        : 0

    return await prisma.campaignMetric.upsert({
      where: {
        campaignId_date: {
          campaignId: input.campaignId,
          date: input.date,
        },
      },
      create: {
        ...input,
        ctr,
        cpc,
        cpa,
        roas,
      },
      update: {
        ...input,
        ctr,
        cpc,
        cpa,
        roas,
      },
    })
  },

  async deleteCampaign(campaignId: string) {
    // Delete related metrics first
    await prisma.campaignMetric.deleteMany({
      where: { campaignId },
    })

    // Delete campaign
    return await prisma.campaign.delete({
      where: { id: campaignId },
    })
  },
}
