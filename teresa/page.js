const prompts = [...document.querySelectorAll('fieldset input')]
const clear = document.querySelector('#clear')
const copy = document.querySelector('#copy')
const feedback = document.querySelector('.feedback')
const fallback = document.querySelector('.fallback')
document.querySelector('.tools').hidden = false

const chosen = () => prompts.filter((input) => input.checked)

function update() {
  const count = chosen().length
  clear.hidden = count === 0
  copy.querySelector('span').textContent =
    count === 0
      ? 'Copy all questions'
      : count === 1
        ? 'Copy 1 question'
        : 'Copy ' + count + ' questions'
  feedback.textContent = ''
  fallback.hidden = true
  fallback.value = ''
}

copy.addEventListener('click', async () => {
  const selected = chosen()
  const questions = (selected.length ? selected : prompts).map(
    (input) => '• ' + input.closest('label').textContent.trim().replace(/\s+/g, ' '),
  )
  const note = [
    'Teresa Upton · (916) 549-8219',
    '3112 O Street, Suite 14, Sacramento, CA 95816',
    '',
    ...questions,
  ].join('\n')
  try {
    await navigator.clipboard.writeText(note)
    feedback.textContent = 'Copied with Teresa’s number and office address.'
  } catch {
    feedback.textContent = 'Copy the selected text below into your notes.'
    fallback.hidden = false
    fallback.value = note
    fallback.focus()
    fallback.select()
  }
})

prompts.forEach((input) => input.addEventListener('change', update))
clear.addEventListener('click', () => {
  prompts.forEach((input) => {
    input.checked = false
  })
  update()
  prompts[0].focus()
})
update()
