import { PrismaClient } from '@prisma/client'
import { execSync } from 'child_process'
import fs from 'fs'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
  dbReady: boolean | undefined
}

function getDatabaseUrl() {
  if (process.env.VERCEL) {
    return 'file:/tmp/custom.db'
  }
  return process.env.DATABASE_URL || 'file:./db/custom.db'
}

function ensureDatabase() {
  if (globalForPrisma.dbReady) return

  const databaseUrl = getDatabaseUrl()
  process.env.DATABASE_URL = databaseUrl

  if (process.env.VERCEL && !fs.existsSync('/tmp/custom.db')) {
    execSync('npx prisma db push --skip-generate', {
      stdio: 'pipe',
      env: { ...process.env, DATABASE_URL: databaseUrl },
    })
  }

  globalForPrisma.dbReady = true
}

function createClient() {
  ensureDatabase()
  return new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query'] : [],
  })
}

export const db =
  globalForPrisma.prisma ??
  createClient()

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = db
}
