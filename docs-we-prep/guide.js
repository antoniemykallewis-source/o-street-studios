const menu = document.querySelector('header button')
const nav = document.querySelector('nav')
const wide = window.matchMedia('(min-width: 1091px)')
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  nav.hidden = !wide.matches && !open
  menu.hidden = wide.matches
}
toggleMenu(false)
wide.addEventListener('change', () => toggleMenu(false))
menu.addEventListener('click', () => toggleMenu(nav.hidden))
document.addEventListener('click', (event) => {
  if (!menu.contains(event.target)) toggleMenu(false)
})
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !menu.hidden && !nav.hidden) {
    toggleMenu(false)
    menu.focus()
  }
})

const topics = Array.from(document.querySelectorAll('.topics details'))
// Native disclosures are usable without JS. On wide screens keep one panel in view.
topics.forEach((topic) => {
  topic.querySelector('summary').addEventListener('click', (event) => {
    if (topic.open) {
      if (wide.matches) event.preventDefault()
      return
    }
    topics.forEach((other) => {
      if (topic !== other) other.open = false
    })
    requestAnimationFrame(() => {
      const rect = topic.getBoundingClientRect()
      if (!wide.matches && (rect.top < 0 || rect.bottom > innerHeight)) {
        topic.scrollIntoView({ block: 'start', behavior: reduce.matches ? 'instant' : 'smooth' })
      }
    })
  })
})
wide.addEventListener('change', () => {
  if (wide.matches && !topics.some((item) => item.open)) topics[0].open = true
})
