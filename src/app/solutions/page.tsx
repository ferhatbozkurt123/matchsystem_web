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
      title: 'Event Organizers',
      description: 'Professional event management companies and conference organizers.',
      features: ['Large-scale conferences', 'Trade shows', 'Exhibitions', 'Networking events'],
      color: 'blue'
    },
    {
      icon: Briefcase,
      title: 'Corporations',
      description: 'Enterprise companies hosting internal and external events.',
      features: ['Sales meetings', 'Product launches', 'Training sessions', 'Partner events'],
      color: 'green'
    },
    {
      icon: GraduationCap,
      title: 'Universities',
      description: 'Educational institutions and academic conferences.',
      features: ['Academic conferences', 'Student events', 'Research symposiums', 'Alumni gatherings'],
      color: 'purple'
    },
    {
      icon: Globe,
      title: 'Government',
      description: 'Public sector organizations and government agencies.',
      features: ['Public forums', 'Policy discussions', 'International summits', 'Community events'],
      color: 'orange'
    },
    {
      icon: Users,
      title: 'Associations',
      description: 'Professional associations and industry groups.',
      features: ['Annual meetings', 'Industry conferences', 'Member events', 'Workshops'],
      color: 'red'
    },
    {
      icon: Award,
      title: 'Nonprofits',
      description: 'Charitable organizations and community groups.',
      features: ['Fundraising events', 'Awareness campaigns', 'Volunteer meetings', 'Community outreach'],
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
              Solutions for Every Industry
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Tailored solutions designed to meet the unique needs of your organization 
              and industry. From small teams to enterprise corporations.
            </p>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Industry Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover how b2match adapts to your specific industry requirements 
              and business objectives.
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
              Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how organizations across industries are achieving their goals with b2match
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-xl p-8">
              <div className="text-3xl font-bold text-blue-600 mb-2">3x</div>
              <div className="text-lg font-semibold text-gray-900 mb-2">More Attendees</div>
              <p className="text-gray-600">
                TechCon International increased their virtual conference attendance 
                by 300% using our hybrid platform.
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-8">
              <div className="text-3xl font-bold text-blue-600 mb-2">50%</div>
              <div className="text-lg font-semibold text-gray-900 mb-2">Cost Reduction</div>
              <p className="text-gray-600">
                Global Industries reduced their event costs by half while 
                improving attendee satisfaction.
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-8">
              <div className="text-3xl font-bold text-blue-600 mb-2">98%</div>
              <div className="text-lg font-semibold text-gray-900 mb-2">Satisfaction Rate</div>
              <p className="text-gray-600">
                University events achieved a 98% satisfaction rate among 
                students and faculty members.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Find Your Solution?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Let our team help you discover the perfect b2match solution for your organization.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
              Schedule Consultation
            </button>
            <button className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors">
              View Case Studies
            </button>
          </div>
        </div>
      </section>
    </div>
  );
} 