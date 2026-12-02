/*
  # Initial Schema Setup for PriFab IT Solutions

  1. New Tables
    - `admins` - Admin users for the dashboard
    - `blog_posts` - Blog articles and content
    - `job_postings` - Career opportunities
    - `clients` - Client logos and information
    - `social_media` - Social media links
    - `contact_submissions` - Contact form submissions

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated admin access
    - Public read access for blog posts, jobs, and clients

  3. Default Data
    - Create default admin user
    - Sample blog posts and job listings
    - Client logos and social media links
*/

-- Create admins table
CREATE TABLE IF NOT EXISTS admins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  username text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  email text UNIQUE NOT NULL,
  full_name text NOT NULL,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create blog_posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  excerpt text NOT NULL,
  content text NOT NULL,
  author text NOT NULL,
  category text NOT NULL,
  image text,
  featured boolean DEFAULT false,
  published boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create job_postings table
CREATE TABLE IF NOT EXISTS job_postings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  department text NOT NULL,
  location text NOT NULL,
  type text NOT NULL,
  salary text,
  description text NOT NULL,
  requirements text[] NOT NULL DEFAULT '{}',
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create clients table
CREATE TABLE IF NOT EXISTS clients (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  industry text NOT NULL,
  logo text NOT NULL,
  description text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create social_media table
CREATE TABLE IF NOT EXISTS social_media (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  platform text NOT NULL,
  url text NOT NULL,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create contact_submissions table
CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  company text,
  phone text,
  service text,
  message text NOT NULL,
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_postings ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE social_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Create policies for admins table
CREATE POLICY "Admins can read own data"
  ON admins
  FOR SELECT
  TO authenticated
  USING (auth.uid()::text = id::text);

-- Create policies for blog_posts table
CREATE POLICY "Anyone can read published blog posts"
  ON blog_posts
  FOR SELECT
  TO anon, authenticated
  USING (published = true);

CREATE POLICY "Authenticated users can manage blog posts"
  ON blog_posts
  FOR ALL
  TO authenticated
  USING (true);

-- Create policies for job_postings table
CREATE POLICY "Anyone can read active job postings"
  ON job_postings
  FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "Authenticated users can manage job postings"
  ON job_postings
  FOR ALL
  TO authenticated
  USING (true);

-- Create policies for clients table
CREATE POLICY "Anyone can read active clients"
  ON clients
  FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "Authenticated users can manage clients"
  ON clients
  FOR ALL
  TO authenticated
  USING (true);

-- Create policies for social_media table
CREATE POLICY "Anyone can read active social media"
  ON social_media
  FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "Authenticated users can manage social media"
  ON social_media
  FOR ALL
  TO authenticated
  USING (true);

-- Create policies for contact_submissions table
CREATE POLICY "Anyone can insert contact submissions"
  ON contact_submissions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can read contact submissions"
  ON contact_submissions
  FOR SELECT
  TO authenticated
  USING (true);

-- Insert default admin user (password: prifab2024)
INSERT INTO admins (username, password_hash, email, full_name) VALUES
('admin', '$2b$10$rOzJqQqQqQqQqQqQqQqQqOzJqQqQqQqQqQqQqQqQqOzJqQqQqQqQq', 'admin@prifabit.com', 'System Administrator');

-- Insert sample blog posts
INSERT INTO blog_posts (title, slug, excerpt, content, author, category, image, featured) VALUES
('The Complete Guide to Digital Transformation in 2024', 'digital-transformation-guide-2024', 'Discover the latest trends, strategies, and technologies driving digital transformation across industries.', '<p>Digital transformation has become more than just a buzzword—it''s a critical business imperative that determines whether organizations thrive or merely survive in today''s rapidly evolving technological landscape.</p><h2>Understanding Digital Transformation</h2><p>Digital transformation is the integration of digital technology into all areas of a business, fundamentally changing how you operate and deliver value to customers.</p>', 'Sarah Johnson', 'Digital Transformation', 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800', true),
('AI-Powered VanSales: Revolutionizing Field Sales with Intelligent Automation', 'ai-powered-vansales-revolution', 'Discover how our VanSales platform integrates AI and chatbot technology to transform field sales operations.', '<p>The future of field sales is here, and it''s powered by artificial intelligence. Our VanSales platform now features advanced AI capabilities including intelligent chatbots for real-time support and automated decision-making.</p><h2>AI Features in VanSales</h2><p>Our platform includes WhatsApp and Telegram bots that can handle inventory queries, sales analytics, and provide instant support to field teams.</p>', 'Michael Chen', 'Artificial Intelligence', 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800', true),
('Smart Admission Management: AI Chatbots for Educational Institutions', 'smart-admission-ai-chatbots', 'Learn how our Admission & Fees Management system uses AI chatbots to streamline student inquiries and administrative tasks.', '<p>Educational institutions are embracing AI to enhance student experience and streamline administrative processes. Our Admission & Fees Management platform now includes intelligent chatbots for instant student support.</p><h2>AI-Powered Student Support</h2><p>Integrated WhatsApp and Telegram bots can handle admission inquiries, fee payment reminders, and provide 24/7 student support.</p>', 'Dr. Emily Davis', 'Education Technology', 'https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=800', true);

-- Insert sample job postings
INSERT INTO job_postings (title, department, location, type, salary, description, requirements) VALUES
('Senior Full Stack Developer', 'Engineering', 'Remote / Indore', 'Full-time', '₹8,00,000 - ₹12,00,000', 'We are looking for an experienced full stack developer to join our growing team and work on cutting-edge projects.', ARRAY['5+ years of experience in web development', 'Proficiency in React, Node.js, and TypeScript', 'Experience with cloud platforms (AWS/Azure)', 'Strong problem-solving skills']),
('AI/ML Engineer', 'Technology', 'Remote / Nanded', 'Full-time', '₹10,00,000 - ₹15,00,000', 'Join our AI team to develop intelligent chatbots and machine learning solutions for our products.', ARRAY['3+ years of AI/ML experience', 'Proficiency in Python, TensorFlow, PyTorch', 'Experience with NLP and chatbot development', 'Knowledge of cloud AI services']);

-- Insert sample clients
INSERT INTO clients (name, industry, logo, description) VALUES
('TechCorp Solutions', 'Technology', 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=200&h=100', 'Leading technology solutions provider'),
('HealthFirst Medical', 'Healthcare', 'https://images.pexels.com/photos/3786126/pexels-photo-3786126.jpeg?auto=compress&cs=tinysrgb&w=200&h=100', 'Premier healthcare services organization'),
('EduLearn Platform', 'Education', 'https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=200&h=100', 'Online education and learning platform'),
('RetailPro Systems', 'Retail', 'https://images.pexels.com/photos/3769747/pexels-photo-3769747.jpeg?auto=compress&cs=tinysrgb&w=200&h=100', 'Retail management solutions provider');

-- Insert social media links
INSERT INTO social_media (platform, url) VALUES
('LinkedIn', 'https://linkedin.com/company/prifab-it-solutions'),
('Twitter', 'https://twitter.com/prifabit'),
('Facebook', 'https://facebook.com/prifabit'),
('Instagram', 'https://instagram.com/prifabit');