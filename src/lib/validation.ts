import type { EnquiryPayload } from './enquiry'

export type FieldErrors = Partial<Record<keyof EnquiryPayload, string>>

export function normalizePhone(raw: string) {
  const digits = raw.replace(/[\s\-()]/g, '')
  return digits.replace(/^(\+91|91|0)(?=\d{10}$)/, '')
}

export function validateEnquiry(values: EnquiryPayload): FieldErrors {
  const errors: FieldErrors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your full name.'
  if (!/^[6-9]\d{9}$/.test(normalizePhone(values.phone))) errors.phone = 'Enter a valid 10-digit Indian mobile number.'
  if (!values.projectId) errors.projectId = 'Choose the project you are interested in.'
  if (values.message.length > 500) errors.message = 'Please keep your message under 500 characters.'
  return errors
}
