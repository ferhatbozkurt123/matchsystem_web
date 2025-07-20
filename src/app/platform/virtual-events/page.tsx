'use client';

import Link from 'next/link';
import { 
  Monitor, 
  Users, 
  MessageSquare, 
  Video, 
  Calendar, 
  BarChart3, 
  Globe,
  Zap,
  CheckCircle,
  ArrowRight,
  Play
} from 'lucide-react';

export default function VirtualEventsPage() {
  const features = [
    {
      icon: Monitor,
      title: 'Gelişmiş Yayın Teknolojisi',
      description: '4K kalitesinde video yayını, düşük gecikme süresi ve kesintisiz deneyim.',
      color: 'blue'
    },
    {
      icon: Users,
      title: 'Sanal Ağ Oluşturma',
      description: 'Yapay zeka destekli eşleştirme ile katılımcıları otomatik olarak bağlayın.',
      color: 'green'
    },
    {
      icon: MessageSquare,
      title: 'Canlı Etkileşim',
      description: 'Sohbet, anketler, Q&A oturumları ve grup tartışmaları.',
      color: 'purple'
    },
    {
      icon: Video,
      title: 'Video Görüşmeleri',
      description: '1-on-1 ve grup video görüşmeleri ile gerçek zamanlı iletişim.',
      color: 'orange'
    },
    {
      icon: Calendar,
      title: 'Akıllı Programlama',
      description: 'Otomatik zamanlama, hatırlatmalar ve kişiselleştirilmiş programlar.',
      color: 'red'
    },
    {
      icon: BarChart3,
      title: 'Detaylı Analitik',
      description: 'Katılım oranları, etkileşim metrikleri ve ROI raporları.',
      color: 'indigo'
    }
  ];

  const benefits = [
    'Dünya çapında erişim',
    'Maliyet tasarrufu',
    'Çevre dostu',
    'Esnek programlama',
    'Sınırsız katılımcı',
    'Anında geri bildirim'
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-600/10 to-purple-600/10"></div>
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-6">
              🌐 Sanal Etkinlik Platformu
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Sanal Etkinliklerin{' '}
              <span className="text-gradient">Geleceği</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
              Dünya çapındaki katılımcıları bir araya getiren, etkileyici ve etkileşimli 
              sanal etkinlikler düzenleyin. Gelişmiş teknoloji ile sınırları ortadan kaldırın.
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
              Sanal Etkinlik Özellikleri
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Etkinliğinizi başarıya ulaştıracak güçlü araçlar ve özellikler
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-8 bg-white rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 card-hover"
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
                Sanal Etkinliklerin Avantajları
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Geleneksel etkinliklere göre sanal etkinliklerin sunduğu benzersiz fırsatlar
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
                <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Globe className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Global Erişim
                    </h3>
                    <p className="text-gray-600">
                      Dünyanın her yerinden katılımcı
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Sanal Etkinlik Türleri
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Her türlü etkinlik için mükemmel sanal çözümler
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Konferanslar',
                description: 'Büyük ölçekli sanal konferanslar',
                icon: Users,
                color: 'blue'
              },
              {
                title: 'Webinarlar',
                description: 'Eğitici ve bilgilendirici webinarlar',
                icon: Monitor,
                color: 'green'
              },
              {
                title: 'Fuarlar',
                description: 'Sanal ticaret fuarları',
                icon: Globe,
                color: 'purple'
              },
              {
                title: 'Networking',
                description: 'Profesyonel ağ oluşturma etkinlikleri',
                icon: MessageSquare,
                color: 'orange'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="text-center p-6 bg-white rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 card-hover"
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

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Sanal Etkinliğinizi Bugün Başlatın
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Dünya çapında katılımcılara ulaşın ve etkinliğinizi dijital dünyaya taşıyın
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="btn-primary bg-white text-blue-600 hover:bg-gray-100 inline-flex items-center justify-center px-8 py-4 text-lg"
            >
              Ücretsiz Deneme Başlat
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="/demo"
              className="btn-secondary bg-transparent text-white border-white hover:bg-white hover:text-blue-600 inline-flex items-center justify-center px-8 py-4 text-lg"
            >
              Demo Planla
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
} 