import React from 'react';

import { Helmet } from 'react-helmet-async';
import { Users, Code, Globe, CheckCircle, ArrowRight, MessageCircle, Clock, Award, TrendingUp, Target, Briefcase, Star } from 'lucide-react';

const StaffAugmentation = () => {
  const trackCTA = (action: string) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'cta_click', {
        event_category: 'Staff Augmentation',
        event_label: action,
        value: 1
      });
    }
  };

  const roles = [
    {
      title: 'Full-Stack Developers',
      description: 'Expert developers proficient in modern frameworks like React, Node.js, Python, and cloud technologies.',
      skills: ['React/Angular/Vue.js', 'Node.js/Python/Java', 'Cloud Platforms', 'Database Design'],
      experience: '3-10+ years',
      availability: 'Immediate'
    },
    {
      title: 'AI/ML Engineers',
      description: 'Specialists in artificial intelligence, machine learning, and data science with proven track records.',
      skills: ['TensorFlow/PyTorch', 'Python/R', 'Data Science', 'NLP/Computer Vision'],
      experience: '2-8+ years',
      availability: 'Immediate'
    },
    {
      title: 'DevOps Engineers',
      description: 'Infrastructure experts skilled in CI/CD, containerization, and cloud architecture.',
      skills: ['Docker/Kubernetes', 'AWS/Azure/GCP', 'CI/CD Pipelines', 'Infrastructure as Code'],
      experience: '3-8+ years',
      availability: 'Immediate'
    },
    {
      title: 'Mobile Developers',
      description: 'Native and cross-platform mobile app developers for iOS and Android platforms.',
      skills: ['React Native/Flutter', 'iOS/Android Native', 'Mobile UI/UX', 'App Store Optimization'],
      experience: '2-7+ years',
      availability: 'Immediate'
    },
    {
      title: 'UI/UX Designers',
      description: 'Creative designers focused on user experience and modern interface design.',
      skills: ['Figma/Adobe XD', 'User Research', 'Prototyping', 'Design Systems'],
      experience: '2-6+ years',
      availability: 'Immediate'
    },
    {
      title: 'QA Engineers',
      description: 'Quality assurance specialists ensuring robust and reliable software delivery.',
      skills: ['Test Automation', 'Manual Testing', 'Performance Testing', 'API Testing'],
      experience: '2-6+ years',
      availability: 'Immediate'
    }
  ];

  const benefits = [
    {
      icon: Clock,
      title: 'Rapid Scaling',
      description: 'Scale your team up or down quickly based on project requirements and business needs.'
    },
    {
      icon: Award,
      title: 'Pre-vetted Talent',
      description: 'Access to thoroughly screened professionals with proven expertise and track records.'
    },
    {
      icon: TrendingUp,
      title: 'Cost Effective',
      description: 'Reduce hiring costs and overhead while maintaining high-quality development standards.'
    },
    {
      icon: Target,
      title: 'Domain Expertise',
      description: 'Specialists with deep knowledge in specific technologies and industry verticals.'
    },
    {
      icon: Globe,
      title: 'Global Talent Pool',
      description: 'Access to international talent with diverse perspectives and cutting-edge skills.'
    },
    {
      icon: Briefcase,
      title: 'Flexible Engagement',
      description: 'Choose from various engagement models: project-based, dedicated teams, or hourly.'
    }
  ];

  const engagementModels = [
    {
      title: 'Dedicated Teams',
      description: 'Full-time dedicated teams working exclusively on your projects with long-term commitment.',
      features: ['Dedicated resources', 'Long-term partnership', 'Team integration', 'Scalable model'],
      bestFor: 'Large projects, ongoing development, product teams'
    },
    {
      title: 'Project-Based',
      description: 'Skilled professionals for specific projects with defined scope and timeline.',
      features: ['Fixed scope delivery', 'Timeline commitment', 'Milestone-based', 'Quality assurance'],
      bestFor: 'Specific deliverables, short-term projects, MVP development'
    },
    {
      title: 'Staff Augmentation',
      description: 'Individual experts integrated into your existing team to fill skill gaps.',
      features: ['Skill-specific hiring', 'Team integration', 'Flexible duration', 'Direct management'],
      bestFor: 'Skill gaps, temporary scaling, expertise injection'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Staff Augmentation Services - Hire Expert Developers | PriFab IT</title>
        <meta name="description" content="Scale your development team with our expert staff augmentation services. Hire skilled developers, designers, and IT professionals on-demand. Flexible engagement models." />
        <meta name="keywords" content="staff augmentation, hire developers, IT staffing, remote developers, software engineers, dedicated teams, project-based hiring" />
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
              <Users className="h-4 w-4 mr-2 text-yellow-400" />
              <span className="text-sm font-medium">Staff Augmentation Services</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Scale Your Team with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Expert Developers
              </span>
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed text-justify">
              Access top-tier IT professionals on-demand. Scale quickly, reduce costs,
              and accelerate project delivery with pre-vetted experts.
            </p>
          </div>
        </section>

        {/* Key Benefits */}
        <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full mb-6">
                <Star className="h-4 w-4 mr-2 text-blue-600" />
                <span className="text-sm font-semibold text-blue-600">Why Choose Our Staff Augmentation</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6">
                Accelerate Your Success
              </h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed text-justify">
                Our staff augmentation services provide immediate access to skilled professionals,
                helping you overcome resource constraints and achieve your project goals faster.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
                >
                  <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                    <benefit.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{benefit.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-justify">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Available Roles */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <div className="inline-flex items-center px-4 py-2 bg-purple-100 rounded-full mb-6">
                <Code className="h-4 w-4 mr-2 text-purple-600" />
                <span className="text-sm font-semibold text-purple-600">Available Talent</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6">
                Expert Professionals Ready to Join Your Team
              </h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed text-justify">
                Choose from our pool of pre-vetted professionals with proven expertise
                in cutting-edge technologies and industry best practices.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {roles.map((role, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200"
                >
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-2xl font-bold text-gray-900">{role.title}</h3>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                      {role.availability}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-6 leading-relaxed text-justify">{role.description}</p>

                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Skills:</h4>
                    <div className="flex flex-wrap gap-2">
                      {role.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">
                      <strong>Experience:</strong> {role.experience}
                    </span>
                    <a
                      href="https://wa.me/917880097779"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackCTA(`WhatsApp - Hire ${role.title}`)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors duration-200"
                    >
                      Hire Now
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Engagement Models */}
        <section className="py-24 bg-gradient-to-br from-gray-50 to-purple-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <div className="inline-flex items-center px-4 py-2 bg-green-100 rounded-full mb-6">
                <Briefcase className="h-4 w-4 mr-2 text-green-600" />
                <span className="text-sm font-semibold text-green-600">Engagement Models</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6">
                Flexible Engagement Options
              </h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed text-justify">
                Choose the engagement model that best fits your project requirements,
                timeline, and budget constraints.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {engagementModels.map((model, index) => (
                <div
                  key={index}
                  className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
                >
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{model.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed text-justify">{model.description}</p>

                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">Features:</h4>
                    <ul className="space-y-2">
                      {model.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-gray-700">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t pt-4">
                    <p className="text-sm text-gray-600">
                      <strong>Best for:</strong> {model.bestFor}
                    </p>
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
              Ready to Scale Your Team?
            </h2>
            <p className="text-xl text-blue-100 mb-12 max-w-4xl mx-auto leading-relaxed text-justify">
              Get access to top-tier developers and IT professionals within 48 hours.
              Let's discuss your requirements and find the perfect talent for your projects.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="https://wa.me/917880097779"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackCTA('WhatsApp - Start Hiring')}
                className="group inline-flex items-center px-8 py-4 bg-white text-blue-600 hover:bg-gray-100 font-bold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-xl"
              >
                Start Hiring Today
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
              <a
                href="https://wa.me/917880097779"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackCTA('WhatsApp - Schedule Call')}
                className="inline-flex items-center px-8 py-4 border-2 border-white text-white hover:bg-white/10 font-bold rounded-xl transition-all duration-300 backdrop-blur-sm"
              >
                Schedule a Call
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
            <span className="hidden group-hover:block font-semibold">Hire Now</span>
          </a>
        </div>
      </div>
    </>
  );
};

export default StaffAugmentation;