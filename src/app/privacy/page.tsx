'use client'

import { Shield, Eye, Lock, Users, Calendar, FileText, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function PrivacyPage() {
  const privacySections = [
    {
      icon: Eye,
      title: 'Veri Toplama',
      content: [
        'Kişisel bilgileriniz (ad, e-posta, telefon)',
        'Kullanım verileri (oturum süreleri, sayfa ziyaretleri)',
        'Teknik veriler (IP adresi, tarayıcı bilgileri)',
        'Etkinlik verileri (katılım, etkileşim)'
      ]
    },
    {
      icon: Lock,
      title: 'Veri Güvenliği',
      content: [
        'SSL şifreleme ile güvenli veri aktarımı',
        'Veritabanı güvenliği ve düzenli yedekleme',
        'Erişim kontrolü ve yetkilendirme',
        'Düzenli güvenlik denetimleri'
      ]
    },
    {
      icon: Users,
      title: 'Veri Paylaşımı',
      content: [
        'Üçüncü taraf hizmet sağlayıcıları ile sınırlı paylaşım',
        'Yasal zorunluluklar dışında veri satışı yapılmaz',
        'İş ortakları ile sadece gerekli veriler paylaşılır',
        'Kullanıcı onayı olmadan veri paylaşımı yapılmaz'
      ]
    },
    {
      icon: Calendar,
      title: 'Veri Saklama',
      content: [
        'Hesap aktif olduğu sürece veriler saklanır',
        'Hesap silindiğinde 30 gün içinde veriler silinir',
        'Yasal zorunluluklar için gerekli veriler saklanır',
        'Düzenli veri temizleme işlemleri'
      ]
    }
  ]

  const userRights = [
    'Kişisel verilerinize erişim hakkı',
    'Verilerinizin düzeltilmesi hakkı',
    'Verilerinizin silinmesi hakkı',
    'Veri işlemeye itiraz hakkı',
    'Veri taşınabilirliği hakkı',
    'İşleme kısıtlama hakkı'
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Gizlilik Politikası
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Kişisel verilerinizin güvenliği bizim için çok önemli. 
              Bu politika, verilerinizin nasıl toplandığını ve korunduğunu açıklar.
            </p>
            <div className="flex items-center justify-center text-blue-100">
              <Calendar className="h-5 w-5 mr-2" />
              <span>Son güncelleme: 15 Aralık 2024</span>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-slate-50 to-transparent"></div>
      </section>

      {/* Privacy Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Gizlilik Taahhüdümüz
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              B2Match olarak, kişisel verilerinizin güvenliğini ve gizliliğini korumayı taahhüt ediyoruz. 
              Bu politika, verilerinizin nasıl toplandığını, kullanıldığını ve korunduğunu detaylandırır.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {privacySections.map((section, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8">
                <div className="w-16 h-16 mx-auto mb-6 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                  <section.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">{section.title}</h3>
                <ul className="space-y-3">
                  {section.content.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* User Rights */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Kullanıcı Haklarınız
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              KVKK kapsamında sahip olduğunuz haklar ve bu hakları nasıl kullanabileceğiniz
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userRights.map((right, index) => (
              <div key={index} className="flex items-center p-4 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                <span className="text-gray-700">{right}</span>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-6">
              Bu haklarınızı kullanmak için bizimle iletişime geçebilirsiniz.
            </p>
            <Link 
              href="/contact" 
              className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-flex items-center"
            >
              İletişime Geçin
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Detailed Policy */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Detaylı Gizlilik Politikası
            </h2>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">1. Toplanan Veriler</h3>
                <p className="text-gray-600 mb-4">
                  B2Match platformunu kullanırken aşağıdaki veriler toplanabilir:
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li>• Hesap oluştururken verdiğiniz kişisel bilgiler</li>
                  <li>• Platform kullanımı sırasında oluşan otomatik veriler</li>
                  <li>• Etkinlik katılımı ve etkileşim verileri</li>
                  <li>• Teknik veriler (IP adresi, tarayıcı bilgileri)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">2. Veri Kullanımı</h3>
                <p className="text-gray-600 mb-4">
                  Topladığımız veriler aşağıdaki amaçlarla kullanılır:
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li>• Hizmetlerimizi sağlamak ve iyileştirmek</li>
                  <li>• Müşteri desteği ve iletişim</li>
                  <li>• Güvenlik ve dolandırıcılık önleme</li>
                  <li>• Yasal yükümlülükleri yerine getirmek</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">3. Veri Güvenliği</h3>
                <p className="text-gray-600 mb-4">
                  Verilerinizi korumak için endüstri standardı güvenlik önlemleri kullanıyoruz:
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li>• SSL/TLS şifreleme</li>
                  <li>• Güvenli veri merkezleri</li>
                  <li>• Düzenli güvenlik denetimleri</li>
                  <li>• Erişim kontrolü ve yetkilendirme</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">4. Çerezler</h3>
                <p className="text-gray-600 mb-4">
                  Web sitemizde deneyiminizi iyileştirmek için çerezler kullanıyoruz. 
                  Çerez ayarlarınızı tarayıcınızdan kontrol edebilirsiniz.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">5. Üçüncü Taraf Hizmetler</h3>
                <p className="text-gray-600 mb-4">
                  Hizmetlerimizi sağlamak için güvenilir üçüncü taraf hizmet sağlayıcıları kullanıyoruz. 
                  Bu sağlayıcılar kendi gizlilik politikalarına tabidir.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">6. Politika Değişiklikleri</h3>
                <p className="text-gray-600">
                  Bu gizlilik politikası zaman zaman güncellenebilir. 
                  Önemli değişiklikler olduğunda sizi bilgilendireceğiz.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Sorularınız mı var?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Gizlilik politikamız hakkında sorularınız varsa, 
            bizimle iletişime geçmekten çekinmeyin.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contact" 
              className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-flex items-center justify-center"
            >
              İletişime Geçin
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link 
              href="/terms" 
              className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors inline-flex items-center justify-center"
            >
              Kullanım Şartları
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
} 