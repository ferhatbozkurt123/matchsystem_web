import { 
  FileText, 
  BookOpen, 
  Video, 
  MessageSquare,
  Download,
  ExternalLink
} from 'lucide-react';

export default function ResourcesPage() {
  const resources = [
    {
      icon: FileText,
      title: 'Blog',
      description: 'Etkinlik organizatörleri için en son içgörüler, ipuçları ve sektör trendleri.',
      link: '/blog',
      color: 'blue'
    },
    {
      icon: BookOpen,
      title: 'Dokümantasyon',
      description: 'B2Match\'ten en iyi şekilde yararlanmanıza yardımcı olacak kapsamlı rehberler ve öğreticiler.',
      link: '/docs',
      color: 'green'
    },
    {
      icon: Video,
      title: 'Webinarlar',
      description: 'En iyi uygulamalar ve platform özelliklerini kapsayan canlı ve kayıtlı webinarlar.',
      link: '/webinars',
      color: 'purple'
    },
    {
      icon: MessageSquare,
      title: 'Destek Merkezi',
      description: 'Sorularınız ve teknik sorunlarınız için yardım alın.',
      link: '/support',
      color: 'orange'
    },
    {
      icon: Download,
      title: 'Vaka Çalışmaları',
      description: 'Organizasyonların B2Match ile nasıl başarılı olduğuna dair gerçek dünya örnekleri.',
      link: '/case-studies',
      color: 'red'
    },
    {
      icon: ExternalLink,
      title: 'API Dokümantasyonu',
      description: 'Geliştiriciler ve entegratörler için teknik dokümantasyon.',
      link: '/api-docs',
      color: 'indigo'
    }
  ];

  const recentPosts = [
    {
      title: 'Başarılı Sanal Konferanslar Düzenlemenin 10 İpucu',
      excerpt: 'Katılımcıları bağlı ve motive tutan etkileyici sanal etkinlikler oluşturmanın en iyi uygulamalarını öğrenin.',
      date: '2024-01-15',
      category: 'En İyi Uygulamalar'
    },
    {
      title: 'Hibrit Etkinliklerin Geleceği: 2024\'te Neler Bekleniyor',
      excerpt: 'Hibrit etkinlik deneyimlerinin geleceğini şekillendiren en son trendleri ve teknolojileri keşfedin.',
      date: '2024-01-10',
      category: 'Sektör Trendleri'
    },
    {
      title: 'Sanal Etkinliklerde Networking Fırsatlarını Maksimize Etme',
      excerpt: 'Katılımcıların dijital ortamlarda anlamlı bağlantılar kurmasına yardımcı olan stratejiler.',
      date: '2024-01-05',
      category: 'Networking'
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
              Kaynaklar & Destek
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              B2Match ile başarılı olmak için ihtiyacınız olan her şey. Başlangıç rehberlerinden 
              gelişmiş ipuçları ve en iyi uygulamalara kadar.
            </p>
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Faydalı Kaynaklar
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              B2Match\'ten en iyi şekilde yararlanmanıza yardımcı olacak kapsamlı kaynak 
              kütüphanemize erişin
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources.map((resource, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow"
              >
                <div className={`w-16 h-16 ${getColorClasses(resource.color)} rounded-lg flex items-center justify-center mb-6`}>
                  <resource.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {resource.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {resource.description}
                </p>
                <a
                  href={resource.link}
                  className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
                >
                  Daha Fazla Bilgi
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Blog Posts */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Blogumuzdan En Son Yazılar
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              En son içgörüler, ipuçları ve sektör trendleri ile güncel kalın
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentPosts.map((post, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-8">
                <div className="text-sm text-blue-600 font-medium mb-2">
                  {post.category}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {new Date(post.date).toLocaleDateString()}
                  </span>
                  <a
                    href="#"
                    className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                  >
                    Devamını Oku →
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="/blog"
              className="inline-flex items-center px-6 py-3 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
            >
              Tüm Yazıları Görüntüle
            </a>
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Yardıma mı İhtiyacınız Var?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Destek ekibimiz B2Match ile başarılı olmanıza yardımcı olmak için burada
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageSquare className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Canlı Sohbet
              </h3>
              <p className="text-gray-600 mb-4">
                Mesai saatleri içinde destek ekibimizden anında yardım alın.
              </p>
              <button className="text-blue-600 hover:text-blue-700 font-medium">
                Sohbeti Başlat
              </button>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Bilgi Bankası
              </h3>
              <p className="text-gray-600 mb-4">
                Hızlı cevaplar için kapsamlı bilgi bankamızı arayın.
              </p>
              <button className="text-green-600 hover:text-green-700 font-medium">
                Makaleleri Gözden Geçir
              </button>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Video className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Video Öğreticiler
              </h3>
              <p className="text-gray-600 mb-4">
                B2Match özelliklerini öğrenmek için adım adım öğreticileri izleyin.
              </p>
              <button className="text-purple-600 hover:text-purple-700 font-medium">
                Videoları İzle
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
} 