import { 
  Monitor, 
  Users, 
  MessageSquare, 
  Calendar, 
  BarChart3, 
  Shield,
  Globe,
  Zap
} from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Monitor,
      title: 'Sanal Etkinlikler',
      description: 'Gelişmiş yayın ve etkileşimli özelliklerimizle etkileyici sanal konferanslar, webinarlar ve toplantılar düzenleyin.',
      color: 'blue'
    },
    {
      icon: Users,
      title: 'Akıllı Ağ Oluşturma',
      description: 'Yapay zeka destekli eşleştirme, katılımcıları ilgili kişilerle bağlayarak ağ oluşturma fırsatlarını maksimize eder.',
      color: 'green'
    },
    {
      icon: MessageSquare,
      title: 'Canlı Sohbet & Video',
      description: 'Kesintisiz etkileşim için sohbet, video görüşmeleri ve grup odaları dahil gerçek zamanlı iletişim araçları.',
      color: 'purple'
    },
    {
      icon: Calendar,
      title: 'Etkinlik Yönetimi',
      description: 'Programlama, kayıt, bilet satışı ve tüm etkinlik yaşam döngünüzü yönetmek için kapsamlı araçlar.',
      color: 'orange'
    },
    {
      icon: BarChart3,
      title: 'Analitik & İçgörüler',
      description: 'Katılımı ölçmek, ROI\'yi takip etmek ve gelecekteki etkinlikleri optimize etmek için detaylı analitik ve raporlama.',
      color: 'red'
    },
    {
      icon: Shield,
      title: 'Kurumsal Güvenlik',
      description: 'GDPR uyumluluğu, SSO entegrasyonu ve gelişmiş gizlilik kontrolleri ile banka seviyesinde güvenlik.',
      color: 'indigo'
    },
    {
      icon: Globe,
      title: 'Çok Dilli Destek',
      description: '50+ dil desteği ve uluslararası kitleler için yerelleştirilmiş içerikle global erişim.',
      color: 'teal'
    },
    {
      icon: Zap,
      title: 'Hibrit Etkinlikler',
      description: 'Senkronize içerik ve ağ oluşturma ile sanal ve yüz yüze deneyimleri kusursuz şekilde birleştirin.',
      color: 'yellow'
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap: { [key: string]: string } = {
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      purple: 'bg-purple-100 text-purple-600',
      orange: 'bg-orange-100 text-orange-600',
      red: 'bg-red-100 text-red-600',
      indigo: 'bg-indigo-100 text-indigo-600',
      teal: 'bg-teal-100 text-teal-600',
      yellow: 'bg-yellow-100 text-yellow-600'
    };
    return colorMap[color] || 'bg-gray-100 text-gray-600';
  };

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-6">
            ✨ Platform Özellikleri
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Başarılı Etkinlikler İçin{' '}
            <span className="text-gradient">İhtiyacınız Olan Her Şey</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Sanal konferanslardan hibrit sergilere kadar, kapsamlı platformumuz 
            etkileyici ve başarılı etkinlikler oluşturmak için ihtiyacınız olan tüm araçları sağlar.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 bg-white rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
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

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold mb-6">
                Etkinliklerinizi Dönüştürmeye Hazır mısınız?
              </h3>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Katılımcıları için olağanüstü deneyimler sunmak üzere B2BMatch&apos;e güvenen 
                binlerce etkinlik organizatörüne katılın.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="btn-primary bg-white text-blue-600 hover:bg-gray-100">
                  Ücretsiz Deneme Başlat
                </button>
                <button className="btn-secondary bg-transparent text-white border-white hover:bg-white hover:text-blue-600">
                  Demo Planla
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features; 