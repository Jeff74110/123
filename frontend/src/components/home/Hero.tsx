'use client'

import Link from 'next/link'
import { Play, Users, Award, Clock } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            專業舞蹈教學
            <span className="block text-secondary-300">線上學習平台</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100 max-w-3xl mx-auto">
            跟著專業教練學習各種舞蹈風格，從基礎到進階，打造你的舞蹈技能
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link 
              href="/courses" 
              className="btn-primary text-lg px-8 py-4 bg-white text-primary-600 hover:bg-gray-100"
            >
              開始學習
            </Link>
            <Link 
              href="/about" 
              className="btn-secondary text-lg px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-primary-600"
            >
              了解更多
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <Users className="w-8 h-8 mx-auto mb-2 text-secondary-300" />
              <div className="text-2xl font-bold">10,000+</div>
              <div className="text-sm text-gray-300">活躍學員</div>
            </div>
            <div className="text-center">
              <Award className="w-8 h-8 mx-auto mb-2 text-secondary-300" />
              <div className="text-2xl font-bold">500+</div>
              <div className="text-sm text-gray-300">專業課程</div>
            </div>
            <div className="text-center">
              <Clock className="w-8 h-8 mx-auto mb-2 text-secondary-300" />
              <div className="text-2xl font-bold">24/7</div>
              <div className="text-sm text-gray-300">隨時學習</div>
            </div>
            <div className="text-center">
              <Play className="w-8 h-8 mx-auto mb-2 text-secondary-300" />
              <div className="text-2xl font-bold">1000+</div>
              <div className="text-sm text-gray-300">教學視頻</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}