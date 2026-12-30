const stage = document.querySelector('#stage')
const switches = [...document.querySelectorAll('[role="switch"]')]
const master = document.querySelector('.master')
const readout = document.querySelector('#status')
const notes = document.querySelector('#notes')
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

function update(button, on) {
  const zone = button.dataset.zone
  button.setAttribute('aria-checked', String(on))
  button.querySelector('small').textContent = on ? 'On' : 'Off'
  stage.dataset[zone] = on ? 'on' : 'off'
  if (on && !reduceMotion.matches) {
    const path = stage.querySelector('.traces .' + zone + ' path')
    if (path.animate)
      path.animate([{ strokeDashoffset: path.getTotalLength() }, { strokeDashoffset: 0 }], {
        duration: 440,
        easing: 'ease-out',
      })
  }
}

function refresh() {
  const count = switches.filter((button) => button.getAttribute('aria-checked') === 'true').length
  readout.textContent = count + ' of ' + switches.length + ' zones on'
  master.textContent = count === switches.length ? 'All off' : 'All on'
}

switches.forEach((button) =>
  button.addEventListener('click', () => {
    update(button, button.getAttribute('aria-checked') !== 'true')
    refresh()
  }),
)
master.addEventListener('click', () => {
  const allOn = switches.every((button) => button.getAttribute('aria-checked') === 'true')
  switches.forEach((button) => update(button, !allOn))
  refresh()
})
document.querySelector('.controls').hidden = false
document.querySelector('.about').addEventListener('click', () => notes.showModal())
notes.addEventListener('click', (event) => {
  if (event.target !== notes) return
  const bounds = notes.getBoundingClientRect()
  if (
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom
  )
    notes.close()
})
