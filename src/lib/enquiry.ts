export interface EnquiryPayload {
  name: string
  phone: string
  projectId: string
  message: string
}

export type EnquiryResult = { status: 'sent' } | { status: 'not-configured' } | { status: 'failed' }

/**
 * Integration seam for the backend. Set VITE_ENQUIRY_ENDPOINT to a URL that
 * accepts a JSON POST and this starts sending for real. Until then it reports
 * `not-configured` so the UI never pretends an enquiry was delivered.
 */
export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquiryResult> {
  const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined
  if (!endpoint) return { status: 'not-configured' }
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    return response.ok ? { status: 'sent' } : { status: 'failed' }
  } catch {
    return { status: 'failed' }
  }
}
