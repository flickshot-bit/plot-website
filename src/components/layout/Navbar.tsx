import { useEffect, useState, type CSSProperties } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { ButtonLink } from '../ui/Button'
import { navLinks, company } from '../../data/site'
import { useScrolled } from '../../hooks/useScrolled'

export function Navbar() {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('is-locked', open)
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('is-locked')
    }
  }, [open])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
        <nav
          aria-label="Primary"
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 py-3 transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-premium md:px-7 ${
            scrolled || open ? 'bg-forest-950/85 shadow-xl shadow-black/20 backdrop-blur-md' : 'bg-transparent'
          }`}
        >
          <a href="#home" className="nav-item" style={{ '--delay': '0ms' } as CSSProperties} aria-label="Upvan Park home" onClick={() => setOpen(false)}>
            <Logo />
          </a>

          <ul className="hidden items-center gap-9 lg:flex">
            {navLinks.map((link, i) => (
              <li key={link.href} className="nav-item" style={{ '--delay': `${120 + i * 80}ms` } as CSSProperties}>
                <a href={link.href} className="nav-link text-sm font-medium text-ivory/85 transition-colors hover:text-ivory">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <span className="nav-item hidden sm:block" style={{ '--delay': '560ms' } as CSSProperties}>
              <ButtonLink href="#contact" className="!px-5 !py-2.5">
                Enquire Now
              </ButtonLink>
            </span>
            <button
              type="button"
              className="nav-item grid h-11 w-11 place-items-center rounded-full border border-ivory/25 text-ivory transition-colors hover:bg-ivory/10 lg:hidden"
              style={{ '--delay': '400ms' } as CSSProperties}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-5 w-5">
                <Menu className={`absolute inset-0 h-5 w-5 transition-[transform,opacity] duration-500 ease-premium ${open ? 'rotate-90 opacity-0' : ''}`} />
                <X className={`absolute inset-0 h-5 w-5 transition-[transform,opacity] duration-500 ease-premium ${open ? '' : '-rotate-90 opacity-0'}`} />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        aria-hidden={!open}
        inert={!open}
        className="fixed inset-0 z-40 flex flex-col justify-between bg-forest-950 px-7 pb-10 pt-28 text-ivory transition-[clip-path] duration-700 ease-premium lg:hidden"
        style={{ clipPath: open ? 'circle(150% at calc(100% - 2.5rem) 2.5rem)' : 'circle(0% at calc(100% - 2.5rem) 2.5rem)' }}
      >
        <ul className="space-y-1">
          {navLinks.map((link, i) => (
            <li key={link.href} className="overflow-hidden">
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display block py-2 text-5xl transition-[transform,opacity] duration-700 ease-premium"
                style={{ transform: open ? 'none' : 'translate3d(0,100%,0)', opacity: open ? 1 : 0, transitionDelay: open ? `${200 + i * 70}ms` : '0ms' }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div
          className="space-y-5 transition-opacity duration-700"
          style={{ opacity: open ? 1 : 0, transitionDelay: open ? '600ms' : '0ms' }}
        >
          <ButtonLink href="#contact" className="w-full" onClick={() => setOpen(false)}>
            Enquire Now
          </ButtonLink>
          <a href={company.phoneHref} className="flex items-center justify-center gap-2 text-sm text-ivory/80">
            <Phone className="h-4 w-4 text-gold" /> {company.phone}
          </a>
        </div>
      </div>
    </>
  )
}
