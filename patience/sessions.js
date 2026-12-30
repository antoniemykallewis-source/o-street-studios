const group = document.querySelector('#group')
const buttons = [...group.querySelectorAll('button')]
const offers = [...document.querySelectorAll('.offer')]
function compare(chosen) {
  for (const button of buttons) button.setAttribute('aria-pressed', String(button === chosen))
  for (const offer of offers) offer.hidden = offer.dataset.type !== chosen.id
}
buttons.forEach((button) => button.addEventListener('click', () => compare(button)))
compare(buttons[0])
group.hidden = false
