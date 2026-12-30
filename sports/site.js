const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
const lanes = document.querySelectorAll('.lanes path')
const intro = document.querySelector('.intro')

function drawTrack() {
  if (motion.matches) return
  lanes.forEach((lane, i) => {
    lane.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
      duration: 960 + 110 * i,
      delay: 160 + 65 * i,
      easing: 'cubic-bezier(.25,.75,.32,1)',
      fill: 'backwards',
    })
  })
}
if ('animate' in Element.prototype) {
  drawTrack()
  intro.querySelector('.cta').addEventListener('pointerenter', drawTrack)
  motion.addEventListener('change', () => {
    if (motion.matches) lanes.forEach((lane) => lane.getAnimations().forEach((a) => a.finish()))
  })
}
