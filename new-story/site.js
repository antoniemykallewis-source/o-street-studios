const one = (selector) => document.querySelector(selector)
const menu = one('#menu')
const nav = one('#navigation')
const setMenu = (open) => {
  menu.setAttribute('aria-expanded', String(open))
  nav.classList.toggle('open', open)
  if (open) nav.querySelector('a').focus()
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')))
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) setMenu(false)
})
document.addEventListener('focusin', (e) => {
  if (!e.target.closest('header')) setMenu(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false)
    menu.focus()
  }
})
matchMedia('(min-width:981px)').addEventListener('change', () => setMenu(false))
const panel = one('dialog')
document.querySelectorAll('[data-intake],[data-connect]').forEach((link) => {
  link.addEventListener('click', (e) => {
    if (!panel.showModal) return
    e.preventDefault()
    const intake = link.hasAttribute('data-intake')
    one('#panel-title').textContent = intake ? 'New client info' : 'Contact Ajay'
    one('#intake').hidden = !intake
    one('#contact-info').hidden = intake
    panel.showModal()
    panel.scrollTop = 0
  })
})
one('.close').addEventListener('click', () => panel.close())
one('#fee-link').addEventListener('click', () => panel.close())
panel.addEventListener('click', (e) => {
  const r = panel.getBoundingClientRect()
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
    panel.close()
})

// The three chapters remain readable in sequence when scripts are unavailable.
const turns = one('.turns')
const chapters = [...turns.querySelectorAll('button')]
function choose(index, focus = false) {
  chapters.forEach((tab, i) => {
    tab.setAttribute('aria-selected', String(index === i))
    tab.tabIndex = index === i ? 0 : -1
    const entry = document.getElementById(tab.getAttribute('aria-controls'))
    entry.hidden = index !== i
    entry.tabIndex = 0
    entry.setAttribute('role', 'tabpanel')
    entry.setAttribute('aria-labelledby', tab.id)
    entry.querySelector('h3').hidden = true
  })
  if (focus) chapters[index].focus()
}
chapters.forEach((tab, i) => {
  tab.addEventListener('click', () => choose(i))
  tab.addEventListener('keydown', (event) => {
    const n = chapters.length
    const dir = { ArrowLeft: (i + n - 1) % n, ArrowRight: (i + 1) % n, Home: 0, End: n - 1 }
    if (!(event.key in dir)) return
    event.preventDefault()
    choose(dir[event.key], true)
  })
})
turns.hidden = false
choose(0)

const copy = one('#copy')
if (navigator.clipboard?.writeText) {
  copy.hidden = false
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(one('#sample').textContent)
      one('.status').textContent = 'Copied'
    } catch {
      one('.status').textContent = 'Select the text to copy it.'
    }
  })
}
panel.addEventListener('close', () => {
  one('.status').textContent = ''
})
