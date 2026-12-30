// Refract the koi photograph only where a visitor touches the water.
// The image, typography and all booking actions work without this layer.
(() => {
  const pond = document.querySelector('.pond')
  const image = pond.querySelector('img')
  const surface = pond.querySelector('canvas')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const ctx = surface.getContext('2d')
  if (!ctx || location.protocol === 'file:' || !window.ResizeObserver) return
  const patch = document.createElement('canvas')
  const layer = patch.getContext('2d')
  if (!layer) return

  const copy = document.createElement('canvas')
  const source = copy.getContext('2d', {willReadFrequently: true})
  const waves = []
  let frame = 0
  let scale = 1
  let last = 0

  // Match CSS cover and rotation, including the unrotated portrait crop.
  function prepare() {
    if (copy.width === surface.width && surface.width > 0) return
    scale = Math.min(devicePixelRatio, 1.5, 2100 / Math.max(pond.clientWidth, pond.clientHeight))
    const w = copy.width = surface.width = Math.round(pond.clientWidth * scale)
    const h = copy.height = surface.height = Math.round(pond.clientHeight * scale)
    const upright = matchMedia('(max-width:780px)').matches
    const iw = image.naturalWidth, ih = image.naturalHeight
    const zoom = upright ? Math.max(w / iw, h / ih) : Math.max(h / iw, w / ih)
    patch.width = patch.height = Math.ceil(190 * scale) * 2
    source.translate(w / 2, h / 2)
    if (!upright) source.rotate(-Math.PI / 2)
    const offset = upright ? (ih * zoom - h) * .3 : 0
    source.drawImage(image, -iw * zoom / 2, -ih * zoom / 2 + offset, iw * zoom, ih * zoom)
  }

  function reset() {
    cancelAnimationFrame(frame)
    frame = 0
    waves.length = 0
    surface.width = copy.width = 0
  }

  function paint(time) {
    ctx.clearRect(0, 0, surface.width, surface.height)
    while (waves.length && time >= waves[0].start + 2100) waves.shift()
    for (const wave of waves) {
      const t = Math.max(0, time - wave.start) / 2100
      const radius = wave.extent * (1 - (1 - t) ** 1.45)
      const size = Math.ceil(radius + 10 * scale)
      if (size < 2) continue
      const x = wave.x - size, y = wave.y - size, side = size * 2
      const sample = source.getImageData(x, y, side, side)
      const result = ctx.createImageData(side, side)
      const amplitude = wave.strength * Math.sin(Math.PI * t ** .48) * (1 - t)
      // The displacement depends only on distance to the droplet. Cache it
      // once per concentric band, so no trigonometry is needed per pixel.
      const shifts = new Float32Array(size + 1)
      const lights = new Float32Array(size + 1)
      for (let r = 1; r < radius; r++) {
        const delta = (radius - r) / scale
        const power = amplitude * Math.exp(-delta / 26) * Math.min(1, delta / 6, r / 8)
        shifts[r] = scale * 5 * Math.sin(delta / 3.8) * power / r
        lights[r] = 40 * Math.cos(delta / 3.8) * power
      }
      for (let dy = -size; dy < size; dy++) {
        const offset = (dy + size) * side + size
        for (let dx = -size; dx < size; dx++) {
          const distance = Math.sqrt(dx * dx + dy * dy)
          if (distance >= radius) continue
          const r = Math.floor(distance)
          const shift = shifts[r]
          const to = (offset + dx) * 4
          const from = to + (Math.round(dy * shift) * side + Math.round(dx * shift)) * 4
          for (let c = 0; c < 3; c++) result.data[to+c] = sample.data[from+c] + lights[r]
          result.data[to+3] = sample.data[from+3] * Math.min(1,(radius-distance)/4,amplitude*5)
        }
      }
      layer.putImageData(result,0,0)
      ctx.drawImage(patch,0,0,side,side,x,y,side,side)
    }
    frame = waves.length ? requestAnimationFrame(paint) : 0
  }

  function drop(e) {
    if (reduced.matches || !image.naturalWidth || e.target.closest('a')) return
    const point = e.type === 'pointerdown'
    const now = performance.now()
    if (!point && (e.pointerType !== 'mouse' || now - last < 580)) return
    last = now
    prepare()
    const rect = pond.getBoundingClientRect()
    if (point && now - (waves.at(-1)?.start ?? -1000) < 120) waves.pop()
    if (waves.length >= 2) waves.shift()
    waves.push({
      x: Math.round((e.clientX - rect.left) * scale),
      y: Math.round((e.clientY - rect.top) * scale),
      extent: (point ? 175 : 104) * scale, strength: point ? 1 : .65, start: now
    })
    if (!frame) frame = requestAnimationFrame(paint)
  }

  reset()
  pond.addEventListener('pointermove', drop, {passive:true})
  pond.addEventListener('pointerdown', drop, {passive:true})
  image.addEventListener('load', reset)
  reduced.addEventListener('change', reset)
  new ResizeObserver(reset).observe(pond)
})()
