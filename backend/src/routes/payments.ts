import express from 'express'
import pool from '@/config/database'
import { auth } from '@/middleware/auth'

const router = express.Router()

// 創建支付訂單
router.post('/create-order', auth, async (req: any, res) => {
  try {
    const { courseId } = req.body

    // 檢查課程是否存在
    const courseResult = await pool.query(
      'SELECT * FROM courses WHERE id = $1',
      [courseId]
    )

    if (courseResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: '課程不存在'
      })
    }

    const course = courseResult.rows[0]

    // 檢查用戶是否已購買此課程
    const enrolledCheck = await pool.query(
      'SELECT * FROM enrolled_courses WHERE user_id = $1 AND course_id = $2',
      [req.user.id, courseId]
    )

    if (enrolledCheck.rows.length > 0) {
      return res.status(400).json({
        success: false,
        error: '您已購買此課程'
      })
    }

    // 創建訂單
    const orderResult = await pool.query(`
      INSERT INTO orders (user_id, course_id, amount, status, created_at)
      VALUES ($1, $2, $3, 'pending', NOW())
      RETURNING *
    `, [req.user.id, courseId, course.price])

    res.json({
      success: true,
      data: {
        orderId: orderResult.rows[0].id,
        amount: course.price,
        courseTitle: course.title
      }
    })
  } catch (error) {
    console.error('創建訂單錯誤:', error)
    res.status(500).json({
      success: false,
      error: '創建訂單失敗'
    })
  }
})

// 支付成功回調
router.post('/success', auth, async (req: any, res) => {
  try {
    const { orderId, paymentId } = req.body

    // 更新訂單狀態
    await pool.query(`
      UPDATE orders 
      SET status = 'completed', payment_id = $1, completed_at = NOW()
      WHERE id = $2 AND user_id = $3
    `, [paymentId, orderId, req.user.id])

    // 獲取訂單資訊
    const orderResult = await pool.query(`
      SELECT o.*, c.title as course_title
      FROM orders o
      JOIN courses c ON o.course_id = c.id
      WHERE o.id = $1
    `, [orderId])

    if (orderResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: '訂單不存在'
      })
    }

    const order = orderResult.rows[0]

    // 將用戶加入課程
    await pool.query(`
      INSERT INTO enrolled_courses (user_id, course_id, enrolled_at)
      VALUES ($1, $2, NOW())
      ON CONFLICT (user_id, course_id) DO NOTHING
    `, [req.user.id, order.course_id])

    res.json({
      success: true,
      data: {
        message: '支付成功',
        courseTitle: order.course_title
      }
    })
  } catch (error) {
    console.error('支付成功處理錯誤:', error)
    res.status(500).json({
      success: false,
      error: '支付處理失敗'
    })
  }
})

// 獲取用戶訂單歷史
router.get('/orders', auth, async (req: any, res) => {
  try {
    const result = await pool.query(`
      SELECT o.*, c.title as course_title, c.thumbnail
      FROM orders o
      JOIN courses c ON o.course_id = c.id
      WHERE o.user_id = $1
      ORDER BY o.created_at DESC
    `, [req.user.id])

    res.json({
      success: true,
      data: result.rows
    })
  } catch (error) {
    console.error('獲取訂單歷史錯誤:', error)
    res.status(500).json({
      success: false,
      error: '獲取訂單歷史失敗'
    })
  }
})

export default router