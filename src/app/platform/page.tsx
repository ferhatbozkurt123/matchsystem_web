import { 
  Monitor, 
  Users, 
  MessageSquare, 
  Calendar, 
  BarChart3, 
  Shield,
  Globe,
  Zap,
  Video,
  Mic,
  FileText,
  Settings
} from 'lucide-react';

export default function PlatformPage() {
  const platformFeatures = [
    {
      icon: Monitor,
      title: 'Sanal Etkinlikler',
      description: 'Gelişmiş yayın ve etkileşimli özelliklerimizle etkileyici sanal konferanslar, webinarlar ve toplantılar düzenleyin.',
      features: ['HD Video Yayını', 'Etkileşimli Anketler', 'Alt Grup Odaları', 'Ekran Paylaşımı']
    },
    {
      icon: Users,
      title: 'Akıllı Networking',
      description: 'Yapay zeka destekli eşleştirme, katılımcıları ilgili kişilerle bağlayarak networking fırsatlarını maksimize eder.',
      features: ['AI Eşleştirme', 'Kartvizit Değişimi', 'Toplantı Planlayıcısı', 'İlgi Grupları']
    },
    {
      icon: MessageSquare,
      title: 'Canlı İletişim',
      description: 'Kesintisiz etkileşim için sohbet, video görüşmeleri ve alt grup odaları dahil gerçek zamanlı iletişim araçları.',
      features: ['Canlı Sohbet', 'Video Görüşmeleri', 'Ses Mesajları', 'Dosya Paylaşımı']
    },
    {
      icon: Calendar,
      title: 'Etkinlik Yönetimi',
      description: 'Programlama, kayıt, bilet yönetimi ve tüm etkinlik yaşam döngünüzü yönetmek için kapsamlı araçlar.',
      features: ['Kayıt Sistemi', 'Bilet Yönetimi', 'Gündem Oluşturucu', 'Konuşmacı Yönetimi']
    },
    {
      icon: BarChart3,
      title: 'Analitik & İçgörüler',
      description: 'Katılımı ölçmek, ROI\'yi takip etmek ve gelecekteki etkinlikleri optimize etmek için detaylı analitik ve raporlama.',
      features: ['Katılım Metrikleri', 'ROI Takibi', 'Katılımcı Analitikleri', 'Özel Raporlar']
    },
    {
      icon: Shield,
      title: 'Kurumsal Güvenlik',
      description: 'GDPR uyumluluğu, SSO entegrasyonu ve gelişmiş gizlilik kontrolleri ile banka seviyesinde güvenlik.',
      features: ['GDPR Uyumluluğu', 'SSO Entegrasyonu', 'Veri Şifreleme', 'Gizlilik Kontrolleri']
    }
  ];

  const technicalSpecs = [
    { icon: Video, title: 'Video Kalitesi', value: '4K\'ya kadar' },
    { icon: Mic, title: 'Ses Kalitesi', value: 'HD Ses' },
    { icon: Users, title: 'Eş Zamanlı Kullanıcı', value: '100,000+' },
    { icon: Globe, title: 'Diller', value: '50+' },
    { icon: FileText, title: 'Dosya Formatları', value: 'Tüm Ana Formatlar' },
    { icon: Settings, title: 'Çalışma Süresi', value: '99.9%' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Kapsamlı Etkinlik Platformu
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Başarılı sanal, hibrit ve yüz yüze etkinlikler oluşturmak, yönetmek 
              ve düzenlemek için ihtiyacınız olan her şey tek bir güçlü platformda.
            </p>
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Platform Özellikleri
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              B2Match'i dünya çapında etkinlik organizatörlerinin önde gelen 
              tercihi yapan kapsamlı araçları ve özellikleri keşfedin.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {platformFeatures.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-6">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {feature.description}
                </p>
                <ul className="space-y-2">
                  {feature.features.map((item, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Teknik Özellikler
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Güvenilirlik, güvenlik ve ölçeklenebilir performans sağlamak için 
              kurumsal düzeyde teknoloji ile inşa edilmiştir.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {technicalSpecs.map((spec, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <spec.icon className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {spec.title}
                </h3>
                <p className="text-2xl font-bold text-blue-600">
                  {spec.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Platformu Deneyimlemeye Hazır mısınız?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Bugün ücretsiz deneme başlatın ve B2Match'in etkinliklerinizi nasıl 
            dönüştürebileceğini görün.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
              Ücretsiz Deneme Başlat
            </button>
            <button className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors">
              Demo Planla
            </button>
          </div>
        </div>
      </section>
    </div>
  );
} 