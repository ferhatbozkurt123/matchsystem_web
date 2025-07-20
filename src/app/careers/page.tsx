'use client'

import { ArrowRight, MapPin, Clock, Users, Heart, Zap, Globe, Award, Mail, Phone, Building } from 'lucide-react'
import Link from 'next/link'

export default function CareersPage() {
  const jobOpenings = [
    {
      id: 1,
      title: 'Frontend Geliştirici',
      department: 'Mühendislik',
      location: 'İstanbul, Türkiye',
      type: 'Tam Zamanlı',
      experience: '3-5 yıl',
      description: 'React, Next.js ve modern web teknolojileri ile kullanıcı deneyimi odaklı arayüzler geliştirecek.',
      requirements: [
        'React, Next.js, TypeScript deneyimi',
        'Tailwind CSS ve modern CSS bilgisi',
        'Responsive tasarım deneyimi',
        'Git ve versiyon kontrolü',
        'Takım çalışması ve iletişim becerileri'
      ],
      benefits: [
        'Uzaktan çalışma imkanı',
        'Esnek çalışma saatleri',
        'Sürekli öğrenme ve gelişim',
        'Yıllık izin ve sağlık sigortası'
      ]
    },
    {
      id: 2,
      title: 'Backend Geliştirici',
      department: 'Mühendislik',
      location: 'İstanbul, Türkiye',
      type: 'Tam Zamanlı',
      experience: '2-4 yıl',
      description: 'Node.js, Python ve veritabanı teknolojileri ile ölçeklenebilir backend sistemleri geliştirecek.',
      requirements: [
        'Node.js veya Python deneyimi',
        'PostgreSQL, MongoDB veritabanı bilgisi',
        'RESTful API tasarımı',
        'Mikroservis mimarisi deneyimi',
        'Docker ve container teknolojileri'
      ],
      benefits: [
        'Uzaktan çalışma imkanı',
        'Esnek çalışma saatleri',
        'Sürekli öğrenme ve gelişim',
        'Yıllık izin ve sağlık sigortası'
      ]
    },
    {
      id: 3,
      title: 'Pazarlama Uzmanı',
      department: 'Pazarlama',
      location: 'İstanbul, Türkiye',
      type: 'Tam Zamanlı',
      experience: '2-3 yıl',
      description: 'Dijital pazarlama stratejileri geliştirerek ürün tanıtımı ve müşteri edinimi sağlayacak.',
      requirements: [
        'Dijital pazarlama deneyimi',
        'Sosyal medya yönetimi',
        'Google Ads ve Facebook Ads',
        'Analitik ve raporlama becerileri',
        'Yaratıcı düşünme ve iletişim'
      ],
      benefits: [
        'Hibrit çalışma modeli',
        'Performans bazlı bonus',
        'Profesyonel gelişim desteği',
        'Yıllık izin ve sağlık sigortası'
      ]
    },
    {
      id: 4,
      title: 'Müşteri Başarı Uzmanı',
      department: 'Müşteri Deneyimi',
      location: 'İstanbul, Türkiye',
      type: 'Tam Zamanlı',
      experience: '1-3 yıl',
      description: 'Müşteri memnuniyetini artırmak ve müşteri başarısını sağlamak için çalışacak.',
      requirements: [
        'Müşteri hizmetleri deneyimi',
        'Mükemmel iletişim becerileri',
        'Problem çözme yeteneği',
        'Teknik ürün bilgisi',
        'Empati ve sabır'
      ],
      benefits: [
        'Hibrit çalışma modeli',
        'Müşteri memnuniyet bonusu',
        'Sürekli eğitim imkanı',
        'Yıllık izin ve sağlık sigortası'
      ]
    }
  ]

  const companyValues = [
    {
      icon: Heart,
      title: 'Müşteri Odaklılık',
      description: 'Müşterilerimizin başarısı bizim başarımızdır.'
    },
    {
      icon: Zap,
      title: 'İnovasyon',
      description: 'Sürekli öğrenme ve gelişim ile yenilikçi çözümler üretiyoruz.'
    },
    {
      icon: Users,
      title: 'Takım Ruhu',
      description: 'Birlikte daha güçlüyüz ve başarıya ulaşırız.'
    },
    {
      icon: Globe,
      title: 'Global Düşünce',
      description: 'Dünya çapında etki yaratacak çözümler geliştiriyoruz.'
    }
  ]

  const benefits = [
    'Uzaktan ve hibrit çalışma imkanı',
    'Esnek çalışma saatleri',
    'Sürekli öğrenme ve gelişim programları',
    'Yıllık izin ve sağlık sigortası',
    'Performans bazlı bonus sistemi',
    'Modern ofis ortamı',
    'Takım etkinlikleri ve sosyal aktiviteler',
    'Kariyer gelişim desteği'
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Kariyer Fırsatları
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Etkinlik teknolojilerinin geleceğini şekillendiren ekibimize katılın. 
              Büyük bir vizyonla küçük bir ekibiz.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="#jobs" 
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-flex items-center justify-center"
              >
                Açık Pozisyonları Görüntüle
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link 
                href="/contact" 
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors inline-flex items-center justify-center"
              >
                Bizimle İletişime Geçin
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-slate-50 to-transparent"></div>
      </section>

      {/* Company Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Şirket Değerlerimiz
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Bizi biz yapan değerler ve kültürümüz
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyValues.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Çalışan Avantajları
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ekibimize katıldığınızda neler sunuyoruz
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center p-4 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                <span className="text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section id="jobs" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Açık Pozisyonlar
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Şu anda aradığımız yetenekli kişiler
            </p>
          </div>
          
          <div className="space-y-8">
            {jobOpenings.map((job) => (
              <div key={job.id} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{job.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Building className="h-4 w-4 mr-1" />
                        {job.department}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {job.location}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {job.type}
                      </div>
                      <div className="flex items-center">
                        <Award className="h-4 w-4 mr-1" />
                        {job.experience}
                      </div>
                    </div>
                  </div>
                  <Link 
                    href={`/careers/${job.id}`}
                    className="mt-4 lg:mt-0 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-flex items-center"
                  >
                    Başvur
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
                
                <p className="text-gray-600 mb-6">{job.description}</p>
                
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Gereksinimler:</h4>
                    <ul className="space-y-2">
                      {job.requirements.map((req, index) => (
                        <li key={index} className="flex items-start text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Avantajlar:</h4>
                    <ul className="space-y-2">
                      {job.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-start text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Aradığınız Pozisyonu Bulamadınız mı?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Yetenekliyseniz ve ekibimize katılmak istiyorsanız, bizimle iletişime geçin. 
            Sizin için uygun bir pozisyon yaratabiliriz.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="flex items-center justify-center p-6 bg-gray-50 rounded-lg">
              <div className="text-center">
                <Mail className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-1">E-posta</h3>
                <p className="text-gray-600">kariyer@b2bmatch.com</p>
              </div>
            </div>
            <div className="flex items-center justify-center p-6 bg-gray-50 rounded-lg">
              <div className="text-center">
                <Phone className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-1">Telefon</h3>
                <p className="text-gray-600">+90 (212) 555 0123</p>
              </div>
            </div>
          </div>
          
          <Link 
            href="/contact" 
            className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-flex items-center justify-center"
          >
            İletişime Geçin
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
