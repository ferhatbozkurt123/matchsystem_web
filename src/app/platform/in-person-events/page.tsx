'use client';

import Link from 'next/link';
import { 
  Users, 
  Calendar, 
  MapPin, 
  Ticket, 
  BarChart3, 
  Shield,
  CheckCircle,
  ArrowRight,
  Play,
  Building,
  Wifi,
  Smartphone
} from 'lucide-react';

export default function InPersonEventsPage() {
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
      icon: MapPin,
      title: 'Mekan Yönetimi',
      description: 'Salon düzeni, oturma planları ve mekan optimizasyonu.',
      color: 'purple'
    },
    {
      icon: Ticket,
      title: 'Bilet Satışı',
      description: 'Çoklu bilet türleri, ödeme entegrasyonu ve satış takibi.',
      color: 'orange'
    },
    {
      icon: BarChart3,
      title: 'Gerçek Zamanlı Analitik',
      description: 'Katılım oranları, etkileşim metrikleri ve performans raporları.',
      color: 'red'
    },
    {
      icon: Shield,
      title: 'Güvenlik & Uyumluluk',
      description: 'Sağlık protokolleri, güvenlik kontrolleri ve yasal uyumluluk.',
      color: 'indigo'
    }
  ];

  const benefits = [
    'Kişisel etkileşim',
    'Yüksek etkileşim oranı',
    'Ağ oluşturma fırsatları',
    'Marka deneyimi',
    'Anında geri bildirim',
    'Güvenilir bağlantılar'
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
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-orange-600/10 to-red-600/10"></div>
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-red-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-orange-100 text-orange-800 rounded-full text-sm font-medium mb-6">
              🏢 Yüz Yüze Etkinlik Platformu
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Gerçek Bağlantılar{' '}
              <span className="text-gradient">Oluşturun</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
              Yüz yüze etkinliklerin gücünü dijital teknoloji ile birleştirerek 
              unutulmaz deneyimler yaratın. Kişisel etkileşimin önemini koruyarak 
              modern araçlarla etkinliğinizi optimize edin.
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
              Yüz Yüze Etkinlik Özellikleri
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Geleneksel etkinliklerin gücünü dijital araçlarla güçlendiren kapsamlı çözümler
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-8 bg-white rounded-2xl border border-gray-200 hover:border-orange-300 hover:shadow-xl transition-all duration-300 card-hover"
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
                Yüz Yüze Etkinliklerin Avantajları
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Dijital çağda bile yüz yüze etkinliklerin vazgeçilmez değeri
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
                <div className="aspect-video bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-r from-orange-600 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Building className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Gerçek Bağlantılar
                    </h3>
                    <p className="text-gray-600">
                      Kişisel etkileşimin gücü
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
              Yüz Yüze Etkinlik Türleri
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Her türlü yüz yüze etkinlik için özelleştirilmiş çözümler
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
                icon: Users,
                color: 'orange'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="text-center p-6 bg-white rounded-2xl border border-gray-200 hover:border-orange-300 hover:shadow-lg transition-all duration-300 card-hover"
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

      {/* Technology Integration Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Dijital Entegrasyon
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Yüz yüze etkinliklerinizi dijital araçlarla güçlendirin
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Mobil Uygulama',
                description: 'Katılımcılar için özel mobil uygulama ile etkileşimi artırın',
                icon: Smartphone,
                color: 'blue'
              },
              {
                title: 'Wi-Fi Yönetimi',
                description: 'Etkinlik alanında güvenli ve hızlı internet erişimi',
                icon: Wifi,
                color: 'green'
              },
              {
                title: 'QR Kod Sistemi',
                description: 'Hızlı check-in ve bilgi paylaşımı için QR kod teknolojisi',
                icon: Ticket,
                color: 'purple'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="text-center p-8 bg-white rounded-2xl border border-gray-200 hover:border-orange-300 hover:shadow-lg transition-all duration-300 card-hover"
              >
                <div className={`w-16 h-16 ${getColorClasses(item.color)} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                  <item.icon className="h-8 w-8" />
                </div>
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

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Yüz Yüze Etkinliğinizi Bugün Planlayın
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Kişisel etkileşimin gücünü dijital teknoloji ile birleştirerek unutulmaz deneyimler yaratın
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="btn-primary bg-white text-orange-600 hover:bg-gray-100 inline-flex items-center justify-center px-8 py-4 text-lg"
            >
              Ücretsiz Deneme Başlat
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="/demo"
              className="btn-secondary bg-transparent text-white border-white hover:bg-white hover:text-orange-600 inline-flex items-center justify-center px-8 py-4 text-lg"
            >
              Demo Planla
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
} 