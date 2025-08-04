'use client'

import { useState } from 'react'
import { Layout } from '@/components/layout/Layout'
import { CourseCard } from '@/components/courses/CourseCard'
import { CourseFilter } from '@/components/courses/CourseFilter'
import { Search, Filter, Grid, List } from 'lucide-react'

const mockCourses = [
  {
    id: '1',
    title: '街舞基礎入門',
    description: '從零開始學習街舞基礎動作，掌握節奏感和身體協調性',
    instructor: {
      name: '張教練',
      avatar: '/images/instructor-1.jpg'
    },
    thumbnail: '/images/course-1.jpg',
    price: 299,
    duration: 120,
    level: 'beginner',
    category: '街舞',
    rating: 4.8,
    enrolledStudents: 1250,
    lessons: 12
  },
  {
    id: '2',
    title: '現代舞進階技巧',
    description: '提升現代舞技巧，學習複雜的組合動作和情感表達',
    instructor: {
      name: '李教練',
      avatar: '/images/instructor-2.jpg'
    },
    thumbnail: '/images/course-2.jpg',
    price: 399,
    duration: 180,
    level: 'intermediate',
    category: '現代舞',
    rating: 4.9,
    enrolledStudents: 890,
    lessons: 15
  },
  {
    id: '3',
    title: '芭蕾舞基礎訓練',
    description: '專業芭蕾舞基礎訓練，培養優雅的姿態和身體控制力',
    instructor: {
      name: '王教練',
      avatar: '/images/instructor-3.jpg'
    },
    thumbnail: '/images/course-3.jpg',
    price: 499,
    duration: 150,
    level: 'beginner',
    category: '芭蕾舞',
    rating: 4.7,
    enrolledStudents: 756,
    lessons: 10
  },
  {
    id: '4',
    title: '拉丁舞熱情節奏',
    description: '學習熱情奔放的拉丁舞，感受節奏的魅力',
    instructor: {
      name: '陳教練',
      avatar: '/images/instructor-4.jpg'
    },
    thumbnail: '/images/course-4.jpg',
    price: 349,
    duration: 140,
    level: 'intermediate',
    category: '拉丁舞',
    rating: 4.6,
    enrolledStudents: 634,
    lessons: 14
  },
  {
    id: '5',
    title: '爵士舞風格演繹',
    description: '學習爵士舞的獨特風格和表現力',
    instructor: {
      name: '林教練',
      avatar: '/images/instructor-5.jpg'
    },
    thumbnail: '/images/course-5.jpg',
    price: 379,
    duration: 160,
    level: 'intermediate',
    category: '爵士舞',
    rating: 4.5,
    enrolledStudents: 523,
    lessons: 13
  },
  {
    id: '6',
    title: '民族舞文化傳承',
    description: '探索各民族舞蹈的文化內涵和藝術表現',
    instructor: {
      name: '黃教練',
      avatar: '/images/instructor-6.jpg'
    },
    thumbnail: '/images/course-6.jpg',
    price: 429,
    duration: 170,
    level: 'advanced',
    category: '民族舞',
    rating: 4.8,
    enrolledStudents: 445,
    lessons: 16
  }
]

export default function CoursesPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedLevel, setSelectedLevel] = useState('all')

  const filteredCourses = mockCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory
    const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel
    
    return matchesSearch && matchesCategory && matchesLevel
  })

  return (
    <Layout>
      <div className="bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              探索舞蹈課程
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              從基礎到進階，各種舞蹈風格任您選擇
            </p>
          </div>

          {/* Search and Filter Bar */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <div className="flex flex-col lg:flex-row gap-4 items-center">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="搜尋課程..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              {/* Filters */}
              <div className="flex gap-4">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="all">所有分類</option>
                  <option value="街舞">街舞</option>
                  <option value="現代舞">現代舞</option>
                  <option value="芭蕾舞">芭蕾舞</option>
                  <option value="拉丁舞">拉丁舞</option>
                  <option value="爵士舞">爵士舞</option>
                  <option value="民族舞">民族舞</option>
                </select>

                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="all">所有程度</option>
                  <option value="beginner">初級</option>
                  <option value="intermediate">中級</option>
                  <option value="advanced">高級</option>
                </select>

                {/* View Mode Toggle */}
                <div className="flex border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`px-3 py-2 ${viewMode === 'grid' ? 'bg-primary-500 text-white' : 'bg-white text-gray-600'}`}
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`px-3 py-2 ${viewMode === 'list' ? 'bg-primary-500 text-white' : 'bg-white text-gray-600'}`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-6">
            <p className="text-gray-600">
              找到 {filteredCourses.length} 個課程
            </p>
          </div>

          {/* Course Grid */}
          <div className={`grid gap-6 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
              : 'grid-cols-1'
          }`}>
            {filteredCourses.map((course) => (
              <CourseCard 
                key={course.id} 
                course={course} 
                viewMode={viewMode}
              />
            ))}
          </div>

          {/* Empty State */}
          {filteredCourses.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                沒有找到符合的課程
              </h3>
              <p className="text-gray-600">
                請嘗試調整搜尋條件或篩選器
              </p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  )
}