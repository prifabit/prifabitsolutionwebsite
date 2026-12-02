import React from 'react';
import { Building2, Heart, Banknote, ShoppingCart, GraduationCap, Factory, Plane, Shield, Zap, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Industries = () => {
  const industries = [
    {
      icon: Heart,
      name: 'Healthcare',
      description: 'Digital health solutions, EHR systems, telemedicine platforms, and healthcare analytics.',
      services: ['Electronic Health Records', 'Telemedicine Solutions', 'Healthcare Analytics', 'HIPAA Compliance'],
      image: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Banknote,
      name: 'Financial Services',
      description: 'Fintech solutions, digital banking, payment systems, and regulatory compliance.',
      services: ['Digital Banking', 'Payment Processing', 'Risk Management', 'Regulatory Compliance'],
      image: 'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: ShoppingCart,
      name: 'E-commerce & Retail',
      description: 'Online marketplaces, inventory management, customer analytics, and omnichannel solutions.',
      services: ['E-commerce Platforms', 'Inventory Management', 'Customer Analytics', 'Mobile Commerce'],
      image: 'https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: GraduationCap,
      name: 'Education',
      description: 'Learning management systems, educational apps, virtual classrooms, and student analytics.',
      services: ['Learning Management Systems', 'Virtual Classrooms', 'Student Information Systems', 'Educational Apps'],
      image: 'https://images.pexels.com/photos/4386370/pexels-photo-4386370.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Factory,
      name: 'Manufacturing',
      description: 'Industry 4.0 solutions, IoT integration, supply chain optimization, and quality management.',
      services: ['IoT Integration', 'Supply Chain Management', 'Quality Control Systems', 'Predictive Maintenance'],
      image: 'https://images.pexels.com/photos/4386433/pexels-photo-4386433.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Building2,
      name: 'Real Estate',
      description: 'Property management systems, virtual tours, CRM solutions, and market analytics.',
      services: ['Property Management', 'Virtual Tours', 'CRM Systems', 'Market Analytics'],
      image: 'https://images.pexels.com/photos/4386464/pexels-photo-4386464.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Plane,
      name: 'Transportation & Logistics',
      description: 'Fleet management, route optimization, tracking systems, and logistics automation.',
      services: ['Fleet Management', 'Route Optimization', 'Tracking Systems', 'Warehouse Automation'],
      image: 'https://images.pexels.com/photos/4386465/pexels-photo-4386465.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Shield,
      name: 'Government & Public Sector',
      description: 'Digital governance, citizen services, data security, and compliance solutions.',
      services: ['Digital Governance', 'Citizen Portals', 'Data Security', 'Compliance Management'],
      image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white py-24 relative overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
            <Building2 className="h-4 w-4 mr-2 text-yellow-400" />
            <span className="text-sm font-medium">Industries We Serve</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-black mb-8 leading-tight">
            Industries We{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Serve
            </span>
          </h1>
          <p className="text-xl lg:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed text-justify">
            Specialized IT solutions across diverse industries with deep understanding
            of unique challenges and regulatory requirements for digital transformation.
          </p>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full mb-6">
              <Zap className="h-4 w-4 mr-2 text-blue-600" />
              <span className="text-sm font-semibold text-blue-600">Our Industry Expertise</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6">
              Deep Domain Knowledge
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed text-justify">
              Proven experience across multiple industries with specialized solutions
              tailored to meet unique business requirements and regulatory standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-48">
                  <img
                    src={industry.image}
                    alt={industry.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback to a gradient background if image fails to load
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextElementSibling?.classList.remove('hidden');
                    }}
                  />
                  <div className="hidden absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                    <industry.icon className="h-16 w-16 text-white" />
                  </div>
                  <div className="absolute inset-0 bg-blue-900 bg-opacity-60 flex items-center justify-center">
                    <industry.icon className="h-16 w-16 text-white" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{industry.name}</h3>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed text-justify">
                    {industry.description}
                  </p>
                  <div className="space-y-2">
                    {industry.services.map((service, serviceIndex) => (
                      <div key={serviceIndex} className="flex items-center text-sm text-gray-700">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mr-2 flex-shrink-0"></div>
                        {service}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-black/20"></div>
          <div className="absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-8">
            Ready to Transform Your Industry?
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-4xl mx-auto leading-relaxed text-justify">
            Let's discuss how our industry-specific expertise can help you achieve
            your digital transformation goals and drive business success.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="https://wa.me/917880097779"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center px-8 py-4 bg-white text-blue-600 hover:bg-gray-100 font-bold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              Schedule Consultation
              <Zap className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
            <Link
              to="/services"
              className="inline-flex items-center px-8 py-4 border-2 border-white text-white hover:bg-white/10 font-bold rounded-xl transition-all duration-300 backdrop-blur-sm"
            >
              View Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* Get Connected Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <a
          href="https://wa.me/917880097779"
          target="_blank"
          rel="noopener noreferrer"
          className="group bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-4 rounded-full shadow-2xl hover:shadow-green-500/25 transition-all duration-300 transform hover:scale-110 flex items-center space-x-2"
        >
          <MessageCircle className="h-6 w-6" />
          <span className="hidden group-hover:block font-semibold">Get Connected</span>
        </a>
      </div>
    </div>
  );
};

export default Industries;