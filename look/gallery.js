const wall = document.querySelector('.wall')
const buttons = document.querySelectorAll('.controls button')
buttons.forEach((b) =>
  b.addEventListener('click', () => {
    const mobile = b.id === 'mobile'
    buttons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn === b)))
    wall.classList.toggle('mobile', mobile)
    wall
      .querySelectorAll('img')
      .forEach((img) => (img.src = './look/' + img.dataset.slug + (mobile ? '-phone' : '') + '.webp'))
  }),
)
const toast = document.querySelector('#feedback')
let timer
wall.querySelectorAll('.copy').forEach((btn) =>
  btn.addEventListener('click', async () => {
    const link = btn.parentElement.querySelector('a')
    clearTimeout(timer)
    try {
      await navigator.clipboard.writeText(link.href)
      toast.textContent = link.querySelector('h3').textContent + ' link copied'
      timer = setTimeout(() => (toast.textContent = ''), 2300)
    } catch {
      const input = document.createElement('input')
      input.setAttribute('aria-label', 'Website link')
      input.value = link.href
      input.readOnly = true
      toast.replaceChildren(input)
      input.focus()
      input.select()
      input.addEventListener('blur', () => toast.replaceChildren())
      input.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') btn.focus()
      })
    }
  }),
)
