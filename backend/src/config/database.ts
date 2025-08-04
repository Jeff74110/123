import { Pool } from 'pg'

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'dance_teaching',
  password: process.env.DB_PASSWORD || 'password',
  port: parseInt(process.env.DB_PORT || '5432'),
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
})

export async function connectDB() {
  try {
    const client = await pool.connect()
    console.log('PostgreSQL 資料庫連接成功')
    client.release()
  } catch (error) {
    console.error('PostgreSQL 資料庫連接失敗:', error)
    throw error
  }
}

export default pool