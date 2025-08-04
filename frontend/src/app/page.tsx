import { Hero } from '@/components/home/Hero'
import { FeaturedCourses } from '@/components/home/FeaturedCourses'
import { Features } from '@/components/home/Features'
import { Testimonials } from '@/components/home/Testimonials'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Hero />
      <FeaturedCourses />
      <Features />
      <Testimonials />
    </main>
  )
}