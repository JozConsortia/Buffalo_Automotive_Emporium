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
