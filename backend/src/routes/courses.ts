import express from 'express'
import pool from '@/config/database'
import { auth, authorize } from '@/middleware/auth'

const router = express.Router()

// 獲取所有課程
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, category, level, search } = req.query
    const offset = (Number(page) - 1) * Number(limit)

    let query = `
      SELECT c.*, u.name as instructor_name, 
             COUNT(l.id) as lesson_count,
             COUNT(DISTINCT ec.user_id) as enrolled_students
      FROM courses c
      LEFT JOIN users u ON c.instructor_id = u.id
      LEFT JOIN lessons l ON c.id = l.course_id
      LEFT JOIN enrolled_courses ec ON c.id = ec.course_id
    `

    const whereConditions = []
    const queryParams = []

    if (category) {
      whereConditions.push(`c.category = $${queryParams.length + 1}`)
      queryParams.push(category)
    }

    if (level) {
      whereConditions.push(`c.level = $${queryParams.length + 1}`)
      queryParams.push(level)
    }

    if (search) {
      whereConditions.push(`(c.title ILIKE $${queryParams.length + 1} OR c.description ILIKE $${queryParams.length + 1})`)
      queryParams.push(`%${search}%`)
    }

    if (whereConditions.length > 0) {
      query += ' WHERE ' + whereConditions.join(' AND ')
    }

    query += ' GROUP BY c.id, u.name ORDER BY c.created_at DESC'

    const result = await pool.query(query, queryParams)

    res.json({
      success: true,
      data: result.rows,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total: result.rows.length
      }
    })
  } catch (error) {
    console.error('獲取課程錯誤:', error)
    res.status(500).json({
      success: false,
      error: '獲取課程失敗'
    })
  }
})

// 獲取單個課程
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params

    const courseResult = await pool.query(`
      SELECT c.*, u.name as instructor_name, u.avatar as instructor_avatar
      FROM courses c
      LEFT JOIN users u ON c.instructor_id = u.id
      WHERE c.id = $1
    `, [id])

    if (courseResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: '課程不存在'
      })
    }

    const course = courseResult.rows[0]

    // 獲取課程章節
    const lessonsResult = await pool.query(`
      SELECT * FROM lessons 
      WHERE course_id = $1 
      ORDER BY order_number
    `, [id])

    course.lessons = lessonsResult.rows

    res.json({
      success: true,
      data: course
    })
  } catch (error) {
    console.error('獲取課程詳情錯誤:', error)
    res.status(500).json({
      success: false,
      error: '獲取課程詳情失敗'
    })
  }
})

// 創建課程 (需要教練權限)
router.post('/', auth, authorize('instructor', 'admin'), async (req, res) => {
  try {
    const { title, description, price, level, category, thumbnail } = req.body
    const instructorId = req.user!.id

    const result = await pool.query(`
      INSERT INTO courses (title, description, price, level, category, thumbnail, instructor_id)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `, [title, description, price, level, category, thumbnail, instructorId])

    res.status(201).json({
      success: true,
      data: result.rows[0]
    })
  } catch (error) {
    console.error('創建課程錯誤:', error)
    res.status(500).json({
      success: false,
      error: '創建課程失敗'
    })
  }
})

// 更新課程
router.put('/:id', auth, authorize('instructor', 'admin'), async (req, res) => {
  try {
    const { id } = req.params
    const { title, description, price, level, category, thumbnail } = req.body

    const result = await pool.query(`
      UPDATE courses 
      SET title = $1, description = $2, price = $3, level = $4, category = $5, thumbnail = $6, updated_at = NOW()
      WHERE id = $7 AND instructor_id = $8
      RETURNING *
    `, [title, description, price, level, category, thumbnail, id, req.user!.id])

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: '課程不存在或無權限修改'
      })
    }

    res.json({
      success: true,
      data: result.rows[0]
    })
  } catch (error) {
    console.error('更新課程錯誤:', error)
    res.status(500).json({
      success: false,
      error: '更新課程失敗'
    })
  }
})

// 刪除課程
router.delete('/:id', auth, authorize('instructor', 'admin'), async (req, res) => {
  try {
    const { id } = req.params

    const result = await pool.query(`
      DELETE FROM courses 
      WHERE id = $1 AND instructor_id = $2
      RETURNING *
    `, [id, req.user!.id])

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: '課程不存在或無權限刪除'
      })
    }

    res.json({
      success: true,
      message: '課程刪除成功'
    })
  } catch (error) {
    console.error('刪除課程錯誤:', error)
    res.status(500).json({
      success: false,
      error: '刪除課程失敗'
    })
  }
})

export default router