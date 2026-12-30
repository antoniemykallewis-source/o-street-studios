const bar = document.querySelector('.names')
const tabs = [...bar.querySelectorAll('button')]
const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')))
function select(next, focus = false) {
  tabs.forEach((tab, index) => {
    tab.setAttribute('aria-selected', String(index === next))
    tab.tabIndex = index === next ? 0 : -1
    panels[index].hidden = index !== next
  })
  if (focus) tabs[next].focus()
}
tabs.forEach((tab, index) => {
  panels[index].setAttribute('role', 'tabpanel')
  panels[index].setAttribute('aria-labelledby', tab.id)
  panels[index].tabIndex = 0
  tab.addEventListener('click', () => select(index))
  tab.addEventListener('keydown', (event) => {
    const n = tabs.length
    const next = {
      Home: 0,
      End: n - 1,
      ArrowLeft: (index + n - 1) % n,
      ArrowRight: (index + 1) % n,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    select(next, true)
  })
})
select(0)
bar.hidden = false
