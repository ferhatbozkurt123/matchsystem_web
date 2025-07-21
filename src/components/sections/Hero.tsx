'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Play, ArrowRight, Users, Calendar, Globe } from 'lucide-react';

const Hero = () => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const stats = [
    { icon: Users, value: '10M+', label: 'Dünya Çapında Kullanıcı' },
    { icon: Calendar, value: '50K+', label: 'Düzenlenen Etkinlik' },
    { icon: Globe, value: '150+', label: 'Ülke' },
  ];

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="space-y-6">
              <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                🚀 Dünya&apos;nın #1 Etkinlik Platformu
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                <span className="text-gradient">Etkinlik Yönetimi</span>{' '}
                Geleceği Burada
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed max-w-2xl">
                Yapay zeka destekli ağ oluşturma, kusursuz sanal deneyimler ve 
                kapsamlı analitiklerle etkinliklerinizi dönüştürün. Dünya çapında 10M+ kullanıcıya katılın.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/signup"
                className="btn-primary inline-flex items-center justify-center px-8 py-4 text-lg"
              >
                Ücretsiz Deneme Başlat
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <button
                onClick={() => setIsVideoPlaying(true)}
                className="btn-secondary inline-flex items-center justify-center px-8 py-4 text-lg"
              >
                <Play className="mr-2 h-5 w-5" />
                Demo İzle
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center space-x-6 pt-4">
              <div className="flex items-center space-x-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-8 h-8 bg-gray-300 rounded-full border-2 border-white"></div>
                  ))}
                </div>
                <span className="text-sm text-gray-600">50K+ organizatöre katılın</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="w-4 h-4 bg-yellow-400 rounded-sm"></div>
                  ))}
                </div>
                <span className="text-sm text-gray-600">4.9/5 puan</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8">
              {stats.map((stat, index) => (
                <div key={stat.label} className="text-center animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="flex items-center justify-center mb-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <stat.icon className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Hero Image/Video */}
          <div className="relative animate-slide-in-right">
            <div className="relative bg-white rounded-3xl shadow-2xl p-8 card-hover">
              <div className="aspect-video bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 rounded-2xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
                <div className="text-center relative z-10">
                  <div className="w-24 h-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <Play className="h-10 w-10 text-white ml-1" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    Platform Demo
                  </h3>
                  <p className="text-gray-600 max-w-xs">
                    Etkinlik yönetiminin geleceğini canlı olarak deneyimleyin
                  </p>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-green-100 rounded-xl p-4 shadow-lg border border-green-200">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-green-800">Canlı Etkinlik</span>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-blue-100 rounded-xl p-4 shadow-lg border border-blue-200">
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-blue-600" />
                  <span className="text-sm font-medium text-blue-800">1,234 Çevrimiçi</span>
                </div>
              </div>

              {/* Additional floating elements */}
              <div className="absolute top-1/2 -right-8 bg-yellow-100 rounded-lg p-3 shadow-lg border border-yellow-200">
                <div className="text-center">
                  <div className="text-lg font-bold text-yellow-800">98%</div>
                  <div className="text-xs text-yellow-700">Memnuniyet</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {isVideoPlaying && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="relative bg-white rounded-lg max-w-4xl w-full">
            <button
              onClick={() => setIsVideoPlaying(false)}
              className="absolute -top-4 -right-4 w-8 h-8 bg-gray-800 text-white rounded-full flex items-center justify-center hover:bg-gray-700"
            >
              ×
            </button>
            <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center">
              <div className="text-center text-white">
                <Play className="h-16 w-16 mx-auto mb-4" />
                <p>Video Demo Yakında</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero; 