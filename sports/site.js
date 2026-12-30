const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
const lanes = document.querySelectorAll('.lanes path')
const intro = document.querySelector('.intro')

function drawTrack() {
  if (motion.matches) return
  lanes.forEach((lane, i) => {
    lane.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
      duration: 960 + 110 * i,
      delay: 160 + 65 * i,
      easing: 'cubic-bezier(.25,.75,.32,1)',
      fill: 'backwards',
    })
  })
}
if ('animate' in Element.prototype) {
  drawTrack()
  intro.querySelector('.cta').addEventListener('pointerenter', drawTrack)
  motion.addEventListener('change', () => {
    if (motion.matches) lanes.forEach((lane) => lane.getAnimations().forEach((a) => a.finish()))
  })
}

// The expanded question and photograph are linked without storing visitor choices.
const topics = document.querySelectorAll('details[data-shot]')
const stills = document.querySelectorAll('.sequence img')
const numeral = document.querySelector('.race-number span')
topics.forEach((topic) => {
  topic.addEventListener('toggle', () => {
    if (!topic.open) return
    topics.forEach((other) => {
      if (other !== topic) other.open = false
    })
    const next = Array.from(stills).find((image) => image.dataset.still === topic.dataset.shot)
    const show = () => {
      if (!topic.open) return
      stills.forEach((image) => image.classList.toggle('current', image === next))
      numeral.textContent = topic.querySelector('summary span').textContent
    }
    if (next.complete) show()
    else {
      next.loading = 'eager'
      next.addEventListener('load', show, { once: true })
    }
  })
})
const copy = document.querySelector('.copy-address')
const copyStatus = document.querySelector('#copy-status')
let reset
const addressAction = navigator.clipboard?.writeText ? 'Copy address' : 'Select address'
copy.hidden = false
copy.textContent = addressAction
copy.addEventListener('click', async () => {
  clearTimeout(reset)
  try {
    const parts = Array.from(document.querySelector('address').children, (n) => n.textContent)
    await navigator.clipboard.writeText(parts.join(', '))
    copy.textContent = 'Copied'
    copyStatus.textContent = 'Office address copied.'
  } catch {
    const range = document.createRange()
    range.selectNodeContents(document.querySelector('address'))
    const selection = getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    copy.textContent = 'Text selected'
    copyStatus.textContent = 'The address is selected. Use the copy command on your device.'
  }
  reset = setTimeout(() => {
    copy.textContent = addressAction
    copyStatus.textContent = ''
  }, 2200)
})
