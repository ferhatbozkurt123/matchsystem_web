'use client'

import { FileText, CheckCircle, AlertCircle, Shield, Users, Calendar, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function TermsPage() {
  const termsSections = [
    {
      icon: Users,
      title: 'Kullanıcı Sorumlulukları',
      content: [
        'Doğru ve güncel bilgi sağlama',
        'Hesap güvenliğini koruma',
        'Platform kurallarına uyma',
        'Yasal düzenlemelere uygun davranma'
      ]
    },
    {
      icon: Shield,
      title: 'Hizmet Kullanımı',
      content: [
        'Platform hizmetlerinin doğru kullanımı',
        'Etkinlik kurallarına uyum',
        'Diğer kullanıcılara saygılı davranma',
        'Spam ve zararlı içerik paylaşmama'
      ]
    },
    {
      icon: CheckCircle,
      title: 'Kabul Edilen Kullanım',
      content: [
        'Profesyonel etkinlik organizasyonu',
        'İş ağı oluşturma ve geliştirme',
        'Bilgi paylaşımı ve öğrenme',
        'Ticari faaliyetler için kullanım'
      ]
    },
    {
      icon: AlertCircle,
      title: 'Yasaklı Kullanım',
      content: [
        'Yasadışı faaliyetler',
        'Başkalarının haklarını ihlal etme',
        'Platform güvenliğini tehdit etme',
        'Yanıltıcı bilgi paylaşımı'
      ]
    }
  ]

  const keyTerms = [
    'Hizmet kullanımı için hesap oluşturma zorunludur',
    'Kullanıcılar 18 yaşından büyük olmalıdır',
    'Ödeme işlemleri güvenli ödeme sistemleri ile yapılır',
    'Hizmet kesintileri önceden bildirilir',
    'Fikri mülkiyet hakları korunur',
    'Sorumluluk sınırları belirlenmiştir'
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Kullanım Şartları
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              B2Match platformunu kullanırken uymanız gereken şartlar ve koşullar. 
              Bu şartları kabul ederek platformumuzu kullanabilirsiniz.
            </p>
            <div className="flex items-center justify-center text-blue-100">
              <Calendar className="h-5 w-5 mr-2" />
              <span>Son güncelleme: 15 Aralık 2024</span>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-slate-50 to-transparent"></div>
      </section>

      {/* Terms Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Kullanım Şartları Özeti
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              B2Match platformunu kullanırken uymanız gereken temel kurallar ve sorumluluklar
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {termsSections.map((section, index) => (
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

      {/* Key Terms */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Önemli Şartlar
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Platform kullanımı için bilmeniz gereken temel şartlar
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {keyTerms.map((term, index) => (
              <div key={index} className="flex items-center p-4 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                <span className="text-gray-700">{term}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Terms */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Detaylı Kullanım Şartları
            </h2>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">1. Hizmet Tanımı</h3>
                <p className="text-gray-600 mb-4">
                  B2Match, etkinlik organizasyonu, networking ve iş eşleştirme hizmetleri sunan 
                  dijital bir platformdur. Platform üzerinden etkinlik oluşturabilir, 
                  katılabilir ve diğer kullanıcılarla etkileşim kurabilirsiniz.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">2. Hesap Oluşturma ve Kullanım</h3>
                <p className="text-gray-600 mb-4">
                  Platform kullanımı için geçerli bir e-posta adresi ile hesap oluşturmanız gerekir. 
                  Hesap bilgilerinizin doğru ve güncel olmasından siz sorumlusunuz. 
                  Hesap güvenliğinizi korumak için güçlü şifreler kullanmanız önerilir.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">3. Kullanıcı İçerikleri</h3>
                <p className="text-gray-600 mb-4">
                  Platform üzerinde paylaştığınız içeriklerden siz sorumlusunuz. 
                  İçerikleriniz yasal düzenlemelere uygun olmalı ve başkalarının haklarını ihlal etmemelidir. 
                  B2Match, uygunsuz içerikleri kaldırma hakkını saklı tutar.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">4. Ödeme ve Abonelik</h3>
                <p className="text-gray-600 mb-4">
                  Premium hizmetler için ödeme yapmanız gerekebilir. Ödeme işlemleri güvenli 
                  ödeme sistemleri ile gerçekleştirilir. Abonelik iptali için önceden bildirim yapmanız gerekir.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">5. Fikri Mülkiyet</h3>
                <p className="text-gray-600 mb-4">
                  Platform ve içerikleri B2BMatch&apos;in fikri mülkiyeti altındadır. 
                  Platform içeriklerini izinsiz kopyalama, dağıtma veya değiştirme yasaktır.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">6. Sorumluluk Sınırları</h3>
                <p className="text-gray-600 mb-4">
                  B2Match, platform kullanımından doğabilecek dolaylı zararlardan sorumlu değildir. 
                  Hizmet kesintileri veya teknik sorunlar için önceden bildirim yapılır.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">7. Gizlilik</h3>
                <p className="text-gray-600 mb-4">
                  Kişisel verilerinizin işlenmesi Gizlilik Politikamız kapsamında gerçekleştirilir. 
                  Bu politika, kullanım şartlarının ayrılmaz bir parçasıdır.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">8. Hesap Askıya Alma ve Sonlandırma</h3>
                <p className="text-gray-600 mb-4">
                  Şartları ihlal eden hesaplar askıya alınabilir veya sonlandırılabilir. 
                  Hesap sonlandırma durumunda verileriniz 30 gün içinde silinir.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">9. Değişiklikler</h3>
                <p className="text-gray-600 mb-4">
                  Bu kullanım şartları zaman zaman güncellenebilir. 
                  Önemli değişiklikler olduğunda kullanıcılar bilgilendirilir.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">10. İletişim</h3>
                <p className="text-gray-600">
                  Kullanım şartları hakkında sorularınız için bizimle iletişime geçebilirsiniz. 
                  İletişim bilgilerimiz web sitemizde yer almaktadır.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Acceptance Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Kullanım Şartlarını Kabul Ediyor musunuz?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Bu şartları kabul ederek platformumuzu kullanmaya başlayabilirsiniz. 
            Sorularınız varsa bizimle iletişime geçin.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/signup" 
              className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-flex items-center justify-center"
            >
              Hesap Oluştur
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link 
              href="/contact" 
              className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors inline-flex items-center justify-center"
            >
              İletişime Geçin
            </Link>
          </div>
        </div>
      </section>

      {/* Related Links */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            İlgili Dokümanlar
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Daha fazla bilgi için aşağıdaki dokümanları inceleyebilirsiniz
          </p>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Link 
              href="/privacy" 
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center justify-center mb-4">
                <Shield className="h-12 w-12 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Gizlilik Politikası</h3>
              <p className="text-gray-600">Kişisel verilerinizin nasıl korunduğunu öğrenin</p>
            </Link>
            
            <Link 
              href="/contact" 
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center justify-center mb-4">
                <FileText className="h-12 w-12 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">İletişim</h3>
              <p className="text-gray-600">Sorularınız için bizimle iletişime geçin</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
} 