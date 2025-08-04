'use client'

import { Video, BookOpen, Users, Award, Clock, Shield } from 'lucide-react'

const features = [
  {
    icon: Video,
    title: '高品質視頻教學',
    description: '4K 高畫質視頻，多角度拍攝，讓您清楚看到每個動作細節'
  },
  {
    icon: BookOpen,
    title: '系統化課程設計',
    description: '從基礎到進階的完整課程體系，循序漸進的學習路徑'
  },
  {
    icon: Users,
    title: '專業教練團隊',
    description: '資深舞蹈教練親自授課，豐富的教學經驗和專業知識'
  },
  {
    icon: Award,
    title: '進度追蹤系統',
    description: '智能學習進度追蹤，幫助您掌握學習節奏和成果'
  },
  {
    icon: Clock,
    title: '24/7 隨時學習',
    description: '不受時間地點限制，隨時隨地都能進行舞蹈學習'
  },
  {
    icon: Shield,
    title: '安全學習環境',
    description: '專業的動作指導，確保學習過程中的安全性'
  }
]

export function Features() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            為什麼選擇我們
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            我們提供最專業的舞蹈教學服務，讓每個人都能享受舞蹈的樂趣
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center p-6">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary-100 rounded-full flex items-center justify-center">
                <feature.icon className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}