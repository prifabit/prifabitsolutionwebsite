import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Briefcase, MapPin, Clock, IndianRupee, Users, Share2, Copy, Check } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

interface JobPosting {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  salary?: string;
  description: string;
  requirements: string[];
  is_active: boolean;
  created_at: string;
}

export default function Careers() {
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState<JobPosting | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const { data, error } = await supabase
        .from('job_postings')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      const fetchedJobs = data || [];
      setJobs(fetchedJobs);

      // Handle deep linking
      const jobId = searchParams.get('job');
      if (jobId) {
        const job = fetchedJobs.find(j => j.id === jobId);
        if (job) {
          setSelectedJob(job);
        }
      }
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleShare = async (job: JobPosting) => {
    const url = `${window.location.origin}/careers?job=${job.id}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Job Opening: ${job.title} at PriFab IT Solutions`,
          text: `Check out this job opening for ${job.title} at PriFab IT Solutions!`,
          url: url,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const closeJobModal = () => {
    setSelectedJob(null);
    const newParams = new URLSearchParams(searchParams);
    newParams.delete('job');
    setSearchParams(newParams);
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
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Join Our Team
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Build the future of technology with us. We're looking for passionate individuals to join our growing team.
            </p>
            <div className="flex items-center justify-center space-x-8 text-lg">
              <div className="flex items-center">
                <Users className="w-6 h-6 mr-2" />
                <span>Remote-First</span>
              </div>
              <div className="flex items-center">
                <Briefcase className="w-6 h-6 mr-2" />
                <span>Growth Opportunities</span>
              </div>
              <div className="flex items-center">
                <IndianRupee className="w-6 h-6 mr-2" />
                <span>Competitive Benefits</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Job Listings */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Open Positions</h2>
          <p className="text-lg text-gray-600">
            {jobs.length > 0
              ? `We have ${jobs.length} open position${jobs.length > 1 ? 's' : ''} available`
              : 'No open positions at the moment. Check back soon!'
            }
          </p>
        </div>

        {jobs.length > 0 ? (
          <div className="grid gap-6 lg:grid-cols-2">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6 cursor-pointer"
                onClick={() => {
                  setSelectedJob(job);
                  setSearchParams({ job: job.id });
                }}
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
                  <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                    {job.department}
                  </span>
                </div>

                <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {job.location}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {job.type}
                  </div>
                  {job.salary && (
                    <div className="flex items-center">
                      <IndianRupee className="w-4 h-4 mr-1" />
                      {job.salary}
                    </div>
                  )}
                </div>

                <p className="text-gray-700 mb-4 line-clamp-3">{job.description}</p>

                <button className="text-blue-600 hover:text-blue-800 font-medium">
                  View Details →
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Briefcase className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">No Open Positions</h3>
            <p className="text-gray-600 mb-6">
              We're not actively hiring right now, but we're always interested in meeting talented people.
            </p>
            <a
              href="mailto:hr@prifabit.com?subject=Inquiry: Career Opportunities&body=I am interested in joining PriFab IT Solutions. Please find my resume attached in PDF/DOC format."
              className="bg-blue-600 inline-block text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Send Us Your Resume
            </a>
          </div>
        )}
      </div>

      {/* Job Detail Modal */}
      {selectedJob && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedJob.title}</h2>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {selectedJob.location}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {selectedJob.type}
                    </div>
                    <div className="flex items-center">
                      <Briefcase className="w-4 h-4 mr-1" />
                      {selectedJob.department}
                    </div>
                    {selectedJob.salary && (
                      <div className="flex items-center">
                        <IndianRupee className="w-4 h-4 mr-1" />
                        {selectedJob.salary}
                      </div>
                    )}
                  </div>
                </div>
                <button
                  onClick={closeJobModal}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Job Description</h3>
                <p className="text-gray-700 whitespace-pre-line">{selectedJob.description}</p>
              </div>

              {selectedJob.requirements.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Requirements</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    {selectedJob.requirements.map((req, index) => (
                      <li key={index}>{req}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={`mailto:hr@prifabit.com?subject=Job Application: ${selectedJob.title}&body=I would like to apply for the ${selectedJob.title} position. Please find my resume attached in PDF/DOC format.`}
                  className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-medium text-center"
                >
                  Apply via Email
                </a>
                <button
                  onClick={() => handleShare(selectedJob)}
                  className="flex-1 flex items-center justify-center gap-2 border border-blue-600 text-blue-600 py-3 px-6 rounded-lg hover:bg-blue-50 transition-colors font-medium"
                >
                  {copied ? (
                    <>
                      <Check className="w-5 h-5" />
                      Link Copied!
                    </>
                  ) : (
                    <>
                      <Share2 className="w-5 h-5" />
                      Share Post
                    </>
                  )}
                </button>
                <button
                  onClick={closeJobModal}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}