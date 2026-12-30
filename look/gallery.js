const projects = [
  [
    'braun',
    'Braun Property Services',
    'Braun',
    'www.braunpropertyservices.com',
    'Find a rental, ask about management or request a repair from the first screen.',
  ],
  [
    'seyvertsen',
    'Law Office of Eric Seyvertsen',
    'Seyvertsen Law',
    'seyvertsenlaw.com',
    'Compare Chapters 7 and 13, print the guide or check when Eric is taking consultations.',
  ],
  [
    'mystic-waters',
    'Mystic Waters Reiki',
    'Mystic Waters',
    'mysticwatersreiki.com',
    'Touch the pond, compare sessions with Elizabeth and open the booking calendar.',
  ],
  [
    'patience',
    'Patience B. Silva, LCSW',
    'Patience Silva',
    'www.patiencedayton.com',
    'Compare fees by appointment type and open the practice’s secure client portal.',
  ],
  [
    'all-saints',
    'All Saints Counseling',
    'All Saints',
    'allsaintscounseling.com',
    'Meet five therapists, see where they practice and reach each clinician directly.',
  ],
  [
    'sacred-rose',
    'Sacred Rose Arts',
    'Sacred Rose',
    'www.sacredrosearts.com',
    'Book studio time with Rose, compare Reiki classes or browse her handmade pendants.',
  ],
  [
    'gisla',
    'Gregory B. Gisla, Psy.D.',
    'Gregory Gisla',
    'npiregistry.cms.hhs.gov/provider-view/1386015717',
    'No practice website verified. Compare the public provider record with a new office and referral guide.',
  ],
  [
    'sports',
    'Sacramento Sports Massage',
    'Sports Massage',
    'sacsportsmassage.com',
    'Follow the track from Martin Steiner’s approach to an appointment request.',
  ],
  [
    'docs-we-prep',
    'Docs-We-Prep',
    'Docs-We-Prep',
    'docsweprep.com',
    'Choose a family court topic and print a question sheet for the first appointment.',
  ],
  [
    'new-story',
    'New Story Psychology',
    'New Story',
    'www.ajayreed.com',
    'Explore how Ajay works with clients before checking fees and openings.',
  ],
  [
    'harmony',
    'Harmony Massage',
    'Harmony',
    'harmonysacramento.com',
    'Compare session lengths and rates, then draft a text to Shannon.',
  ],
  [
    'teresa',
    'Teresa Upton',
    'Teresa Upton',
    null,
    'No official website verified. See how Teresa’s first visit guide evolved.',
  ],
]
const $ = (q) => document.querySelector(q),
  $$ = (q) => Array.from(document.querySelectorAll(q))
const catalog = $('#catalog'),
  viewer = $('#viewer'),
  strip = $('.strip'),
  panels = $$('.spread a')
const prefix = './look/',
  short = matchMedia('(max-width: 700px)'),
  reduced = matchMedia('(prefers-reduced-motion: reduce)')
let selected = 0,
  forced = '',
  device = '',
  enlarged = 1,
  timer
const clock = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Los_Angeles',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
})
function time() {
  $('time').textContent = clock.format(new Date()) + ' PT'
}
time()
setInterval(time, 30000)
const source = (id, first, phone) =>
  prefix + (first ? 'before/' : '') + id + (phone ? '-phone' : '') + '.webp'
function urlFor(i) {
  const url = new URL(location.href)
  url.hash = projects[i][0]
  if (forced) url.searchParams.set('view', forced)
  else url.searchParams.delete('view')
  return url
}
projects.forEach(([id, name, brief, host], i) => {
  for (const area of [strip, $('.list')]) {
    const thumb = document.createElement('a')
    thumb.setAttribute('aria-label', 'Compare ' + name)
    thumb.href = '#' + id
    thumb.innerHTML =
      '<img src="' +
      source(id, false, false) +
      '" width="1440" height="900" alt=""><span>' +
      (area === strip ? brief : name) +
      '</span>'
    thumb.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      if (catalog.open) catalog.close()
      choose(i)
      const work = $('.work')
      if (work.getBoundingClientRect().top < -12)
        work.scrollIntoView({
          block: 'start',
          behavior: reduced.matches ? 'instant' : 'smooth',
        })
    })
    area.appendChild(thumb)
  }
})
function draw(move = 0) {
  const [id, name, , host, description] = projects[selected]
  const phone = (forced || (short.matches ? 'mobile' : 'desktop')) === 'mobile'
  device = phone ? 'mobile' : 'desktop'
  document.documentElement.dataset.view = device
  document.title = name + ' — Vessel Archive'
  $('h1').textContent = name
  $('.intro p').textContent = description
  $('.count').textContent = selected + 1 + ' of ' + projects.length
  panels.forEach((a, i) => {
    const profile = id === 'gisla' && !i
    const label = i
      ? 'Vessel concept'
      : profile
        ? 'Provider record'
        : host
          ? 'Original site'
          : 'First concept'
    a.href = i
      ? './' + id + '/'
      : profile
        ? 'https://' + host
        : host
          ? 'https://' + host + '/'
          : prefix + 'first/' + id + '/'
    a.querySelector('h2').textContent = label
    a.querySelector('span').textContent = i
      ? 'Open concept'
      : profile
        ? 'Open record'
        : host
          ? 'Open site'
          : 'Open first version'
    const img = a.querySelector('img')
    img.alt = name + ' — ' + label
    const path = source(id, !i, phone)
    if (img.getAttribute('src') !== path) img.src = path
    a.setAttribute(
      'aria-label',
      label + ' ' + a.querySelector('span').textContent + ' for ' + name + ' in a new tab',
    )
    if (move && !reduced.matches)
      a.querySelector('.frame').animate(
        [
          { clipPath: 'inset(0 ' + (move > 0 ? '30% 0 0' : '0 0 30%') + ')' },
          { clipPath: 'inset(0)' },
        ],
        { duration: 265, easing: 'cubic-bezier(.18,.64,.3,1)' },
      )
  })
  $$('.formats [data-device]').forEach((el) =>
    el.setAttribute('aria-pressed', el.dataset.device === device),
  )
  for (const area of [strip, $('.list')])
    Array.from(area.children).forEach((t, i) => {
      t.href = urlFor(i)
      if (i === selected) t.setAttribute('aria-current', 'true')
      else t.removeAttribute('aria-current')
    })
  const tile = strip.children[selected]
  const left = tile.offsetLeft - (strip.clientWidth - tile.offsetWidth) / 2
  strip.scrollTo({ left, behavior: move && !reduced.matches ? 'smooth' : 'instant' })
}
function choose(i, direction) {
  const prev = selected
  selected = (i + projects.length) % projects.length
  history.replaceState(null, '', urlFor(selected))
  draw(direction || Math.sign(selected - prev))
}
function fromURL() {
  const view = new URL(location.href).searchParams.get('view')
  forced = ['mobile', 'desktop'].includes(view) ? view : ''
  selected = Math.max(
    0,
    projects.findIndex((p) => p[0] === location.hash.slice(1)),
  )
  draw()
}
fromURL()
window.addEventListener('hashchange', fromURL)
short.addEventListener('change', () => {
  if (!forced) draw()
})
$$('button[data-device]').forEach((b) =>
  b.addEventListener('click', () => {
    forced = b.dataset.device
    choose(selected)
  }),
)
$('.next').onclick = () => choose(selected + 1, 1)
$('.prev').onclick = () => choose(selected - 1, -1)
$('.index').onclick = () => {
  catalog.showModal()
  const current = catalog.querySelector('[aria-current]')
  if (
    current.offsetTop + current.offsetHeight > catalog.clientHeight ||
    current.offsetTop < catalog.scrollTop + catalog.querySelector('.top').offsetHeight
  )
    catalog.scrollTop = current.offsetTop - catalog.querySelector('.top').offsetHeight - 10
}
$$('[data-exit]').forEach((b) => (b.onclick = () => b.closest('dialog').close()))
for (const d of [viewer, catalog])
  d.addEventListener('click', (e) => {
    const rect = d.getBoundingClientRect()
    if (
      e.target === d &&
      (e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom)
    )
      d.close()
  })
function show(n) {
  enlarged = n
  const a = panels[n]
  $('#view-title').textContent = projects[selected][1]
  $('.pic img').src = a.querySelector('img').src
  $('.pic img').alt = a.querySelector('img').alt
  $('.pick a').href = a.href
  $('.pick a span').textContent = a.querySelector('span').textContent
  $$('[data-version]').forEach((btn, i) => {
    btn.setAttribute('aria-pressed', i === n)
    btn.textContent = panels[i].querySelector('h2').textContent
  })
}
$('.focus').onclick = () => {
  show(1)
  viewer.showModal()
}
$$('[data-version]').forEach((b, i) => (b.onclick = () => show(i)))
window.addEventListener('keydown', (e) => {
  if (
    e.altKey ||
    e.metaKey ||
    e.ctrlKey ||
    catalog.open ||
    !['ArrowLeft', 'ArrowRight'].includes(e.key)
  )
    return
  e.preventDefault()
  if (viewer.open) return show(1 - enlarged)
  const d = e.key === 'ArrowLeft' ? -1 : 1
  choose(selected + d, d)
  if (strip.contains(document.activeElement))
    strip.children[selected].focus({ preventScroll: true })
})
let touch
$('.spread').addEventListener(
  'touchstart',
  (e) => {
    touch = e.touches.length === 1 ? e.touches[0] : null
  },
  { passive: true },
)
$('.spread').addEventListener(
  'touchend',
  (e) => {
    if (!touch || e.touches.length) return
    const dx = touch.clientX - e.changedTouches[0].clientX
    const dy = touch.clientY - e.changedTouches[0].clientY
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 2) {
      const d = Math.sign(dx)
      choose(selected + d, d)
    }
    touch = null
  },
  { passive: true },
)
$$('[data-copy]').forEach((b) =>
  b.addEventListener('click', async () => {
    const pair = b.dataset.copy === 'pair'
    const address = pair ? urlFor(selected).href : panels[1].href
    try {
      await navigator.clipboard.writeText(address)
      clearTimeout(timer)
      $('#feedback').textContent = pair ? 'Comparison link copied' : 'Concept link copied'
      timer = setTimeout(() => ($('#feedback').textContent = ''), 2300)
    } catch {
      window.prompt('Copy this link', address)
    }
  }),
)
