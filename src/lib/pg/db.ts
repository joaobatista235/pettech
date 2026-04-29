import { Pool, PoolClient } from 'pg'
import { env } from '@/env'

const CONFIG = {
  user: env.PGUSER,
  host: env.PGHOST,
  database: env.PGDATABASE,
  password: env.PGPASSWORD,
  port: env.PGPORT,
}

export class Database {
  private pool: Pool
  private client: PoolClient | undefined

  constructor() {
    this.pool = new Pool(CONFIG)
    this.connection()
  }

  private async connection() {
    try {
      this.client = await this.pool.connect()
    } catch (error) {
      console.error('Error acquiring client', error)
      throw new Error('Could not connect to the database')
    }
  }

  get clientInstance() {
    return this.client
  }
}

export const database = new Database()
