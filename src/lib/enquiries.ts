// Enquiry submission. Uses the existing Supabase `contact_submissions`
// table. Public INSERT is allowed with status 'new' only ("Public submits
// enquiries" in supabase/migrations/20261202120000_harden_admin_and_enquiries.sql,
// once applied; the older policy in 20250704092917_bright_palace.sql before).
// Only allow-listed admins can read submissions, in the dashboard
// "Enquiries" tab. The lengths below match the database constraints; the
// form fields carry the same maxLength so nothing is cut off silently.

export interface EnquiryInput {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  service: string;
  message: string;
}

export type EnquiryResult = { ok: true } | { ok: false; error: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string) {
  return EMAIL_RE.test(value.trim());
}

export async function submitEnquiry(input: EnquiryInput): Promise<EnquiryResult> {
  try {
    // Imported lazily so that a missing Supabase configuration produces a
    // visible error message instead of breaking the whole page.
    const { supabase } = await import('./supabase');
    const { error } = await supabase.from('contact_submissions').insert({
      name: input.name.trim().slice(0, 200),
      email: input.email.trim().slice(0, 200),
      company: input.company?.trim().slice(0, 200) || null,
      phone: input.phone?.trim().slice(0, 50) || null,
      service: input.service.slice(0, 100),
      message: input.message.trim().slice(0, 5000),
      status: 'new',
    });
    if (error) {
      console.error('Enquiry submission failed:', error.message);
      return { ok: false, error: error.message };
    }
    return { ok: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('Enquiry submission failed:', message);
    return { ok: false, error: message };
  }
}
