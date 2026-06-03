import { neon } from '@neondatabase/serverless'
import { PrismaClient } from './generated/prisma'
import { PrismaNeon } from '@prisma/adapter-pg'

let client: ReturnType<typeof neon>

export async function getClient() {
  if (!process.env.DATABASE_URL) {
    return undefined
  }
  if (!client) {
    client = await neon(process.env.DATABASE_URL!)
  }
  return client
}

const neonConnection = neon(process.env.DATABASE_URL!)
const adapter = new PrismaNeon(neonConnection)
export const prisma = new PrismaClient({ adapter })
