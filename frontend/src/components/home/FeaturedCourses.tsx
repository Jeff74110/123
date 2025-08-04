'use client'

import Link from 'next/link'
import { Star, Clock, Users } from 'lucide-react'

const featuredCourses = [
  {
    id: '1',
    title: '街舞基礎入門',
    description: '從零開始學習街舞基礎動作，掌握節奏感和身體協調性',
    instructor: '張教練',
    thumbnail: '/images/course-1.jpg',
    price: 299,
    duration: 120,
    level: 'beginner',
    rating: 4.8,
    enrolledStudents: 1250,
  },
  {
    id: '2',
    title: '現代舞進階技巧',
    description: '提升現代舞技巧，學習複雜的組合動作和情感表達',
    instructor: '李教練',
    thumbnail: '/images/course-2.jpg',
    price: 399,
    duration: 180,
    level: 'intermediate',
    rating: 4.9,
    enrolledStudents: 890,
  },
  {
    id: '3',
    title: '芭蕾舞基礎訓練',
    description: '專業芭蕾舞基礎訓練，培養優雅的姿態和身體控制力',
    instructor: '王教練',
    thumbnail: '/images/course-3.jpg',
    price: 499,
    duration: 150,
    level: 'beginner',
    rating: 4.7,
    enrolledStudents: 756,
  },
]

export function FeaturedCourses() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            精選課程
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            由專業教練精心設計的課程，適合各種程度的學習者
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredCourses.map((course) => (
            <div key={course.id} className="card hover:shadow-lg transition-shadow duration-300">
              <div className="relative mb-4">
                <div className="w-full h-48 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center">
                  <span className="text-white text-lg font-medium">{course.title}</span>
                </div>
                <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded-full text-sm font-medium text-primary-600">
                  NT$ {course.price}
                </div>
              </div>

              <div className="mb-4">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {course.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {course.description}
                </p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {course.duration} 分鐘
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    {course.enrolledStudents} 人
                  </div>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 mr-1 text-yellow-400 fill-current" />
                    {course.rating}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    教練: {course.instructor}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    course.level === 'beginner' ? 'bg-green-100 text-green-800' :
                    course.level === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {course.level === 'beginner' ? '初級' :
                     course.level === 'intermediate' ? '中級' : '高級'}
                  </span>
                </div>
              </div>

              <Link 
                href={`/courses/${course.id}`}
                className="btn-primary w-full text-center"
              >
                查看課程
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link 
            href="/courses"
            className="btn-secondary text-lg px-8 py-3"
          >
            查看所有課程
          </Link>
        </div>
      </div>
    </section>
  )
}