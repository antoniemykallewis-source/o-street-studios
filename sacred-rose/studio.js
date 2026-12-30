const $ = (sel) => document.querySelector(sel)
const offerings = {
  studio: [
    'Reiki & sound therapy',
    '3112 O Street, Suite 11, Sacramento',
    '90 minutes   /   $180',
    'See studio times',
    65999860,
    'reiki',
    'A quiet moment before a Reiki session with Rose',
  ],
  remote: [
    'Distance Reiki',
    'Join Rose by phone or Zoom',
    '90 minutes   /   $180',
    'See remote times',
    66001503,
    'sound',
    'Rose sitting beside a row of crystal bowls',
  ],
  call: [
    'Free connection call',
    'Talk with Rose by phone or Google Meet',
    '15 minutes   /   Free',
    'Find a call time',
    65997137,
    'rose',
    'Rose Felgueres',
  ],
}
const items = {
  heart: ['Heart’s Temple', 'Rose quartz   /   $140', 'products/hearts-temple-rose-quartz'],
  radiant: [
    'Radiant Light',
    'Rainbow moonstone   /   $100',
    'products/radiant-light-rainbow-moonstone',
  ],
  earth: ['Earthsong', 'Tree agate   /   $120', 'products/earthsong-tree-agate'],
  custom: ['Custom pendants', 'Copper from $80 or sterling silver from $100', 'pages/custom'],
}
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
function choose(key, change) {
  const buttons = [...document.querySelectorAll('button[data-' + key + ']')]
  buttons.forEach((button) =>
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return
      buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)))
      const pic = change(button.dataset[key])
      if (!reduced.matches)
        pic.animate(
          [
            { opacity: 0.5, transform: 'scale(.96)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 390, easing: 'ease-out' },
        )
    }),
  )
}
choose('session', (id) => {
  const [title, where, fee, label, service, src, alt] = offerings[id]
  $('.appointment h3').textContent = title
  $('.place').textContent = where
  $('.price').textContent = fee
  $('#book').textContent = label
  $('#book').href =
    'https://app.acuityscheduling.com/schedule.php?owner=32894040&appointmentType=' + service
  $('.photo img').src = 'assets/' + src + '.webp'
  $('.photo img').alt = alt
  return $('.appointment')
})
choose('key', (id) => {
  const [title, description, href] = items[id]
  $('.big img').src = 'assets/' + id + '.webp'
  $('.big img').alt = title + ', ' + description
  $('.caption h3').textContent = title
  $('.caption p').textContent = description
  $('.caption a').href = $('.big').href = 'https://www.sacredrosearts.com/' + href
  $('.caption a').textContent = id === 'custom' ? 'Start a custom order' : 'View pendant in shop'
  return $('.big img')
})
const painting = $('.triptych')
painting.addEventListener('pointermove', (event) => {
  if (!reduced.matches && event.pointerType === 'mouse') {
    const bounds = painting.getBoundingClientRect()
    painting.style.setProperty(
      '--sway',
      ((event.clientX - bounds.x) / bounds.width - 0.5) * 8 + 'deg',
    )
  }
})
painting.addEventListener('pointerleave', () => painting.style.removeProperty('--sway'))
