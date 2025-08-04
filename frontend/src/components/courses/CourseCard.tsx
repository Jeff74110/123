'use client'

import Link from 'next/link'
import { Star, Clock, Users, Play, Heart } from 'lucide-react'
import { useState } from 'react'

interface Course {
  id: string
  title: string
  description: string
  instructor: {
    name: string
    avatar: string
  }
  thumbnail: string
  price: number
  duration: number
  level: 'beginner' | 'intermediate' | 'advanced'
  category: string
  rating: number
  enrolledStudents: number
  lessons: number
}

interface CourseCardProps {
  course: Course
  viewMode: 'grid' | 'list'
}

export function CourseCard({ course, viewMode }: CourseCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)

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

  if (viewMode === 'list') {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
        <div className="flex">
          {/* Thumbnail */}
          <div className="w-48 h-32 bg-gradient-to-br from-primary-400 to-primary-600 rounded-l-lg flex items-center justify-center">
            <span className="text-white text-lg font-medium">{course.title}</span>
          </div>

          {/* Content */}
          <div className="flex-1 p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {course.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {course.description}
                </p>
              </div>
              <div className="flex items-center space-x-2 ml-4">
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`p-2 rounded-full transition-colors ${
                    isFavorite ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6 text-sm text-gray-500">
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {course.duration} 分鐘
                </div>
                <div className="flex items-center">
                  <Play className="w-4 h-4 mr-1" />
                  {course.lessons} 章節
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

              <div className="flex items-center space-x-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getLevelColor(course.level)}`}>
                  {getLevelText(course.level)}
                </span>
                <span className="text-2xl font-bold text-primary-600">
                  NT$ {course.price}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-medium text-sm">
                    {course.instructor.name.charAt(0)}
                  </span>
                </div>
                <span className="text-sm text-gray-600">
                  教練: {course.instructor.name}
                </span>
              </div>

              <Link
                href={`/courses/${course.id}`}
                className="btn-primary px-6 py-2"
              >
                查看課程
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      {/* Thumbnail */}
      <div className="relative">
        <div className="w-full h-48 bg-gradient-to-br from-primary-400 to-primary-600 rounded-t-lg flex items-center justify-center">
          <span className="text-white text-lg font-medium">{course.title}</span>
        </div>
        
        {/* Price Badge */}
        <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-full text-sm font-medium text-primary-600">
          NT$ {course.price}
        </div>

        {/* Favorite Button */}
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className={`absolute top-3 left-3 p-2 rounded-full transition-colors ${
            isFavorite ? 'bg-red-500 text-white' : 'bg-white text-gray-400 hover:text-red-500'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(course.level)}`}>
            {getLevelText(course.level)}
          </span>
          <div className="flex items-center">
            <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
            <span className="text-sm text-gray-600">{course.rating}</span>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {course.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {course.description}
        </p>

        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <div className="flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            {course.duration} 分鐘
          </div>
          <div className="flex items-center">
            <Play className="w-4 h-4 mr-1" />
            {course.lessons} 章節
          </div>
          <div className="flex items-center">
            <Users className="w-4 h-4 mr-1" />
            {course.enrolledStudents} 人
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center">
              <span className="text-white font-medium text-xs">
                {course.instructor.name.charAt(0)}
              </span>
            </div>
            <span className="text-sm text-gray-600">
              {course.instructor.name}
            </span>
          </div>

          <Link
            href={`/courses/${course.id}`}
            className="btn-primary px-4 py-2 text-sm"
          >
            查看課程
          </Link>
        </div>
      </div>
    </div>
  )
}