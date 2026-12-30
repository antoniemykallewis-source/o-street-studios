const $ = (s) => document.querySelector(s)
const threads = $('.thread')
for (let i = 0; i < 17; i++) {
  const line = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  line.setAttribute('d', `M${2 + i * 3} 265C${156 + i * 3} 186 ${-88 + i * 5} 95 ${102 + i * 3} 12`)
  line.setAttribute('stroke-width', i % 4 === 0 ? '1.1' : '.7')
  threads.append(line)
}
const prices = { 30: 60, 60: 110, 90: 150 }
let min = 60
const change = () => {
  const pack = $('#four').checked,
    price = prices[min],
    total = price * 4 - 20
  $('#rate').textContent = '$' + (pack ? total : price)
  $('#unit').textContent = pack
    ? 'for four ' + min + '-minute visits'
    : min === 60
      ? 'for one hour'
      : 'for ' + min + ' minutes'
  $('#bundle').textContent =
    min === 30 ? '30 minutes is available as a single visit' : 'Four sessions for $' + total
  $('#detail').textContent =
    'Aromatherapy, hot towels' +
    (min === 90 ? ', cupping and hot stones' : ' and cupping') +
    ' are available at no extra charge.'
  $('#mins').textContent = min
  $('#arc').setAttribute('stroke-dasharray', (590.6 * min) / 90 + ' 591')
  const photo = $('#closeup')
  photo.src = min === 90 ? 'assets/stones.webp' : 'assets/oil.webp'
  photo.alt = min === 90 ? 'Heated massage stones' : 'Massage oil'
  const draft =
    'Hi Shannon, could you confirm your current rate and availability for ' +
    (pack ? 'a package of four ' + min + '-minute sessions?' : 'a ' + min + '-minute massage?')
  $('.text').href =
    'sms:+19165416767' +
    (/iPhone|iPad/.test(navigator.userAgent) ? '&' : '?') +
    'body=' +
    encodeURIComponent(draft)
}
for (const b of document.querySelectorAll('#choices button'))
  b.onclick = () => {
    min = Number(b.dataset.min)
    document
      .querySelectorAll('#choices button')
      .forEach((el) => el.setAttribute('aria-pressed', String(el === b)))
    $('#four').disabled = min === 30
    if (min === 30) $('#four').checked = false
    change()
  }
$('#four').onchange = change
change()
