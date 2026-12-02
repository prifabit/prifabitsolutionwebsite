import React from 'react';
import { Code, Database, Cloud, Smartphone, Globe, Shield, Cpu, Zap, MessageCircle } from 'lucide-react';


const Technologies = () => {
  const techCategories = [
    {
      icon: Code,
      title: 'Programming Languages',
      description: 'Modern languages for scalable applications',
      technologies: [
        { name: 'JavaScript/TypeScript', level: 95, description: 'Full-stack development with modern frameworks' },
        { name: 'Python', level: 90, description: 'AI/ML, data science, and backend development' },
        { name: 'Java', level: 85, description: 'Enterprise applications and microservices' },
        { name: 'C#/.NET', level: 80, description: 'Microsoft ecosystem and enterprise solutions' },
        { name: 'Go', level: 75, description: 'High-performance backend services' },
        { name: 'Rust', level: 70, description: 'System programming and performance-critical applications' }
      ]
    },
    {
      icon: Globe,
      title: 'Frontend Technologies',
      description: 'Modern UI/UX frameworks and libraries',
      technologies: [
        { name: 'React/Next.js', level: 95, description: 'Component-based UI development' },
        { name: 'Vue.js/Nuxt.js', level: 85, description: 'Progressive web applications' },
        { name: 'Angular', level: 80, description: 'Enterprise-grade applications' },
        { name: 'HTML5/CSS3', level: 95, description: 'Modern web standards and responsive design' },
        { name: 'Tailwind CSS', level: 90, description: 'Utility-first CSS framework' }
      ]
    },
    {
      icon: Database,
      title: 'Backend & Databases',
      description: 'Robust server-side technologies',
      technologies: [
        { name: 'Node.js/Express', level: 95, description: 'JavaScript runtime for server-side development' },
        { name: 'PostgreSQL', level: 90, description: 'Advanced relational database' },
        { name: 'MongoDB', level: 85, description: 'NoSQL document database' },
        { name: 'Redis', level: 80, description: 'In-memory data structure store' },
        { name: 'GraphQL', level: 85, description: 'Query language for APIs' },
        { name: 'REST APIs', level: 95, description: 'RESTful web services' }
      ]
    },
    {
      icon: Cloud,
      title: 'Cloud Platforms',
      description: 'Scalable cloud infrastructure',
      technologies: [
        { name: 'Docker', level: 90, description: 'Containerization platform' },
        { name: 'Kubernetes', level: 85, description: 'Container orchestration' },
        { name: 'Terraform', level: 80, description: 'Infrastructure as code' },
        { name: 'CI/CD Pipelines', level: 90, description: 'Automated deployment' }
      ]
    },
    {
      icon: Smartphone,
      title: 'Mobile Development',
      description: 'Cross-platform mobile solutions',
      technologies: [
        { name: 'React Native', level: 90, description: 'Cross-platform mobile apps' },
        { name: 'Flutter', level: 85, description: 'Google\'s UI toolkit' },
        { name: 'Swift/iOS', level: 80, description: 'Native iOS development' },
        { name: 'Kotlin/Android', level: 80, description: 'Native Android development' },
        { name: 'Ionic', level: 75, description: 'Hybrid mobile applications' },
        { name: 'PWA', level: 85, description: 'Progressive Web Applications' }
      ]
    },
    {
      icon: Cpu,
      title: 'AI & Machine Learning',
      description: 'Intelligent automation solutions',
      technologies: [
        { name: 'TensorFlow', level: 85, description: 'Machine learning framework' },
        { name: 'PyTorch', level: 80, description: 'Deep learning platform' },
        { name: 'OpenAI APIs', level: 90, description: 'GPT and AI integration' },
        { name: 'Scikit-learn', level: 85, description: 'Machine learning library' },
        { name: 'Pandas/NumPy', level: 90, description: 'Data manipulation and analysis' },
        { name: 'Computer Vision', level: 75, description: 'Image and video processing' }
      ]
    },
    {
      icon: Shield,
      title: 'Security & DevOps',
      description: 'Secure development practices',
      technologies: [
        { name: 'OAuth/JWT', level: 90, description: 'Authentication and authorization' },
        { name: 'SSL/TLS', level: 95, description: 'Secure communication protocols' },
        { name: 'GitHub Actions', level: 85, description: 'Workflow automation' },
        { name: 'Monitoring Tools', level: 85, description: 'Application performance monitoring' },
        { name: 'Security Auditing', level: 80, description: 'Vulnerability assessment' }
      ]
    },
    {
      icon: Zap,
      title: 'Emerging Technologies',
      description: 'Cutting-edge innovations',
      technologies: [
        { name: 'Blockchain', level: 75, description: 'Distributed ledger technology' },
        { name: 'IoT Integration', level: 80, description: 'Internet of Things solutions' },
        { name: 'WebAssembly', level: 70, description: 'High-performance web applications' },
        { name: 'Edge Computing', level: 75, description: 'Distributed computing paradigm' },
        { name: 'AR/VR', level: 70, description: 'Immersive experiences' },
        { name: 'Quantum Computing', level: 60, description: 'Next-generation computing' }
      ]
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
            <Code className="h-4 w-4 mr-2 text-yellow-400" />
            <span className="text-sm font-medium">Technology Stack</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-black mb-8 leading-tight">
            Our Technology{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Stack
            </span>
          </h1>
          <p className="text-xl lg:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed text-justify">
            Cutting-edge technologies and proven frameworks to build scalable,
            secure, and innovative solutions for modern businesses.
          </p>
        </div>
      </section>

      {/* Technology Categories */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full mb-6">
              <Zap className="h-4 w-4 mr-2 text-blue-600" />
              <span className="text-sm font-semibold text-blue-600">Technologies We Master</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6">
              Comprehensive Technology Expertise
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed text-justify">
              Our expertise spans across the entire technology spectrum, from frontend
              frameworks to cloud infrastructure and emerging technologies.
            </p>
          </div>

          <div className="space-y-16">
            {techCategories.map((category, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8">
                <div className="flex items-center mb-8">
                  <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mr-6">
                    <category.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{category.title}</h3>
                    <p className="text-gray-600">{category.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.technologies.map((tech, techIndex) => (
                    <div key={techIndex} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-semibold text-gray-900">{tech.name}</h4>
                        <span className="text-sm text-blue-600 font-medium">{tech.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all duration-1000"
                          style={{ width: `${tech.level}%` }}
                        ></div>
                      </div>
                      <p className="text-sm text-gray-600 text-justify">{tech.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Approach */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-purple-100 rounded-full mb-6">
                <Shield className="h-4 w-4 mr-2 text-purple-600" />
                <span className="text-sm font-semibold text-purple-600">Our Approach</span>
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Technology Approach</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-blue-600 font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Future-Proof Solutions</h3>
                    <p className="text-gray-600 text-justify">We select technologies that ensure long-term scalability and maintainability.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-blue-600 font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Best Practices</h3>
                    <p className="text-gray-600 text-justify">We follow industry standards and best practices for security, performance, and maintainability.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-blue-600 font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Continuous Learning</h3>
                    <p className="text-gray-600 text-justify">Our team stays updated with the latest technological advancements and trends.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-blue-600 font-bold text-sm">4</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Right Tool for the Job</h3>
                    <p className="text-gray-600 text-justify">We carefully evaluate and select the most appropriate technologies for each project.</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Technology Development"
                className="rounded-lg shadow-xl"
              />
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
            Ready to Leverage Modern Technology?
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-4xl mx-auto leading-relaxed text-justify">
            Let's discuss how our technology expertise can help you build innovative
            solutions for your business challenges and drive digital transformation.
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
              Technology Consultation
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

export default Technologies;