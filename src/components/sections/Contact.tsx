import { useEffect, useId, useState, type FormEvent } from 'react'
import { Phone, Mail, Globe, Loader2 } from 'lucide-react'
import { company } from '../../data/site'
import { projects } from '../../data/projects'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { Button } from '../ui/Button'
import { Mandala } from '../art/pieces'
import { submitEnquiry, type EnquiryPayload } from '../../lib/enquiry'
import { validateEnquiry, normalizePhone, type FieldErrors } from '../../lib/validation'
import { SELECT_PROJECT_EVENT } from '../../lib/projectSelection'

type Status = 'idle' | 'sending' | 'sent' | 'not-configured' | 'failed'

const empty: EnquiryPayload = { name: '', phone: '', projectId: '', message: '' }

const fieldClass = (hasError: boolean) =>
  `w-full rounded-none border-0 border-b bg-transparent px-0 py-3 text-base text-ivory placeholder:text-ivory/35 transition-colors duration-300 focus:outline-none focus:ring-0 ${
    hasError ? 'border-b-[#f0a38f]' : 'border-b-ivory/25 focus:border-b-gold'
  }`

export function Contact() {
  const uid = useId()
  const [values, setValues] = useState<EnquiryPayload>(empty)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<Status>('idle')

  useEffect(() => {
    const onSelect = (e: Event) => {
      setValues((v) => ({ ...v, projectId: (e as CustomEvent<string>).detail }))
      setErrors((er) => ({ ...er, projectId: undefined }))
    }
    window.addEventListener(SELECT_PROJECT_EVENT, onSelect)
    return () => window.removeEventListener(SELECT_PROJECT_EVENT, onSelect)
  }, [])

  const set = (key: keyof EnquiryPayload) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: e.target.value }))
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
    if (status !== 'idle' && status !== 'sending') setStatus('idle')
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    const found = validateEnquiry(values)
    setErrors(found)
    if (Object.keys(found).length) return
    setStatus('sending')
    const result = await submitEnquiry({ ...values, name: values.name.trim(), phone: normalizePhone(values.phone), message: values.message.trim() })
    setStatus(result.status)
    if (result.status === 'sent') setValues(empty)
  }

  const err = (k: keyof EnquiryPayload) => (errors[k] ? `${uid}-${k}-err` : undefined)
  const ErrorText = ({ k }: { k: keyof EnquiryPayload }) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} className="mt-1 text-sm text-[#f0a38f]">
        {errors[k]}
      </p>
    ) : null

  return (
    <section id="contact" className="relative overflow-hidden bg-forest-900 py-28 text-ivory md:py-44">
      <div className="jaali pointer-events-none absolute inset-0 opacity-[0.05]" aria-hidden="true" />
      <Mandala className="pointer-events-none absolute -bottom-72 -right-60 h-[60rem] w-[60rem] opacity-[0.14]" />
      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading tone="dark" eyebrow="Contact & Enquiry" lines={['Begin your', <em key="e" className="text-gold-soft">journey home.</em>]} intro="Share a few details and tell us which Rung interests you. We’ll reach out to you." />
          <ul className="mt-12 space-y-5">
            {[
              { icon: Phone, label: company.phone, href: company.phoneHref },
              { icon: Mail, label: company.email, href: `mailto:${company.email}` },
              { icon: Globe, label: company.website, href: company.websiteHref },
            ].map(({ icon: Icon, label, href }, i) => (
              <Reveal as="li" key={label} delay={200 + i * 90}>
                <a href={href} className="group flex items-center gap-4 break-all">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold/50 text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-forest-950">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-ivory/90 underline-offset-4 group-hover:underline">{label}</span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={150} className="lg:col-span-7">
          <form onSubmit={onSubmit} noValidate className="rounded-[2rem] border border-gold/30 bg-forest-950/50 p-6 backdrop-blur-sm md:p-12">
            <div className="grid gap-x-10 gap-y-7 md:grid-cols-2">
              <div>
                <label htmlFor={`${uid}-name`} className="eyebrow text-gold">Name</label>
                <input id={`${uid}-name`} autoComplete="name" value={values.name} onChange={set('name')} placeholder="Your full name" aria-invalid={!!errors.name} aria-describedby={err('name')} className={fieldClass(!!errors.name)} />
                <ErrorText k="name" />
              </div>
              <div>
                <label htmlFor={`${uid}-phone`} className="eyebrow text-gold">Phone Number</label>
                <input id={`${uid}-phone`} type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} placeholder="10-digit mobile number" aria-invalid={!!errors.phone} aria-describedby={err('phone')} className={fieldClass(!!errors.phone)} />
                <ErrorText k="phone" />
              </div>
              <div className="md:col-span-2">
                <label htmlFor={`${uid}-project`} className="eyebrow text-gold">Interested Project</label>
                <select id={`${uid}-project`} value={values.projectId} onChange={set('projectId')} aria-invalid={!!errors.projectId} aria-describedby={err('projectId')} className={fieldClass(!!errors.projectId)}>
                  <option value="" className="text-charcoal">Select a Rung</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id} className="text-charcoal">
                      {p.name} — {p.location}
                    </option>
                  ))}
                </select>
                <ErrorText k="projectId" />
              </div>
              <div className="md:col-span-2">
                <label htmlFor={`${uid}-message`} className="eyebrow text-gold">Message <span className="normal-case tracking-normal opacity-60">(optional)</span></label>
                <textarea id={`${uid}-message`} rows={3} value={values.message} onChange={set('message')} placeholder="Anything you'd like us to know" aria-invalid={!!errors.message} aria-describedby={err('message')} className={`${fieldClass(!!errors.message)} resize-none`} />
                <ErrorText k="message" />
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center">
              <Button type="submit" variant="gold" icon={status !== 'sending'} disabled={status === 'sending'}>
                {status === 'sending' ? (<><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…</>) : 'Submit Enquiry'}
              </Button>
              <p role="status" aria-live="polite" className="text-sm text-ivory/80">
                {status === 'sent' && 'Thank you — your enquiry has been sent.'}
                {status === 'failed' && 'Something went wrong sending your enquiry. Please try again or call us.'}
                {status === 'not-configured' && (
                  <>Online enquiries aren’t switched on yet, so this was not sent. Please call <a className="underline" href={company.phoneHref}>{company.phone}</a> or email us.</>
                )}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
