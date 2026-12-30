const sheet = document.querySelector('dialog')
const papers = document.querySelector('.notes')
const content = sheet.querySelector('.content')
const statusNote = sheet.querySelector('[role=status]')
const tab = document.querySelector('.landscapes')
const backdrop = document.querySelector('.land')
const photos = [...tab.querySelectorAll('button')]
let generation = 0
tab.hidden = false
photos.forEach((button) =>
  button.addEventListener('click', async () => {
    const id = button.dataset.image,
      ticket = ++generation
    if (button.getAttribute('aria-pressed') === 'true') return
    const scenery = new Image()
    scenery.alt = ''
    scenery.sizes = '100vw'
    scenery.srcset = 'assets/' + id + '-small.webp 920w, assets/' + id + '.webp 2100w'
    scenery.src = 'assets/' + id + '.webp'
    try {
      await scenery.decode()
    } catch {
      return
    }
    if (ticket !== generation) return
    photos.forEach((p) => p.setAttribute('aria-pressed', String(button === p)))
    const prev = [...backdrop.children]
    scenery.classList.add('appear')
    backdrop.append(scenery)
    setTimeout(() => prev.forEach((el) => el.remove()), 1280)
  }),
)

if (sheet.showModal) {
  papers.hidden = true
  document.querySelectorAll('.scene a[href^="#"]').forEach((link) => {
    link.setAttribute('aria-haspopup', 'dialog')
    link.addEventListener('click', (event) => {
      event.preventDefault()
      const view = document.querySelector(link.hash).cloneNode(true)
      view.removeAttribute('id')
      sheet.setAttribute('aria-label', view.querySelector('h2').textContent)
      content.replaceChildren(view)
      statusNote.textContent = ''
      view.querySelectorAll('button[data-copy]').forEach((btn) => {
        btn.hidden = false
        btn.onclick = async () => {
          const target = view.querySelector(btn.dataset.copy)
          try {
            await navigator.clipboard.writeText(target.innerText)
            statusNote.textContent =
              btn.textContent === 'Copy address'
                ? 'Office address copied.'
                : 'Referral details copied.'
          } catch {
            const range = document.createRange()
            range.selectNodeContents(target)
            const selection = window.getSelection()
            selection.removeAllRanges()
            selection.addRange(range)
            statusNote.textContent = 'Use your device’s Copy command to copy the selected text.'
          }
        }
      })
      sheet.showModal()
      sheet.scrollTop = 0
    })
  })
  sheet.querySelector('.close').onclick = () => sheet.close()
  sheet.onclick = (e) => {
    if (e.clientX < sheet.getBoundingClientRect().left) sheet.close()
  }
}
