const find = (selector) => document.querySelector(selector)
const menu = find('#menu')
const links = find('#navigation')
const menuOpen = () => menu.getAttribute('aria-expanded') === 'true'

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  links.classList.toggle('open', open)
  if (open) links.querySelector('a').focus()
}

menu.addEventListener('click', () => setMenu(!menuOpen()))
document.addEventListener('click', (event) => {
  if (menuOpen() && !menu.contains(event.target)) setMenu(false)
})
document.addEventListener('focusin', (event) => {
  if (menuOpen() && !event.target.closest('nav')) setMenu(false)
})
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuOpen()) {
    setMenu(false)
    menu.focus()
  }
})
matchMedia('(min-width:891px)').addEventListener('change', () => setMenu(false))

const dialog = find('dialog')
document.querySelectorAll('[data-contact],[data-maintenance]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (!dialog.showModal) return
    event.preventDefault()
    const repair = link.hasAttribute('data-maintenance')
    find('#office').hidden = repair
    find('#repair').hidden = !repair
    find('#dialog-title').textContent = repair ? 'Request a repair' : 'Get in touch'
    dialog.showModal()
  })
})
dialog.querySelector('.close').addEventListener('click', () => dialog.close())
dialog.addEventListener('click', (event) => {
  const box = dialog.getBoundingClientRect()
  if (
    event.clientX < box.left ||
    event.clientX > box.right ||
    event.clientY < box.top ||
    event.clientY > box.bottom
  )
    dialog.close()
})

const pictures = [...document.querySelectorAll('.scene picture')]
const captions = [
  'A Craftsman home at dusk',
  'A shaded porch under an oak',
  'A house with a sunny terrace',
]
let current = 0
function advance(direction) {
  current = (current + direction + pictures.length) % pictures.length
  pictures.forEach((picture, n) => picture.classList.toggle('current', n === current))
  find('.count b').textContent = String(current + 1).padStart(2, '0')
  find('.count').style.setProperty('--n', (current + 1) / pictures.length)
  find('#announcement').textContent =
    captions[current] + '. Photo ' + (current + 1) + ' of ' + pictures.length
}
document.querySelectorAll('[data-dir]').forEach((button) => {
  button.addEventListener('click', () => advance(Number(button.dataset.dir)))
})
find('.gallery').addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault()
    advance(event.key === 'ArrowRight' ? 1 : -1)
  }
})
let origin
const hero = find('.hero')
hero.addEventListener(
  'touchstart',
  (event) => {
    origin = event.touches.length === 1 ? event.touches[0] : null
  },
  { passive: true },
)
hero.addEventListener(
  'touchend',
  (event) => {
    if (!origin || event.touches.length) return
    const x = event.changedTouches[0].clientX - origin.clientX
    const y = event.changedTouches[0].clientY - origin.clientY
    if (Math.abs(x) > 60 && Math.abs(x) > Math.abs(y) * 2) advance(x < 0 ? 1 : -1)
    origin = null
  },
  { passive: true },
)
