const $ = (s) => document.querySelector(s)

const menu = $('.menu')
const nav = $('nav')
const narrow = matchMedia('(max-width: 740px)')
function toggle(open) {
  menu.hidden = !narrow.matches
  menu.setAttribute('aria-expanded', String(open))
  nav.hidden = narrow.matches && !open
}
toggle(false)
narrow.addEventListener('change', () => toggle(false))
menu.addEventListener('click', () => toggle(nav.hidden))
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target) && !nav.hidden && narrow.matches) toggle(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !menu.hidden && !nav.hidden) {
    toggle(false)
    menu.focus()
  }
})
$('header').addEventListener('focusout', (e) => {
  if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) toggle(false)
})

const prices = {
  30: { single: 60 },
  60: { single: 110, series: 420 },
  90: { single: 150, series: 580 },
}
const options = Array.from(document.querySelectorAll('#choices button'))
const dial = $('.face')
const four = $('#four')
const photo = $('#closeup')
const rate = $('#rate')
const message = $('#message')
const feedback = $('#feedback')
const fallback = $('.draft textarea')
const touchApple =
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
let duration = 60
let previous = 60

function select(minutes) {
  duration = minutes
  const { single, series } = prices[minutes]
  four.disabled = !series
  if (!series) four.checked = false
  const pack = four.checked
  options.forEach((option) =>
    option.setAttribute('aria-pressed', String(+option.dataset.min === minutes)),
  )
  $('#bundle').textContent = series
    ? 'Four visits for $' + series
    : 'Single visits only at 30 minutes'
  $('#saving').hidden = !series
  $('#saving').textContent = pack ? 'You save $20' : 'Save $20'
  rate.textContent = '$' + (pack ? series : single)
  $('#unit').textContent = pack
    ? 'for four visits · $' + series / 4 + ' each'
    : 'for one ' + minutes + '-minute visit'
  $('#detail').textContent =
    'Choose aromatherapy, hot towels' +
    (minutes === 90 ? ', cupping or hot stones' : ' or cupping') +
    ' at no extra charge.'
  $('#mins').textContent = minutes
  $('#arc').setAttribute('stroke-dasharray', (590.6 * minutes) / 90 + ' 591')
  $('#handle').style.transform = 'rotate(' + minutes * 4 + 'deg)'
  dial.setAttribute('aria-valuenow', String(minutes))
  dial.setAttribute('aria-valuetext', minutes + ' minutes, $' + single + ' per single visit')
  if ((previous === 90) !== (minutes === 90)) {
    photo.src = minutes === 90 ? 'assets/scalp.webp' : 'assets/leg.webp'
  }
  previous = minutes
  const draft =
    'Hi Shannon, could you confirm your current rate and availability for ' +
    (pack
      ? 'a package of four ' + minutes + '-minute sessions?'
      : 'a ' + minutes + '-minute massage?')
  message.textContent = draft
  $('.text').href =
    'sms:+19165416767' + (touchApple ? '&' : '?') + 'body=' + encodeURIComponent(draft)
  $('#copy').textContent = 'Copy message'
  feedback.textContent = ''
  fallback.hidden = true
}
select(duration)
$('.selector').hidden = false
dial.hidden = false
$('.turn').hidden = false
options.forEach((option) => option.addEventListener('click', () => select(+option.dataset.min)))
four.addEventListener('change', () => select(duration))
$('#stone').addEventListener('click', () => {
  four.checked = false
  select(90)
})

// The three marks sit a third of a turn apart. The center stays clear for scrolling on touch screens.
const ring = $('.ring')
let pointer = null
function turn(event) {
  if (event.pointerId !== pointer) return
  const rect = dial.getBoundingClientRect()
  const dx = event.clientX - rect.left - rect.width / 2
  const dy = event.clientY - rect.top - rect.height / 2
  if (Math.hypot(dx, dy) < rect.width * 0.2) return
  const sector = Math.round((Math.atan2(dx, -dy) * 1.5) / Math.PI)
  const next = sector === 0 ? 90 : sector > 0 ? 30 : 60
  if (duration !== next) select(next)
}
ring.addEventListener('pointerdown', (e) => {
  if (pointer !== null || e.button !== 0) return
  pointer = e.pointerId
  ring.setPointerCapture(pointer)
  dial.focus({ preventScroll: true })
  turn(e)
})
ring.addEventListener('pointermove', turn)
for (const type of ['lostpointercapture', 'pointercancel', 'pointerup']) {
  ring.addEventListener(type, (e) => {
    if (pointer === e.pointerId) pointer = null
  })
}
dial.addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return
  const steps = {
    ArrowUp: duration + 30,
    ArrowRight: duration + 30,
    ArrowDown: duration - 30,
    ArrowLeft: duration - 30,
    Home: 30,
    End: 90,
  }
  if (!Object.hasOwn(steps, e.key)) return
  e.preventDefault()
  select(Math.min(90, Math.max(30, steps[e.key])))
})

$('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(message.textContent)
    $('#copy').textContent = 'Message copied'
  } catch {
    fallback.hidden = false
    fallback.value = message.textContent
    fallback.focus()
    fallback.select()
    feedback.textContent = 'Copy the selected message below.'
  }
})
