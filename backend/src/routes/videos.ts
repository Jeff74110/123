import express from 'express'
import pool from '@/config/database'
import { auth } from '@/middleware/auth'

const router = express.Router()

// 獲取視頻資訊
router.get('/:id', auth, async (req: any, res) => {
  try {
    const { id } = req.params

    const result = await pool.query(`
      SELECT v.*, l.title as lesson_title, c.title as course_title
      FROM videos v
      JOIN lessons l ON v.lesson_id = l.id
      JOIN courses c ON l.course_id = c.id
      WHERE v.id = $1
    `, [id])

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: '視頻不存在'
      })
    }

    res.json({
      success: true,
      data: result.rows[0]
    })
  } catch (error) {
    console.error('獲取視頻資訊錯誤:', error)
    res.status(500).json({
      success: false,
      error: '獲取視頻資訊失敗'
    })
  }
})

// 更新視頻播放進度
router.post('/:id/progress', auth, async (req: any, res) => {
  try {
    const { id } = req.params
    const { currentTime, duration, isCompleted } = req.body

    // 檢查用戶是否有權限觀看此視頻
    const videoCheck = await pool.query(`
      SELECT v.id FROM videos v
      JOIN lessons l ON v.lesson_id = l.id
      JOIN courses c ON l.course_id = c.id
      JOIN enrolled_courses ec ON c.id = ec.course_id
      WHERE v.id = $1 AND ec.user_id = $2
    `, [id, req.user.id])

    if (videoCheck.rows.length === 0) {
      return res.status(403).json({
        success: false,
        error: '無權限觀看此視頻'
      })
    }

    // 更新或創建播放進度記錄
    await pool.query(`
      INSERT INTO video_progress (user_id, video_id, current_time, duration, is_completed, updated_at)
      VALUES ($1, $2, $3, $4, $5, NOW())
      ON CONFLICT (user_id, video_id)
      DO UPDATE SET 
        current_time = $3,
        duration = $4,
        is_completed = $5,
        updated_at = NOW()
    `, [req.user.id, id, currentTime, duration, isCompleted])

    res.json({
      success: true,
      message: '播放進度已更新'
    })
  } catch (error) {
    console.error('更新播放進度錯誤:', error)
    res.status(500).json({
      success: false,
      error: '更新播放進度失敗'
    })
  }
})

// 獲取視頻播放進度
router.get('/:id/progress', auth, async (req: any, res) => {
  try {
    const { id } = req.params

    const result = await pool.query(`
      SELECT current_time, duration, is_completed
      FROM video_progress
      WHERE user_id = $1 AND video_id = $2
    `, [req.user.id, id])

    if (result.rows.length === 0) {
      return res.json({
        success: true,
        data: {
          currentTime: 0,
          duration: 0,
          isCompleted: false
        }
      })
    }

    res.json({
      success: true,
      data: result.rows[0]
    })
  } catch (error) {
    console.error('獲取播放進度錯誤:', error)
    res.status(500).json({
      success: false,
      error: '獲取播放進度失敗'
    })
  }
})

export default router