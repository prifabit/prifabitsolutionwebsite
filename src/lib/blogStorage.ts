// Blog post storage utility for localStorage and Supabase sync

export const DEFAULT_BLOG_POSTS = [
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

const STORAGE_KEY = 'adminBlogPosts';

export function initializeBlogPosts() {
  try {
    const existing = localStorage.getItem(STORAGE_KEY);
    if (!existing || existing === '[]' || existing === '') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_BLOG_POSTS));
      console.log('Initialized blog posts to localStorage');
    }
  } catch (error) {
    console.error('Error initializing blog posts:', error);
  }
}

export function getBlogPostsFromStorage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const posts = JSON.parse(stored) as Array<Record<string, unknown>>;
      if (Array.isArray(posts) && posts.length > 0) {
        return posts;
      }
    }
  } catch (error) {
    console.error('Error reading blog posts from storage:', error);
  }
  return DEFAULT_BLOG_POSTS;
}

export function saveBlogPostsToStorage(posts: Array<Record<string, unknown>>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  } catch (error) {
    console.error('Error saving blog posts to storage:', error);
  }
}
