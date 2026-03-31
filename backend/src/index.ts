import express, { Express, Request, Response } from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
// import campaignsRouter from './routes/campaigns'
// import accountsRouter from './routes/accounts'
import integrationRouter from './routes/integration'
import { startMetaSyncJob } from './jobs/metaSyncJob'

// Load environment variables
dotenv.config({ path: '.env.local' })
dotenv.config()

const app: Express = express()
const PORT = process.env.PORT || 4000

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true,
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Health check endpoint
app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// API Info endpoint
app.get('/api', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    name: 'Bellfone Dash Backend',
    version: '0.1.0',
    endpoints: {
      campaigns: '/api/campaigns (mock data)',
      accounts: '/api/accounts (mock data)',
      integration: '/api/integration (real Google Ads & Meta Ads data)',
      health: '/health',
    },
  })
})

// API Routes
// app.use('/api/campaigns', campaignsRouter)
// app.use('/api/accounts', accountsRouter)
app.use('/api/integration', integrationRouter)

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' })
})

// Error handler
app.use((err: any, _req: Request, res: Response) => {
  console.error('Error:', err)
  res.status(500).json({ error: 'Internal server error' })
})

// Start background jobs
startMetaSyncJob()

// Start server
app.listen(PORT, () => {
  console.log(`✅ Backend server running on http://localhost:${PORT}`)
  console.log(`🏥 Health check: http://localhost:${PORT}/health`)
  console.log(`📅 Meta Sync Job: Runs every hour at :00`)
})

export default app
