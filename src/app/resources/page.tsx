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
      description: 'Latest insights, tips, and industry trends for event organizers.',
      link: '/blog',
      color: 'blue'
    },
    {
      icon: BookOpen,
      title: 'Documentation',
      description: 'Comprehensive guides and tutorials to help you get the most out of b2match.',
      link: '/docs',
      color: 'green'
    },
    {
      icon: Video,
      title: 'Webinars',
      description: 'Live and recorded webinars covering best practices and platform features.',
      link: '/webinars',
      color: 'purple'
    },
    {
      icon: MessageSquare,
      title: 'Support Center',
      description: 'Get help with your questions and technical issues.',
      link: '/support',
      color: 'orange'
    },
    {
      icon: Download,
      title: 'Case Studies',
      description: 'Real-world examples of how organizations succeed with b2match.',
      link: '/case-studies',
      color: 'red'
    },
    {
      icon: ExternalLink,
      title: 'API Documentation',
      description: 'Technical documentation for developers and integrators.',
      link: '/api-docs',
      color: 'indigo'
    }
  ];

  const recentPosts = [
    {
      title: '10 Tips for Hosting Successful Virtual Conferences',
      excerpt: 'Learn the best practices for creating engaging virtual events that keep attendees connected and motivated.',
      date: '2024-01-15',
      category: 'Best Practices'
    },
    {
      title: 'The Future of Hybrid Events: What to Expect in 2024',
      excerpt: 'Discover the latest trends and technologies shaping the future of hybrid event experiences.',
      date: '2024-01-10',
      category: 'Industry Trends'
    },
    {
      title: 'Maximizing Networking Opportunities in Virtual Events',
      excerpt: 'Strategies to help attendees build meaningful connections in digital environments.',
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
              Resources & Support
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Everything you need to succeed with b2match. From getting started guides 
              to advanced tips and best practices.
            </p>
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Helpful Resources
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Access our comprehensive library of resources to help you make the most of b2match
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
                  Learn More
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
              Latest from Our Blog
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stay updated with the latest insights, tips, and industry trends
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
                    Read More →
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
              View All Posts
            </a>
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Need Help?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our support team is here to help you succeed with b2match
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageSquare className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Live Chat
              </h3>
              <p className="text-gray-600 mb-4">
                Get instant help from our support team during business hours.
              </p>
              <button className="text-blue-600 hover:text-blue-700 font-medium">
                Start Chat
              </button>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Knowledge Base
              </h3>
              <p className="text-gray-600 mb-4">
                Search our comprehensive knowledge base for quick answers.
              </p>
              <button className="text-green-600 hover:text-green-700 font-medium">
                Browse Articles
              </button>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Video className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Video Tutorials
              </h3>
              <p className="text-gray-600 mb-4">
                Watch step-by-step tutorials to master b2match features.
              </p>
              <button className="text-purple-600 hover:text-purple-700 font-medium">
                Watch Videos
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
} 