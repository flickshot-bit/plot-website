import { Phone, Mail, Globe } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { Mandala } from '../art/pieces'
import { company, navLinks } from '../../data/site'

const socials = ['Instagram', 'Facebook', 'YouTube', 'LinkedIn']

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest-950 text-ivory">
      <div className="h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" aria-hidden="true" />
      <Mandala className="pointer-events-none absolute -bottom-80 left-1/2 h-[56rem] w-[56rem] -translate-x-1/2 opacity-[0.1]" />
      <div className="jaali pointer-events-none absolute inset-0 opacity-[0.035]" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-6 py-24 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo />
          <p className="font-display mt-10 max-w-sm text-4xl leading-[1.1] text-ivory/95">
            Where Nature <em className="text-gold-soft">Meets Divinity.</em>
          </p>
          <p className="font-deva mt-6 text-2xl text-gold" lang="hi" aria-hidden="true">उपवन</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className="eyebrow text-gold">Explore</p>
          <ul className="mt-6 space-y-3.5">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="nav-link text-ivory/75 transition-colors hover:text-ivory">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-4">
          <p className="eyebrow text-gold">Contact</p>
          <ul className="mt-6 space-y-4 text-sm text-ivory/80">
            <li><a href={company.phoneHref} className="flex items-center gap-3 hover:text-ivory"><Phone className="h-4 w-4 text-gold" aria-hidden="true" />{company.phone}</a></li>
            <li><a href={`mailto:${company.email}`} className="flex items-center gap-3 break-all hover:text-ivory"><Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />{company.email}</a></li>
            <li><a href={company.websiteHref} className="flex items-center gap-3 hover:text-ivory"><Globe className="h-4 w-4 text-gold" aria-hidden="true" />{company.website}</a></li>
          </ul>
          <ul className="mt-9 flex flex-wrap gap-2" aria-label="Social media (links coming soon)">
            {socials.map((s) => (
              <li key={s}>
                <span title="Coming soon" className="inline-block rounded-full border border-gold/30 px-4 py-1.5 text-xs text-ivory/60">{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="relative border-t border-ivory/10 px-6 py-6 text-center text-xs tracking-wide text-ivory/45">
        © {new Date().getFullYear()} {company.name}. All rights reserved.
      </div>
    </footer>
  )
}
