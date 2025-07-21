import { 
  Users, 
  Globe, 
  Award, 
  Heart,
  Target,
  Eye,
  Zap
} from 'lucide-react';

export default function AboutPage() {
  const stats = [
    { icon: Users, value: '10M+', label: 'Dünya Çapında Kullanıcı' },
    { icon: Globe, value: '150+', label: 'Ülke' },
    { icon: Award, value: '50K+', label: 'Düzenlenen Etkinlik' },
    { icon: Heart, value: '98%', label: 'Müşteri Memnuniyeti' }
  ];

  const values = [
    {
      icon: Target,
      title: 'İnovasyon',
      description: 'Etkinlik teknolojisinde mümkün olanın sınırlarını sürekli zorluyoruz.'
    },
    {
      icon: Heart,
      title: 'Müşteri Başarısı',
      description: 'Sizin başarınız bizim başarımızdır. Hedeflerinize ulaşmanıza yardımcı olmaya kararlıyız.'
    },
    {
      icon: Globe,
      title: 'Küresel Erişim',
      description: 'İnsanları sınırlar ve kültürler arasında bağlamaya inanıyoruz.'
    },
    {
      icon: Zap,
      title: 'Mükemmellik',
      description: 'Üründen hizmete kadar yaptığımız her şeyde mükemmellik için çaba gösteriyoruz.'
    }
  ];

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Kurucu',
      bio: 'Sektörde 15+ yıl deneyime sahip eski etkinlik organizatörü.',
      image: '/api/placeholder/200/200'
    },
    {
      name: 'Michael Chen',
      role: 'CTO',
      bio: 'Ölçeklenebilir platformlar ve yapay zeka konusunda uzman teknoloji lideri.',
      image: '/api/placeholder/200/200'
    },
    {
      name: 'Emma Rodriguez',
      role: 'Ürün Müdürü',
      bio: 'Kullanıcı deneyimi ve pazar ihtiyaçlarına odaklanan ürün stratejisti.',
      image: '/api/placeholder/200/200'
    },
    {
      name: 'David Thompson',
      role: 'Satış Müdürü',
      bio: 'Etkinlik sektörünü derinden anlayan satış lideri.',
      image: '/api/placeholder/200/200'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              B2Match Hakkında
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              İnsanların bağlantı kurma, networking yapma ve işlerini büyütme 
              şeklini yenilikçi etkinlik teknolojisi ile devrim yaratma misyonundayız.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Misyonumuz
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                B2Match&apos;te, anlamlı bağlantıların iş büyümesini tetiklediğine inanıyoruz. 
                Misyonumuz, önemli etkinlikleri oluşturmak, yönetmek ve katılmak için 
                en gelişmiş ve kullanıcı dostu platformu sağlamaktır.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Sanal konferans, hibrit sergi veya yüz yüze networking etkinliği olsun, 
                organizasyonların hedeflerine ulaşmasına yardımcı olan olağanüstü 
                deneyimler sunmaya kararlıyız.
              </p>
              <p className="text-lg text-gray-600">
                2015&apos;te kurulan şirketimiz, küçük bir startup&apos;tan etkinlik teknolojisinde 
                küresel bir lidere dönüştü ve 150&apos;den fazla ülkede müşterilere hizmet veriyor.
              </p>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Eye className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Vizyonumuz
                  </h3>
                  <p className="text-gray-600">
                    Anlamlı iş bağlantıları için dünyanın önde gelen platformu olmak
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Etkimiz
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Büyüme ve başarı hikayemizi anlatan rakamlar
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Değerlerimiz
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Yaptığımız her şeyi yönlendiren ilkeler
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Liderlik Ekibimizle Tanışın
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              B2Match&apos;in başarısının arkasındaki tutkulu ekip
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-6"></div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-blue-600 font-medium mb-4">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm">
                  {member.bio}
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
            Yolculuğumuza Katılın
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Etkinliklerin geleceğini deneyimlemeye hazır mısınız? Bugün ücretsiz deneme başlatın 
            ve B2Match&apos;in işinizi nasıl dönüştürebileceğini görün.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
              Ücretsiz Deneme Başlat
            </button>
            <button className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors">
              Bizimle İletişime Geçin
            </button>
          </div>
        </div>
      </section>
    </div>
  );
} 