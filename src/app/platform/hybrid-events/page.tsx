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
  Play,
  Wifi,
  Smartphone
} from 'lucide-react';

export default function HybridEventsPage() {
  const features = [
    {
      icon: Monitor,
      title: 'Senkronize Deneyim',
      description: 'Yüz yüze ve sanal katılımcıları aynı anda bağlayan kusursuz entegrasyon.',
      color: 'blue'
    },
    {
      icon: Users,
      title: 'Karma Ağ Oluşturma',
      description: 'Fiziksel ve sanal katılımcılar arasında otomatik eşleştirme.',
      color: 'green'
    },
    {
      icon: MessageSquare,
      title: 'Çoklu İletişim',
      description: 'Sohbet, video görüşmeleri ve canlı yayın ile kesintisiz iletişim.',
      color: 'purple'
    },
    {
      icon: Video,
      title: 'Akıllı Yayın',
      description: 'Otomatik kamera geçişleri ve yüksek kaliteli video yayını.',
      color: 'orange'
    },
    {
      icon: Calendar,
      title: 'Esnek Programlama',
      description: 'Farklı zaman dilimleri için optimize edilmiş programlar.',
      color: 'red'
    },
    {
      icon: BarChart3,
      title: 'Birleşik Analitik',
      description: 'Tüm katılımcılar için tek platformda kapsamlı raporlama.',
      color: 'indigo'
    }
  ];

  const benefits = [
    'Maksimum katılım',
    'Maliyet optimizasyonu',
    'Esnek erişim',
    'Gelişmiş etkileşim',
    'Kapsamlı veri',
    'Gelecek odaklı'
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
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-green-600/10 to-blue-600/10"></div>
          <div className="absolute top-20 left-10 w-72 h-72 bg-green-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6">
              🔄 Hibrit Etkinlik Platformu
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              En İyi İki Dünyayı{' '}
              <span className="text-gradient">Birleştirin</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
              Yüz yüze etkinliklerin samimiyetini ve sanal etkinliklerin erişilebilirliğini 
              birleştiren hibrit çözümlerle etkinliğinizi bir üst seviyeye taşıyın.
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
              Hibrit Etkinlik Özellikleri
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Fiziksel ve dijital dünyayı kusursuz şekilde birleştiren teknoloji
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-8 bg-white rounded-2xl border border-gray-200 hover:border-green-300 hover:shadow-xl transition-all duration-300 card-hover"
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
                Hibrit Etkinliklerin Avantajları
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Geleneksel ve sanal etkinliklerin en iyi yanlarını birleştiren benzersiz fırsatlar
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
                <div className="aspect-video bg-gradient-to-br from-green-100 to-blue-100 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-r from-green-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Zap className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Hibrit Güç
                    </h3>
                    <p className="text-gray-600">
                      Fiziksel + Dijital deneyim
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
              Hibrit Etkinlik Nasıl Çalışır?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Teknoloji ile fiziksel ve sanal dünyayı birleştiren süreç
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Fiziksel Kurulum',
                description: 'Yüz yüze etkinlik alanında kamera, ses ve ağ ekipmanları kurulumu',
                icon: Wifi,
                color: 'green'
              },
              {
                step: '02',
                title: 'Dijital Entegrasyon',
                description: 'Sanal platform ile fiziksel etkinliğin senkronize edilmesi',
                icon: Smartphone,
                color: 'blue'
              },
              {
                step: '03',
                title: 'Birleşik Deneyim',
                description: 'Tüm katılımcıların aynı anda etkileşim kurabilmesi',
                icon: Users,
                color: 'purple'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="text-center p-8 bg-white rounded-2xl border border-gray-200 hover:border-green-300 hover:shadow-lg transition-all duration-300 card-hover"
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

      {/* Use Cases Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Hibrit Etkinlik Türleri
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Her sektör için özelleştirilmiş hibrit çözümler
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Konferanslar',
                description: 'Büyük ölçekli hibrit konferanslar',
                icon: Users,
                color: 'blue'
              },
              {
                title: 'Fuarlar',
                description: 'Karma ticaret fuarları',
                icon: Globe,
                color: 'green'
              },
              {
                title: 'Eğitimler',
                description: 'Hibrit eğitim programları',
                icon: Monitor,
                color: 'purple'
              },
              {
                title: 'Toplantılar',
                description: 'Karma kurumsal toplantılar',
                icon: MessageSquare,
                color: 'orange'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="text-center p-6 bg-white rounded-2xl border border-gray-200 hover:border-green-300 hover:shadow-lg transition-all duration-300 card-hover"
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
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Hibrit Etkinliğinizi Bugün Planlayın
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Fiziksel ve dijital dünyayı birleştirerek etkinliğinizi global ölçeğe taşıyın
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="btn-primary bg-white text-green-600 hover:bg-gray-100 inline-flex items-center justify-center px-8 py-4 text-lg"
            >
              Ücretsiz Deneme Başlat
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="/demo"
              className="btn-secondary bg-transparent text-white border-white hover:bg-white hover:text-green-600 inline-flex items-center justify-center px-8 py-4 text-lg"
            >
              Demo Planla
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
} 