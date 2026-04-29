import { DataSource } from 'typeorm'
import { env } from '@/env'

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: env.PGHOST,
  port: env.PGPORT,
  username: env.PGUSER,
  password: env.PGPASSWORD,
  database: env.PGDATABASE,
  entities: ['src/entities/*.ts'],
  migrations: ['src/lib/typeorm/migrations/*.ts'],
  logging: env.ENV === 'development',
})

AppDataSource.initialize()
  .then(() => {
    console.log('✅ Database connection established.')
  })
  .catch((error) => {
    console.error('❌ Database connection failed:', error)
  })
