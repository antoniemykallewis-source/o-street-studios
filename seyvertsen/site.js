// The office published a tentative return date. No date implies that intake actually resumed.
const date = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Los_Angeles',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
}).formatToParts(new Date())
const localDay = ['year', 'month', 'day']
  .map((part) => date.find((d) => d.type === part).value)
  .join('-')
const noticeHeading = document.getElementById('status')
const message = document.getElementById('schedule')
const footnote = document.getElementById('contacts')
const setCopy = (node, text) => {
  node.firstChild.nodeValue = text + ' '
}
if (localDay >= '2026-12-01' && localDay < '2027-01-01') {
  noticeHeading.textContent = 'New clients'
  setCopy(
    message,
    'New consultations are paused for December 2026. Eric expects to resume on January 4, 2027.',
  )
  setCopy(
    footnote,
    'The office is available to existing clients. New consultations are paused for December 2026.',
  )
} else if (localDay >= '2027-01-01' && localDay < '2027-01-04') {
  setCopy(
    message,
    'Eric’s office anticipated restarting consultations on January 4, 2027. Please verify the date before planning a visit.',
  )
} else if (localDay >= '2027-01-04') {
  setCopy(
    message,
    'The office offers free introductory calls by arrangement. Contact the firm to confirm whether it is taking new clients.',
  )
}

// Progressive enhancement. All comparison text is available without scripting and in print.
const picker = document.querySelector('.topics')
const choices = [...picker.querySelectorAll('button')]
const sections = [...document.querySelectorAll('[data-topic]')]
function choose(key) {
  choices.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.focus === key)))
  sections.forEach((s) => {
    s.hidden = key !== 'all' && key !== s.dataset.topic
  })
}
choices.forEach((b) => b.addEventListener('click', () => choose(b.dataset.focus)))
choose('debts')
picker.hidden = false

const printButton = document.querySelector('.print')
if (typeof window.print === 'function') {
  printButton.hidden = false
  printButton.addEventListener('click', () => window.print())
}
