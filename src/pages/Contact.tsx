import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, Globe, MessageCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Create email content
    const subject = `Website Contact Form - ${formData.service || 'General Inquiry'} from ${formData.name}`;
    const body = `
Name: ${formData.name}
Email: ${formData.email}
Company: ${formData.company || 'Not provided'}
Phone: ${formData.phone || 'Not provided'}
Service Interested In: ${formData.service || 'Not specified'}

Message:
${formData.message}

---
This email was sent from the PriFab IT Solutions website contact form.
    `.trim();

    // Create mailto link
    const mailtoLink = `mailto:info@prifabit.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Open email client
    window.location.href = mailtoLink;

    // Show success message
    alert('Thank you for your message! Your email client will open with the pre-filled message. Please send it to complete your inquiry.');

    // Reset form
    setFormData({
      name: '',
      email: '',
      company: '',
      phone: '',
      service: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: ['+91 78800 97779', '+91 731 2999008'],
      description: 'Call us during business hours'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['contact@prifabit.com'],
      description: 'Send us an email anytime'
    },

    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Monday - Friday: 10:00 AM - 7:00 PM'],
      description: 'When we are available'
    }
  ];

  const offices = [
    {
      city: 'Registered Office',
      address: 'G-01, Freedom Fighter Nagar, Near Water Tank, Nanded, Maharashtra - 431603',
      phone: '+91 78800 97779',
      email: 'info@prifabit.com'
    },
    {
      city: 'Corporate Office',
      address: 'Office No : 202-B, Radhika Premier, Mahalaxmi Nagar Main Road, Indore 452010',
      phone: '+91 731 4995680',
      email: 'info@prifabit.com'
    },
    {
      city: 'Dubai Office',
      address: 'Office 1304- The One Tower, Barsha Heights - Dubai, United Arab Emirates',

    },
    {
      city: 'UK Office',
      address: 'Manfield Avenue, Coventry, UK',
      phone: '+447799517086',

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
            <MessageSquare className="h-4 w-4 mr-2 text-yellow-400" />
            <span className="text-sm font-medium">Contact Us</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-black mb-8 leading-tight">
            Get In{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Touch
            </span>
          </h1>
          <p className="text-xl lg:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
            Ready to start your next project? Contact us today for a free consultation
            and let's transform your ideas into reality.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
              <div className="text-center lg:text-left mb-8">
                <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full mb-6">
                  <Send className="h-4 w-4 mr-2 text-blue-600" />
                  <span className="text-sm font-semibold text-blue-600">Send Message</span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-black text-gray-900 mb-4">
                  Let's Start a Conversation
                </h2>
                <p className="text-gray-600 text-lg">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="company" className="block text-sm font-semibold text-gray-700 mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                      placeholder="Your company name"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-2">
                    Service Interested In
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                  >
                    <option value="">Select a service</option>
                    <option value="custom-development">Custom Software Development</option>
                    <option value="digital-transformation">Digital Transformation</option>
                    <option value="staff-augmentation">Staff Augmentation</option>
                    <option value="it-consulting">IT Consulting</option>
                    <option value="digital-marketing">Digital Marketing</option>
                    <option value="mobile-development">Mobile Development</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none bg-gray-50 focus:bg-white"
                    placeholder="Tell us about your project requirements..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center"
                >
                  <Send className="h-5 w-5 mr-2" />
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center px-4 py-2 bg-purple-100 rounded-full mb-6">
                  <Phone className="h-4 w-4 mr-2 text-purple-600" />
                  <span className="text-sm font-semibold text-purple-600">Contact Info</span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-black text-gray-900 mb-4">
                  Get in Touch Today
                </h2>
                <p className="text-gray-600 text-lg">
                  Multiple ways to reach us for your convenience.
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                    <div className="flex items-start space-x-4">
                      <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                        <info.icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{info.title}</h3>
                        <div className="space-y-1 mb-2">
                          {info.details.map((detail, detailIndex) => (
                            <p key={detailIndex} className="text-gray-700 font-medium">{detail}</p>
                          ))}
                        </div>
                        <p className="text-sm text-gray-500">{info.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Contact Options */}
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl border border-blue-200">
                <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">Quick Contact</h3>
                <div className="space-y-4">
                  <a
                    href="tel:+917880097779"
                    className="flex items-center justify-center text-blue-600 hover:text-blue-700 transition-colors bg-white p-4 rounded-xl shadow-md hover:shadow-lg"
                  >
                    <Phone className="h-5 w-5 mr-3" />
                    <span className="font-semibold">Call us now: +91 78800 97779</span>
                  </a>
                  <a
                    href="mailto:info@prifabit.com"
                    className="flex items-center justify-center text-blue-600 hover:text-blue-700 transition-colors bg-white p-4 rounded-xl shadow-md hover:shadow-lg"
                  >
                    <Mail className="h-5 w-5 mr-3" />
                    <span className="font-semibold">Email: info@prifabit.com</span>
                  </a>
                  <a
                    href="https://wa.me/917880097779"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center text-green-600 hover:text-green-700 transition-colors bg-white p-4 rounded-xl shadow-md hover:shadow-lg"
                  >
                    <MessageSquare className="h-5 w-5 mr-3" />
                    <span className="font-semibold">Live Chat Support</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-green-100 rounded-full mb-6">
              <Globe className="h-4 w-4 mr-2 text-green-600" />
              <span className="text-sm font-semibold text-green-600">Our Offices</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6">
              Visit Our Offices
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              We have offices across major cities to serve you better.
              Visit us or schedule a meeting at your convenience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {offices.map((office, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200"
              >
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-12 h-12 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                    <Globe className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-black text-gray-900">{office.city}</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <MapPin className="h-5 w-5 text-gray-400 mr-3 mt-0.5 flex-shrink-0" />
                    <p className="text-gray-700 font-medium">{office.address}</p>
                  </div>
                  {office.phone && (
                    <div className="flex items-center">
                      <Phone className="h-5 w-5 text-gray-400 mr-3 flex-shrink-0" />
                      <p className="text-gray-700 font-medium">{office.phone}</p>
                    </div>
                  )}
                  {office.email && (
                    <div className="flex items-center">
                      <Mail className="h-5 w-5 text-gray-400 mr-3 flex-shrink-0" />
                      <p className="text-gray-700 font-medium">{office.email}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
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

export default Contact;