const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...\n')

  // Create test user
  const user = await prisma.user.create({
    data: {
      email: 'test@bellfone.com',
      name: 'Test User',
    },
  })
  console.log('✅ User created:', user.email)

  // Create connected accounts
  const googleAccount = await prisma.connectedAccount.create({
    data: {
      userId: user.id,
      platform: 'google_ads',
      accountId: 'google-123456789',
      accountName: 'My Google Ads Account',
    },
  })
  console.log('✅ Google Ads account connected:', googleAccount.accountName)

  const metaAccount = await prisma.connectedAccount.create({
    data: {
      userId: user.id,
      platform: 'meta_ads',
      accountId: 'act_123456789',
      accountName: 'My Meta Ads Account',
    },
  })
  console.log('✅ Meta Ads account connected:', metaAccount.accountName)

  // Create sample campaigns
  const campaign1 = await prisma.campaign.create({
    data: {
      accountId: googleAccount.id,
      campaignId: 'campaign-001',
      name: 'Summer Sale - Google',
      status: 'active',
      budget: 5000,
      platform: 'google_ads',
    },
  })
  console.log('✅ Campaign 1 created:', campaign1.name)

  const campaign2 = await prisma.campaign.create({
    data: {
      accountId: metaAccount.id,
      campaignId: 'campaign-meta-001',
      name: 'Summer Sale - Meta',
      status: 'active',
      budget: 3000,
      platform: 'meta_ads',
    },
  })
  console.log('✅ Campaign 2 created:', campaign2.name)

  // Create sample metrics for last 7 days
  const today = new Date()
  for (let i = 0; i < 7; i++) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)

    await prisma.campaignMetric.create({
      data: {
        campaignId: campaign1.id,
        date: date,
        impressions: Math.floor(Math.random() * 10000) + 1000,
        clicks: Math.floor(Math.random() * 500) + 50,
        cost: parseFloat((Math.random() * 500 + 100).toFixed(2)),
        conversions: Math.floor(Math.random() * 50) + 5,
        platform: 'google_ads',
      },
    })

    await prisma.campaignMetric.create({
      data: {
        campaignId: campaign2.id,
        date: date,
        impressions: Math.floor(Math.random() * 8000) + 800,
        clicks: Math.floor(Math.random() * 400) + 40,
        cost: parseFloat((Math.random() * 400 + 80).toFixed(2)),
        conversions: Math.floor(Math.random() * 40) + 4,
        platform: 'meta_ads',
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
