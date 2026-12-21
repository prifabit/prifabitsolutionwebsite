// Data Services pillar (/services/data-services). Owner brief, December 2026.
// Rules: no annotation capacity, accuracy percentages, certified quality
// standards, medical or autonomous-driving specialisms, or named tools and
// formats unless verified. Output formats and tooling are agreed per project.
// Every category below is listed for owner confirmation (register L4).

import type { EnquiryField } from '../components/forms/ServiceEnquiryForm';
import type { Faq } from '../components/ui/FaqList';
import type { Step } from '../components/ui/StepList';

export const ANNOTATION_TYPES: { id: string; title: string; summary: string; items: string[] }[] = [
  { id: 'image', title: 'Image annotation', summary: 'Labelled images for computer vision models.', items: ['Bounding boxes', 'Polygon annotation', 'Image classification', 'Object identification', 'Keypoint annotation'] },
  { id: 'video', title: 'Video annotation', summary: 'Frame-by-frame labels for models that work with motion and events.', items: ['Frame-level annotation', 'Object tracking', 'Activity and event labelling'] },
  { id: 'text', title: 'Text annotation', summary: 'Labelled text for language and classification models.', items: ['Text classification', 'Named entity recognition', 'Sentiment and intent labelling', 'Text categorisation'] },
  { id: 'audio', title: 'Audio annotation', summary: 'Transcribed and labelled audio for speech applications.', items: ['Transcription', 'Speaker labelling', 'Audio classification'] },
  { id: 'documents', title: 'Document data services', summary: 'Checked and labelled document data for document AI.', items: ['OCR validation', 'Document classification', 'Information extraction labelling', 'Structured data validation'] },
];

export const QUALITY_PRACTICES: { title: string; body: string }[] = [
  { title: 'Annotation guidelines', body: 'We work from your guidelines, or help write them, with examples of edge cases agreed before work starts.' },
  { title: 'Annotator training', body: 'Annotators are briefed on the guidelines and work through sample items before production annotation begins.' },
  { title: 'Quality review', body: 'Completed work is reviewed against the guidelines before delivery, with the review approach agreed with you.' },
  { title: 'Error identification', body: 'Recurring mistakes and unclear guideline areas are logged and raised with you, not silently worked around.' },
  { title: 'Rework and feedback', body: 'Items that fail review are corrected, and your feedback on each delivery is folded into the guidelines.' },
];

export const DATA_PROCESS: Step[] = [
  { title: 'Understand the requirement', body: 'Data types, labels, volume, output format and timeline.' },
  { title: 'Review guidelines and samples', body: 'Go through your guidelines and a sample of the data, and agree edge cases.' },
  { title: 'Define the workflow', body: 'Agree tooling, batches, review steps, delivery format and communication.' },
  { title: 'Annotate', body: 'Annotation in agreed batches, starting with a pilot batch for your review.' },
  { title: 'Quality checks', body: 'Review against the guidelines, with corrections before delivery.' },
  { title: 'Deliver', body: 'Data delivered in the agreed format and structure.' },
  { title: 'Feedback and corrections', body: 'Your feedback is applied to the delivered batch and to later batches.' },
];

export const DATA_SEGMENTS = ['AI and machine learning companies', 'Computer vision businesses', 'Retail and e-commerce', 'Document AI providers', 'Speech and language AI companies', 'Research organisations'];

export const DATA_FAQS: Faq[] = [
  {
    q: 'Which data formats and annotation tools do you use?',
    a: 'They are agreed for each project during the workflow step, based on what your training pipeline expects and the tooling you prefer. We confirm the output format on the pilot batch before scaling up.',
  },
  {
    q: 'Can we start with a small pilot?',
    a: 'Yes, and we recommend it. A pilot batch lets you check quality against your guidelines before agreeing the full scope.',
  },
  {
    q: 'How do you handle quality?',
    a: 'Through written guidelines, annotator briefing on sample items, review before delivery, and rework of anything that fails review. We do not quote accuracy percentages in advance; quality targets are agreed with you for each project.',
  },
  {
    q: 'Do you handle specialised domains such as medical imaging?',
    a: 'Tell us about the domain in your enquiry. We will say honestly whether we can meet the requirement before any work starts.',
  },
];

export const DATA_FORM_FIELDS: EnquiryField[] = [
  { id: 'dataType', label: 'Data type', type: 'select', required: true, options: ['Images', 'Video', 'Text', 'Audio', 'Documents', 'A mix of types'] },
  { id: 'volume', label: 'Approximate volume', type: 'text', required: true, hint: 'For example 20,000 images, 300 hours of audio or 5,000 documents.', maxLength: 150 },
  { id: 'outputFormat', label: 'Output format', type: 'text', hint: 'The format your pipeline expects, if known.', maxLength: 150 },
  { id: 'timeline', label: 'Expected delivery timeline', type: 'select', required: true, options: ['Within 1 month', '1–3 months', '3–6 months', 'Ongoing', 'Not sure yet'] },
  { id: 'requirements', label: 'Annotation requirements', type: 'textarea', required: true, rows: 5, maxLength: 3000, placeholder: 'Labels or classes, guidelines you have, quality expectations and anything specific to your domain.' },
];
