import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import compression from 'compression'
import rateLimit from 'express-rate-limit'
import dotenv from 'dotenv'

import { connectDB } from '@/config/database'
import { connectRedis } from '@/config/redis'
import authRoutes from '@/routes/auth'
import courseRoutes from '@/routes/courses'
import userRoutes from '@/routes/users'
import videoRoutes from '@/routes/videos'
import paymentRoutes from '@/routes/payments'
import { errorHandler } from '@/middleware/errorHandler'
import { notFound } from '@/middleware/notFound'

// 載入環境變數
dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// 安全性中間件
app.use(helmet())

// CORS 設定
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}))

// 請求限制
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 分鐘
  max: 100, // 限制每個 IP 15 分鐘內最多 100 個請求
  message: '請求過於頻繁，請稍後再試'
})
app.use('/api/', limiter)

// 日誌記錄
app.use(morgan('combined'))

// 壓縮回應
app.use(compression())

// 解析 JSON
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// 靜態檔案
app.use('/uploads', express.static('uploads'))

// 健康檢查
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  })
})

// API 路由
app.use('/api/auth', authRoutes)
app.use('/api/courses', courseRoutes)
app.use('/api/users', userRoutes)
app.use('/api/videos', videoRoutes)
app.use('/api/payments', paymentRoutes)

// 404 處理
app.use(notFound)

// 錯誤處理
app.use(errorHandler)

// 啟動伺服器
async function startServer() {
  try {
    // 連接資料庫
    await connectDB()
    console.log('✅ 資料庫連接成功')

    // 連接 Redis
    await connectRedis()
    console.log('✅ Redis 連接成功')

    // 啟動伺服器
    app.listen(PORT, () => {
      console.log(`🚀 伺服器運行在 http://localhost:${PORT}`)
      console.log(`📊 健康檢查: http://localhost:${PORT}/health`)
    })
  } catch (error) {
    console.error('❌ 伺服器啟動失敗:', error)
    process.exit(1)
  }
}

// 優雅關閉
process.on('SIGTERM', () => {
  console.log('收到 SIGTERM 信號，正在關閉伺服器...')
  process.exit(0)
})

process.on('SIGINT', () => {
  console.log('收到 SIGINT 信號，正在關閉伺服器...')
  process.exit(0)
})

startServer()