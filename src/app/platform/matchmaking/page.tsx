'use client';

import Link from 'next/link';
import { 
  Users, 
  Target, 
  MessageSquare, 
  Calendar, 
  BarChart3, 
  Zap,
  CheckCircle,
  ArrowRight,
  Play,
  Heart,
  Star,
  Globe
} from 'lucide-react';

export default function MatchmakingPage() {
  const features = [
    {
      icon: Target,
      title: 'Akıllı Eşleştirme',
      description: 'Yapay zeka algoritması ile ilgi alanları ve hedeflere göre otomatik eşleştirme.',
      color: 'blue'
    },
    {
      icon: Users,
      title: 'Profil Analizi',
      description: 'Detaylı profil analizi ile en uygun eşleştirmeleri belirleme.',
      color: 'green'
    },
    {
      icon: MessageSquare,
      title: 'Otomatik Tanıtım',
      description: 'Eşleşen kişiler arasında otomatik tanıtım ve iletişim başlatma.',
      color: 'purple'
    },
    {
      icon: Calendar,
      title: 'Toplantı Planlama',
      description: 'Eşleşen kişiler için otomatik toplantı önerileri ve zamanlama.',
      color: 'orange'
    },
    {
      icon: BarChart3,
      title: 'Eşleştirme Analitikleri',
      description: 'Eşleştirme başarı oranları ve etkileşim metrikleri.',
      color: 'red'
    },
    {
      icon: Globe,
      title: 'Global Erişim',
      description: 'Dünya çapında geniş ağ ile daha fazla eşleştirme fırsatı.',
      color: 'indigo'
    }
  ];

  const benefits = [
    'Yüksek eşleştirme oranı',
    'Zaman tasarrufu',
    'Kaliteli bağlantılar',
    'Otomatik süreç',
    'Hedefli sonuçlar',
    'Sürekli öğrenme'
  ];

  const getColorClasses = (color: string) => {
    const colorMap: { [key: string]: string } = {
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      purple: 'bg-purple-100 text-purple-600',
      orange: 'bg-orange-100 text-orange-600',
      red: 'bg-red-100 text-red-600',
      indigo: 'bg-indigo-100 text-indigo-600'
    };
    return colorMap[color] || 'bg-gray-100 text-gray-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-cyan-50">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-teal-600/10 to-cyan-600/10"></div>
          <div className="absolute top-20 left-10 w-72 h-72 bg-teal-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-cyan-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-teal-100 text-teal-800 rounded-full text-sm font-medium mb-6">
              🎯 Eşleştirme Platformu
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Mükemmel{' '}
              <span className="text-gradient">Eşleştirmeler</span>{' '}
              Bulun
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
              Yapay zeka destekli eşleştirme platformu ile hedeflerinize uygun 
              kişilerle otomatik olarak eşleşin. İlgi alanlarınız, uzmanlık alanlarınız 
              ve hedefleriniz doğrultusunda en uygun bağlantıları kurun.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/demo"
                className="btn-primary inline-flex items-center justify-center px-8 py-4 text-lg"
              >
                Demo İzle
                <Play className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="/signup"
                className="btn-secondary inline-flex items-center justify-center px-8 py-4 text-lg"
              >
                Ücretsiz Deneme Başlat
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Eşleştirme Özellikleri
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Yapay zeka ile güçlendirilmiş akıllı eşleştirme teknolojisi
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-8 bg-white rounded-2xl border border-gray-200 hover:border-teal-300 hover:shadow-xl transition-all duration-300 card-hover"
              >
                <div className={`w-16 h-16 ${getColorClasses(feature.color)} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Eşleştirme Avantajları
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Akıllı eşleştirme teknolojisinin sunduğu benzersiz fırsatlar
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-3xl shadow-2xl p-8">
                <div className="aspect-video bg-gradient-to-br from-teal-100 to-cyan-100 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-r from-teal-600 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Target className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Hedefli Eşleştirme
                    </h3>
                    <p className="text-gray-600">
                      %95 doğruluk oranı
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Eşleştirme Nasıl Çalışır?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Yapay zeka destekli eşleştirme algoritmasının çalışma prensibi
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Profil Analizi',
                description: 'İlgi alanları, uzmanlık ve hedeflerinizi analiz eder',
                icon: Users,
                color: 'teal'
              },
              {
                step: '02',
                title: 'AI Eşleştirme',
                description: 'Yapay zeka algoritması en uygun eşleştirmeleri belirler',
                icon: Target,
                color: 'blue'
              },
              {
                step: '03',
                title: 'Bağlantı Kurma',
                description: 'Eşleşen kişilerle otomatik tanıtım ve iletişim başlatır',
                icon: MessageSquare,
                color: 'green'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="text-center p-8 bg-white rounded-2xl border border-gray-200 hover:border-teal-300 hover:shadow-lg transition-all duration-300 card-hover"
              >
                <div className={`w-16 h-16 ${getColorClasses(item.color)} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                  <item.icon className="h-8 w-8" />
                </div>
                <div className="text-2xl font-bold text-gray-400 mb-2">{item.step}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Matchmaking Types Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Eşleştirme Türleri
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Farklı ihtiyaçlarınıza uygun eşleştirme seçenekleri
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'İş Ortaklığı',
                description: 'İş ortakları ve stratejik bağlantılar',
                icon: Users,
                color: 'blue'
              },
              {
                title: 'Mentorluk',
                description: 'Deneyimli mentorlar ve öğrenciler',
                icon: Star,
                color: 'green'
              },
              {
                title: 'Yatırım',
                description: 'Yatırımcılar ve girişimciler',
                icon: Target,
                color: 'purple'
              },
              {
                title: 'Uzmanlık',
                description: 'Sektör uzmanları ve danışmanlar',
                icon: Zap,
                color: 'orange'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="text-center p-6 bg-white rounded-2xl border border-gray-200 hover:border-teal-300 hover:shadow-lg transition-all duration-300 card-hover"
              >
                <div className={`w-16 h-16 ${getColorClasses(item.color)} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                  <item.icon className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Metrics Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Başarı Metrikleri
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Platformumuzun eşleştirme başarısını gösteren veriler
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                metric: '95%',
                title: 'Eşleştirme Doğruluğu',
                description: 'Yapay zeka algoritmasının doğru eşleştirme oranı',
                icon: Target,
                color: 'teal'
              },
              {
                metric: '10K+',
                title: 'Başarılı Eşleştirme',
                description: 'Platform üzerinden kurulan başarılı bağlantı sayısı',
                icon: Heart,
                color: 'blue'
              },
              {
                metric: '3x',
                title: 'Daha Hızlı',
                description: 'Geleneksel yöntemlere göre eşleştirme hızı',
                icon: Zap,
                color: 'green'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="text-center p-8 bg-white rounded-2xl border border-gray-200 hover:border-teal-300 hover:shadow-lg transition-all duration-300 card-hover"
              >
                <div className={`w-16 h-16 ${getColorClasses(item.color)} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                  <item.icon className="h-8 w-8" />
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-2">{item.metric}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-cyan-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Mükemmel Eşleştirmenizi Bugün Bulun
          </h2>
          <p className="text-xl text-teal-100 mb-8 max-w-2xl mx-auto">
            Yapay zeka destekli eşleştirme teknolojisi ile hedeflerinize uygun kişilerle tanışın
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="btn-primary bg-white text-teal-600 hover:bg-gray-100 inline-flex items-center justify-center px-8 py-4 text-lg"
            >
              Ücretsiz Deneme Başlat
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="/demo"
              className="btn-secondary bg-transparent text-white border-white hover:bg-white hover:text-teal-600 inline-flex items-center justify-center px-8 py-4 text-lg"
            >
              Demo Planla
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
} 