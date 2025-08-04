#!/bin/bash

echo "🚀 開始設置舞蹈教學系統..."

# 檢查是否安裝了必要的工具
check_command() {
    if ! command -v $1 &> /dev/null; then
        echo "❌ 請先安裝 $1"
        exit 1
    fi
}

echo "📋 檢查必要工具..."
check_command "node"
check_command "npm"
check_command "docker"
check_command "docker-compose"

# 創建必要的目錄
echo "📁 創建目錄結構..."
mkdir -p backend/uploads
mkdir -p frontend/public/images

# 複製環境變數檔案
echo "⚙️ 設置環境變數..."
if [ ! -f backend/.env ]; then
    cp backend/.env.example backend/.env
    echo "✅ 已創建 backend/.env"
fi

if [ ! -f frontend/.env.local ]; then
    cp frontend/.env.example frontend/.env.local
    echo "✅ 已創建 frontend/.env.local"
fi

# 安裝依賴
echo "📦 安裝依賴..."
npm run install:all

# 啟動資料庫服務
echo "🗄️ 啟動資料庫服務..."
docker-compose up -d postgres redis

# 等待資料庫啟動
echo "⏳ 等待資料庫啟動..."
sleep 10

echo "✅ 設置完成！"
echo ""
echo "🎯 下一步："
echo "1. 啟動開發環境: npm run dev"
echo "2. 或使用 Docker: docker-compose up"
echo "3. 前端訪問: http://localhost:3000"
echo "4. 後端 API: http://localhost:3001"
echo "5. 健康檢查: http://localhost:3001/health"