const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create a test user
  const user = await prisma.user.upsert({
    where: { email: 'john@company.com' },
    update: {},
    create: {
      email: 'john@company.com',
      name: 'John Doe',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    },
  })
  console.log('✅ User created:', user.email)

  // Create Google Ads account
  const googleAccount = await prisma.connectedAccount.upsert({
    where: {
      userId_platform_accountId: {
        userId: user.id,
        platform: 'google_ads',
        accountId: 'GAD123456789',
      },
    },
    update: {},
    create: {
      userId: user.id,
      platform: 'google_ads',
      accountId: 'GAD123456789',
      accountName: 'Google Ads - Main Account',
      accountEmail: 'ads@company.com',
      isActive: true,
    },
  })
  console.log('✅ Google Account created:', googleAccount.accountName)

  // Create Meta Ads account
  const metaAccount = await prisma.connectedAccount.upsert({
    where: {
      userId_platform_accountId: {
        userId: user.id,
        platform: 'meta_ads',
        accountId: 'META987654321',
      },
    },
    update: {},
    create: {
      userId: user.id,
      platform: 'meta_ads',
      accountId: 'META987654321',
      accountName: 'Meta Ads - E-commerce',
      accountEmail: 'ecommerce@company.com',
      isActive: true,
    },
  })
  console.log('✅ Meta Account created:', metaAccount.accountName)

  // Create Google Ads campaigns
  const googleCampaign1 = await prisma.campaign.upsert({
    where: {
      connectedAccountId_campaignId_platform: {
        connectedAccountId: googleAccount.id,
        campaignId: 'CAM001',
        platform: 'google_ads',
      },
    },
    update: {},
    create: {
      connectedAccountId: googleAccount.id,
      campaignId: 'CAM001',
      campaignName: 'Summer Sale - Google Search',
      platform: 'google_ads',
      status: 'ENABLED',
      budget: 5000,
      startDate: new Date('2026-03-01'),
    },
  })

  await prisma.campaign.upsert({
    where: {
      connectedAccountId_campaignId_platform: {
        connectedAccountId: googleAccount.id,
        campaignId: 'CAM002',
        platform: 'google_ads',
      },
    },
    update: {},
    create: {
      connectedAccountId: googleAccount.id,
      campaignId: 'CAM002',
      campaignName: 'Brand Awareness - Google Display',
      platform: 'google_ads',
      status: 'ENABLED',
      budget: 2500,
      startDate: new Date('2026-02-15'),
    },
  })

  // Create Meta Ads campaigns
  const metaCampaign1 = await prisma.campaign.upsert({
    where: {
      connectedAccountId_campaignId_platform: {
        connectedAccountId: metaAccount.id,
        campaignId: 'MCAM001',
        platform: 'meta_ads',
      },
    },
    update: {},
    create: {
      connectedAccountId: metaAccount.id,
      campaignId: 'MCAM001',
      campaignName: 'Product Launch - Meta',
      platform: 'meta_ads',
      status: 'ENABLED',
      budget: 3000,
      startDate: new Date('2026-03-10'),
    },
  })

  await prisma.campaign.upsert({
    where: {
      connectedAccountId_campaignId_platform: {
        connectedAccountId: metaAccount.id,
        campaignId: 'MCAM002',
        platform: 'meta_ads',
      },
    },
    update: {},
    create: {
      connectedAccountId: metaAccount.id,
      campaignId: 'MCAM002',
      campaignName: 'Retargeting - Meta Dynamic',
      platform: 'meta_ads',
      status: 'PAUSED',
      budget: 2000,
      startDate: new Date('2026-02-01'),
    },
  })

  console.log('✅ Campaigns created: 4 campaigns')

  // Add metrics for the last 7 days
  const today = new Date()
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    date.setHours(0, 0, 0, 0)

    // Google Campaign 1 metrics
    await prisma.campaignMetric.upsert({
      where: {
        campaignId_date: {
          campaignId: googleCampaign1.id,
          date,
        },
      },
      update: {},
      create: {
        campaignId: googleCampaign1.id,
        date,
        impressions: Math.floor(Math.random() * 50000) + 50000,
        clicks: Math.floor(Math.random() * 3000) + 2000,
        conversions: Math.floor(Math.random() * 150) + 50,
        spend: Math.floor(Math.random() * 1500) + 500,
        ctr: 7.18,
        cpc: 0.42,
        cpa: 15.5,
        roas: 3.45,
      },
    })

    // Meta Campaign 1 metrics
    await prisma.campaignMetric.upsert({
      where: {
        campaignId_date: {
          campaignId: metaCampaign1.id,
          date,
        },
      },
      update: {},
      create: {
        campaignId: metaCampaign1.id,
        date,
        impressions: Math.floor(Math.random() * 30000) + 30000,
        clicks: Math.floor(Math.random() * 2000) + 1000,
        conversions: Math.floor(Math.random() * 100) + 30,
        spend: Math.floor(Math.random() * 800) + 200,
        ctr: 5.07,
        cpc: 0.38,
        cpa: 14.0,
        roas: 2.89,
      },
    })
  }

  console.log('✅ Metrics created: 14 metric records (7 days × 2 campaigns)')

  console.log('\n✨ Database seeding completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
