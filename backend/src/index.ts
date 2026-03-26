import express, { Express, Request, Response } from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import campaignRoutes from './routes/campaigns'
import accountRoutes from './routes/accounts'

// Load environment variables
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

// API Routes
app.use('/api/campaigns', campaignRoutes)
app.use('/api/accounts', accountRoutes)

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
      campaigns: '/api/campaigns',
      accounts: '/api/accounts',
      health: '/health',
    },
  })
})

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' })
})

// Error handler
app.use((err: any, _req: Request, res: Response) => {
  console.error('Error:', err)
  res.status(500).json({ error: 'Internal server error' })
})

// Start server
app.listen(PORT, () => {
  console.log(`✅ Backend server running on http://localhost:${PORT}`)
  console.log(`🏥 Health check: http://localhost:${PORT}/health`)
})

export default app
