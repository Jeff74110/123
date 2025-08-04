import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import pool from '@/config/database'
import { auth } from '@/middleware/auth'

const router = express.Router()

// 註冊
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role = 'student' } = req.body

    // 檢查用戶是否已存在
    const existingUser = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    )

    if (existingUser.rows.length > 0) {
      return res.status(400).json({
        success: false,
        error: '該 email 已被註冊'
      })
    }

    // 加密密碼
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    // 創建用戶
    const result = await pool.query(
      'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role',
      [name, email, hashedPassword, role]
    )

    const user = result.rows[0]

    // 生成 JWT token
    const token = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    )

    res.status(201).json({
      success: true,
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        },
        token
      }
    })
  } catch (error) {
    console.error('註冊錯誤:', error)
    res.status(500).json({
      success: false,
      error: '註冊失敗'
    })
  }
})

// 登入
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    // 查找用戶
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    )

    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        error: '帳號或密碼錯誤'
      })
    }

    const user = result.rows[0]

    // 驗證密碼
    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        error: '帳號或密碼錯誤'
      })
    }

    // 生成 JWT token
    const token = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    )

    res.json({
      success: true,
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        },
        token
      }
    })
  } catch (error) {
    console.error('登入錯誤:', error)
    res.status(500).json({
      success: false,
      error: '登入失敗'
    })
  }
})

// 獲取當前用戶
router.get('/me', auth, async (req: any, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, email, role FROM users WHERE id = $1',
      [req.user.id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: '用戶不存在'
      })
    }

    res.json({
      success: true,
      data: result.rows[0]
    })
  } catch (error) {
    console.error('獲取用戶資訊錯誤:', error)
    res.status(500).json({
      success: false,
      error: '獲取用戶資訊失敗'
    })
  }
})

export default router