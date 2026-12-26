const menuButton = document.querySelector('.menu-toggle')
const menuPanel = document.querySelector('.nav-panel')
const siteHeader = document.querySelector('.site-header')
const year = document.querySelector('#current-year')
const projectSelects = [...document.querySelectorAll('select[name="project"]')]
const projectCards = [...document.querySelectorAll('.project-card')]

if (year) year.textContent = new Date().getFullYear()

function updateHeader() {
  siteHeader?.classList.toggle('is-solid', window.scrollY > 28)
}

updateHeader()
window.addEventListener('scroll', updateHeader, { passive: true })

function closeMenu() {
  if (!menuButton || !menuPanel) return
  menuButton.setAttribute('aria-expanded', 'false')
  menuButton.setAttribute('aria-label', 'Open menu')
  menuPanel.classList.remove('is-open')
}

if (menuButton && menuPanel) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true'
    menuButton.setAttribute('aria-expanded', String(!isOpen))
    menuButton.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu')
    menuPanel.classList.toggle('is-open', !isOpen)
  })

  menuPanel.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu)
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu()
  })
}

document.querySelectorAll('[data-project]').forEach((link) => {
  link.addEventListener('click', () => {
    const projectName = link.dataset.project.replace('-', ' ').toLowerCase()
    projectSelects.forEach((select) => {
      const option = [...select.options].find((item) => item.value.toLowerCase().startsWith(projectName))
      if (option) select.value = option.value
    })
  })
})

document.querySelectorAll('[data-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter
    document.querySelectorAll('[data-filter]').forEach((item) => {
      const active = item === button
      item.classList.toggle('is-active', active)
      item.setAttribute('aria-pressed', String(active))
    })
    projectCards.forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.city !== filter
    })
  })
})

const gallery = document.querySelector('#gallery-track')
if (gallery) {
  const galleryCard = gallery.querySelector('figure')
  const galleryPrevious = document.querySelector('[data-gallery-prev]')
  const galleryNext = document.querySelector('[data-gallery-next]')
  function galleryStep() {
    const galleryGap = Number.parseFloat(getComputedStyle(gallery).columnGap) || 0
    return galleryCard.getBoundingClientRect().width + galleryGap
  }

  galleryPrevious?.addEventListener('click', () => {
    gallery.scrollBy({ left: -galleryStep(), behavior: 'smooth' })
  })

  galleryNext?.addEventListener('click', () => {
    gallery.scrollBy({ left: galleryStep(), behavior: 'smooth' })
  })
}

const revealElements = document.querySelectorAll('.reveal')
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (reducedMotion || !('IntersectionObserver' in window)) {
  revealElements.forEach((element) => element.classList.add('is-visible'))
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('is-visible')
      observer.unobserve(entry.target)
    })
  }, { threshold: 0.12 })
  revealElements.forEach((element) => revealObserver.observe(element))
}
