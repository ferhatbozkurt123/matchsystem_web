'use client';

import Link from 'next/link';
import { 
  Users, 
  Calendar, 
  BarChart3, 
  DollarSign, 
  Shield,
  Zap,
  CheckCircle,
  ArrowRight,
  Play,
  Building,
  Target,
} from 'lucide-react';

export default function EventOrganizersPage() {
  const features = [
    {
      icon: Users,
      title: 'Katılımcı Yönetimi',
      description: 'Kayıt, check-in, badge yazdırma ve katılımcı takibi için kapsamlı araçlar.',
      color: 'blue'
    },
    {
      icon: Calendar,
      title: 'Etkinlik Programlama',
      description: 'Oturum planlama, konuşmacı yönetimi ve program optimizasyonu.',
      color: 'green'
    },
    {
      icon: BarChart3,
      title: 'Detaylı Analitik',
      description: 'Katılım oranları, etkileşim metrikleri ve ROI raporları.',
      color: 'purple'
    },
    {
      icon: DollarSign,
      title: 'Gelir Optimizasyonu',
      description: 'Bilet satışı, sponsorluk yönetimi ve gelir artırma stratejileri.',
      color: 'orange'
    },
    {
      icon: Shield,
      title: 'Güvenlik & Uyumluluk',
      description: 'Sağlık protokolleri, güvenlik kontrolleri ve yasal uyumluluk.',
      color: 'red'
    },
    {
      icon: Zap,
      title: 'Otomasyon',
      description: 'Tekrarlayan görevleri otomatikleştirerek zaman tasarrufu sağlayın.',
      color: 'indigo'
    }
  ];

  const benefits = [
    'Zaman tasarrufu',
    'Maliyet azaltma',
    'Gelir artışı',
    'Katılımcı memnuniyeti',
    'Ölçeklenebilirlik',
    'Veri odaklı kararlar'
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
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-600/10 to-purple-600/10"></div>
          <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium mb-6">
              🎪 Etkinlik Organizatörleri İçin
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Etkinliklerinizi{' '}
              <span className="text-gradient">Bir Üst Seviyeye</span>{' '}
              Taşıyın
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
              Etkinlik organizatörleri için özel olarak tasarlanmış kapsamlı platform. 
              Etkinliklerinizi daha verimli, karlı ve etkileyici hale getirin. 
              Zaman tasarrufu sağlayın, maliyetleri azaltın ve gelirlerinizi artırın.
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
              Etkinlik Organizatörleri İçin Özellikler
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Etkinliklerinizi başarıya ulaştıracak güçlü araçlar ve özellikler
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-8 bg-white rounded-2xl border border-gray-200 hover:border-indigo-300 hover:shadow-xl transition-all duration-300 card-hover"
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
                Etkinlik Organizatörlerinin Avantajları
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Platformumuzun etkinlik organizatörlerine sunduğu benzersiz fırsatlar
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
                <div className="aspect-video bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Building className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Profesyonel Platform
                    </h3>
                    <p className="text-gray-600">
                      Etkinlik organizatörleri için özel
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Event Types Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Desteklenen Etkinlik Türleri
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Her türlü etkinlik için özelleştirilmiş çözümler
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Konferanslar',
                description: 'Büyük ölçekli konferanslar ve sempozyumlar',
                icon: Users,
                color: 'blue'
              },
              {
                title: 'Fuarlar',
                description: 'Ticaret fuarları ve sergiler',
                icon: Building,
                color: 'green'
              },
              {
                title: 'Workshoplar',
                description: 'Eğitici workshoplar ve atölyeler',
                icon: Calendar,
                color: 'purple'
              },
              {
                title: 'Networking',
                description: 'Profesyonel ağ oluşturma etkinlikleri',
                icon: Target,
                color: 'orange'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="text-center p-6 bg-white rounded-2xl border border-gray-200 hover:border-indigo-300 hover:shadow-lg transition-all duration-300 card-hover"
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
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Başarı Hikayeleri
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Platformumuzu kullanarak etkinliklerini büyüten organizatörler
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'TechCon Türkiye',
                story: 'Platform sayesinde katılımcı sayımızı %300 artırdık ve maliyetlerimizi %40 azalttık.',
                metric: '+300%',
                metricLabel: 'Katılımcı Artışı'
              },
              {
                name: 'Startup Hub',
                story: 'Etkinlik yönetimi süreçlerimizi %60 daha verimli hale getirdik.',
                metric: '+60%',
                metricLabel: 'Verimlilik Artışı'
              },
              {
                name: 'Global Industries',
                story: 'ROI\'mizi %150 artırdık ve katılımcı memnuniyetimizi %95\'e çıkardık.',
                metric: '+150%',
                metricLabel: 'ROI Artışı'
              }
            ].map((story, index) => (
              <div
                key={index}
                className="p-6 bg-white rounded-2xl border border-gray-200 hover:border-indigo-300 hover:shadow-lg transition-all duration-300 card-hover"
              >
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold text-indigo-600 mb-1">{story.metric}</div>
                  <div className="text-sm text-gray-600">{story.metricLabel}</div>
                </div>
                <h3 className="font-semibold text-gray-900 mb-3">{story.name}</h3>
                <p className="text-gray-700 italic">&quot;{story.story}&quot;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Etkinlik Organizatörleri İçin Fiyatlandırma
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              İhtiyaçlarınıza uygun esnek fiyatlandırma seçenekleri
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Başlangıç',
                price: '₺999',
                period: '/ay',
                description: 'Küçük etkinlikler için ideal',
                features: ['100 katılımcıya kadar', 'Temel özellikler', 'E-posta desteği', 'Temel analitik']
              },
              {
                name: 'Profesyonel',
                price: '₺2,499',
                period: '/ay',
                description: 'Orta ölçekli etkinlikler için',
                features: ['500 katılımcıya kadar', 'Gelişmiş özellikler', 'Öncelikli destek', 'Detaylı analitik', 'Özel entegrasyonlar']
              },
              {
                name: 'Kurumsal',
                price: 'Özel',
                period: '',
                description: 'Büyük ölçekli etkinlikler için',
                features: ['Sınırsız katılımcı', 'Tüm özellikler', '7/24 destek', 'Özel çözümler', 'Dedicated hesap yöneticisi']
              }
            ].map((plan, index) => (
              <div
                key={index}
                className={`p-8 rounded-2xl border transition-all duration-300 card-hover ${
                  index === 1 
                    ? 'border-indigo-300 bg-indigo-50 shadow-lg' 
                    : 'border-gray-200 bg-white hover:border-indigo-300'
                }`}
              >
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="text-3xl font-bold text-gray-900 mb-1">
                    {plan.price}
                    <span className="text-lg text-gray-600">{plan.period}</span>
                  </div>
                  <p className="text-gray-600">{plan.description}</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/signup"
                  className={`w-full py-3 px-6 rounded-lg font-medium text-center transition-colors ${
                    index === 1
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Başlayın
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Etkinliklerinizi Bugün Dönüştürün
          </h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Etkinlik organizatörleri için özel olarak tasarlanmış platform ile başarıya ulaşın
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="btn-primary bg-white text-indigo-600 hover:bg-gray-100 inline-flex items-center justify-center px-8 py-4 text-lg"
            >
              Ücretsiz Deneme Başlat
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="/demo"
              className="btn-secondary bg-transparent text-white border-white hover:bg-white hover:text-indigo-600 inline-flex items-center justify-center px-8 py-4 text-lg"
            >
              Demo Planla
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
} 