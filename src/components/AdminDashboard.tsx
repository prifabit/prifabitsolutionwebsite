import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Plus, Edit, Trash2, Briefcase, FileText, Users, Globe, Settings, Inbox } from 'lucide-react';
import { signOut, supabase, type ContactSubmission } from '../lib/supabase';
import JobForm from './JobForm';
import BlogForm from './BlogForm';
import ClientForm from './ClientForm';
import SocialMediaForm from './SocialMediaForm';
import EmailConfigForm from './EmailConfigForm';

interface AdminDashboardProps {
  onLogout: () => void;
}

interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  salary: string;
  description: string;
  requirements: string[];
  createdAt: string;
}

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  image: string;
  slug: string;
  createdAt: string;
}

interface Client {
  id: string;
  name: string;
  industry: string;
  logo: string;
  description?: string;
  createdAt: string;
}

interface SocialMedia {
  id: string;
  platform: string;
  url: string;
  createdAt: string;
}

interface EmailConfig {
  smtpHost: string;
  smtpPort: string;
  smtpUser: string;
  smtpPassword: string;
  fromEmail: string;
  toEmail: string;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'enquiries' | 'jobs' | 'blog' | 'clients' | 'social' | 'email'>('enquiries');
  const [showJobForm, setShowJobForm] = useState(false);
  const [showBlogForm, setShowBlogForm] = useState(false);
  const [showClientForm, setShowClientForm] = useState(false);
  const [showSocialForm, setShowSocialForm] = useState(false);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [editingSocial, setEditingSocial] = useState<SocialMedia | null>(null);
  const [loading, setLoading] = useState(true);

  const [jobs, setJobs] = useState<Job[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [socialMedia, setSocialMedia] = useState<SocialMedia[]>([]);
  const [enquiries, setEnquiries] = useState<ContactSubmission[]>([]);
  const [enquiryError, setEnquiryError] = useState<string | null>(null);
  const [emailConfig, setEmailConfig] = useState<EmailConfig>({
    smtpHost: '',
    smtpPort: '587',
    smtpUser: '',
    smtpPassword: '',
    fromEmail: 'noreply@prifabit.com',
    toEmail: 'info@prifabit.com'
  });

  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    try {
      setLoading(true);
      await Promise.all([
        loadJobs(),
        loadBlogPosts(),
        loadClients(),
        loadSocialMedia(),
        loadEnquiries()
      ]);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Website enquiries (contact and hiring forms) from contact_submissions.
  const loadEnquiries = async () => {
    try {
      const { data, error } = await supabase
        .from('contact_submissions')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(200);
      if (error) throw error;
      setEnquiries((data || []) as ContactSubmission[]);
      setEnquiryError(null);
    } catch (error) {
      console.error('Error loading enquiries:', error);
      setEnquiryError(error instanceof Error ? error.message : 'Could not load enquiries');
    }
  };

  const loadJobs = async () => {
    try {
      const { data, error } = await supabase
        .from('job_postings')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      const formattedJobs = data?.map(job => ({
        id: job.id,
        title: job.title,
        department: job.department,
        location: job.location,
        type: job.type,
        salary: job.salary || '',
        description: job.description,
        requirements: job.requirements || [],
        createdAt: new Date(job.created_at).toLocaleDateString()
      })) || [];

      setJobs(formattedJobs);
    } catch (error) {
      console.error('Error loading jobs:', error);
    }
  };

  const loadBlogPosts = async () => {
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
          createdAt: new Date(post.created_at).toLocaleDateString()
        }));
        setBlogPosts(formattedPosts);
        // Sync to localStorage for website pages
        localStorage.setItem('adminBlogPosts', JSON.stringify(formattedPosts));
        return;
      }
    } catch (error) {
      console.error('Error loading blog posts from Supabase:', error);
    }

    // Fall back to localStorage
    try {
      const savedPosts = localStorage.getItem('adminBlogPosts');
      if (savedPosts) {
        const parsedPosts = JSON.parse(savedPosts);
        if (Array.isArray(parsedPosts) && parsedPosts.length > 0) {
          // Format the posts from localStorage to match expected structure
          const formattedPosts = parsedPosts.map(post => ({
            id: post.id || Math.random().toString(),
            title: post.title || '',
            excerpt: post.excerpt || '',
            content: post.content || '',
            author: post.author || '',
            category: post.category || '',
            image: post.image || '',
            slug: post.slug || '',
            createdAt: post.createdAt || new Date().toLocaleDateString()
          }));
          setBlogPosts(formattedPosts);
          return;
        }
      }
    } catch (error) {
      console.error('Error loading blog posts from localStorage:', error);
    }

    // If nothing in Supabase or localStorage, set empty
    setBlogPosts([]);
  };

  const loadClients = async () => {
    try {
      const { data, error } = await supabase
        .from('clients')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      const formattedClients = data?.map(client => ({
        id: client.id,
        name: client.name,
        industry: client.industry,
        logo: client.logo,
        description: client.description,
        createdAt: new Date(client.created_at).toLocaleDateString()
      })) || [];

      setClients(formattedClients);
      // Sync to localStorage for homepage
      localStorage.setItem('adminClients', JSON.stringify(formattedClients));
    } catch (error) {
      console.error('Error loading clients:', error);
    }
  };

  const loadSocialMedia = async () => {
    try {
      const { data, error } = await supabase
        .from('social_media')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      const formattedSocial = data?.map(social => ({
        id: social.id,
        platform: social.platform,
        url: social.url,
        createdAt: new Date(social.created_at).toLocaleDateString()
      })) || [];

      setSocialMedia(formattedSocial);
    } catch (error) {
      console.error('Error loading social media:', error);
    }
  };

  const handleJobSubmit = async (jobData: Omit<Job, 'id' | 'createdAt'>) => {
    try {
      if (editingJob) {
        const { error } = await supabase
          .from('job_postings')
          .update({
            title: jobData.title,
            department: jobData.department,
            location: jobData.location,
            type: jobData.type,
            salary: jobData.salary,
            description: jobData.description,
            requirements: jobData.requirements,
            is_active: true
          })
          .eq('id', editingJob.id);

        if (error) throw error;
        setEditingJob(null);
      } else {
        const { error } = await supabase
          .from('job_postings')
          .insert([{
            title: jobData.title,
            department: jobData.department,
            location: jobData.location,
            type: jobData.type,
            salary: jobData.salary,
            description: jobData.description,
            requirements: jobData.requirements,
            is_active: true
          }]);

        if (error) throw error;
      }

      await loadJobs();
      setShowJobForm(false);
    } catch (error) {
      console.error('Error saving job:', error);
      alert('Error saving job posting');
    }
  };

  const handleBlogSubmit = async (blogData: Omit<BlogPost, 'id' | 'createdAt'>) => {
    try {
      if (editingBlog) {
        const { error } = await supabase
          .from('blog_posts')
          .update({
            title: blogData.title,
            excerpt: blogData.excerpt,
            content: blogData.content,
            author: blogData.author,
            category: blogData.category,
            image: blogData.image,
            slug: blogData.slug,
            published: true
          })
          .eq('id', editingBlog.id);

        if (error) throw error;
        setEditingBlog(null);
      } else {
        const { error } = await supabase
          .from('blog_posts')
          .insert([{
            title: blogData.title,
            excerpt: blogData.excerpt,
            content: blogData.content,
            author: blogData.author,
            category: blogData.category,
            image: blogData.image,
            slug: blogData.slug,
            published: true
          }]);

        if (error) throw error;
      }

      await loadBlogPosts();
      setShowBlogForm(false);
      // Sync blog posts to localStorage for website
      const { data: allPosts } = await supabase
        .from('blog_posts')
        .select('*')
        .order('created_at', { ascending: false });
      if (allPosts) {
        localStorage.setItem('adminBlogPosts', JSON.stringify(allPosts.map(post => ({
          id: post.id,
          title: post.title,
          excerpt: post.excerpt,
          content: post.content,
          author: post.author,
          category: post.category,
          image: post.image,
          slug: post.slug,
          createdAt: new Date(post.created_at).toLocaleDateString()
        }))));
      }
      alert('Blog post saved successfully!');
    } catch (error) {
      console.error('Error saving blog to Supabase:', error);
      // Fallback: Save to localStorage directly if Supabase fails
      try {
        const existingPosts = localStorage.getItem('adminBlogPosts');
        let posts = existingPosts ? JSON.parse(existingPosts) : [];
        
        if (editingBlog) {
          // Update existing post in localStorage
          posts = posts.map((post: BlogPost) => 
            post.id === editingBlog.id 
              ? { ...post, ...blogData, createdAt: post.createdAt }
              : post
          );
        } else {
          // Add new post to localStorage
          const newPost = {
            id: Date.now().toString(),
            ...blogData,
            createdAt: new Date().toLocaleDateString()
          };
          posts.unshift(newPost);
        }
        
        localStorage.setItem('adminBlogPosts', JSON.stringify(posts));
        await loadBlogPosts();
        setShowBlogForm(false);
        setEditingBlog(null);
        alert('Blog post saved to local storage!');
      } catch (localError) {
        console.error('Error saving blog to localStorage:', localError);
        alert('Error saving blog post');
      }
    }
  };

  const handleClientSubmit = async (clientData: Omit<Client, 'id' | 'createdAt'>) => {
    try {
      if (editingClient) {
        const { error } = await supabase
          .from('clients')
          .update({
            name: clientData.name,
            industry: clientData.industry,
            logo: clientData.logo,
            description: clientData.description
          })
          .eq('id', editingClient.id);

        if (error) throw error;
        setEditingClient(null);
      } else {
        const { error } = await supabase
          .from('clients')
          .insert([{
            name: clientData.name,
            industry: clientData.industry,
            logo: clientData.logo,
            description: clientData.description
          }]);

        if (error) throw error;
      }

      await loadClients();
      setShowClientForm(false);
      // Sync clients to localStorage for homepage
      const { data: allClients } = await supabase
        .from('clients')
        .select('*')
        .order('created_at', { ascending: false });
      if (allClients) {
        localStorage.setItem('adminClients', JSON.stringify(allClients.map(client => ({
          id: client.id,
          name: client.name,
          industry: client.industry,
          logo: client.logo,
          description: client.description,
          createdAt: new Date(client.created_at).toLocaleDateString()
        }))));
      }
    } catch (error) {
      console.error('Error saving client:', error);
      alert('Error saving client');
    }
  };

  const handleSocialSubmit = async (socialData: Omit<SocialMedia, 'id' | 'createdAt'>) => {
    try {
      if (editingSocial) {
        const { error } = await supabase
          .from('social_media')
          .update({
            platform: socialData.platform,
            url: socialData.url
          })
          .eq('id', editingSocial.id);

        if (error) throw error;
        setEditingSocial(null);
      } else {
        const { error } = await supabase
          .from('social_media')
          .insert([{
            platform: socialData.platform,
            url: socialData.url
          }]);

        if (error) throw error;
      }

      await loadSocialMedia();
      setShowSocialForm(false);
    } catch (error) {
      console.error('Error saving social media:', error);
      alert('Error saving social media');
    }
  };

  const handleEmailConfigSubmit = (configData: EmailConfig) => {
    setEmailConfig(configData);
    setShowEmailForm(false);
    // Not persisted anywhere: SMTP credentials must never be stored in the
    // browser or sent from client-side code. See docs/PROFESSIONAL_WEBSITE_REMEDIATION.md.
    alert('Settings kept for this session only. Email notifications are not connected yet.');
  };

  const handleDeleteJob = async (id: string) => {
    if (confirm('Are you sure you want to delete this job posting?')) {
      try {
        const { error } = await supabase
          .from('job_postings')
          .delete()
          .eq('id', id);

        if (error) throw error;
        await loadJobs();
      } catch (error) {
        console.error('Error deleting job:', error);
        alert('Error deleting job posting');
      }
    }
  };

  const handleDeleteBlog = async (id: string) => {
    if (confirm('Are you sure you want to delete this blog post?')) {
      try {
        const { error } = await supabase
          .from('blog_posts')
          .delete()
          .eq('id', id);

        if (error) throw error;
        await loadBlogPosts();
        // Sync blog posts to localStorage for website
        const { data: allPosts } = await supabase
          .from('blog_posts')
          .select('*')
          .order('created_at', { ascending: false });
        if (allPosts) {
          localStorage.setItem('adminBlogPosts', JSON.stringify(allPosts.map(post => ({
            id: post.id,
            title: post.title,
            excerpt: post.excerpt,
            content: post.content,
            author: post.author,
            category: post.category,
            image: post.image,
            slug: post.slug,
            createdAt: new Date(post.created_at).toLocaleDateString()
          }))));
        }
      } catch (error) {
        console.error('Error deleting blog:', error);
        alert('Error deleting blog post');
      }
    }
  };

  const handleDeleteClient = async (id: string) => {
    if (confirm('Are you sure you want to delete this client?')) {
      try {
        const { error } = await supabase
          .from('clients')
          .delete()
          .eq('id', id);

        if (error) throw error;
        await loadClients();
        // Sync clients to localStorage for homepage
        const { data: allClients } = await supabase
          .from('clients')
          .select('*')
          .order('created_at', { ascending: false });
        if (allClients) {
          localStorage.setItem('adminClients', JSON.stringify(allClients.map(client => ({
            id: client.id,
            name: client.name,
            industry: client.industry,
            logo: client.logo,
            description: client.description,
            createdAt: new Date(client.created_at).toLocaleDateString()
          }))));
        }
      } catch (error) {
        console.error('Error deleting client:', error);
        alert('Error deleting client');
      }
    }
  };

  const handleDeleteSocial = async (id: string) => {
    if (confirm('Are you sure you want to delete this social media link?')) {
      try {
        const { error } = await supabase
          .from('social_media')
          .delete()
          .eq('id', id);

        if (error) throw error;
        await loadSocialMedia();
      } catch (error) {
        console.error('Error deleting social media:', error);
        alert('Error deleting social media');
      }
    }
  };

  const handleEditJob = (job: Job) => {
    setEditingJob(job);
    setShowJobForm(true);
  };

  const handleEditBlog = (post: BlogPost) => {
    setEditingBlog(post);
    setShowBlogForm(true);
  };

  const handleEditClient = (client: Client) => {
    setEditingClient(client);
    setShowClientForm(true);
  };

  const handleEditSocial = (social: SocialMedia) => {
    setEditingSocial(social);
    setShowSocialForm(true);
  };

  const handleLogout = async () => {
    try {
      const { error } = await signOut();
      if (error) {
        console.error('Error signing out:', error);
      }
      onLogout();
      navigate('/admin/login');
    } catch (err) {
      console.error('Unexpected error during logout:', err);
      onLogout();
      navigate('/admin/login');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
          {[
            { tab: 'enquiries' as const, icon: Inbox, label: `Enquiries (${enquiries.length})` },
            { tab: 'jobs' as const, icon: Briefcase, label: `Jobs (${jobs.length})` },
            { tab: 'blog' as const, icon: FileText, label: `Blog (${blogPosts.length})` },
            { tab: 'clients' as const, icon: Users, label: `Clients (${clients.length})` },
            { tab: 'social' as const, icon: Globe, label: `Social (${socialMedia.length})` },
            { tab: 'email' as const, icon: Settings, label: 'Email Config' }
          ].map(({ tab, icon: Icon, label }) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`p-4 rounded-lg transition-colors ${
                activeTab === tab
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Icon className="w-6 h-6 mb-2" />
              <p className="text-sm font-medium">{label}</p>
            </button>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow">
          {activeTab === 'enquiries' && (
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Website Enquiries</h2>
                <button onClick={loadEnquiries} className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-200">
                  Refresh
                </button>
              </div>
              {enquiryError && (
                <p className="mb-4 p-3 bg-red-50 border border-red-200 text-red-800 rounded">Could not load enquiries: {enquiryError}</p>
              )}
              {enquiries.length === 0 && !enquiryError ? (
                <p className="text-gray-600">No enquiries yet. Submissions from the contact and hiring forms appear here.</p>
              ) : (
                <ul className="divide-y divide-gray-200">
                  {enquiries.map((enq) => (
                    <li key={enq.id} className="py-4">
                      <div className="flex flex-wrap justify-between gap-2">
                        <p className="font-semibold text-gray-900">
                          {enq.name} <span className="font-normal text-gray-600">· {enq.company || 'No company'}</span>
                        </p>
                        <p className="text-sm text-gray-500">{new Date(enq.created_at).toLocaleString()}</p>
                      </div>
                      <p className="text-sm text-gray-700 mt-1">
                        <a href={`mailto:${enq.email}`} className="text-blue-700 underline">{enq.email}</a>
                        {enq.phone && <> · {enq.phone}</>}
                        {enq.service && <> · <span className="inline-block px-2 py-0.5 bg-gray-100 rounded text-xs">{enq.service}</span></>}
                      </p>
                      <p className="mt-2 text-gray-800 whitespace-pre-line text-sm">{enq.message}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {activeTab === 'jobs' && (
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Job Postings</h2>
                <button
                  onClick={() => {
                    setEditingJob(null);
                    setShowJobForm(true);
                  }}
                  className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Job</span>
                </button>
              </div>

              <div className="space-y-4">
                {jobs.length === 0 ? (
                  <p className="text-gray-500">No jobs available</p>
                ) : (
                  jobs.map(job => (
                    <div key={job.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{job.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{job.department} • {job.location}</p>
                          <p className="text-sm text-gray-600">{job.type} • {job.salary}</p>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEditJob(job)}
                            className="text-blue-600 hover:text-blue-800"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteJob(job.id)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'blog' && (
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Blog Posts</h2>
                <button
                  onClick={() => {
                    setEditingBlog(null);
                    setShowBlogForm(true);
                  }}
                  className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Blog</span>
                </button>
              </div>

              <div className="space-y-4">
                {blogPosts.length === 0 ? (
                  <p className="text-gray-500">No blog posts available</p>
                ) : (
                  blogPosts.map(post => (
                    <div key={post.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{post.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{post.author} • {post.category}</p>
                          <p className="text-sm text-gray-500 mt-1 line-clamp-2">{post.excerpt}</p>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEditBlog(post)}
                            className="text-blue-600 hover:text-blue-800"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteBlog(post.id)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'clients' && (
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Clients</h2>
                <button
                  onClick={() => {
                    setEditingClient(null);
                    setShowClientForm(true);
                  }}
                  className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Client</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {clients.length === 0 ? (
                  <p className="text-gray-500">No clients available</p>
                ) : (
                  clients.map(client => (
                    <div key={client.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{client.name}</h3>
                          <p className="text-sm text-gray-600 mt-1">{client.industry}</p>
                          {client.description && (
                            <p className="text-sm text-gray-500 mt-1 line-clamp-2">{client.description}</p>
                          )}
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEditClient(client)}
                            className="text-blue-600 hover:text-blue-800"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteClient(client.id)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'social' && (
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Social Media</h2>
                <button
                  onClick={() => {
                    setEditingSocial(null);
                    setShowSocialForm(true);
                  }}
                  className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Social</span>
                </button>
              </div>

              <div className="space-y-4">
                {socialMedia.length === 0 ? (
                  <p className="text-gray-500">No social media links available</p>
                ) : (
                  socialMedia.map(social => (
                    <div key={social.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{social.platform}</h3>
                          <p className="text-sm text-gray-600 mt-1 break-all">{social.url}</p>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEditSocial(social)}
                            className="text-blue-600 hover:text-blue-800"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteSocial(social.id)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'email' && (
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Email Configuration</h2>
                <button
                  onClick={() => setShowEmailForm(true)}
                  className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  <Plus className="w-4 h-4" />
                  <span>Configure</span>
                </button>
              </div>

              <div role="note" className="mb-6 rounded border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
                <strong>Not connected.</strong> Enquiries are stored in the Enquiries tab, but no notification emails are sent and
                these settings are not saved. Do not enter a real mailbox password here. Email alerts should be set up server-side
                (for example a Supabase Edge Function or database webhook) with credentials kept in server secrets.
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3 bg-gray-50 rounded border border-gray-200">
                  <p className="text-sm text-gray-600">SMTP Host</p>
                  <p className="font-semibold text-gray-900">{emailConfig.smtpHost || 'Not configured'}</p>
                </div>
                <div className="p-3 bg-gray-50 rounded border border-gray-200">
                  <p className="text-sm text-gray-600">SMTP Port</p>
                  <p className="font-semibold text-gray-900">{emailConfig.smtpPort}</p>
                </div>
                <div className="p-3 bg-gray-50 rounded border border-gray-200">
                  <p className="text-sm text-gray-600">From Email</p>
                  <p className="font-semibold text-gray-900">{emailConfig.fromEmail}</p>
                </div>
                <div className="p-3 bg-gray-50 rounded border border-gray-200">
                  <p className="text-sm text-gray-600">To Email</p>
                  <p className="font-semibold text-gray-900">{emailConfig.toEmail}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {showJobForm && (
        <JobForm
          job={editingJob}
          onSubmit={handleJobSubmit}
          onCancel={() => {
            setShowJobForm(false);
            setEditingJob(null);
          }}
        />
      )}

      {showBlogForm && (
        <BlogForm
          blog={editingBlog}
          onSubmit={handleBlogSubmit}
          onCancel={() => {
            setShowBlogForm(false);
            setEditingBlog(null);
          }}
        />
      )}

      {showClientForm && (
        <ClientForm
          client={editingClient}
          onSubmit={handleClientSubmit}
          onCancel={() => {
            setShowClientForm(false);
            setEditingClient(null);
          }}
        />
      )}

      {showSocialForm && (
        <SocialMediaForm
          social={editingSocial}
          onSubmit={handleSocialSubmit}
          onCancel={() => {
            setShowSocialForm(false);
            setEditingSocial(null);
          }}
        />
      )}

      {showEmailForm && (
        <EmailConfigForm
          config={emailConfig}
          onSubmit={handleEmailConfigSubmit}
          onCancel={() => setShowEmailForm(false)}
        />
      )}
    </div>
  );
};

export default AdminDashboard;
