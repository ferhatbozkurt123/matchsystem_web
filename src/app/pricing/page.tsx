'use client';

import { useState } from 'react';
import { Check, X } from 'lucide-react';

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      name: 'Başlangıç',
      price: isAnnual ? 99 : 119,
      description: 'Küçük etkinlikler ve başlangıç yapan ekipler için mükemmel',
      features: [
        '100 katılımcıya kadar',
        'Temel networking özellikleri',
        'E-posta desteği',
        'Standart şablonlar',
        'Temel analitikler',
        'Mobil uygulama erişimi'
      ],
      notIncluded: [
        'Gelişmiş eşleştirme',
        'Özel markalama',
        'Öncelikli destek',
        'Gelişmiş analitikler'
      ],
      popular: false
    },
    {
      name: 'Profesyonel',
      price: isAnnual ? 299 : 359,
      description: 'Büyüyen işletmeler ve büyük etkinlikler için ideal',
      features: [
        '1.000 katılımcıya kadar',
        'Gelişmiş networking ve eşleştirme',
        'Öncelikli destek',
        'Özel markalama',
        'Gelişmiş analitikler',
        'API erişimi',
        'White-label seçenekleri',
        'Çok dilli destek'
      ],
      notIncluded: [
        'Kurumsal güvenlik',
        'Özel hesap yöneticisi'
      ],
      popular: true
    },
    {
      name: 'Kurumsal',
      price: 'Özel',
      description: 'Karmaşık gereksinimleri olan büyük organizasyonlar için',
      features: [
        'Sınırsız katılımcı',
        'Kurumsal güvenlik ve uyumluluk',
        'Özel hesap yöneticisi',
        'Özel entegrasyonlar',
        'Gelişmiş raporlama',
        'SSO entegrasyonu',
        'Özel geliştirme',
        '7/24 telefon desteği'
      ],
      notIncluded: [],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Basit, Şeffaf Fiyatlandırma
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Etkinlik ihtiyaçlarınıza en uygun planı seçin. 
              Tüm planlar 14 günlük ücretsiz deneme içerir.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Toggle */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center space-x-4 mb-8">
            <span className={`text-lg ${!isAnnual ? 'text-gray-900' : 'text-gray-500'}`}>
              Aylık
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                isAnnual ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isAnnual ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`text-lg ${isAnnual ? 'text-gray-900' : 'text-gray-500'}`}>
              Yıllık
            </span>
            {isAnnual && (
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                %20 Tasarruf
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl shadow-lg p-8 ${
                  plan.popular ? 'ring-2 ring-blue-600 scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                                      <span className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                    En Popüler
                  </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {plan.description}
                  </p>
                  <div className="mb-6">
                    {typeof plan.price === 'number' ? (
                      <div>
                        <span className="text-4xl font-bold text-gray-900">
                          ${plan.price}
                        </span>
                        <span className="text-gray-600">/ay</span>
                      </div>
                    ) : (
                      <div className="text-4xl font-bold text-gray-900">
                        {plan.price}
                      </div>
                    )}
                  </div>
                  <button
                    className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                      plan.popular
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    }`}
                  >
                    {plan.name === 'Kurumsal' ? 'Satış İle İletişim' : 'Ücretsiz Deneme Başlat'}
                  </button>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900">Dahil olanlar:</h4>
                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center">
                        <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {plan.notIncluded.length > 0 && (
                    <>
                      <h4 className="font-semibold text-gray-900 mt-6">Dahil olmayanlar:</h4>
                      <ul className="space-y-3">
                        {plan.notIncluded.map((feature, idx) => (
                          <li key={idx} className="flex items-center">
                            <X className="h-5 w-5 text-red-500 mr-3 flex-shrink-0" />
                            <span className="text-gray-500">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Sık Sorulan Sorular
            </h2>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Planımı daha sonra değiştirebilir miyim?
              </h3>
              <p className="text-gray-600">
                Evet, planınızı istediğiniz zaman yükseltebilir veya düşürebilirsiniz. Değişiklikler fatura döngünüze göre orantılı olarak hesaplanır.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Ücretsiz deneme sürümünde neler dahil?
              </h3>
              <p className="text-gray-600">
                14 günlük ücretsiz deneme, Profesyonel planın tüm özelliklerini içerir, böylece taahhüt etmeden önce platformu tam olarak deneyimleyebilirsiniz.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Sivil toplum kuruluşları için özel fiyatlandırma sunuyor musunuz?
              </h3>
              <p className="text-gray-600">
                Evet, eğitim kurumları ve sivil toplum kuruluşları için özel fiyatlandırma sunuyoruz. Detaylar için satış ekibimizle iletişime geçin.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Kurulum ücreti var mı?
              </h3>
              <p className="text-gray-600">
                Başlangıç ve Profesyonel planlar için kurulum ücreti yoktur. Kurumsal planlar uygulama hizmetlerini içerebilir.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                            Start your free trial today and see how B2BMatch can transform your events.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
              Start Free Trial
            </button>
            <button className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors">
              Contact Sales
            </button>
          </div>
        </div>
      </section>
    </div>
  );
} 