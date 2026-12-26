import nodemailer from 'nodemailer'

const sources = ['Callback', 'Site visit', 'Project visit', 'Email enquiry']
const reply = (status, message = '') => Response.json({sent: status === 200, message}, {
  status, headers: { 'Cache-Control': 'no-store' }
})

export const config = {
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ['ip'] }
}

export default async function enquiry(request) {
  if (request.method !== 'POST') return reply(405)
  if (request.headers.get('x-upvan-form') !== '1' || request.headers.get('sec-fetch-site') === 'cross-site') return reply(403)
  if (Number(request.headers.get('content-length')) > 16384) return reply(413)
  let fields
  try {
    const data = await request.formData()
    const read = (name, limit) => {
      const value = data.get(name) ?? ''
      if (typeof value !== 'string' || value.length > limit) throw new Error('Invalid field')
      return value.replace(/[\x00-\x1f\x7f]/g, ' ').trim()
    }
    fields = {
      Request: read('source', 50), Name: read('name', 150), Mobile: read('phone', 20),
      State: read('state', 80), Project: read('project', 100), 'Plot size': read('size', 120),
      'Preferred date': read('date', 20), Message: read('message', 500)
    }
    if (!sources.includes(fields.Request) || !fields.Name || !/^[6-9]\d{9}$/.test(fields.Mobile) ||
        !/^(Any project|Rung [1-5], .+|Upvan Park Rung [1-5])$/.test(fields.Project) ||
        (fields.Request === 'Email enquiry' && !fields.Message)) throw new Error('Invalid enquiry')
  } catch {
    return reply(422, 'Please check your contact details, project and message.')
  }
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_TO } = process.env
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !SMTP_TO) {
    return reply(503, 'Email is temporarily unavailable. Please contact us on WhatsApp.')
  }
  const transport = nodemailer.createTransport({
    host: SMTP_HOST, port: Number(SMTP_PORT), secure: true,
    auth: {user: SMTP_USER, pass: SMTP_PASS}, connectionTimeout: 8000,
    greetingTimeout: 6000, socketTimeout: 15000, disableFileAccess: true, disableUrlAccess: true
  })
  try {
    const result = await transport.sendMail({
      from: {name: 'Upvan Park', address: SMTP_USER}, to: SMTP_TO,
      subject: ['Upvan Park', fields.Request, fields.Project].join(' | '),
      text: Object.entries(fields).filter(([,v]) => v).map(([k,v]) => k + ': ' + v).join('\n')
    })
    if (result.accepted.length) return reply(200)
  } catch (error) {
    console.error('SMTP failed', error.code, error.responseCode)
  }
  return reply(503, 'Unable to send your enquiry. Please try again or contact us on WhatsApp.')
}
