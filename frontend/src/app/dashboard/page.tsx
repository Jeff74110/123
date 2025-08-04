'use client'

import { Layout } from '@/components/layout/Layout'
import { useSelector } from 'react-redux'
import { RootState } from '@/store/store'
import { BookOpen, Play, Award, Clock, TrendingUp, Calendar } from 'lucide-react'
import Link from 'next/link'

export default function DashboardPage() {
  const { user } = useSelector((state: RootState) => state.auth)

  const mockStats = {
    totalCourses: 6,
    completedLessons: 24,
    totalHours: 12.5,
    currentStreak: 7,
    achievements: 8,
    nextLesson: '街舞基礎入門 - 第3章'
  }

  const mockRecentCourses = [
    {
      id: '1',
      title: '街舞基礎入門',
      progress: 75,
      lastLesson: '基礎動作組合',
      thumbnail: '/images/course-1.jpg'
    },
    {
      id: '2',
      title: '現代舞進階技巧',
      progress: 45,
      lastLesson: '情感表達技巧',
      thumbnail: '/images/course-2.jpg'
    },
    {
      id: '3',
      title: '芭蕾舞基礎訓練',
      progress: 20,
      lastLesson: '基本姿勢練習',
      thumbnail: '/images/course-3.jpg'
    }
  ]

  return (
    <Layout>
      <div className="bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              歡迎回來，{user?.name || '學員'}！
            </h1>
            <p className="text-gray-600 mt-2">
              繼續您的舞蹈學習之旅
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="p-2 bg-primary-100 rounded-lg">
                  <BookOpen className="w-6 h-6 text-primary-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">已購買課程</p>
                  <p className="text-2xl font-bold text-gray-900">{mockStats.totalCourses}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Play className="w-6 h-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">已完成章節</p>
                  <p className="text-2xl font-bold text-gray-900">{mockStats.completedLessons}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">學習時數</p>
                  <p className="text-2xl font-bold text-gray-900">{mockStats.totalHours}h</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-yellow-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">連續學習</p>
                  <p className="text-2xl font-bold text-gray-900">{mockStats.currentStreak}天</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Continue Learning */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-sm">
                <div className="p-6 border-b border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-900">繼續學習</h2>
                </div>
                <div className="p-6">
                  {mockRecentCourses.map((course) => (
                    <div key={course.id} className="flex items-center space-x-4 mb-6 last:mb-0">
                      <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center">
                        <span className="text-white font-medium text-sm">{course.title}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{course.title}</h3>
                        <p className="text-sm text-gray-600">{course.lastLesson}</p>
                        <div className="mt-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">進度</span>
                            <span className="font-medium">{course.progress}%</span>
                          </div>
                          <div className="mt-1 w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${course.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                      <Link
                        href={`/courses/${course.id}`}
                        className="btn-primary px-4 py-2 text-sm"
                      >
                        繼續
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Next Lesson */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">下次課程</h3>
                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-primary-600" />
                  <div>
                    <p className="font-medium text-gray-900">{mockStats.nextLesson}</p>
                    <p className="text-sm text-gray-600">明天 14:00</p>
                  </div>
                </div>
                <Link
                  href="/schedule"
                  className="mt-4 btn-secondary w-full text-center"
                >
                  查看課程表
                </Link>
              </div>

              {/* Achievements */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">成就</h3>
                <div className="flex items-center space-x-3 mb-4">
                  <Award className="w-5 h-5 text-yellow-600" />
                  <div>
                    <p className="font-medium text-gray-900">{mockStats.achievements} 個成就</p>
                    <p className="text-sm text-gray-600">繼續努力！</p>
                  </div>
                </div>
                <Link
                  href="/achievements"
                  className="btn-secondary w-full text-center"
                >
                  查看所有成就
                </Link>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">快速操作</h3>
                <div className="space-y-3">
                  <Link
                    href="/courses"
                    className="block w-full text-center py-2 px-4 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    瀏覽課程
                  </Link>
                  <Link
                    href="/profile"
                    className="block w-full text-center py-2 px-4 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    個人資料
                  </Link>
                  <Link
                    href="/settings"
                    className="block w-full text-center py-2 px-4 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    設定
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}