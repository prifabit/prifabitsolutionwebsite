import { Helmet } from 'react-helmet-async';
import { Package, ShoppingCart, Users, GraduationCap, UserCheck, Receipt, Zap, MessageCircle, ArrowRight, CheckCircle, Bot, Brain, MessageSquare } from 'lucide-react';

const Products = () => {
  const trackCTA = (action: string) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'cta_click', {
        event_category: 'Products',
        event_label: action,
        value: 1
      });
    }
  };

  const products = [
    {
      id: 'vansales',
      icon: ShoppingCart,
      title: 'VanSales AI',
      subtitle: 'AI-Powered Mobile Sales Management',
      description: 'Revolutionary mobile sales solution with integrated AI bots for instant inventory queries, real-time tracking, and intelligent sales analytics.',
      features: [
        'AI Bots for instant inventory queries',
        'Real-time inventory tracking with AI alerts',
        'Intelligent route optimization',
        'Smart customer relationship management',
        'AI-powered sales analytics and reporting',
        'Offline capability with cloud sync',
        'GPS tracking and geofencing',
        'Automated payment processing'
      ],
      benefits: [
        'Increase sales efficiency by 40% with AI automation',
        'Reduce order processing time with bot assistance',
        'Improve customer satisfaction with instant AI support',
        'Real-time business insights with AI analytics'
      ],
      aiFeatures: [
        'Instant inventory queries via messaging bots',
        'AI-powered sales team communication',
        'AI-powered stock level predictions',
        'Intelligent customer behavior analysis',
        'Automated sales report generation'
      ],
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
      gradient: 'from-blue-500 to-cyan-500',
      featured: true
    },
    {
      id: 'merchandising',
      icon: Package,
      title: 'Merchandising Platform',
      subtitle: 'Visual Merchandising Solution',
      description: 'Advanced merchandising platform for retail chains, brand management, and visual compliance with AI-powered insights.',
      features: [
        'AI-powered planogram management',
        'Visual compliance monitoring with ML',
        'Intelligent inventory optimization',
        'Brand consistency tracking',
        'Photo verification with AI analysis',
        'Smart task management',
        'Performance analytics dashboard',
        'Multi-location support'
      ],
      benefits: [
        'Ensure brand compliance with AI monitoring',
        'Optimize product placement with ML insights',
        'Increase sales conversion through smart layouts',
        'Streamline operations with automation'
      ],
      image: 'https://images.pexels.com/photos/3769747/pexels-photo-3769747.jpeg?auto=compress&cs=tinysrgb&w=800',
      gradient: 'from-purple-500 to-pink-500',
      featured: true
    },
    {
      id: 'hrms',
      icon: Users,
      title: 'HRMS',
      subtitle: 'Human Resource Management',
      description: 'Complete HR solution for employee lifecycle management, payroll, and organizational efficiency.',
      features: [
        'Employee onboarding automation',
        'Payroll management system',
        'Attendance tracking with biometrics',
        'Performance evaluation tools',
        'Leave management system',
        'Document management portal',
        'Compliance reporting dashboard',
        'Employee self-service portal'
      ],
      benefits: [
        'Streamline HR processes with automation',
        'Improve employee satisfaction',
        'Ensure compliance with regulations',
        'Reduce administrative costs significantly'
      ],
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      id: 'admission-fees',
      icon: GraduationCap,
      title: 'Smart Admission & Fees Management',
      subtitle: 'AI-Enhanced Educational Institution Management',
      description: 'Comprehensive solution for educational institutions with AI bots for student support, automated fee management, and intelligent query handling.',
      features: [
        'AI Bots for student support',
        'Online admission portal with AI assistance',
        'Automated fee collection and tracking',
        'Student information system',
        'AI-powered academic management',
        'Parent communication platform',
        'Examination management system',
        'Certificate generation automation'
      ],
      benefits: [
        'Simplify admission process with AI guidance',
        'Automate fee collection with smart reminders',
        'Improve parent engagement through bots',
        'Enhance academic efficiency with AI insights'
      ],
      aiFeatures: [
        'Instant admission inquiry responses',
        'Automated fee notification system',
        'AI-powered student query resolution',
        'Intelligent fee reminder system',
        'Automated academic progress tracking'
      ],
      image: 'https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=800',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      id: 'crm',
      icon: UserCheck,
      title: 'CRM',
      subtitle: 'Customer Relationship Management',
      description: 'Advanced CRM platform to manage customer relationships, sales pipeline, and business growth.',
      features: [
        'Lead management system',
        'Sales pipeline tracking',
        'Customer communication hub',
        'Task automation engine',
        'Sales forecasting tools',
        'Integration capabilities',
        'Mobile accessibility',
        'Analytics dashboard'
      ],
      benefits: [
        'Increase sales conversion rates',
        'Improve customer retention',
        'Streamline sales processes',
        'Make data-driven decisions'
      ],
      image: 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800',
      gradient: 'from-indigo-500 to-purple-500'
    },
    {
      id: 'billing',
      icon: Receipt,
      title: 'Billing Software',
      subtitle: 'Invoice & Billing Management',
      description: 'Professional billing and invoicing solution for businesses of all sizes with compliance management.',
      features: [
        'Invoice generation system',
        'Payment tracking dashboard',
        'Customer management portal',
        'Financial reporting tools',
        'Multi-currency support',
        'Cloud synchronization',
        'Tax calculation automation',
        'Recurring billing setup'
      ],
      benefits: [
        'Faster invoice processing',
        'Compliance assurance',
        'Improved cash flow management',
        'Reduced manual errors'
      ],
      image: 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=800',
      gradient: 'from-teal-500 to-blue-500'
    }
  ];

  const featuredProducts = products.filter(product => product.featured);
  const regularProducts = products.filter(product => !product.featured);

  return (
    <>
      <Helmet>
        <title>AI-Powered Software Products - VanSales, HRMS, CRM | PriFab IT</title>
        <meta name="description" content="Innovative AI-powered software products including VanSales with intelligent bots, Smart Admission Management, HRMS, CRM, and billing solutions." />
        <meta name="keywords" content="AI software products, VanSales, HRMS, CRM, admission management, billing software, AI chatbots" />
      </Helmet>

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
              <Package className="h-4 w-4 mr-2 text-yellow-400" />
              <span className="text-sm font-medium">AI-Powered Products</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Innovative <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">AI Products</span>
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed text-justify">
              Discover our comprehensive suite of AI-powered software products designed to streamline 
              business operations, enhance productivity, and drive digital transformation with intelligent automation.
            </p>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full mb-6">
                <Bot className="h-4 w-4 mr-2 text-blue-600" />
                <span className="text-sm font-semibold text-blue-600">AI-Powered Solutions</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6">
                Flagship AI Products
              </h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed text-justify">
                Our most advanced AI-powered products featuring intelligent bots, machine learning analytics, 
                and automated decision-making capabilities that have transformed businesses across various industries.
              </p>
            </div>

            <div className="space-y-24">
              {featuredProducts.map((product, index) => (
                <div
                  key={index}
                  id={product.id}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
                    index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                  }`}
                >
                  <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                    <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                      <div className={`w-16 h-16 bg-gradient-to-br ${product.gradient} rounded-2xl flex items-center justify-center mb-8 shadow-lg`}>
                        <product.icon className="h-8 w-8 text-white" />
                      </div>
                      <div className="mb-6">
                        <h3 className="text-3xl lg:text-4xl font-black text-gray-900 mb-2">{product.title}</h3>
                        <p className="text-lg text-blue-600 font-semibold">{product.subtitle}</p>
                      </div>
                      <p className="text-gray-600 text-lg mb-8 leading-relaxed text-justify">
                        {product.description}
                      </p>
                      
                      {/* AI Features Highlight */}
                      {product.aiFeatures && (
                        <div className="mb-8 bg-gradient-to-r from-purple-50 to-blue-50 p-6 rounded-xl border border-purple-200">
                          <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                            <Brain className="h-5 w-5 mr-2 text-purple-600" />
                            AI Features:
                          </h4>
                          <div className="grid grid-cols-1 gap-3">
                            {product.aiFeatures.map((feature, featureIndex) => (
                              <div key={featureIndex} className="flex items-center text-gray-700">
                                <Bot className="w-4 h-4 text-purple-500 mr-3 flex-shrink-0" />
                                <span className="text-sm font-medium">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="mb-8">
                        <h4 className="text-xl font-bold text-gray-900 mb-4">Key Features:</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {product.features.map((feature, featureIndex) => (
                            <div key={featureIndex} className="flex items-center text-gray-700">
                              <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                              <span className="text-sm font-medium">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mb-8">
                        <h4 className="text-xl font-bold text-gray-900 mb-4">Benefits:</h4>
                        <ul className="space-y-2">
                          {product.benefits.map((benefit, benefitIndex) => (
                            <li key={benefitIndex} className="flex items-center text-gray-700">
                              <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mr-4 flex-shrink-0"></div>
                              <span className="font-medium">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4">
                        <a
                          href="https://wa.me/917880097779"
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackCTA(`WhatsApp - Request AI Demo - ${product.title}`)}
                          className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg text-center"
                        >
                          Request AI Demo
                        </a>
                        <a
                          href="https://wa.me/917880097779"
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackCTA(`WhatsApp - Get Quote - ${product.title}`)}
                          className="flex-1 border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 text-center"
                        >
                          Get Quote
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                    <div className="relative">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-r ${product.gradient.replace('from-', 'from-').replace('to-', 'to-')}/20 rounded-2xl`}></div>
                      
                      {/* AI Badge */}
                      <div className="absolute top-4 right-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center">
                        <Bot className="h-4 w-4 mr-2" />
                        AI-Powered
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Regular Products Grid */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <div className="inline-flex items-center px-4 py-2 bg-purple-100 rounded-full mb-6">
                <Package className="h-4 w-4 mr-2 text-purple-600" />
                <span className="text-sm font-semibold text-purple-600">Complete Suite</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6">
                Business Solutions
              </h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed text-justify">
                Comprehensive software solutions designed to address specific 
                business needs and industry requirements with modern technology.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {regularProducts.map((product, index) => (
                <div
                  key={index}
                  className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 border border-gray-100"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${product.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <product.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                      {product.title}
                    </h3>
                    <p className="text-blue-600 font-semibold">{product.subtitle}</p>
                  </div>
                  <p className="text-gray-600 leading-relaxed text-justify mb-6">
                    {product.description}
                  </p>
                  
                  {/* AI Features for Admission & Fees Management */}
                  {product.aiFeatures && (
                    <div className="mb-6 bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-lg border border-purple-200">
                      <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                        <MessageSquare className="h-4 w-4 mr-2 text-purple-600" />
                        AI Bot Features:
                      </h4>
                      <div className="space-y-2">
                        {product.aiFeatures.slice(0, 3).map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center text-gray-700">
                            <Bot className="w-3 h-3 text-purple-500 mr-2 flex-shrink-0" />
                            <span className="text-xs">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="mb-6">
                    <h4 className="text-lg font-bold text-gray-900 mb-3">Key Features:</h4>
                    <div className="space-y-2">
                      {product.features.slice(0, 4).map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-gray-700">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href="https://wa.me/917880097779"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackCTA(`WhatsApp - Learn More - ${product.title}`)}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 text-center text-sm"
                    >
                      Learn More
                    </a>
                    <a
                      href="https://wa.me/917880097779"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackCTA(`WhatsApp - Get Quote - ${product.title}`)}
                      className="flex-1 border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 text-center text-sm"
                    >
                      Get Quote
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AI Technology Showcase */}
        <section className="py-24 bg-gradient-to-br from-purple-900 to-blue-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6">
                <Brain className="h-4 w-4 mr-2 text-purple-400" />
                <span className="text-sm font-semibold text-purple-400">AI Technology</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-black mb-6">
                Powered by Advanced AI
              </h2>
              <p className="text-xl text-purple-100 max-w-4xl mx-auto leading-relaxed text-justify">
                Our products leverage cutting-edge artificial intelligence, machine learning, 
                and natural language processing to deliver intelligent automation and insights.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <MessageSquare className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Intelligent Bots</h3>
                <p className="text-purple-100 leading-relaxed text-justify">
                  Advanced messaging bots powered by NLP for instant customer support, 
                  query resolution, and automated business processes.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
                <div className="bg-gradient-to-r from-blue-500 to-cyan-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <Brain className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Machine Learning</h3>
                <p className="text-purple-100 leading-relaxed text-justify">
                  Advanced ML algorithms for predictive analytics, pattern recognition, 
                  and intelligent decision-making across all business operations.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <Zap className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Smart Automation</h3>
                <p className="text-purple-100 leading-relaxed text-justify">
                  Intelligent process automation that learns from user behavior and 
                  continuously optimizes workflows for maximum efficiency.
                </p>
              </div>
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
              Ready to Experience AI-Powered Solutions?
            </h2>
            <p className="text-xl text-blue-100 mb-12 max-w-4xl mx-auto leading-relaxed text-justify">
              Discover how our AI-powered products can revolutionize your business operations, 
              boost productivity, and drive growth. Contact us for a personalized AI demo.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="https://wa.me/917880097779"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackCTA('WhatsApp - Schedule AI Demo')}
                className="group inline-flex items-center px-8 py-4 bg-white text-blue-600 hover:bg-gray-100 font-bold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-xl"
              >
                Schedule AI Demo
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
              <a
                href="https://wa.me/917880097779"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackCTA('WhatsApp - Get Custom AI Quote')}
                className="inline-flex items-center px-8 py-4 border-2 border-white text-white hover:bg-white/10 font-bold rounded-xl transition-all duration-300 backdrop-blur-sm"
              >
                Get Custom AI Quote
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
            onClick={() => trackCTA('WhatsApp Chat')}
            className="group bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-4 rounded-full shadow-2xl hover:shadow-green-500/25 transition-all duration-300 transform hover:scale-110 flex items-center space-x-2"
          >
            <MessageCircle className="h-6 w-6" />
            <span className="hidden group-hover:block font-semibold">Get Connected</span>
          </a>
        </div>
      </div>
    </>

  );
};

export default Products;