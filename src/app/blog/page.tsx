'use client';

import Link from 'next/link';
import { 
  Calendar, 
  User, 
  Clock, 
  ArrowRight,
  Search,
  Filter
} from 'lucide-react';

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: '2024\'te Etkinlik Yönetiminin Geleceği',
      excerpt: 'Yapay zeka, hibrit etkinlikler ve yeni teknolojilerin etkinlik sektörünü nasıl dönüştüreceğini keşfedin.',
      author: 'Ahmet Yılmaz',
      date: '15 Ocak 2024',
      readTime: '5 dk',
      category: 'Teknoloji',
      image: '/api/placeholder/400/250',
      featured: true
    },
    {
      id: 2,
      title: 'Sanal Etkinliklerde Katılımcı Etkileşimini Artırmanın 10 Yolu',
      excerpt: 'Sanal etkinliklerinizde katılımcı etkileşimini artırmak için kanıtlanmış stratejiler ve teknikler.',
      author: 'Elif Demir',
      date: '12 Ocak 2024',
      readTime: '8 dk',
      category: 'Sanal Etkinlikler',
      image: '/api/placeholder/400/250'
    },
    {
      id: 3,
      title: 'Hibrit Etkinlikler: En İyi Uygulamalar',
      excerpt: 'Fiziksel ve sanal katılımcıları birleştiren hibrit etkinlikler için kapsamlı rehber.',
      author: 'Mehmet Kaya',
      date: '10 Ocak 2024',
      readTime: '6 dk',
      category: 'Hibrit Etkinlikler',
      image: '/api/placeholder/400/250'
    },
    {
      id: 4,
      title: 'Etkinlik ROI\'sini Ölçmenin Modern Yöntemleri',
      excerpt: 'Etkinlik yatırımınızın getirisini ölçmek için kullanabileceğiniz gelişmiş analitik yöntemler.',
      author: 'Ayşe Özkan',
      date: '8 Ocak 2024',
      readTime: '7 dk',
      category: 'Analitik',
      image: '/api/placeholder/400/250'
    },
    {
      id: 5,
      title: 'Yapay Zeka ile Ağ Oluşturma',
      excerpt: 'AI destekli eşleştirme teknolojilerinin etkinlik ağ oluşturma süreçlerini nasıl dönüştürdüğü.',
      author: 'Can Yıldız',
      date: '5 Ocak 2024',
      readTime: '4 dk',
      category: 'AI & Teknoloji',
      image: '/api/placeholder/400/250'
    },
    {
      id: 6,
      title: 'Etkinlik Güvenliği: Yeni Normal',
      excerpt: 'Post-pandemi döneminde etkinlik güvenliği ve sağlık protokolleri hakkında güncel bilgiler.',
      author: 'Zeynep Arslan',
      date: '3 Ocak 2024',
      readTime: '9 dk',
      category: 'Güvenlik',
      image: '/api/placeholder/400/250'
    }
  ];

  const categories = [
    'Tümü',
    'Teknoloji',
    'Sanal Etkinlikler',
    'Hibrit Etkinlikler',
    'Analitik',
    'AI & Teknoloji',
    'Güvenlik'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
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
              📚 Etkinlik Yönetimi Blogu
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Etkinlik Dünyasından{' '}
              <span className="text-gradient">En Güncel</span>{' '}
              İçerikler
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
              Etkinlik yönetimi, teknoloji ve sektör trendleri hakkında uzman görüşleri, 
              ipuçları ve en güncel bilgiler. Etkinliklerinizi bir üst seviyeye taşıyın.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Blog yazılarında ara..."
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {categories.map((category, index) => (
                <button
                  key={index}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    index === 0
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Öne Çıkan Yazı
            </h2>
          </div>

          {blogPosts.filter(post => post.featured).map((post) => (
            <div key={post.id} className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="relative h-64 lg:h-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="text-6xl mb-4">📊</div>
                      <p className="text-lg">Etkinlik Yönetimi</p>
                    </div>
                  </div>
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                      {post.category}
                    </span>
                    <span className="text-gray-500 text-sm">{post.date}</span>
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                        {post.author.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{post.author}</div>
                        <div className="flex items-center space-x-2 text-sm text-gray-500">
                          <Clock className="h-4 w-4" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                    </div>
                    <Link
                      href={`/blog/${post.id}`}
                      className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Devamını Oku
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Son Yazılar
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Etkinlik yönetimi dünyasından en güncel içerikler ve uzman görüşleri
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.filter(post => !post.featured).map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 card-hover"
              >
                <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <div className="text-center text-gray-600">
                    <div className="text-4xl mb-2">📝</div>
                    <p className="text-sm">Blog Görseli</p>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                      {post.category}
                    </span>
                    <span className="text-gray-500 text-sm">{post.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {post.author.charAt(0)}
                      </div>
                      <span className="text-sm text-gray-700">{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <Clock className="h-4 w-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <Link
                    href={`/blog/${post.id}`}
                    className="mt-4 inline-flex items-center text-blue-600 hover:text-blue-700 font-medium text-sm"
                  >
                    Devamını Oku
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center mt-12">
            <button className="btn-primary inline-flex items-center justify-center px-8 py-4 text-lg">
              Daha Fazla Yazı Yükle
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Güncel Kalın
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Etkinlik yönetimi dünyasından en güncel haberler ve ipuçları için 
            e-posta listemize katılın.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="E-posta adresiniz"
              className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600"
            />
            <button className="btn-primary bg-white text-blue-600 hover:bg-gray-100 px-6 py-3">
              Abone Ol
            </button>
          </div>
        </div>
      </section>
    </div>
  );
} 