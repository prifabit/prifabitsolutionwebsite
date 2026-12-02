import { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, MapPin, Clock, Share2, X } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import { CONTACT } from '../lib/site';
import { trackEvent } from '../lib/analytics';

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

type LoadState = 'loading' | 'ready' | 'error';

export default function Careers() {
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [status, setStatus] = useState<LoadState>('loading');
  const [selectedJob, setSelectedJob] = useState<JobPosting | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const [copied, setCopied] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Jobs are managed in the admin dashboard and stored in Supabase (job_postings).
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { supabase } = await import('../lib/supabase');
        const { data, error } = await supabase
          .from('job_postings')
          .select('*')
          .eq('is_active', true)
          .order('created_at', { ascending: false });
        if (error) throw error;
        if (cancelled) return;
        const fetched = (data || []) as JobPosting[];
        setJobs(fetched);
        setStatus('ready');
        const jobId = searchParams.get('job');
        if (jobId) {
          const job = fetched.find((j) => j.id === jobId);
          if (job) setSelectedJob(job);
        }
      } catch (error) {
        console.error('Error fetching jobs:', error);
        if (!cancelled) setStatus('error');
      }
    })();
    return () => {
      cancelled = true;
    };
    // Deep link is read once on load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openJob = (job: JobPosting) => {
    setSelectedJob(job);
    setSearchParams({ job: job.id }, { preventScrollReset: true });
    trackEvent('job_view', { job_title: job.title });
  };

  const closeJob = useCallback(() => {
    setSelectedJob(null);
    const next = new URLSearchParams(searchParams);
    next.delete('job');
    setSearchParams(next, { preventScrollReset: true });
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    if (!selectedJob) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeJob();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selectedJob, closeJob]);

  const handleShare = async (job: JobPosting) => {
    const url = `${window.location.origin}/careers?job=${job.id}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${job.title} at PriFab IT Solutions`, text: `Job opening: ${job.title} at PriFab IT Solutions`, url });
      } catch {
        /* share cancelled */
      }
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const applyHref = (job: JobPosting) =>
    `mailto:${CONTACT.careersEmail}?subject=${encodeURIComponent(`Job application: ${job.title}`)}&body=${encodeURIComponent(
      `I would like to apply for the ${job.title} position. My CV is attached (PDF or DOC).`,
    )}`;

  return (
    <>
      <Seo
        title="Careers at PriFab IT Solutions"
        description="Engineering jobs at PriFab IT Solutions: work on international client products in React, React Native, Node.js, Python, DevOps and QA."
        path="/careers"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Careers', href: '/careers' },
        ]}
      />
      <PageHero
        eyebrow="Careers"
        title="Work on real products for international clients."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Careers', href: '/careers' },
        ]}
        lede={<p>PriFab engineers work inside client and partner teams on platforms used in Europe, North America and the Middle East. If you want responsibility and good engineering habits, we would like to hear from you.</p>}
      />

      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-display-md">Open positions</h2>
            <p className="mt-4 leading-relaxed text-ink-600">
              {status === 'ready' && jobs.length > 0 && `${jobs.length} open ${jobs.length === 1 ? 'role' : 'roles'}.`} Applications go to{' '}
              <a href={`mailto:${CONTACT.careersEmail}`} className="text-brand-700 underline underline-offset-4">
                {CONTACT.careersEmail}
              </a>
              .
            </p>
          </div>
          <div className="lg:col-span-8">
            {status === 'loading' && (
              <p role="status" className="text-ink-500">
                Loading open positions…
              </p>
            )}
            {status === 'error' && (
              <div role="alert" className="border border-line bg-paper p-6">
                <p className="text-ink-800">We could not load open positions right now.</p>
                <p className="mt-2 text-ink-600">
                  Please email your CV to{' '}
                  <a href={`mailto:${CONTACT.careersEmail}`} className="text-brand-700 underline underline-offset-4">
                    {CONTACT.careersEmail}
                  </a>{' '}
                  and tell us which role interests you.
                </p>
              </div>
            )}
            {status === 'ready' && jobs.length === 0 && (
              <div className="border border-line bg-paper p-8">
                <h3 className="text-xl font-semibold">No open positions right now</h3>
                <p className="mt-3 leading-relaxed text-ink-600">We are always glad to hear from experienced engineers. Send us your CV and we will keep it on file for upcoming roles.</p>
                <a
                  href={`mailto:${CONTACT.careersEmail}?subject=${encodeURIComponent('Career enquiry')}&body=${encodeURIComponent('I am interested in joining PriFab IT Solutions. My CV is attached (PDF or DOC).')}`}
                  className="btn-primary mt-6"
                >
                  Send us your CV
                </a>
              </div>
            )}
            {status === 'ready' && jobs.length > 0 && (
              <ul className="border-t border-ink-900/15">
                {jobs.map((job) => (
                  <li key={job.id} className="border-b border-line">
                    <button type="button" onClick={() => openJob(job)} className="group grid w-full gap-2 py-6 text-left sm:grid-cols-[1fr_auto] sm:items-center">
                      <span>
                        <span className="block text-xl font-medium text-ink-900 group-hover:text-brand-700">{job.title}</span>
                        <span className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-500">
                          <span>{job.department}</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
                            {job.location}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock aria-hidden="true" className="h-3.5 w-3.5" />
                            {job.type}
                          </span>
                          {job.salary && <span>{job.salary}</span>}
                        </span>
                      </span>
                      <span className="text-sm font-medium text-brand-700">View role →</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {selectedJob && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-ink-900/60 p-0 sm:items-center sm:p-6" onClick={closeJob}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="job-title"
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto bg-white p-6 sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="meta">{selectedJob.department}</p>
                <h2 id="job-title" className="mt-2 font-display text-display-sm">
                  {selectedJob.title}
                </h2>
                <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-500">
                  <span>{selectedJob.location}</span>
                  <span>{selectedJob.type}</span>
                  {selectedJob.salary && <span>{selectedJob.salary}</span>}
                </p>
              </div>
              <button ref={closeRef} type="button" onClick={closeJob} className="-mr-2 -mt-2 p-2 text-ink-500 hover:text-ink-900" aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-8">
              <h3 className="font-medium">About the role</h3>
              <p className="mt-3 whitespace-pre-line leading-relaxed text-ink-700">{selectedJob.description}</p>
            </div>
            {selectedJob.requirements.length > 0 && (
              <div className="mt-8">
                <h3 className="font-medium">Requirements</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-700">
                  {selectedJob.requirements.map((req) => (
                    <li key={req}>{req}</li>
                  ))}
                </ul>
              </div>
            )}
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href={applyHref(selectedJob)} className="btn-primary" onClick={() => trackEvent('job_apply_click', { job_title: selectedJob.title })}>
                Apply by email
              </a>
              <button type="button" onClick={() => handleShare(selectedJob)} className="btn-secondary">
                {copied ? <Check aria-hidden="true" className="h-4 w-4" /> : <Share2 aria-hidden="true" className="h-4 w-4" />}
                {copied ? 'Link copied' : 'Share role'}
              </button>
            </div>
            <p className="mt-4 text-sm text-ink-500">Your email app will open with the subject filled in. Please attach your CV before sending.</p>
          </div>
        </div>
      )}
    </>
  );
}
