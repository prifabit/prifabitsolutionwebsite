import React from 'react';
import { Users, Target, Eye, Award, Globe, Lightbulb, CheckCircle, Zap } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'We strive for excellence in every project, delivering high-quality solutions that exceed expectations.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'We believe in the power of teamwork and close collaboration with our clients to achieve success.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We embrace cutting-edge technologies and innovative approaches to solve complex business challenges.'
    },
    {
      icon: Award,
      title: 'Integrity',
      description: 'We conduct business with honesty, transparency, and ethical practices in all our interactions.'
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
            <span className="text-sm font-medium">About PriFab IT Solutions</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-black mb-8 leading-tight">
            Transforming Businesses Through{' '}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Innovation
            </span>
          </h1>
          <p className="text-xl lg:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed text-justify">
            Forward-thinking IT solutions company with 20+ years of experience,
            helping businesses thrive in the digital age through innovative technology.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full mb-6">
                <Users className="h-4 w-4 mr-2 text-blue-600" />
                <span className="text-sm font-semibold text-blue-600">Our Journey</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-8">Our Story</h2>
              <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
                <p className="text-justify">
                  Founded in 2019, PriFab IT Solutions emerged from a vision to bridge the gap
                  between cutting-edge technology and practical business solutions. Our journey
                  began with a small team of passionate developers and has grown into a
                  comprehensive IT services company.
                </p>
                <p className="text-justify">
                  Over the years, we have successfully delivered 50+ projects across various
                  industries, helping businesses of all sizes leverage technology to achieve
                  their goals. Our commitment to excellence and innovation has earned us the
                  trust of clients worldwide.
                </p>
                <p className="text-justify">
                  Today, we continue to evolve and adapt to the ever-changing technology
                  landscape, ensuring our clients stay ahead of the curve with modern,
                  scalable, and secure solutions that drive business growth.
                </p>
              </div>

              {/* Key Achievements */}
              <div className="mt-8 space-y-4">
                {[
                  '50+ successful projects delivered',
                  '25+ satisfied clients worldwide',
                  '20+ years of combined experience',
                  '100% client satisfaction rate'
                ].map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-gray-700 font-medium">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Our office"
                className="rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-purple-100 rounded-full mb-6">
              <Target className="h-4 w-4 mr-2 text-purple-600" />
              <span className="text-sm font-semibold text-purple-600">Mission & Vision</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6">
              Our Purpose & Direction
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed text-justify">
              Guided by our mission and vision, we strive to create meaningful impact
              through technology innovation and exceptional service delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-200">
              <div className="flex items-center mb-8">
                <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mr-6 shadow-lg">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-3xl font-black text-gray-900">Our Mission</h3>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed text-justify">
                To empower businesses with innovative IT solutions that drive growth,
                efficiency, and competitive advantage. We are committed to delivering
                exceptional value through cutting-edge technology, expert consultation,
                and unwavering dedication to our clients' success.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-purple-200">
              <div className="flex items-center mb-8">
                <div className="bg-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mr-6 shadow-lg">
                  <Eye className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-3xl font-black text-gray-900">Our Vision</h3>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed text-justify">
                To be the leading IT solutions provider, recognized for our innovation,
                reliability, and transformative impact on businesses worldwide. We envision
                a future where technology seamlessly integrates with business processes
                to create unprecedented opportunities for growth and success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 bg-green-100 rounded-full mb-6">
              <Award className="h-4 w-4 mr-2 text-green-600" />
              <span className="text-sm font-semibold text-green-600">Core Values</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed text-justify">
              These values guide everything we do and shape our relationships with
              clients, partners, and team members, ensuring consistent excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 border border-gray-100 group"
              >
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-justify">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="py-24 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-black/20"></div>
          <div className="absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
            <Globe className="h-4 w-4 mr-2 text-yellow-400" />
            <span className="text-sm font-medium">Global Presence</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black mb-8">
            Local Expertise, Global Reach
          </h2>
          <p className="text-xl text-blue-100 max-w-4xl mx-auto leading-relaxed mb-12 text-justify">
            With offices in Nanded and Indore, we serve clients across India and globally,
            providing comprehensive support and leveraging our team's expertise to
            deliver solutions that meet local market needs and international standards.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
              <h3 className="text-2xl font-bold mb-4">Registered Office</h3>
              <p className="text-blue-100 text-left">
                G-01, Freedom Fighter Nagar<br />
                Near Water Tank, Nanded<br />
                Maharashtra - 431603
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
              <h3 className="text-2xl font-bold mb-4">Corporate Office</h3>
              <p className="text-blue-100 text-left">
                Office No : 202-B, Radhika Premier<br />
                Mahalaxmi Nagar Main Road, Indore 452010
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;