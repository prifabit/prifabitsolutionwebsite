import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Calendar, User, ArrowRight, Clock, Zap, MessageCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

const Blog = () => {
  const trackCTA = (action: string) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'cta_click', {
        event_category: 'Blog',
        event_label: action,
        value: 1
      });
    }
  };

  // Enhanced blog data with Dr. Shaikh Husen as author and relevant content
  const defaultBlogPosts = [
    {
      id: 1,
      slug: 'digital-transformation-guide-2024',
      title: 'The Complete Guide to Digital Transformation in 2024',
      excerpt: 'Discover the latest trends, strategies, and technologies driving digital transformation across industries. Learn how to modernize your business processes and stay competitive.',
      author: 'Dr. Shaikh Husen',
      date: '2024-01-15',
      readTime: '8 min read',
      category: 'Digital Transformation',
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: true
    },
    {
      id: 2,
      slug: 'ai-powered-staff-augmentation',
      title: 'How AI is Revolutionizing Staff Augmentation Services',
      excerpt: 'Explore how artificial intelligence is transforming the way companies hire and manage remote talent, making staff augmentation more efficient and effective.',
      author: 'Dr. Shaikh Husen',
      date: '2024-01-12',
      readTime: '6 min read',
      category: 'Staff Augmentation',
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false
    },
    {
      id: 3,
      slug: 'vansales-ai-chatbot-success',
      title: 'VanSales AI: How Intelligent Bots Are Transforming Field Sales',
      excerpt: 'Discover how our VanSales platform uses AI bots to revolutionize field sales operations, providing instant inventory queries and automated sales support.',
      author: 'Dr. Shaikh Husen',
      date: '2024-01-10',
      readTime: '7 min read',
      category: 'AI Products',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false
    },
    {
      id: 4,
      slug: 'custom-software-development-trends',
      title: 'Custom Software Development Trends for Modern Businesses',
      excerpt: 'Learn about the latest trends in custom software development, from microservices architecture to AI integration, and how they benefit businesses.',
      author: 'Dr. Shaikh Husen',
      date: '2024-01-08',
      readTime: '9 min read',
      category: 'Software Development',
      image: 'https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false
    },
    {
      id: 5,
      slug: 'smart-admission-management-ai',
      title: 'Smart Admission Management: AI Bots for Educational Institutions',
      excerpt: 'How our Smart Admission & Fees Management system uses AI bots to streamline student inquiries, fee collection, and administrative processes.',
      author: 'Dr. Shaikh Husen',
      date: '2024-01-05',
      readTime: '6 min read',
      category: 'Education Technology',
      image: 'https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false
    },
    {
      id: 6,
      slug: 'it-consulting-digital-strategy',
      title: 'IT Consulting: Building Effective Digital Strategies',
      excerpt: 'Strategic IT consulting approaches to help businesses navigate digital transformation, optimize technology infrastructure, and achieve growth.',
      author: 'Dr. Shaikh Husen',
      date: '2024-01-03',
      readTime: '8 min read',
      category: 'IT Consulting',
      image: 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false
    },
    {
      id: 7,
      slug: 'remote-team-management-best-practices',
      title: 'Remote Team Management: Best Practices for Distributed Teams',
      excerpt: 'Essential strategies for managing remote development teams effectively, including communication tools, project management, and team collaboration.',
      author: 'Dr. Shaikh Husen',
      date: '2024-01-01',
      readTime: '7 min read',
      category: 'Team Management',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false
    },
    {
      id: 8,
      slug: 'digital-marketing-it-companies',
      title: 'Digital Marketing Strategies for IT Companies',
      excerpt: 'Comprehensive digital marketing approaches specifically designed for IT service companies to attract clients and build brand authority.',
      author: 'Dr. Shaikh Husen',
      date: '2023-12-28',
      readTime: '10 min read',
      category: 'Digital Marketing',
      image: 'https://images.pexels.com/photos/3769747/pexels-photo-3769747.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false
    },
    {
      id: 9,
      slug: 'responsive-web-design-best-practices',
      title: 'Responsive Web Design: Best Practices for 2024',
      excerpt: 'Master the essentials of responsive web design and learn how to create websites that provide optimal viewing experiences across all devices.',
      author: 'Dr. Shaikh Husen',
      date: '2024-02-20',
      readTime: '7 min read',
      category: 'Web Design',
      image: 'https://images.pexels.com/photos/3945657/pexels-photo-3945657.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false
    },
    {
      id: 10,
      slug: 'web-performance-optimization-guide',
      title: 'Web Performance Optimization: Speed Up Your Website',
      excerpt: 'Discover proven techniques to optimize your website performance, reduce page load times, and improve user experience and SEO rankings.',
      author: 'Dr. Shaikh Husen',
      date: '2024-02-18',
      readTime: '8 min read',
      category: 'Web Development',
      image: 'https://images.pexels.com/photos/3587620/pexels-photo-3587620.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false
    },
    {
      id: 11,
      slug: 'web-accessibility-inclusive-design',
      title: 'Web Accessibility: Creating Inclusive Digital Experiences',
      excerpt: 'Learn how to build accessible websites that work for everyone, including users with disabilities, and why web accessibility matters for your business.',
      author: 'Dr. Shaikh Husen',
      date: '2024-02-15',
      readTime: '7 min read',
      category: 'Web Design',
      image: 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false
    },
    {
      id: 12,
      slug: 'modern-web-technologies-frameworks',
      title: 'Modern Web Technologies and Frameworks: React, Vue, Angular',
      excerpt: 'Explore the latest web development frameworks and technologies that are shaping the future of web development in 2024.',
      author: 'Dr. Shaikh Husen',
      date: '2024-02-12',
      readTime: '9 min read',
      category: 'Web Development',
      image: 'https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false
    },
    {
      id: 13,
      slug: 'website-seo-optimization-strategy',
      title: 'Website SEO Optimization: Strategies for Better Rankings',
      excerpt: 'Comprehensive guide to implementing SEO best practices on your website to improve search engine rankings and drive organic traffic.',
      author: 'Dr. Shaikh Husen',
      date: '2024-02-10',
      readTime: '10 min read',
      category: 'Web Development',
      image: 'https://images.pexels.com/photos/3848632/pexels-photo-3848632.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false
    }
  ];

  const [blogPosts, setBlogPosts] = useState(defaultBlogPosts);

  // Load blog posts from Supabase and sync with localStorage
  useEffect(() => {
    const loadBlogFromSupabase = async () => {
      try {
        const { data, error } = await supabase
          .from('blog_posts')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;

        if (data && data.length > 0) {
          const formattedPosts = data.map(post => ({
            id: post.id,
            title: post.title,
            excerpt: post.excerpt,
            content: post.content,
            author: post.author,
            category: post.category,
            image: post.image,
            slug: post.slug,
            date: new Date(post.created_at).toISOString().split('T')[0],
            readTime: post.read_time || '5 min read',
            featured: post.featured || false,
            createdAt: new Date(post.created_at).toLocaleDateString()
          }));
          setBlogPosts(formattedPosts);
          // Sync to localStorage
          localStorage.setItem('adminBlogPosts', JSON.stringify(formattedPosts));
          return;
        }
      } catch (error) {
        console.error('Error loading blog posts from Supabase:', error);
      }

      // If no blog posts in Supabase, try localStorage
      try {
        const savedPosts = localStorage.getItem('adminBlogPosts');
        if (savedPosts) {
          const parsedPosts = JSON.parse(savedPosts);
          if (Array.isArray(parsedPosts) && parsedPosts.length > 0) {
            setBlogPosts(parsedPosts);
            return;
          }
        }
      } catch (error) {
        console.error('Error parsing saved blog posts from localStorage:', error);
      }

      // Keep default posts if nothing in Supabase or localStorage
      setBlogPosts(defaultBlogPosts);
    };

    loadBlogFromSupabase();
  }, []);

  const categories = [
    'All Posts',
    'Digital Transformation',
    'Staff Augmentation',
    'AI Products',
    'Software Development',
    'IT Consulting',
    'Education Technology',
    'Team Management',
    'Digital Marketing',
    'Web Design',
    'Web Development'
  ];

  const [selectedCategory, setSelectedCategory] = React.useState('All Posts');

  const filteredPosts = selectedCategory === 'All Posts' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <>
      <Helmet>
        <title>Tech Blog - Latest Insights on AI, Software Development | PriFab</title>
        <meta name="description" content="Stay updated with latest technology trends, AI innovations, software development best practices, and digital transformation insights from our experts." />
        <meta name="keywords" content="technology blog, AI insights, software development, digital transformation, tech trends, programming tutorials" />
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
              <Zap className="h-4 w-4 mr-2 text-yellow-400" />
              <span className="text-sm font-medium">Tech Insights & Innovation</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Tech Insights & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Innovation</span>
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed text-justify">
              Stay updated with the latest trends, insights, and best practices in technology, 
              digital transformation, and software development from our expert team.
            </p>
          </div>
        </section>

        {/* Featured Post */}
        {featuredPost && (
          <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full mb-6">
                  <Zap className="h-4 w-4 mr-2 text-blue-600" />
                  <span className="text-sm font-semibold text-blue-600">Featured Article</span>
                </div>
                <h2 className="text-4xl font-black text-gray-900 mb-4">Featured Article</h2>
              </div>
              
              <div className="bg-white rounded-xl shadow-xl overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="relative h-64 lg:h-auto">
                    <img
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        Featured
                      </span>
                    </div>
                  </div>
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium">
                        {featuredPost.category}
                      </span>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(featuredPost.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {featuredPost.readTime}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      {featuredPost.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed text-justify">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <User className="h-5 w-5 text-gray-400 mr-2" />
                        <span className="text-gray-700 font-medium">{featuredPost.author}</span>
                        <span className="text-gray-500 text-sm ml-2">Senior Technology Consultant</span>
                      </div>
                      <Link
                        to={`/blog/${featuredPost.slug}`}
                        onClick={() => trackCTA(`Featured Article - ${featuredPost.title}`)}
                        className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
                      >
                        Read More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Category Filter */}
        <section className="py-8 bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium transition-colors duration-200 ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-blue-100 hover:text-blue-600'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.filter(post => !post.featured).map((post) => (
                <article
                  key={post.id}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="relative">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-white text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(post.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {post.readTime}
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 line-clamp-3 text-justify">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <User className="h-4 w-4 text-gray-400 mr-2" />
                        <div className="flex flex-col">
                          <span className="text-gray-700 text-sm font-medium">{post.author}</span>
                          <span className="text-gray-500 text-xs">Senior Technology Consultant</span>
                        </div>
                      </div>
                      <Link
                        to={`/blog/${post.slug}`}
                        onClick={() => trackCTA(`Blog Post - ${post.title}`)}
                        className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium text-sm"
                      >
                        Read More
                        <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Subscription */}
        <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-full h-full bg-black/20"></div>
            <div className="absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
          </div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-black text-white mb-6">
              Stay Updated with Tech Insights
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-4xl mx-auto leading-relaxed text-justify">
              Subscribe to our newsletter and get the latest articles, trends, and insights 
              delivered directly to your inbox.
            </p>
            <div className="max-w-md mx-auto">
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-l-lg border-0 focus:ring-2 focus:ring-blue-300 focus:outline-none"
                />
                <button 
                  onClick={() => trackCTA('Newsletter Subscription')}
                  className="bg-blue-800 hover:bg-blue-900 text-white px-6 py-3 rounded-r-lg font-semibold transition-colors duration-200"
                >
                  Subscribe
                </button>
              </div>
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

export default Blog;