// Client testimonials. Empty on purpose: no testimonial has been approved by
// a client for publication (owner brief, December 2026: "If no approved
// testimonials exist, do not invent any"). Add an entry only with the
// client's written approval and log it in the content verification register.
// The homepage testimonial carousel renders nothing while this list is empty.

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  organisation?: string;
  /** Register row recording the client's approval. */
  approvalRef: string;
}

export const TESTIMONIALS: Testimonial[] = [];
