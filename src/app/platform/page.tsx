import { 
  Monitor, 
  Users, 
  MessageSquare, 
  Calendar, 
  BarChart3, 
  Shield,
  Globe,
  Zap,
  Video,
  Mic,
  FileText,
  Settings
} from 'lucide-react';

export default function PlatformPage() {
  const platformFeatures = [
    {
      icon: Monitor,
      title: 'Virtual Events',
      description: 'Host engaging virtual conferences, webinars, and meetings with our advanced streaming and interactive features.',
      features: ['HD Video Streaming', 'Interactive Polls', 'Breakout Rooms', 'Screen Sharing']
    },
    {
      icon: Users,
      title: 'Smart Networking',
      description: 'AI-powered matchmaking connects attendees with relevant contacts, maximizing networking opportunities.',
      features: ['AI Matchmaking', 'Business Card Exchange', 'Meeting Scheduler', 'Interest Groups']
    },
    {
      icon: MessageSquare,
      title: 'Live Communication',
      description: 'Real-time communication tools including chat, video calls, and breakout rooms for seamless interaction.',
      features: ['Live Chat', 'Video Calls', 'Voice Messages', 'File Sharing']
    },
    {
      icon: Calendar,
      title: 'Event Management',
      description: 'Comprehensive tools for scheduling, registration, ticketing, and managing your entire event lifecycle.',
      features: ['Registration System', 'Ticket Management', 'Agenda Builder', 'Speaker Management']
    },
    {
      icon: BarChart3,
      title: 'Analytics & Insights',
      description: 'Detailed analytics and reporting to measure engagement, track ROI, and optimize future events.',
      features: ['Engagement Metrics', 'ROI Tracking', 'Attendee Analytics', 'Custom Reports']
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-level security with GDPR compliance, SSO integration, and advanced privacy controls.',
      features: ['GDPR Compliance', 'SSO Integration', 'Data Encryption', 'Privacy Controls']
    }
  ];

  const technicalSpecs = [
    { icon: Video, title: 'Video Quality', value: 'Up to 4K' },
    { icon: Mic, title: 'Audio Quality', value: 'HD Audio' },
    { icon: Users, title: 'Concurrent Users', value: '100,000+' },
    { icon: Globe, title: 'Languages', value: '50+' },
    { icon: FileText, title: 'File Formats', value: 'All Major' },
    { icon: Settings, title: 'Uptime', value: '99.9%' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              The Complete Event Platform
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Everything you need to create, manage, and host successful virtual, 
              hybrid, and in-person events in one powerful platform.
            </p>
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Platform Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the comprehensive tools and features that make b2match 
              the leading choice for event organizers worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {platformFeatures.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-6">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {feature.description}
                </p>
                <ul className="space-y-2">
                  {feature.features.map((item, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Technical Specifications
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Built with enterprise-grade technology to ensure reliability, 
              security, and performance at scale.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {technicalSpecs.map((spec, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <spec.icon className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {spec.title}
                </h3>
                <p className="text-2xl font-bold text-blue-600">
                  {spec.value}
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
            Ready to Experience the Platform?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Start your free trial today and see how b2match can transform your events.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
              Start Free Trial
            </button>
            <button className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors">
              Schedule Demo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
} 