'use client';

import { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, Heart, Award } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Ayşe Yılmaz',
      role: 'Etkinlik Direktörü',
      company: 'TechCon Türkiye',
      content: 'B2BMatch, yıllık konferansımızı geleneksel yüz yüze etkinlikten, 3 kat daha fazla katılımcıya ulaşan hibrit bir deneyime dönüştürdü. Ağ oluşturma özellikleri inanılmaz!',
      rating: 5,
      avatar: '/api/placeholder/60/60'
    },
    {
      name: 'Mehmet Kaya',
      role: 'CEO',
      company: 'StartupHub',
      content: 'Platformun kullanım kolaylığı ve kapsamlı özellikleri, sanal startup pitch yarışmamızı büyük bir başarı haline getirdi. Gelecekteki etkinliklerimiz için kesinlikle B2BMatch kullanacağız.',
      rating: 5,
      avatar: '/api/placeholder/60/60'
    },
    {
      name: 'Elif Demir',
      role: 'Pazarlama Müdürü',
      company: 'Global Endüstriler',
      content: 'B2BMatch, yüz yüze etkinliklerin heyecanını koruyan etkileyici sanal fuarlar oluşturmamıza yardımcı oldu. Analitikler pazarlama stratejimiz için değerli içgörüler sağladı.',
      rating: 5,
      avatar: '/api/placeholder/60/60'
    },
    {
      name: 'Ahmet Özkan',
      role: 'Konferans Organizatörü',
      company: 'Akademik Etkinlikler',
      content: 'Çok dilli destek ve global erişim yetenekleri, uluslararası araştırma konferansımızı 50\'den fazla ülkeden katılımcılar için erişilebilir hale getirdi.',
      rating: 5,
      avatar: '/api/placeholder/60/60'
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6">
            ⭐ Müşteri Başarısı
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Dünya Çapında{' '}
            <span className="text-gradient">Etkinlik Organizatörleri</span>{' '}
            Tarafından Güvenilir
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Müşterilerimizin B2BMatch deneyimleri hakkında ne söylediklerini görün
          </p>
        </div>

        {/* Testimonials */}
        <div className="relative max-w-5xl mx-auto mb-20">
          <div className="bg-white rounded-3xl shadow-2xl p-10 md:p-16 card-hover">
            <div className="flex items-start space-x-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                  <Quote className="h-8 w-8 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-8 font-medium">
                  &quot;{testimonials[currentIndex].content}&quot;
                </blockquote>
                <div className="flex items-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-gray-300 to-gray-400 rounded-full mr-6 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">
                      {testimonials[currentIndex].name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-lg">
                      {testimonials[currentIndex].name}
                    </div>
                    <div className="text-gray-600">
                      {testimonials[currentIndex].role}, {testimonials[currentIndex].company}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center space-x-6">
            <button
              onClick={prevTestimonial}
              className="p-4 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            >
              <ChevronLeft className="h-6 w-6 text-gray-600" />
            </button>
            <div className="flex space-x-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-4 h-4 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'bg-blue-600 scale-125' : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={nextTestimonial}
              className="p-4 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            >
              <ChevronRight className="h-6 w-6 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center bg-white rounded-2xl p-8 shadow-lg card-hover">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="h-8 w-8 text-blue-600" />
            </div>
            <div className="text-4xl font-bold text-blue-600 mb-2">98%</div>
            <div className="text-gray-600 font-medium">Müşteri Memnuniyeti</div>
          </div>
          <div className="text-center bg-white rounded-2xl p-8 shadow-lg card-hover">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="h-8 w-8 text-yellow-600" />
            </div>
            <div className="text-4xl font-bold text-yellow-600 mb-2">4.9/5</div>
            <div className="text-gray-600 font-medium">Ortalama Puan</div>
          </div>
          <div className="text-center bg-white rounded-2xl p-8 shadow-lg card-hover">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="h-8 w-8 text-green-600" />
            </div>
            <div className="text-4xl font-bold text-green-600 mb-2">10K+</div>
            <div className="text-gray-600 font-medium">Başarıyla Düzenlenen Etkinlik</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials; 