import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import { heroSlides } from '../components/HeroSlider/data/slides';
import { ArrowRight, CheckCircle, Users, Award, Globe, Code, Shield, Zap, Star, TrendingUp, Cpu, MessageCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

const Home = () => {
  const trackCTA = (action: string) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'cta_click', {
        event_category: 'Homepage',
        event_label: action,
        value: 1
      });
    }
  };

  const services = [
    {
      icon: Users,
      title: 'Staff Augmentation',
      description: 'Scale your team with expert developers and IT professionals on-demand for faster project delivery.',
      gradient: 'from-green-500 to-emerald-500',
      featured: true
    },
    {
      icon: Code,
      title: 'Custom Software Development',
      description: 'Tailored software solutions built to meet your specific business requirements and objectives.',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Cpu,
      title: 'Digital Transformation',
      description: 'Comprehensive digital transformation strategies to modernize your business operations and processes.',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: Shield,
      title: 'IT Consulting',
      description: 'Strategic technology guidance to optimize your IT infrastructure and drive digital transformation.',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      icon: Globe,
      title: 'Digital Marketing',
      description: 'Comprehensive digital marketing strategies to enhance your online presence and drive business growth.',
      gradient: 'from-indigo-500 to-purple-500'
    }
  ];

  // Updated technology arrangement with JavaScript and ROR in Languages section
  const technologyCategories = [
    {
      title: 'Frontend',
      technologies: [
        { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
        { name: 'Angular', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg' },
        { name: 'NextJS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
        { name: 'Vue.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg' }
      ]
    },
    {
      title: 'Backend',
      technologies: [
        { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
        { name: 'DotNet', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg' },
        { name: 'PHP', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
        { name: 'Laravel', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-plain.svg' }
      ]
    },
    {
      title: 'Languages',
      technologies: [
        { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
        { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
        { name: 'Java', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
        { name: 'ROR', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rails/rails-original-wordmark.svg' }
      ]
    },
    {
      title: 'Mobile',
      technologies: [
        { name: 'React Native', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
        { name: 'Flutter', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
        { name: 'iOS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg' },
        { name: 'Android', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg' }
      ]
    },
    {
      title: 'DevOps & AI',
      technologies: [
        { name: 'DevOps', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
        { name: 'AI/ML', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg' },
        { name: 'Kubernetes', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
        { name: 'Jenkins', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg' }
      ]
    }
  ];

  const stats = [
    { number: '50+', label: 'Projects Completed', icon: TrendingUp },
    { number: '25+', label: 'Happy Clients', icon: Users },
    { number: '20+', label: 'Years Experience', icon: Award },
    { number: '50+', label: 'Team Members', icon: Star }
  ];

  // Default clients data
  const defaultClients = [
    {
      id: '1',
      name: 'TechCorp Solutions',
      logo: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=200&h=100',
      industry: 'Technology'
    },
    {
      id: '2',
      name: 'HealthFirst Medical',
      logo: 'https://images.pexels.com/photos/3786126/pexels-photo-3786126.jpeg?auto=compress&cs=tinysrgb&w=200&h=100',
      industry: 'Healthcare'
    },
    {
      id: '3',
      name: 'FinanceMax Bank',
      logo: 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=200&h=100',
      industry: 'Finance'
    },
    {
      id: '4',
      name: 'EduLearn Platform',
      logo: 'https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=200&h=100',
      industry: 'Education'
    },
    {
      id: '5',
      name: 'RetailPro Systems',
      logo: 'https://images.pexels.com/photos/3769747/pexels-photo-3769747.jpeg?auto=compress&cs=tinysrgb&w=200&h=100',
      industry: 'Retail'
    },
    {
      id: '6',
      name: 'ManufacturingPlus',
      logo: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=200&h=100',
      industry: 'Manufacturing'
    }
  ];

  const [clients, setClients] = useState(defaultClients);

  // Load clients from Supabase and sync with localStorage
  useEffect(() => {
    const loadClientsFromSupabase = async () => {
      try {
        const { data, error } = await supabase
          .from('clients')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;

        if (data && data.length > 0) {
          const formattedClients = data.map(client => ({
            id: client.id,
            name: client.name,
            industry: client.industry,
            logo: client.logo,
            description: client.description,
            createdAt: new Date(client.created_at).toLocaleDateString()
          }));
          setClients(formattedClients);
          // Sync to localStorage
          localStorage.setItem('adminClients', JSON.stringify(formattedClients));
        } else {
          // If no clients in Supabase, check localStorage
          const savedClients = localStorage.getItem('adminClients');
          if (savedClients) {
            try {
              const parsedClients = JSON.parse(savedClients);
              if (Array.isArray(parsedClients)) {
                setClients(parsedClients);
              }
            } catch (error) {
              console.error('Error parsing saved clients:', error);
            }
          }
        }
      } catch (error) {
        console.error('Error loading clients from Supabase:', error);
        // Fall back to localStorage
        const savedClients = localStorage.getItem('adminClients');
        if (savedClients) {
          try {
            const parsedClients = JSON.parse(savedClients);
            if (Array.isArray(parsedClients)) {
              setClients(parsedClients);
            }
          } catch (error) {
            console.error('Error parsing saved clients:', error);
          }
        }
      }
    };

    loadClientsFromSupabase();
  }, []);

  return (
    <>
      <div className="min-h-screen">
        {/* Hero Slider */}
        <HeroSlider
          slides={heroSlides}
          autoplayInterval={5000}
          onSlideChange={(slideIndex) => {
            // Optional: track slide changes
            if (typeof window !== 'undefined' && window.gtag) {
              window.gtag('event', 'slide_change', {
                event_category: 'Hero Slider',
                event_label: `Slide ${slideIndex + 1}`,
                value: slideIndex + 1
              });
            }
          }}
        />

        {/* Stats Section */}
        <section className="py-16 lg:py-20 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="inline-flex items-center justify-center w-12 h-12 lg:w-16 lg:h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    <stat.icon className="h-6 w-6 lg:h-8 lg:w-8 text-white" />
                  </div>
                  <div className="text-3xl lg:text-4xl xl:text-5xl font-black text-gray-900 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-semibold text-sm lg:text-base">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section with Staff Augmentation Highlight */}
        <section className="py-20 lg:py-24 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 lg:mb-20">
              <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full mb-6">
                <Zap className="h-4 w-4 mr-2 text-blue-600" />
                <span className="text-sm font-semibold text-blue-600">Our Services</span>
              </div>
              <h2 className="text-3xl lg:text-4xl xl:text-5xl font-black text-gray-900 mb-6">
                Comprehensive IT Solutions
              </h2>
              <p className="text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed text-justify">
                From staff augmentation to custom development, we deliver end-to-end
                technology solutions that drive business success and digital transformation.
              </p>
            </div>

            {/* Updated Services Grid Layout with Staff Augmentation Featured */}
            <div className="space-y-8">
              {/* Featured Service - Staff Augmentation */}
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-8 text-white shadow-2xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                      <Users className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-black mb-4">Staff Augmentation</h3>
                    <p className="text-green-100 text-lg mb-6 leading-relaxed text-justify">
                      Scale your team with expert developers and IT professionals on-demand.
                      Reduce hiring costs by 60% and accelerate project delivery with our pre-vetted talent pool.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Link
                        to="/staff-augmentation"
                        onClick={() => trackCTA('Services - Staff Augmentation')}
                        className="inline-flex items-center px-6 py-3 bg-white text-green-600 hover:bg-gray-100 font-bold rounded-lg transition-all duration-300"
                      >
                        Hire Developers
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                      <a
                        href="https://wa.me/917880097779"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackCTA('WhatsApp - Free Consultation')}
                        className="inline-flex items-center px-6 py-3 border-2 border-white text-white hover:bg-white/10 font-bold rounded-lg transition-all duration-300"
                      >
                        Free Consultation
                      </a>
                    </div>
                  </div>
                  <div className="hidden lg:block">
                    <img
                      src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=600"
                      alt="Staff Augmentation"
                      loading="lazy"
                      className="rounded-xl shadow-lg"
                    />
                  </div>
                </div>
              </div>

              {/* Regular Services Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                {services.slice(1).map((service, index) => (
                  <div
                    key={index}
                    className="group bg-white p-6 lg:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 border border-gray-100"
                  >
                    <div className={`w-12 h-12 lg:w-16 lg:h-16 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <service.icon className="h-6 w-6 lg:h-8 lg:w-8 text-white" />
                    </div>
                    <h3 className="text-lg lg:text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-justify text-sm lg:text-base">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Clients Section */}
        <section className="py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 lg:mb-16">
              <div className="inline-flex items-center px-4 py-2 bg-purple-100 rounded-full mb-6">
                <Globe className="h-4 w-4 mr-2 text-purple-600" />
                <span className="text-sm font-semibold text-purple-600">Our Clients</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-black text-gray-900 mb-6">
                Trusted by Industry Leaders
              </h2>
              <p className="text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed text-justify">
                We're proud to work with innovative companies across various industries,
                helping them achieve their digital transformation goals and business success.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-8">
              {clients.map((client, index) => (
                <div
                  key={index}
                  className="bg-gray-50 p-4 lg:p-6 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center group border border-gray-100"
                >
                  <div className="w-12 h-12 lg:w-16 lg:h-16 bg-white rounded-xl flex items-center justify-center mb-4 overflow-hidden shadow-sm group-hover:shadow-md transition-shadow duration-300">
                    <img
                      src={client.logo}
                      alt={client.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.nextElementSibling?.classList.remove('hidden');
                      }}
                    />
                    <div className="hidden w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                      <span className="text-white font-bold text-xs">
                        {client.name.split(' ').map(word => word[0]).join('')}
                      </span>
                    </div>
                  </div>
                  <h3 className="font-bold text-gray-900 text-xs lg:text-sm mb-1">{client.name}</h3>
                  <p className="text-xs text-gray-500">{client.industry}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technology Stack - Optimized and Compact */}
        <section className="py-16 lg:py-20 bg-gradient-to-br from-gray-900 to-blue-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 lg:mb-16">
              <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6">
                <Code className="h-4 w-4 mr-2 text-blue-400" />
                <span className="text-sm font-semibold text-blue-400">Technology Stack</span>
              </div>
              <h2 className="text-3xl lg:text-4xl xl:text-5xl font-black mb-6">
                Industry-Leading Technologies
              </h2>
              <p className="text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed text-justify">
                Our expertise spans across modern frameworks and platforms to deliver
                cutting-edge solutions that drive innovation and business growth.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8">
              {technologyCategories.map((category, categoryIndex) => (
                <div key={categoryIndex} className="text-center">
                  <h3 className="text-base lg:text-lg font-bold text-white mb-4 lg:mb-6">{category.title}</h3>
                  <div className="space-y-3 lg:space-y-4">
                    {category.technologies.map((tech, techIndex) => (
                      <div
                        key={techIndex}
                        className="group bg-white/10 backdrop-blur-sm p-3 lg:p-4 rounded-lg hover:bg-white/20 transition-all duration-300 border border-white/20 hover:border-white/40 hover:scale-105"
                      >
                        <div className="w-6 h-6 lg:w-8 lg:h-8 mx-auto mb-2 flex items-center justify-center">
                          <img
                            src={tech.logo}
                            alt={tech.name}
                            loading="lazy"
                            className="w-full h-full object-contain filter brightness-0 invert group-hover:filter-none transition-all duration-300"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                              e.currentTarget.nextElementSibling?.classList.remove('hidden');
                            }}
                          />
                          <div className="hidden w-full h-full bg-gradient-to-br from-blue-400 to-purple-400 rounded flex items-center justify-center">
                            <span className="text-white font-bold text-xs">
                              {tech.name.split(' ').map(word => word[0]).join('')}
                            </span>
                          </div>
                        </div>
                        <span className="text-white font-medium text-xs lg:text-sm block">{tech.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 lg:py-24 bg-gradient-to-br from-gray-50 to-purple-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center px-4 py-2 bg-purple-100 rounded-full mb-6">
                  <Award className="h-4 w-4 mr-2 text-purple-600" />
                  <span className="text-sm font-semibold text-purple-600">Why Choose Us</span>
                </div>
                <h2 className="text-3xl lg:text-4xl xl:text-5xl font-black text-gray-900 mb-6 lg:mb-8">
                  Excellence in Every Project
                </h2>
                <div className="space-y-4 lg:space-y-6">
                  {[
                    'Expert team with 20+ years of industry experience',
                    'Agile development methodology for faster delivery',
                    '24/7 support and maintenance services',
                    'Competitive pricing with transparent billing',
                    'Proven track record with 50+ successful projects',
                    'Focus on scalable and maintainable solutions'
                  ].map((item, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-5 h-5 lg:w-6 lg:h-6 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <CheckCircle className="h-3 w-3 lg:h-4 lg:w-4 text-white" />
                      </div>
                      <span className="text-gray-700 text-base lg:text-lg font-medium text-justify">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Team collaboration"
                  loading="lazy"
                  className="rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl"></div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-24 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-full h-full bg-black/20"></div>
            <div className="absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-black text-white mb-6 lg:mb-8">
              Ready to Transform Your Business?
            </h2>
            <p className="text-lg lg:text-xl text-blue-100 mb-8 lg:mb-12 max-w-4xl mx-auto leading-relaxed text-justify">
              Let's discuss how our IT solutions can help you achieve your business goals
              and drive digital transformation. Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 lg:gap-6 justify-center">
              <a
                href="https://wa.me/917880097779"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackCTA('WhatsApp - Start Your Project')}
                className="group inline-flex items-center justify-center px-6 lg:px-8 py-3 lg:py-4 bg-white text-blue-600 hover:bg-gray-100 font-bold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-xl"
              >
                Start Your Project
                <ArrowRight className="ml-2 h-4 w-4 lg:h-5 lg:w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
              <Link
                to="/about"
                onClick={() => trackCTA('CTA - Learn More')}
                className="inline-flex items-center justify-center px-6 lg:px-8 py-3 lg:py-4 border-2 border-white text-white hover:bg-white/10 font-bold rounded-xl transition-all duration-300 backdrop-blur-sm"
              >
                Learn More About Us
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
            onClick={() => trackCTA('WhatsApp Chat')}
            className="group bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-3 lg:p-4 rounded-full shadow-2xl hover:shadow-green-500/25 transition-all duration-300 transform hover:scale-110 flex items-center space-x-2"
          >
            <MessageCircle className="h-5 w-5 lg:h-6 lg:w-6" />
            <span className="hidden group-hover:block font-semibold text-sm lg:text-base">Get Connected</span>
          </a>
        </div>
      </div>
    </>
  );
};

export default Home;