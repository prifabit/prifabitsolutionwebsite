import React from 'react';
import { Code, Users, Shield, Smartphone, Database, Zap, Settings, Globe, Monitor, Cpu, MessageCircle, Brain } from 'lucide-react';


const Services = () => {
  const mainServices = [
    {
      id: 'custom-development',
      icon: Code,
      title: 'Custom Software Development',
      description: 'End-to-end software development services tailored to your specific business requirements.',
      features: [
        'Web Application Development',
        'Mobile App Development',
        'Desktop Applications',
        'API Development & Integration',
        'Legacy System Modernization',
        'Ecommerce Development'
      ],
      technologies: ['React', 'Node.js', 'Python', 'Java', 'Flutter', '.NET']
    },
    {
      id: 'ai-ml',
      icon: Brain,
      title: 'AI & Machine Learning',
      description: 'Cutting-edge artificial intelligence and machine learning solutions to unlock data insights and automate intelligent processes.',
      features: [
        'Machine Learning Model Development',
        'Natural Language Processing (NLP)',
        'Computer Vision Solutions',
        'Predictive Analytics',
        'AI-Powered Automation',
        'Deep Learning Applications'
      ],
      technologies: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'OpenAI', 'Keras']
    },
    {
      id: 'digital-transformation',
      icon: Cpu,
      title: 'Digital Transformation',
      description: 'Comprehensive digital transformation strategies to modernize your business operations and processes.',
      features: [
        'Business Process Automation',
        'Legacy System Modernization',
        'Digital Strategy Consulting',
        'Change Management',
        'Technology Integration'
      ],
      technologies: ['Cloud Platforms', 'AI/ML', 'IoT', 'Analytics', 'Automation', 'Integration']
    },
    {
      id: 'staff-augmentation',
      icon: Users,
      title: 'Staff Augmentation',
      description: 'Skilled IT professionals to extend your team capabilities and accelerate project delivery.',
      features: [
        'Dedicated Development Teams',
        'Project-based Resources',
        'Technical Leadership',
        'Quality Assurance',
        'Long-term Partnerships'
      ],
      technologies: ['Full-Stack', 'Frontend', 'Backend', 'DevOps', 'QA', 'UI/UX']
    },
    {
      id: 'it-consulting',
      icon: Shield,
      title: 'IT Consulting',
      description: 'Strategic technology guidance to optimize your IT infrastructure and drive digital transformation.',
      features: [
        'Technology Strategy',
        'Digital Transformation',
        'Architecture Design',
        'Security Assessment',
        'Performance Optimization'
      ],
      technologies: ['Enterprise Architecture', 'Security', 'Performance', 'Scalability']
    },
    {
      id: 'digital-marketing',
      icon: Globe,
      title: 'Digital Marketing',
      description: 'Comprehensive digital marketing strategies to enhance your online presence and drive business growth.',
      features: [
        'Search Engine Optimization (SEO)',
        'Social Media Marketing',
        'Pay-Per-Click (PPC) Advertising',
        'Content Marketing',
        'Email Marketing',
        'Analytics & Reporting'
      ],
      technologies: ['Google Analytics', 'SEO Tools', 'Social Media Platforms', 'Marketing Automation']
    }
  ];

  const additionalServices = [
    {
      icon: Smartphone,
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile applications for iOS and Android.'
    },
    {
      icon: Database,
      title: 'Data Solutions',
      description: 'Data analytics, warehousing, and business intelligence solutions.'
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Application and infrastructure performance tuning and optimization.'
    },
    {
      icon: Settings,
      title: 'Maintenance & Support',
      description: '24/7 technical support and ongoing maintenance services.'
    },
    {
      icon: Globe,
      title: 'Cloud Solutions',
      description: 'Cloud migration, infrastructure, and scalable cloud-based solutions.'
    },
    {
      icon: Monitor,
      title: 'Quality Assurance',
      description: 'Comprehensive testing services to ensure software quality and reliability.'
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
            <Zap className="h-4 w-4 mr-2 text-yellow-400" />
            <span className="text-sm font-medium">Comprehensive IT Solutions</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-black mb-8 leading-tight">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Services</span>
          </h1>
          <p className="text-xl lg:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed text-justify">
            Comprehensive IT solutions designed to accelerate your business growth
            and digital transformation journey with cutting-edge technology.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full mb-6">
              <Code className="h-4 w-4 mr-2 text-blue-600" />
              <span className="text-sm font-semibold text-blue-600">Core Services</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6">
              Flagship Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed text-justify">
              Our flagship services that form the foundation of our IT solutions portfolio,
              designed to drive innovation and business success.
            </p>
          </div>

          <div className="space-y-24">
            {mainServices.map((service, index) => (
              <div
                key={index}
                id={service.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                  }`}
              >
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                    <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-lg">
                      <service.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-3xl lg:text-4xl font-black text-gray-900 mb-6">{service.title}</h3>
                    <p className="text-gray-600 text-lg mb-8 leading-relaxed text-justify">
                      {service.description}
                    </p>

                    <div className="mb-8">
                      <h4 className="text-xl font-bold text-gray-900 mb-4">Key Features:</h4>
                      <ul className="space-y-3">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center text-gray-700">
                            <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mr-4 flex-shrink-0"></div>
                            <span className="font-medium">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xl font-bold text-gray-900 mb-4">Technologies:</h4>
                      <div className="flex flex-wrap gap-3">
                        {service.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 rounded-full text-sm font-semibold border border-blue-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                  <div className="relative">
                    <img
                      src={`https://images.pexels.com/photos/${index === 0 ? '3861969' :
                          index === 1 ? '8386440' :
                            index === 2 ? '3184287' :
                              index === 3 ? '3184292' :
                                index === 4 ? '4164418' :
                                  index === 5 ? '3184465' : '3861969'
                        }/pexels-photo-${index === 0 ? '3861969' :
                          index === 1 ? '8386440' :
                            index === 2 ? '3184287' :
                              index === 3 ? '3184292' :
                                index === 4 ? '4164418' :
                                  index === 5 ? '3184465' : '3861969'
                        }.jpeg?auto=compress&cs=tinysrgb&w=800&h=600`}
                      alt={service.title}
                      className="rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500 w-full h-96 object-cover"
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800&h=600';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 bg-purple-100 rounded-full mb-6">
              <Settings className="h-4 w-4 mr-2 text-purple-600" />
              <span className="text-sm font-semibold text-purple-600">Additional Services</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6">
              Specialized Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed text-justify">
              Specialized services to complement our core offerings and provide
              comprehensive IT solutions tailored to your unique needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {additionalServices.map((service, index) => (
              <div
                key={index}
                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 border border-gray-100 hover:border-blue-200"
              >
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <service.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-justify">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 relative overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-black/20"></div>
          <div className="absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
              <Zap className="h-4 w-4 mr-2 text-yellow-400" />
              <span className="text-sm font-medium">Our Process</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black mb-6">
              Development Methodology
            </h2>
            <p className="text-xl text-blue-100 max-w-4xl mx-auto leading-relaxed text-justify">
              We follow a proven methodology to ensure successful project delivery
              and client satisfaction with transparent communication throughout.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Discovery & Analysis',
                description: 'Deep understanding of your requirements, business goals, and technical challenges',
                icon: '🔍'
              },
              {
                step: '02',
                title: 'Strategic Planning',
                description: 'Creating detailed project roadmap, timeline, and resource allocation strategy',
                icon: '📋'
              },
              {
                step: '03',
                title: 'Agile Development',
                description: 'Iterative development with regular updates, feedback loops, and quality assurance',
                icon: '⚡'
              },
              {
                step: '04',
                title: 'Delivery & Support',
                description: 'Comprehensive testing, seamless deployment, and ongoing maintenance support',
                icon: '🚀'
              }
            ].map((phase, index) => (
              <div key={index} className="text-center group">
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
                  <div className="text-4xl mb-4">{phase.icon}</div>
                  <div className="bg-white text-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-black shadow-lg group-hover:scale-110 transition-transform duration-300">
                    {phase.step}
                  </div>
                  <h3 className="text-xl font-bold mb-4">{phase.title}</h3>
                  <p className="text-blue-100 leading-relaxed text-justify">{phase.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-gray-900 to-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-black mb-8">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-4xl mx-auto leading-relaxed text-justify">
            Let's discuss how our comprehensive IT services can help you achieve your business goals
            and drive digital transformation. Contact us today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="https://wa.me/917880097779"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center px-8 py-4 bg-white text-blue-600 hover:bg-gray-100 font-bold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              Start Your Project
              <Zap className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
            <a
              href="https://wa.me/917880097779"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 border-2 border-white text-white hover:bg-white/10 font-bold rounded-xl transition-all duration-300 backdrop-blur-sm"
            >
              Schedule Consultation
            </a>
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

export default Services;