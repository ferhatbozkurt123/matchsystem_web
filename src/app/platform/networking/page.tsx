'use client';

import Link from 'next/link';
import { 
  Users, 
  MessageSquare, 
  Video, 
  Calendar, 
  BarChart3, 
  Globe,
  CheckCircle,
  ArrowRight,
  Play,
  Heart,
  Target,
  Zap
} from 'lucide-react';

export default function NetworkingPage() {
  const features = [
    {
      icon: Users,
      title: 'Akıllı Eşleştirme',
      description: 'Yapay zeka destekli algoritma ile ilgi alanlarına göre otomatik eşleştirme.',
      color: 'blue'
    },
    {
      icon: MessageSquare,
      title: 'Canlı Sohbet',
      description: 'Gerçek zamanlı mesajlaşma, sesli ve görüntülü görüşme seçenekleri.',
      color: 'green'
    },
    {
      icon: Video,
      title: 'Video Görüşmeleri',
      description: '1-on-1 ve grup video görüşmeleri ile derinlemesine iletişim.',
      color: 'purple'
    },
    {
      icon: Calendar,
      title: 'Toplantı Planlama',
      description: 'Otomatik takvim entegrasyonu ve toplantı zamanlama araçları.',
      color: 'orange'
    },
    {
      icon: BarChart3,
      title: 'Bağlantı Analitikleri',
      description: 'Ağ oluşturma etkinliğinizi ölçen detaylı raporlar ve metrikler.',
      color: 'red'
    },
    {
      icon: Globe,
      title: 'Global Ağ',
      description: 'Dünya çapında profesyonellerle bağlantı kurma fırsatı.',
      color: 'indigo'
    }
  ];

  const benefits = [
    'Kaliteli bağlantılar',
    'Zaman tasarrufu',
    'Hedefli eşleştirme',
    'Kolay iletişim',
    'Takip sistemi',
    'ROI ölçümü'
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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-600/10 to-pink-600/10"></div>
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium mb-6">
              🤝 Ağ Oluşturma Platformu
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Güçlü{' '}
              <span className="text-gradient">Bağlantılar</span>{' '}
              Kurun
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
              Yapay zeka destekli ağ oluşturma platformu ile doğru kişilerle 
              tanışın. İlgi alanlarınıza ve hedeflerinize uygun profesyonellerle 
              bağlantı kurarak kariyerinizi hızlandırın.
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
              Ağ Oluşturma Özellikleri
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Profesyonel bağlantılar kurmanızı sağlayan güçlü araçlar
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-8 bg-white rounded-2xl border border-gray-200 hover:border-purple-300 hover:shadow-xl transition-all duration-300 card-hover"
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
                Ağ Oluşturmanın Avantajları
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Doğru bağlantılar kurmanın kariyerinize ve işinize katkıları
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
                <div className="aspect-video bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Heart className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Güçlü Bağlantılar
                    </h3>
                    <p className="text-gray-600">
                      Anlamlı profesyonel ilişkiler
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
              Ağ Oluşturma Nasıl Çalışır?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Yapay zeka ile güçlendirilmiş eşleştirme süreci
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Profil Oluşturma',
                description: 'İlgi alanlarınızı, hedeflerinizi ve uzmanlık alanlarınızı belirtin',
                icon: Users,
                color: 'purple'
              },
              {
                step: '02',
                title: 'Akıllı Eşleştirme',
                description: 'AI algoritması sizin için en uygun bağlantıları önerir',
                icon: Target,
                color: 'blue'
              },
              {
                step: '03',
                title: 'Bağlantı Kurma',
                description: 'Önerilen kişilerle iletişime geçin ve toplantı planlayın',
                icon: MessageSquare,
                color: 'green'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="text-center p-8 bg-white rounded-2xl border border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all duration-300 card-hover"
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

      {/* Networking Types Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ağ Oluşturma Türleri
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Farklı ihtiyaçlarınıza uygun ağ oluşturma seçenekleri
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'İş Ağı',
                description: 'Profesyonel iş bağlantıları ve ortaklıklar',
                icon: Users,
                color: 'blue'
              },
              {
                title: 'Mentorluk',
                description: 'Deneyimli profesyonellerden rehberlik',
                icon: Heart,
                color: 'green'
              },
              {
                title: 'Yatırım',
                description: 'Yatırımcılar ve startup\'lar arası bağlantılar',
                icon: Target,
                color: 'purple'
              },
              {
                title: 'Uzmanlık',
                description: 'Sektör uzmanları ile bilgi paylaşımı',
                icon: Zap,
                color: 'orange'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="text-center p-6 bg-white rounded-2xl border border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all duration-300 card-hover"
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

      {/* Success Stories Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Başarı Hikayeleri
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Platformumuz sayesinde güçlü bağlantılar kuran kullanıcılarımız
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Ahmet Yılmaz',
                role: 'Startup Kurucusu',
                story: 'Platform sayesinde yatırımcı buldum ve şirketimi büyüttüm.',
                avatar: 'AY'
              },
              {
                name: 'Elif Demir',
                role: 'Pazarlama Uzmanı',
                story: 'Sektördeki uzmanlarla tanışarak kariyerimde büyük sıçrama yaptım.',
                avatar: 'ED'
              },
              {
                name: 'Mehmet Kaya',
                role: 'Teknoloji Danışmanı',
                story: 'Mentorluk programı ile genç girişimcilere rehberlik ediyorum.',
                avatar: 'MK'
              }
            ].map((story, index) => (
              <div
                key={index}
                className="p-6 bg-white rounded-2xl border border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all duration-300 card-hover"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    {story.avatar}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{story.name}</h3>
                    <p className="text-gray-600 text-sm">{story.role}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">&quot;{story.story}&quot;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ağınızı Bugün Genişletin
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Doğru bağlantıları kurarak kariyerinizi ve işinizi bir üst seviyeye taşıyın
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="btn-primary bg-white text-purple-600 hover:bg-gray-100 inline-flex items-center justify-center px-8 py-4 text-lg"
            >
              Ücretsiz Deneme Başlat
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="/demo"
              className="btn-secondary bg-transparent text-white border-white hover:bg-white hover:text-purple-600 inline-flex items-center justify-center px-8 py-4 text-lg"
            >
              Demo Planla
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
} 