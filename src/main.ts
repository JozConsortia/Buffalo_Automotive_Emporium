import { CONTACT, toInternational } from './contact'

const menu = document.querySelector<HTMLButtonElement>('.menu')
const links = document.querySelector<HTMLElement>('#links')
const scene = document.querySelector<HTMLElement>('.scene')

if (menu && links) {
  const setMenu = (open: boolean) => {
    links.classList.toggle('open', open)
    menu.setAttribute('aria-expanded', String(open))
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
  }

  menu.addEventListener('click', () => setMenu(!links.classList.contains('open')))

  for (const link of links.querySelectorAll('a')) {
    link.addEventListener('click', () => setMenu(false))
  }

  // Close the menu with Esc or a tap anywhere outside it.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && links.classList.contains('open')) {
      setMenu(false)
      menu.focus()
    }
  })
  document.addEventListener('click', (event) => {
    const target = event.target as Node
    if (links.classList.contains('open') && !links.contains(target) && !menu.contains(target)) setMenu(false)
  })
}

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  if (scene) {
    let pending = false

    window.addEventListener('scroll', () => {
      if (pending) return

      pending = true
      window.requestAnimationFrame(() => {
        const offset = Math.min(window.scrollY, window.innerHeight) * 0.18
        scene.style.transform = `translateY(${offset}px) scale(1.025)`
        pending = false
      })
    }, { passive: true })
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue

        entry.target.classList.add('visible')
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.08 })

    for (const section of document.querySelectorAll('.reveal')) {
      section.classList.add('ready')
      observer.observe(section)
    }
  }
}

// Home page: full-screen photo slideshow. Each step bar fills while its photo shows;
// when it is full the next photo fades in. Pointing at or using the steps pauses it.
const steps = document.querySelector<HTMLElement>('.hero-steps')
const backdrops = [...document.querySelectorAll<HTMLImageElement>('.bg-slides img')]

if (steps && backdrops.length) {
  const buttons = [...steps.querySelectorAll<HTMLButtonElement>('button')]
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let current = 0

  const go = (index: number) => {
    current = (index + backdrops.length) % backdrops.length
    backdrops.forEach((image, i) => image.classList.toggle('is-active', i === current))
    buttons.forEach((button, i) => {
      button.classList.toggle('is-done', i < current)
      if (i === current) button.setAttribute('aria-current', 'true')
      else button.removeAttribute('aria-current')
      // Restart the fill animation on the newly active bar.
      const bar = button.querySelector<HTMLElement>('.step-bar i')
      if (bar && i === current) {
        bar.style.animation = 'none'
        void bar.offsetWidth
        bar.style.animation = ''
      }
    })
  }

  buttons.forEach((button, i) => {
    button.addEventListener('click', () => go(i))
    button.querySelector('.step-bar i')?.addEventListener('animationend', () => {
      if (!reduceMotion && i === current) go(current + 1)
    })
  })

  const pause = (value: boolean) => steps.classList.toggle('is-paused', value)
  steps.addEventListener('mouseenter', () => pause(true))
  steps.addEventListener('mouseleave', () => pause(false))
  steps.addEventListener('focusin', () => pause(true))
  steps.addEventListener('focusout', (event) => {
    if (!steps.contains(event.relatedTarget as Node | null)) pause(false)
  })

  go(0)
}

// Parts page: open a card in a larger view so the photo and text are easy to read.
const cards = document.querySelectorAll<HTMLElement>('article.cat')

if (cards.length) {
  const dialog = document.createElement('dialog')
  dialog.className = 'part-dialog'
  dialog.setAttribute('aria-labelledby', 'part-dialog-title')
  dialog.innerHTML = `
    <button class="pd-close" type="button" aria-label="Close">✕</button>
    <img alt="">
    <div class="pd-body"><span></span><h3 id="part-dialog-title"></h3><p></p>
      <div class="pd-actions"><a class="btn pd-ask" href="/contact#request">Ask about this part</a></div>
    </div>`
  document.body.append(dialog)

  const img = dialog.querySelector('img')!
  const num = dialog.querySelector('.pd-body span')!
  const title = dialog.querySelector('h3')!
  const text = dialog.querySelector('.pd-body p')!
  const ask = dialog.querySelector<HTMLAnchorElement>('.pd-ask')!

  const open = (card: HTMLElement) => {
    const source = card.querySelector('img')
    img.src = source?.currentSrc || source?.src || ''
    img.alt = source?.alt ?? ''
    num.textContent = card.querySelector('span')?.textContent ?? ''
    title.textContent = card.querySelector('h3')?.textContent ?? ''
    text.textContent = card.querySelector('p')?.textContent ?? ''
    ask.href = `/contact?part=${encodeURIComponent(title.textContent ?? '')}#request`
    document.body.style.overflow = 'hidden'
    dialog.showModal()
  }

  for (const card of cards) {
    card.tabIndex = 0
    card.setAttribute('role', 'button')
    card.setAttribute('aria-haspopup', 'dialog')
    card.addEventListener('click', () => open(card))
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        open(card)
      }
    })
  }

  dialog.querySelector('.pd-close')!.addEventListener('click', () => dialog.close())
  // A click on the dark backdrop lands on the dialog element itself.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close()
  })
  dialog.addEventListener('close', () => {
    document.body.style.overflow = ''
  })
}

// Contact details: fill in every WhatsApp / call / email button from src/contact.ts.
const contactHref = {
  whatsapp: CONTACT.whatsapp ? `https://wa.me/${toInternational(CONTACT.whatsapp)}` : '',
  cell: CONTACT.cell ? `tel:+${toInternational(CONTACT.cell)}` : '',
  email: CONTACT.email ? `mailto:${CONTACT.email}` : '',
}
type ContactKey = keyof typeof contactHref

for (const el of document.querySelectorAll<HTMLElement>('[data-value]')) {
  const key = el.dataset.value as ContactKey
  if (CONTACT[key]) el.textContent = CONTACT[key]
}

for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-link]')) {
  const href = contactHref[link.dataset.link as ContactKey]
  if (href) {
    link.href = href
    if (href.startsWith('https:')) {
      link.target = '_blank'
      link.rel = 'noopener'
    }
  } else {
    link.removeAttribute('href')
    link.classList.add('is-pending')
    link.setAttribute('aria-disabled', 'true')
    link.title = 'Coming soon'
    if (link.classList.contains('reach-btn')) link.textContent = 'Coming soon'
  }
}

// Request a part: turn the form into a ready-written WhatsApp message or email.
const form = document.querySelector<HTMLFormElement>('.request-form')

if (form) {
  const status = form.querySelector<HTMLElement>('.form-status')!
  const requested = new URLSearchParams(window.location.search).get('part')
  const partField = form.querySelector<HTMLTextAreaElement>('textarea[name=part]')
  if (requested && partField) partField.value = `${requested}: `

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const via = (event.submitter as HTMLButtonElement | null)?.value === 'email' ? 'email' : 'whatsapp'
    const data = new FormData(form)
    const field = (name: string) => String(data.get(name) ?? '').trim()

    const lines = [
      'Hi Buffalo Automotive Emporium, I would like to request a part.',
      '',
      `Name: ${field('name')}`,
      `Vehicle: ${field('vehicle')}`,
      field('year') ? `Year: ${field('year')}` : null,
      field('engine') ? `Engine / VIN: ${field('engine')}` : null,
      `Part needed: ${field('part')}`,
    ].filter((line) => line !== null)
    const message = lines.join('\n')

    if (via === 'whatsapp' && CONTACT.whatsapp) {
      window.open(`https://wa.me/${toInternational(CONTACT.whatsapp)}?text=${encodeURIComponent(message)}`, '_blank', 'noopener')
      status.textContent = 'Opening WhatsApp with your request…'
    } else if (via === 'email' && CONTACT.email) {
      const subject = `Part request: ${field('vehicle')}`
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`
      status.textContent = 'Opening your email app with your request…'
    } else {
      status.textContent = `Our ${via === 'email' ? 'email address' : 'WhatsApp number'} is coming soon. In the meantime, please visit us at 8148 Dubula Drive, Sharpeville.`
    }
  })
}

// Parts page: live search over the part categories.
const search = document.querySelector<HTMLInputElement>('.part-search input')

if (search) {
  const empty = document.querySelector<HTMLElement>('.parts-empty')!
  const emptyTerm = empty.querySelector('span')!
  const emptyLink = empty.querySelector<HTMLAnchorElement>('a')!
  const items = [...document.querySelectorAll<HTMLElement>('article.cat')].map((card) => ({
    card,
    text: [card.textContent, card.querySelector('img')?.alt, card.dataset.keywords].join(' ').toLowerCase(),
  }))

  search.addEventListener('input', () => {
    const query = search.value.trim()
    // Match plurals too: "battery" finds "batteries", "pads" finds "pad".
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
      .map((word) => (word.length > 4 ? word.replace(/(ies|es|s|y)$/, '') : word))
    let shown = 0
    for (const { card, text } of items) {
      const match = words.every((word) => text.includes(word))
      card.hidden = !match
      if (match) shown++
    }
    empty.hidden = shown > 0
    emptyTerm.textContent = query
    emptyLink.href = `/contact?part=${encodeURIComponent(query)}#request`
  })
}

// Floating "Contact us" button with a small menu.
const fab = document.querySelector<HTMLElement>('.fab')

if (fab) {
  const button = fab.querySelector<HTMLButtonElement>('.fab-btn')!
  const menu = fab.querySelector<HTMLElement>('.fab-menu')!
  const setOpen = (open: boolean) => {
    menu.hidden = !open
    button.setAttribute('aria-expanded', String(open))
    fab.classList.toggle('open', open)
  }

  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'))
  document.addEventListener('click', (event) => {
    if (!fab.contains(event.target as Node)) setOpen(false)
  })
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false)
  })
}

// Inner pages: keep a compact menu bar at the top once the banner has scrolled away.
const pageHero = document.querySelector<HTMLElement>('.page-hero')
const pageNav = pageHero?.querySelector<HTMLElement>('nav')

if (pageHero && pageNav) {
  let stuck = false
  const update = () => {
    const shouldStick = window.scrollY > pageHero.offsetHeight - 40
    if (shouldStick === stuck) return
    stuck = shouldStick
    // Hold the space the menu used so the page does not jump.
    const space = pageNav.offsetHeight + parseFloat(getComputedStyle(pageNav).marginBottom)
    pageHero.style.paddingTop = stuck ? `${space}px` : ''
    pageNav.classList.toggle('is-stuck', stuck)
  }
  window.addEventListener('scroll', update, { passive: true })
  update()
}
