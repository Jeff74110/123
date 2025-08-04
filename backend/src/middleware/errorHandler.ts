import { Request, Response, NextFunction } from 'express'

export interface AppError extends Error {
  statusCode?: number
  isOperational?: boolean
}

export const errorHandler = (
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let error = { ...err }
  error.message = err.message

  // 記錄錯誤
  console.error('Error:', {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    ip: req.ip,
    userAgent: req.get('User-Agent')
  })

  // Mongoose 錯誤處理
  if (err.name === 'CastError') {
    const message = '資源不存在'
    error = { message, statusCode: 404 } as AppError
  }

  if (err.name === 'ValidationError') {
    const message = Object.values(err).map((val: any) => val.message).join(', ')
    error = { message, statusCode: 400 } as AppError
  }

  // JWT 錯誤
  if (err.name === 'JsonWebTokenError') {
    const message = '無效的 token'
    error = { message, statusCode: 401 } as AppError
  }

  if (err.name === 'TokenExpiredError') {
    const message = 'Token 已過期'
    error = { message, statusCode: 401 } as AppError
  }

  // 重複鍵值錯誤
  if (err.name === 'MongoError' && (err as any).code === 11000) {
    const message = '資料已存在'
    error = { message, statusCode: 400 } as AppError
  }

  res.status(error.statusCode || 500).json({
    success: false,
    error: error.message || '伺服器內部錯誤',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  })
}