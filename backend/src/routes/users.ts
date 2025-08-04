import express from 'express'
import pool from '@/config/database'
import { auth, authorize } from '@/middleware/auth'

const router = express.Router()

// 獲取用戶資料
router.get('/profile', auth, async (req: any, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, email, role, avatar, created_at FROM users WHERE id = $1',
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
    console.error('獲取用戶資料錯誤:', error)
    res.status(500).json({
      success: false,
      error: '獲取用戶資料失敗'
    })
  }
})

// 更新用戶資料
router.put('/profile', auth, async (req: any, res) => {
  try {
    const { name, avatar } = req.body

    const result = await pool.query(
      'UPDATE users SET name = $1, avatar = $2, updated_at = NOW() WHERE id = $3 RETURNING id, name, email, role, avatar',
      [name, avatar, req.user.id]
    )

    res.json({
      success: true,
      data: result.rows[0]
    })
  } catch (error) {
    console.error('更新用戶資料錯誤:', error)
    res.status(500).json({
      success: false,
      error: '更新用戶資料失敗'
    })
  }
})

// 獲取用戶學習進度
router.get('/progress', auth, async (req: any, res) => {
  try {
    const result = await pool.query(`
      SELECT c.id, c.title, c.thumbnail, 
             COUNT(l.id) as total_lessons,
             COUNT(ul.id) as completed_lessons,
             ec.enrolled_at
      FROM enrolled_courses ec
      JOIN courses c ON ec.course_id = c.id
      LEFT JOIN lessons l ON c.id = l.course_id
      LEFT JOIN user_lessons ul ON l.id = ul.lesson_id AND ul.user_id = $1 AND ul.is_completed = true
      WHERE ec.user_id = $1
      GROUP BY c.id, ec.enrolled_at
      ORDER BY ec.enrolled_at DESC
    `, [req.user.id])

    res.json({
      success: true,
      data: result.rows
    })
  } catch (error) {
    console.error('獲取學習進度錯誤:', error)
    res.status(500).json({
      success: false,
      error: '獲取學習進度失敗'
    })
  }
})

// 獲取用戶已購買的課程
router.get('/enrolled-courses', auth, async (req: any, res) => {
  try {
    const result = await pool.query(`
      SELECT c.*, u.name as instructor_name
      FROM enrolled_courses ec
      JOIN courses c ON ec.course_id = c.id
      JOIN users u ON c.instructor_id = u.id
      WHERE ec.user_id = $1
      ORDER BY ec.enrolled_at DESC
    `, [req.user.id])

    res.json({
      success: true,
      data: result.rows
    })
  } catch (error) {
    console.error('獲取已購買課程錯誤:', error)
    res.status(500).json({
      success: false,
      error: '獲取已購買課程失敗'
    })
  }
})

export default router