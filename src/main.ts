const menu = document.querySelector<HTMLButtonElement>('.menu')
const links = document.querySelector<HTMLElement>('#links')
const scene = document.querySelector<HTMLElement>('.scene')

if (menu && links) {
  menu.addEventListener('click', () => {
    const open = links.classList.toggle('open')
    menu.setAttribute('aria-expanded', String(open))
  })

  for (const link of links.querySelectorAll('a')) {
    link.addEventListener('click', () => {
      links.classList.remove('open')
      menu.setAttribute('aria-expanded', 'false')
    })
  }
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

for (const el of document.querySelectorAll('[data-year]')) {
  el.textContent = String(new Date().getFullYear())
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
    <div class="pd-body"><span></span><h3 id="part-dialog-title"></h3><p></p></div>`
  document.body.append(dialog)

  const img = dialog.querySelector('img')!
  const num = dialog.querySelector('.pd-body span')!
  const title = dialog.querySelector('h3')!
  const text = dialog.querySelector('.pd-body p')!

  const open = (card: HTMLElement) => {
    const source = card.querySelector('img')
    img.src = source?.currentSrc || source?.src || ''
    img.alt = source?.alt ?? ''
    num.textContent = card.querySelector('span')?.textContent ?? ''
    title.textContent = card.querySelector('h3')?.textContent ?? ''
    text.textContent = card.querySelector('p')?.textContent ?? ''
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
