import Link from 'next/link';
import { ArrowRight, CheckCircle } from 'lucide-react';

const CTA = () => {
  const benefits = [
    '14 günlük ücretsiz deneme',
    'Kredi kartı gerekmez',
    'Tam platform erişimi',
    '7/24 destek dahil'
  ];

  return (
    <section className="py-24 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-black/10"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-white/10 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm font-medium mb-8">
            🚀 Bugün Yolculuğunuza Başlayın
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8">
            Etkinliklerinizi Dönüştürmeye{' '}
            <span className="text-yellow-300">Hazır mısınız?</span>
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-3xl mx-auto leading-relaxed">
            Olağanüstü deneyimler sunmak üzere B2BMatch&apos;e güvenen binlerce etkinlik 
            organizatörüne katılın. Bugün ücretsiz deneme başlatın ve platformumuzun 
            fark yaratabileceğini görün.
          </p>

          {/* Benefits */}
          <div className="flex flex-wrap justify-center gap-8 mb-12">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center space-x-3 text-blue-100 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <CheckCircle className="h-5 w-5 text-green-300" />
                <span className="font-medium">{benefit}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Link
              href="/signup"
              className="btn-primary bg-white text-blue-600 hover:bg-gray-100 inline-flex items-center justify-center px-10 py-4 text-lg font-bold"
            >
              Ücretsiz Deneme Başlat
              <ArrowRight className="ml-2 h-6 w-6" />
            </Link>
            <Link
              href="/demo"
              className="btn-secondary bg-transparent text-white border-white hover:bg-white hover:text-blue-600 inline-flex items-center justify-center px-10 py-4 text-lg font-bold"
            >
              Demo Planla
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="border-t border-white/20 pt-12">
            <p className="text-blue-200 mb-8 text-lg font-medium">Dünya çapında önde gelen organizasyonlar tarafından güvenilir</p>
            <div className="flex flex-wrap justify-center items-center gap-12 opacity-80">
              {['Microsoft', 'Google', 'IBM', 'Salesforce', 'Adobe', 'Netflix'].map((company, index) => (
                <div key={index} className="text-white font-semibold text-lg hover:text-yellow-300 transition-colors cursor-pointer">
                  {company}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA; 