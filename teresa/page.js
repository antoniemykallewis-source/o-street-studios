const prompts = [...document.querySelectorAll('fieldset input')]
const clear = document.querySelector('#clear')

function update() {
  const count = prompts.filter((input) => input.checked).length
  clear.hidden = !count
  clear.textContent = count === 1 ? 'Clear selection' : 'Clear selections (' + count + ')'
}

prompts.forEach((input) => input.addEventListener('change', update))
clear.addEventListener('click', () => {
  prompts.forEach((input) => {
    input.checked = false
  })
  update()
  prompts[0].focus({ preventScroll: true })
})
update()
