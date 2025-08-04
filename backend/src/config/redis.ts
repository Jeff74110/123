import { createClient } from 'redis'

const client = createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379'
})

export async function connectRedis() {
  try {
    await client.connect()
    console.log('Redis 連接成功')
  } catch (error) {
    console.error('Redis 連接失敗:', error)
    throw error
  }
}

export default client