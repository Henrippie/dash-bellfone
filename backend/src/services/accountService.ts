import { prisma } from '../lib/prisma'

export interface CreateAccountInput {
  userId: string
  platform: 'google_ads' | 'meta_ads'
  accountId: string
  accountName: string
  accountEmail?: string
}

export const accountService = {
  async getAllAccounts() {
    return await prisma.connectedAccount.findMany({
      include: {
        campaigns: true,
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    })
  },

  async getAccountsByUserId(userId: string) {
    return await prisma.connectedAccount.findMany({
      where: { userId },
      include: {
        campaigns: {
          include: {
            metrics: {
              orderBy: { date: 'desc' },
              take: 1,
            },
          },
        },
      },
    })
  },

  async getAccountById(accountId: string) {
    return await prisma.connectedAccount.findUnique({
      where: { id: accountId },
      include: {
        campaigns: {
          include: {
            metrics: {
              orderBy: { date: 'desc' },
              take: 30,
            },
          },
        },
        user: true,
      },
    })
  },

  async createAccount(input: CreateAccountInput) {
    return await prisma.connectedAccount.create({
      data: input,
    })
  },

  async updateAccount(
    accountId: string,
    data: Partial<CreateAccountInput>
  ) {
    return await prisma.connectedAccount.update({
      where: { id: accountId },
      data: {
        ...data,
        updatedAt: new Date(),
      },
    })
  },

  async getAccountStats(accountId: string) {
    const campaigns = await prisma.campaign.findMany({
      where: { connectedAccountId: accountId },
      include: {
        metrics: {
          orderBy: { date: 'desc' },
          take: 1,
        },
      },
    })

    let totalSpend = 0
    let totalImpressions = 0
    let totalClicks = 0
    let totalConversions = 0

    campaigns.forEach((campaign: any) => {
      if (campaign.metrics.length > 0) {
        const latestMetric = campaign.metrics[0]
        totalSpend += latestMetric.spend
        totalImpressions += latestMetric.impressions
        totalClicks += latestMetric.clicks
        totalConversions += latestMetric.conversions
      }
    })

    const ctr =
      totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0
    const cpa =
      totalConversions > 0 ? totalSpend / totalConversions : 0
    const roas = totalConversions > 0 ? totalSpend / totalConversions : 0

    return {
      campaigns: campaigns.length,
      totalSpend,
      totalImpressions,
      totalClicks,
      totalConversions,
      ctr: parseFloat(ctr.toFixed(2)),
      cpa: parseFloat(cpa.toFixed(2)),
      roas: parseFloat(roas.toFixed(2)),
    }
  },

  async deleteAccount(accountId: string) {
    // Delete campaigns and metrics
    const campaigns = await prisma.campaign.findMany({
      where: { connectedAccountId: accountId },
    })

    for (const campaign of campaigns) {
      await prisma.campaignMetric.deleteMany({
        where: { campaignId: campaign.id },
      })
      await prisma.campaign.delete({
        where: { id: campaign.id },
      })
    }

    // Delete account
    return await prisma.connectedAccount.delete({
      where: { id: accountId },
    })
  },
}
