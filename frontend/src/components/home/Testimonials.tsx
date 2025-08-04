'use client'

import { Star } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: '林小明',
    role: '學生',
    content: '這個平台真的很棒！教練講解得很清楚，動作分解得很詳細，讓我這個初學者也能跟上進度。',
    rating: 5,
    avatar: '/images/avatar-1.jpg'
  },
  {
    id: 2,
    name: '王美玲',
    role: '上班族',
    content: '工作很忙，但這個平台讓我可以在家隨時學習舞蹈。視頻品質很好，教練也很專業。',
    rating: 5,
    avatar: '/images/avatar-2.jpg'
  },
  {
    id: 3,
    name: '張志偉',
    role: '舞蹈愛好者',
    content: '課程設計很系統化，從基礎開始慢慢建立，現在我的舞蹈技巧進步很多！',
    rating: 4,
    avatar: '/images/avatar-3.jpg'
  }
]

export function Testimonials() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            學員評價
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            聽聽我們的學員怎麼說
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="card">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-semibold mr-4">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
              
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < testimonial.rating 
                        ? 'text-yellow-400 fill-current' 
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              
              <p className="text-gray-600 italic">
                "{testimonial.content}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}