# 舞蹈教學系統架構說明

## 系統概覽

這是一個完整的舞蹈教學平台，採用前後端分離的架構，提供課程管理、視頻教學、用戶管理、支付系統等功能。

## 技術棧

### 前端 (Frontend)
- **框架**: React 18 + Next.js 14
- **語言**: TypeScript
- **樣式**: Tailwind CSS
- **狀態管理**: Redux Toolkit
- **數據獲取**: React Query
- **視頻播放**: Video.js
- **UI 組件**: Lucide React Icons

### 後端 (Backend)
- **框架**: Node.js + Express
- **語言**: TypeScript
- **資料庫**: PostgreSQL
- **緩存**: Redis
- **認證**: JWT
- **支付**: Stripe
- **文件上傳**: Multer

### 基礎設施
- **容器化**: Docker + Docker Compose
- **資料庫**: PostgreSQL 15
- **緩存**: Redis 7
- **部署**: 支援雲端部署

## 專案結構

```
dance-teaching-system/
├── frontend/                 # React 前端應用
│   ├── src/
│   │   ├── app/             # Next.js App Router
│   │   ├── components/      # React 組件
│   │   │   ├── home/        # 首頁組件
│   │   │   ├── providers/   # Provider 組件
│   │   │   └── ...
│   │   ├── store/           # Redux 狀態管理
│   │   │   ├── slices/      # Redux slices
│   │   │   └── store.ts     # Store 配置
│   │   ├── services/        # API 服務
│   │   ├── types/           # TypeScript 類型
│   │   └── utils/           # 工具函數
│   ├── public/              # 靜態資源
│   └── package.json
├── backend/                  # Node.js 後端 API
│   ├── src/
│   │   ├── config/          # 配置文件
│   │   ├── controllers/     # 控制器
│   │   ├── middleware/      # 中間件
│   │   ├── routes/          # 路由定義
│   │   ├── services/        # 業務邏輯
│   │   ├── types/           # TypeScript 類型
│   │   └── utils/           # 工具函數
│   ├── uploads/             # 文件上傳目錄
│   └── package.json
├── docs/                    # 文檔
├── scripts/                 # 腳本
└── docker-compose.yml       # Docker 配置
```

## 核心功能模組

### 1. 用戶管理系統
- **註冊/登錄**: JWT 認證
- **角色權限**: 學員、教練、管理員
- **個人資料**: 用戶資訊管理
- **學習記錄**: 進度追蹤

### 2. 課程管理系統
- **課程創建**: 教練可創建課程
- **章節管理**: 課程內容結構化
- **分類系統**: 按舞蹈類型分類
- **難度分級**: 初級、中級、高級

### 3. 視頻教學系統
- **視頻播放**: 高品質視頻播放
- **進度記憶**: 自動保存播放進度
- **播放控制**: 速度、音量控制
- **權限控制**: 僅已購買用戶可觀看

### 4. 學習進度系統
- **進度追蹤**: 章節完成狀態
- **學習報告**: 學習統計分析
- **成就系統**: 學習激勵機制

### 5. 支付系統
- **課程購買**: 單課程購買
- **支付處理**: Stripe 整合
- **訂單管理**: 訂單歷史記錄
- **退款處理**: 退款流程

## 資料庫設計

### 主要資料表
- `users`: 用戶資訊
- `courses`: 課程資訊
- `lessons`: 課程章節
- `videos`: 視頻內容
- `enrolled_courses`: 用戶課程關聯
- `user_lessons`: 學習進度
- `video_progress`: 視頻播放進度
- `orders`: 訂單記錄
- `comments`: 評論系統

### 關聯關係
```
users (1) ←→ (N) courses (1) ←→ (N) lessons (1) ←→ (N) videos
users (1) ←→ (N) enrolled_courses (N) ←→ (1) courses
users (1) ←→ (N) user_lessons (N) ←→ (1) lessons
users (1) ←→ (N) video_progress (N) ←→ (1) videos
users (1) ←→ (N) orders (N) ←→ (1) courses
```

## API 設計

### RESTful API 端點
- `POST /api/auth/register` - 用戶註冊
- `POST /api/auth/login` - 用戶登錄
- `GET /api/auth/me` - 獲取當前用戶

- `GET /api/courses` - 獲取課程列表
- `GET /api/courses/:id` - 獲取課程詳情
- `POST /api/courses` - 創建課程 (教練)
- `PUT /api/courses/:id` - 更新課程 (教練)
- `DELETE /api/courses/:id` - 刪除課程 (教練)

- `GET /api/users/profile` - 獲取用戶資料
- `PUT /api/users/profile` - 更新用戶資料
- `GET /api/users/progress` - 獲取學習進度
- `GET /api/users/enrolled-courses` - 獲取已購買課程

- `GET /api/videos/:id` - 獲取視頻資訊
- `POST /api/videos/:id/progress` - 更新播放進度
- `GET /api/videos/:id/progress` - 獲取播放進度

- `POST /api/payments/create-order` - 創建支付訂單
- `POST /api/payments/success` - 支付成功回調
- `GET /api/payments/orders` - 獲取訂單歷史

## 安全性設計

### 認證與授權
- JWT Token 認證
- 角色基礎權限控制 (RBAC)
- API 請求限制
- CORS 配置

### 數據安全
- 密碼加密 (bcrypt)
- SQL 注入防護
- XSS 防護
- CSRF 防護

### 文件安全
- 文件類型驗證
- 文件大小限制
- 安全的文件存儲路徑

## 性能優化

### 前端優化
- 代碼分割 (Code Splitting)
- 圖片優化
- 緩存策略
- 懶加載

### 後端優化
- 資料庫索引
- Redis 緩存
- 連接池
- 壓縮回應

## 部署架構

### 開發環境
```bash
# 使用 Docker Compose
docker-compose up

# 或本地開發
npm run dev
```

### 生產環境
- 使用 Docker 容器化部署
- 支援雲端平台部署
- 環境變數配置
- 日誌監控

## 擴展性設計

### 水平擴展
- 無狀態 API 設計
- 資料庫讀寫分離
- 負載均衡支援

### 功能擴展
- 模組化架構
- 插件系統設計
- API 版本控制

## 監控與日誌

### 應用監控
- 健康檢查端點
- 性能指標收集
- 錯誤追蹤

### 日誌系統
- 結構化日誌
- 日誌級別控制
- 日誌輪轉

## 開發工作流

### 代碼品質
- TypeScript 類型檢查
- ESLint 代碼規範
- Prettier 代碼格式化
- 單元測試

### 版本控制
- Git 分支策略
- 提交訊息規範
- 代碼審查流程

## 未來規劃

### 短期目標
- [ ] 完成基礎功能開發
- [ ] 添加單元測試
- [ ] 優化用戶體驗
- [ ] 部署到測試環境

### 長期目標
- [ ] 添加直播功能
- [ ] AI 動作分析
- [ ] 移動端應用
- [ ] 國際化支援
- [ ] 社交功能
- [ ] 高級分析報告