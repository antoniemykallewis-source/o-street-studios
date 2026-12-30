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

// Without a dialog each file opens in place as a native disclosure.
const folder = document.querySelector('dialog')
if (folder.showModal) {
  const sheet = folder.querySelector('#contents')
  document.querySelectorAll('.topics summary').forEach((tab) => {
    tab.setAttribute('aria-haspopup', 'dialog')
    tab.addEventListener('click', (event) => {
      event.preventDefault()
      const info = tab.nextElementSibling.cloneNode(true)
      info.querySelector('h3').id = 'topic-title'
      sheet.replaceChildren(info)
      folder.showModal()
      folder.scrollTop = 0
    })
  })
  folder.querySelector('.close').onclick = () => folder.close()
  folder.addEventListener('click', (e) => {
    if (e.target === folder) folder.close()
  })
  document.querySelector('#print').onclick = () => window.print()
}
