import { 
  Building, 
  GraduationCap, 
  Users, 
  Globe,
  Briefcase,
  Award
} from 'lucide-react';

export default function SolutionsPage() {
  const solutions = [
    {
      icon: Building,
      title: 'Etkinlik Organizatörleri',
      description: 'Profesyonel etkinlik yönetim şirketleri ve konferans organizatörleri.',
      features: ['Büyük ölçekli konferanslar', 'Ticaret fuarları', 'Sergiler', 'Networking etkinlikleri'],
      color: 'blue'
    },
    {
      icon: Briefcase,
      title: 'Şirketler',
      description: 'İç ve dış etkinlikler düzenleyen kurumsal şirketler.',
      features: ['Satış toplantıları', 'Ürün lansmanları', 'Eğitim seansları', 'Ortak etkinlikleri'],
      color: 'green'
    },
    {
      icon: GraduationCap,
      title: 'Üniversiteler',
      description: 'Eğitim kurumları ve akademik konferanslar.',
      features: ['Akademik konferanslar', 'Öğrenci etkinlikleri', 'Araştırma sempozyumları', 'Mezun buluşmaları'],
      color: 'purple'
    },
    {
      icon: Globe,
      title: 'Devlet Kurumları',
      description: 'Kamu sektörü organizasyonları ve devlet kurumları.',
      features: ['Halk forumları', 'Politika tartışmaları', 'Uluslararası zirveler', 'Topluluk etkinlikleri'],
      color: 'orange'
    },
    {
      icon: Users,
      title: 'Dernekler',
      description: 'Profesyonel dernekler ve sektör grupları.',
      features: ['Yıllık toplantılar', 'Sektör konferansları', 'Üye etkinlikleri', 'Atölye çalışmaları'],
      color: 'red'
    },
    {
      icon: Award,
      title: 'Sivil Toplum',
      description: 'Hayır kurumları ve topluluk grupları.',
      features: ['Bağış toplama etkinlikleri', 'Farkındalık kampanyaları', 'Gönüllü toplantıları', 'Topluluk çalışmaları'],
      color: 'indigo'
    }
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
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Her Sektör İçin Çözümler
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Organizasyonunuzun ve sektörünüzün benzersiz ihtiyaçlarını karşılamak için 
              tasarlanmış özel çözümler. Küçük ekiplerden kurumsal şirketlere kadar.
            </p>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Sektör Çözümleri
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              B2BMatch&apos;in özel sektör gereksinimlerinize ve iş hedeflerinize 
              nasıl uyum sağladığını keşfedin.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow"
              >
                <div className={`w-16 h-16 ${getColorClasses(solution.color)} rounded-lg flex items-center justify-center mb-6`}>
                  <solution.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {solution.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {solution.description}
                </p>
                <ul className="space-y-2">
                  {solution.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Başarı Hikayeleri
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Farklı sektörlerdeki organizasyonların B2Match ile hedeflerine 
              nasıl ulaştığını görün
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-xl p-8">
              <div className="text-3xl font-bold text-blue-600 mb-2">3x</div>
              <div className="text-lg font-semibold text-gray-900 mb-2">Daha Fazla Katılımcı</div>
              <p className="text-gray-600">
                TechCon International, hibrit platformumuzu kullanarak sanal konferans 
                katılımını %300 artırdı.
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-8">
              <div className="text-3xl font-bold text-blue-600 mb-2">50%</div>
              <div className="text-lg font-semibold text-gray-900 mb-2">Maliyet Azalması</div>
              <p className="text-gray-600">
                Global Industries, katılımcı memnuniyetini artırırken etkinlik 
                maliyetlerini yarıya indirdi.
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-8">
              <div className="text-3xl font-bold text-blue-600 mb-2">98%</div>
              <div className="text-lg font-semibold text-gray-900 mb-2">Memnuniyet Oranı</div>
              <p className="text-gray-600">
                Üniversite etkinlikleri, öğrenci ve öğretim üyeleri arasında 
                %98 memnuniyet oranı elde etti.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Çözümünüzü Bulmaya Hazır mısınız?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Ekibimiz organizasyonunuz için mükemmel B2Match çözümünü keşfetmenize yardımcı olsun.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
              Danışmanlık Planla
            </button>
            <button className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors">
              Vaka Çalışmalarını Görüntüle
            </button>
          </div>
        </div>
      </section>
    </div>
  );
} 