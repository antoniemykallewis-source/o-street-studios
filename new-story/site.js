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
  })
})
one('.close').addEventListener('click', () => panel.close())
one('#fee-link').addEventListener('click', () => panel.close())
panel.addEventListener('click', (e) => {
  const r = panel.getBoundingClientRect()
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
    panel.close()
})
