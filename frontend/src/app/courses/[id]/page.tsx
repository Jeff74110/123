'use client'

import { useState } from 'react'
import { Layout } from '@/components/layout/Layout'
import { Star, Clock, Users, Play, Heart, Share2, BookOpen, CheckCircle } from 'lucide-react'
import Link from 'next/link'

interface Lesson {
  id: string
  title: string
  duration: number
  isCompleted: boolean
  isPreview: boolean
}

const mockCourse = {
  id: '1',
  title: '街舞基礎入門',
  description: '從零開始學習街舞基礎動作，掌握節奏感和身體協調性。本課程將帶領您從最基本的動作開始，逐步建立舞蹈基礎，讓您能夠自信地展現舞蹈魅力。',
  instructor: {
    name: '張教練',
    avatar: '/images/instructor-1.jpg',
    bio: '資深街舞教練，擁有10年教學經驗，曾獲得多項舞蹈比賽冠軍。'
  },
  thumbnail: '/images/course-1.jpg',
  price: 299,
  duration: 120,
  level: 'beginner',
  category: '街舞',
  rating: 4.8,
  enrolledStudents: 1250,
  lessons: 12,
  totalLessons: 12,
  completedLessons: 3
}

const mockLessons: Lesson[] = [
  { id: '1', title: '課程介紹與準備', duration: 5, isCompleted: true, isPreview: true },
  { id: '2', title: '基礎節奏感訓練', duration: 15, isCompleted: true, isPreview: false },
  { id: '3', title: '基本舞步練習', duration: 20, isCompleted: true, isPreview: false },
  { id: '4', title: '身體協調性訓練', duration: 18, isCompleted: false, isPreview: false },
  { id: '5', title: '基礎動作組合', duration: 25, isCompleted: false, isPreview: false },
  { id: '6', title: '音樂節奏掌握', duration: 22, isCompleted: false, isPreview: false },
  { id: '7', title: '舞蹈風格介紹', duration: 15, isCompleted: false, isPreview: false },
  { id: '8', title: '實戰練習', duration: 30, isCompleted: false, isPreview: false },
  { id: '9', title: '進階技巧', duration: 28, isCompleted: false, isPreview: false },
  { id: '10', title: '表演技巧', duration: 20, isCompleted: false, isPreview: false },
  { id: '11', title: '創意編舞', duration: 35, isCompleted: false, isPreview: false },
  { id: '12', title: '課程總結', duration: 10, isCompleted: false, isPreview: false }
]

export default function CourseDetailPage({ params }: { params: { id: string } }) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [activeTab, setActiveTab] = useState<'overview' | 'curriculum' | 'reviews'>('overview')

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'bg-green-100 text-green-800'
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800'
      case 'advanced':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getLevelText = (level: string) => {
    switch (level) {
      case 'beginner':
        return '初級'
      case 'intermediate':
        return '中級'
      case 'advanced':
        return '高級'
      default:
        return level
    }
  }

  return (
    <Layout>
      <div className="bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Course Header */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="md:flex">
              {/* Thumbnail */}
              <div className="md:w-1/2">
                <div className="w-full h-64 md:h-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                  <span className="text-white text-2xl font-medium">{mockCourse.title}</span>
                </div>
              </div>

              {/* Course Info */}
              <div className="md:w-1/2 p-6 md:p-8">
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getLevelColor(mockCourse.level)}`}>
                    {getLevelText(mockCourse.level)}
                  </span>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setIsFavorite(!isFavorite)}
                      className={`p-2 rounded-full transition-colors ${
                        isFavorite ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-gray-600 rounded-full">
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <h1 className="text-3xl font-bold text-gray-900 mb-4">{mockCourse.title}</h1>
                <p className="text-gray-600 mb-6">{mockCourse.description}</p>

                <div className="flex items-center space-x-6 mb-6">
                  <div className="flex items-center">
                    <Star className="w-5 h-5 text-yellow-400 fill-current mr-1" />
                    <span className="text-gray-700">{mockCourse.rating}</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="w-5 h-5 text-gray-400 mr-1" />
                    <span className="text-gray-700">{mockCourse.enrolledStudents} 人</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-5 h-5 text-gray-400 mr-1" />
                    <span className="text-gray-700">{mockCourse.duration} 分鐘</span>
                  </div>
                </div>

                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-medium text-sm">
                      {mockCourse.instructor.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">教練: {mockCourse.instructor.name}</p>
                    <p className="text-sm text-gray-600">{mockCourse.instructor.bio}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-3xl font-bold text-primary-600">
                    NT$ {mockCourse.price}
                  </div>
                  <button className="btn-primary px-8 py-3 text-lg">
                    立即購買
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-lg shadow-sm mt-8">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'overview'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  課程概覽
                </button>
                <button
                  onClick={() => setActiveTab('curriculum')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'curriculum'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  課程大綱
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'reviews'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  學員評價
                </button>
              </nav>
            </div>

            <div className="p-6">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">課程特色</h3>
                    <ul className="space-y-2">
                      <li className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                        <span>從零開始，適合初學者</span>
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                        <span>高品質視頻教學</span>
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                        <span>專業教練親自指導</span>
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                        <span>終身學習權限</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">學習目標</h3>
                    <ul className="space-y-2">
                      <li className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                        <span>掌握基本舞蹈動作</span>
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                        <span>提升身體協調性</span>
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                        <span>培養節奏感</span>
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                        <span>建立舞蹈自信</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'curriculum' && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">課程章節</h3>
                    <div className="text-sm text-gray-600">
                      進度: {mockCourse.completedLessons}/{mockCourse.totalLessons}
                    </div>
                  </div>
                  <div className="space-y-2">
                    {mockLessons.map((lesson, index) => (
                      <div
                        key={lesson.id}
                        className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-sm font-medium">
                            {index + 1}
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{lesson.title}</h4>
                            <p className="text-sm text-gray-600">{lesson.duration} 分鐘</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {lesson.isPreview && (
                            <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                              預覽
                            </span>
                          )}
                          {lesson.isCompleted ? (
                            <CheckCircle className="w-5 h-5 text-green-500" />
                          ) : (
                            <Play className="w-5 h-5 text-gray-400" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">學員評價</h3>
                  <p className="text-gray-600">評價功能即將推出...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}