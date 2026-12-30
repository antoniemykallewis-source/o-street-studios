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
const about = document.querySelector('.about')
about.hidden = false
about.addEventListener('click', () => notes.showModal())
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

// Track the same zone from either the architectural drawing or the switchboard.
const zoneButtons = new Map(switches.map((button) => [button.dataset.zone, button]))
function preview(zone = '') {
  stage.dataset.select = zone
  switches.forEach((button) => button.classList.toggle('active', button.dataset.zone === zone))
}
function track(node, zone) {
  node.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'touch') preview(zone)
  })
  node.addEventListener('pointerleave', () => preview())
}
for (const [zone, button] of zoneButtons) {
  track(button, zone)
  button.addEventListener('focus', () => {
    if (button.matches(':focus-visible')) preview(zone)
  })
  button.addEventListener('blur', () => preview())
}
document.querySelectorAll('[data-hit]').forEach((surface) => {
  const zone = surface.dataset.hit
  track(surface, zone)
  surface.addEventListener('click', () => zoneButtons.get(zone).click())
})

const layers = document.querySelector('.layers')
const upperTrace = document.querySelector('.traces .upper path')
const terminal = document.querySelector('.traces .upper circle')
const traceStart = upperTrace.getAttribute('d').split('V')[0]
let liftFrame
function liftFloor(lift) {
  layers.querySelector('span').textContent = lift ? 'Stack floors' : 'Separate floors'
  stage.classList.toggle('has-lift', lift)
  cancelAnimationFrame(liftFrame)
  const start = performance.now()
  const yStart = Number(terminal.getAttribute('cy'))
  const target = lift ? 267 : 386
  function connect(now) {
    const step = reduceMotion.matches ? 1 : Math.min(1, Math.max(0, (now - start) / 750))
    const y = target + (yStart - target) * (1 - step) ** 3.3
    upperTrace.setAttribute('d', traceStart + 'V' + y)
    terminal.setAttribute('cy', String(y))
    if (step < 1) liftFrame = requestAnimationFrame(connect)
  }
  connect(start)
}
layers.hidden = false
layers.addEventListener('click', () => liftFloor(!stage.classList.contains('has-lift')))

// Art-directed display colors, not a physical model of a lamp's output.
const colors = [
  [2200, [255, 132, 48]],
  [2700, [255, 184, 72]],
  [3800, [255, 212, 164]],
  [4700, [255, 246, 220]],
  [5400, [213, 237, 252]],
  [6500, [133, 194, 255]],
]
const slider = document.getElementById('kelvins')
const temp = document.getElementById('temp')
function illuminate() {
  const value = slider.valueAsNumber
  const next = colors.findIndex(([step]) => step >= value)
  const [end, endRGB] = colors[next]
  const [start, startRGB] = colors[Math.max(0, next - 1)]
  const ratio = (value - start) / (end - start || 1)
  const channels = startRGB.map((channel, i) => channel + ratio * (endRGB[i] - channel))
  const paint = (key, factor, lift = 0) => {
    const rgb = channels.map((c) => Math.round(c * factor + lift)).join(' ')
    document.documentElement.style.setProperty(key, 'rgb(' + rgb + ')')
  }
  paint('--tone', 1)
  paint('--shade', 0.46)
  paint('--midtone', 0.78)
  paint('--bulb', 0.36, 163)
  temp.textContent = value.toLocaleString('en-US') + ' K'
  slider.setAttribute('aria-valuetext', value.toLocaleString('en-US') + ' kelvins')
}
slider.addEventListener('input', illuminate)
document.querySelector('.dial').hidden = false
illuminate()
