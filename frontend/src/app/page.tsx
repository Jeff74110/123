import { Layout } from '@/components/layout/Layout'
import { Hero } from '@/components/home/Hero'
import { FeaturedCourses } from '@/components/home/FeaturedCourses'
import { Features } from '@/components/home/Features'
import { Testimonials } from '@/components/home/Testimonials'

export default function HomePage() {
  return (
    <Layout>
      <Hero />
      <FeaturedCourses />
      <Features />
      <Testimonials />
    </Layout>
  )
}