import type { EnquiryValues } from './validation';

/**
 * Sends a quote enquiry.
 *
 * PLACEHOLDER: no backend is connected. Set VITE_ENQUIRY_ENDPOINT in `.env`
 * to any endpoint that accepts a JSON POST (a form service, a serverless
 * function, a CRM webhook). Until then this returns `not-configured` and the
 * form tells the visitor truthfully that nothing was sent.
 */
export type SubmitResult =
  { status: 'sent' } | { status: 'not-configured' } | { status: 'failed'; error: string };

export async function submitEnquiry(values: EnquiryValues): Promise<SubmitResult> {
  const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT;
  if (!endpoint) return { status: 'not-configured' };

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...values, source: 'unikq-homepage' }),
    });
    if (!res.ok) return { status: 'failed', error: `HTTP ${res.status}` };
    return { status: 'sent' };
  } catch (err) {
    return { status: 'failed', error: err instanceof Error ? err.message : 'Network error' };
  }
}
