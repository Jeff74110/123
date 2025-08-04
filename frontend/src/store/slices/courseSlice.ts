import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface Course {
  id: string
  title: string
  description: string
  instructor: {
    id: string
    name: string
    avatar?: string
  }
  thumbnail: string
  price: number
  duration: number
  level: 'beginner' | 'intermediate' | 'advanced'
  category: string
  lessons: Lesson[]
  enrolledStudents: number
  rating: number
  createdAt: string
  updatedAt: string
}

export interface Lesson {
  id: string
  title: string
  description: string
  videoUrl: string
  duration: number
  order: number
  isCompleted?: boolean
}

interface CourseState {
  courses: Course[]
  currentCourse: Course | null
  isLoading: boolean
  error: string | null
}

const initialState: CourseState = {
  courses: [],
  currentCourse: null,
  isLoading: false,
  error: null,
}

const courseSlice = createSlice({
  name: 'course',
  initialState,
  reducers: {
    fetchCoursesStart: (state) => {
      state.isLoading = true
      state.error = null
    },
    fetchCoursesSuccess: (state, action: PayloadAction<Course[]>) => {
      state.isLoading = false
      state.courses = action.payload
    },
    fetchCoursesFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false
      state.error = action.payload
    },
    setCurrentCourse: (state, action: PayloadAction<Course>) => {
      state.currentCourse = action.payload
    },
    updateLessonProgress: (state, action: PayloadAction<{ courseId: string; lessonId: string; isCompleted: boolean }>) => {
      const { courseId, lessonId, isCompleted } = action.payload
      const course = state.courses.find(c => c.id === courseId)
      if (course) {
        const lesson = course.lessons.find(l => l.id === lessonId)
        if (lesson) {
          lesson.isCompleted = isCompleted
        }
      }
      if (state.currentCourse?.id === courseId) {
        const lesson = state.currentCourse.lessons.find(l => l.id === lessonId)
        if (lesson) {
          lesson.isCompleted = isCompleted
        }
      }
    },
  },
})

export const { 
  fetchCoursesStart, 
  fetchCoursesSuccess, 
  fetchCoursesFailure, 
  setCurrentCourse,
  updateLessonProgress 
} = courseSlice.actions

export default courseSlice.reducer