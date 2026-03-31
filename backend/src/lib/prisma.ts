import * as GeneratedPrisma from '../generated/prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'

const globalForPrisma = global as unknown as { prisma: any }

// Create PrismaClient instance
const createPrismaClient = () => {
  const connectionString = process.env.DATABASE_URL || 'postgresql://bellfone:dev_password@localhost:5433/bellfone_db'
  console.log('[PRISMA] Using connection string:', connectionString)

  const pool = new Pool({ connectionString })

  return new (GeneratedPrisma.PrismaClient as any)({
    adapter: new PrismaPg(pool),
    log:
      process.env.NODE_ENV === 'development'
        ? ['query', 'error', 'warn']
        : ['error'],
  } as any)
}

export const prisma = globalForPrisma.prisma || createPrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

export default prisma
