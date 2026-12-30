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
const topic = find('#topic')
const prompts = [
  'Include the city, number of units and when you want management to start.',
  'Include the location, type of work and target completion date.',
  'Include the community’s location, number of homes and your board’s priorities.',
]
const contactEmail = find('#draft').href
function setOwnerTopic() {
  find('#question').textContent = prompts[topic.selectedIndex]
  find('#draft').href =
    contactEmail + '?subject=' + encodeURIComponent('Property inquiry — ' + topic.value)
}
topic.addEventListener('change', setOwnerTopic)
const tasks = [...document.querySelectorAll('.tasks input')]
function updateTasks() {
  const count = tasks.filter((task) => task.checked).length
  find('.taskbar output').textContent = count + ' of ' + tasks.length + ' ready'
  find('#reset').disabled = !count
}
find('.tasks').addEventListener('change', updateTasks)
find('#reset').addEventListener('click', () => {
  tasks.forEach((task) => {
    task.checked = false
  })
  updateTasks()
  tasks[0].focus()
})
const panels = {
  contact: ['office', 'Get in touch'],
  owner: ['office', 'Talk to Braun'],
  maintenance: ['repair', 'Request a repair'],
  checklist: ['checklist', 'Application checklist'],
  pay: ['pay', 'Pay rent'],
}
for (const [mode, [id, title]] of Object.entries(panels)) {
  document.querySelectorAll('[data-' + mode + ']').forEach((link) => {
    link.setAttribute('aria-haspopup', 'dialog')
    link.addEventListener('click', (event) => {
      if (!dialog.showModal || event.metaKey || event.ctrlKey || event.shiftKey) return
      event.preventDefault()
      document.querySelectorAll('[data-panel]').forEach((panel) => {
        panel.hidden = panel.id !== id
      })
      find('#owner-prep').hidden = mode !== 'owner'
      if (mode === 'owner') {
        const topics = [...document.querySelectorAll('.topics details')]
        const open = topics.filter((item) => item.open)
        if (open.length === 1) topic.selectedIndex = topics.indexOf(open[0])
        setOwnerTopic()
      } else {
        find('#draft').href = contactEmail
      }
      find('#dialog-title').textContent = title
      updateTasks()
      dialog.showModal()
      dialog.scrollTop = 0
    })
  })
}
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
const thumbnails = [...document.querySelectorAll('.gallery button')]
let current = 0
function showPhoto(index) {
  current = (index + pictures.length) % pictures.length
  pictures.forEach((picture, n) => {
    picture.classList.toggle('current', n === current)
    thumbnails[n].setAttribute('aria-pressed', String(n === current))
  })
  find('#announcement').textContent =
    captions[current] + '. Photo ' + (current + 1) + ' of ' + pictures.length
}
thumbnails.forEach((button, index) => {
  button.addEventListener('click', () => showPhoto(index))
})
find('.gallery').addEventListener('keydown', (event) => {
  const index = thumbnails.indexOf(event.target)
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault()
    showPhoto(index + (event.key === 'ArrowRight' ? 1 : -1))
    thumbnails[current].focus({ preventScroll: true })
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
    if (Math.abs(x) > 60 && Math.abs(x) > Math.abs(y) * 2) showPhoto(current + (x < 0 ? 1 : -1))
    origin = null
  },
  { passive: true },
)
