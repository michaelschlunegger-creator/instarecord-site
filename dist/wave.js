// A pleated, twisting ribbon. Project 3D vertices from a fixed camera so
// folds approaching the viewer widen and the far strands recede.
(() => {
  const canvas = document.getElementById('spectrum')
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const stage = canvas.parentElement
  const devices = stage.querySelector('.show')
  const toggle = document.getElementById('wave-motion')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const narrow = matchMedia('(max-width: 740px)')
  const { sin, cos, min, max } = Math
  let w, h, horizon, amplitude, gradient, rows, columns, mesh
  let visible = true, paused = false, frame = 0, last = 0, t = 0
  let tilt = 0, target = 0

  function resize() {
    w = canvas.clientWidth
    h = canvas.clientHeight
    if (!w || !h) return
    const box = devices.getBoundingClientRect()
    const scale = min(devicePixelRatio || 1, 2, Math.sqrt(3200000 / (w*h)))
    canvas.width = Math.round(w * scale)
    canvas.height = Math.round(h * scale)
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    horizon = box.top - canvas.getBoundingClientRect().top + box.height * (narrow.matches ? .44 : .49)
    amplitude = min(box.height * .31, w * .29)
    rows = narrow.matches ? 36 : 54
    columns = min(320, max(130, Math.ceil(w / 5)))
    mesh = new Float32Array((columns + 1) * (rows + 1) * 3)
    gradient = ctx.createLinearGradient(0, 0, w, 0)
    const stops = narrow.matches ? [0,.19,.5,.8,1] : [.12,.45,.59,.85,1]
    const hues = ['#10dacd','#15edce','#7cfff3','#479fff','#9b81ff']
    stops.forEach((x,i) => gradient.addColorStop(x,hues[i]))
    draw()
  }

  function draw() {
    if (!mesh || !w || !h) return
    const stride = (columns + 1) * 3
    ctx.clearRect(0,0,w,h)
    ctx.globalCompositeOperation = 'lighter'
    ctx.strokeStyle = gradient
    const compact = narrow.matches
    const origin = compact ? .5 : .72
    for (let j = 0; j <= columns; j++) {
      const u = j / columns * 1.32 - .16
      const a = (u - origin) * (compact ? 8.3 : 14.5)
      const phase = a - t * .85
      const roll = .86*a - t*.54 + .57*sin(phase*.65 + t*.3) + tilt*.45
      const bend = .65*sin(phase+.6) + .25*sin(1.7*a + t*.51)
      const radius = .82 + .18*cos(a*1.52 + t*.56)
      for (let i = 0; i <= rows; i++) {
        const s = 2*i / rows - 1
        const twist = roll + s*.58
        const y = bend + s*radius*sin(twist) + .18*cos(phase*1.7 + s*2)
        const z = s*radius*cos(twist) + .32*sin(phase + .7) + .16*sin(s*3 + t*.6)
        const perspective = 1 / (1 - .135*z)
        const k = i*stride + j*3
        mesh[k] = w * (origin + (u-origin)*perspective)
        // Compress only the outer crests, so even a tall fold stays in frame.
        const dy = amplitude * perspective * (y + tilt*z*.24)
        const limit = max(1, (dy < 0 ? horizon : h - horizon) - 10)
        const excess = max(0, Math.abs(dy) - .7 * limit)
        mesh[k+1] = horizon + dy - Math.sign(dy) * excess * excess / (.3 * limit + excess)
        mesh[k+2] = z
      }
    }

    // Broad, low-opacity passes make the edges luminous without a blur filter.
    for (let i = 0; i <= rows; i++) {
      const start = i*stride
      const rim = Math.pow(Math.abs(2*i/rows-1), 6)
      const shimmer = Math.pow(.5+.5*cos(i/rows*12-t*1.3), 4)
      ctx.beginPath()
      for (let k = start; k < start+stride; k += 3) ctx.lineTo(mesh[k],mesh[k+1])
      if (i % 4 === 0) {
        ctx.globalAlpha = .027 + rim*.034
        ctx.lineWidth = compact ? 7 : 12
        ctx.stroke()
      }
      ctx.lineWidth = (compact ? .86 : .96) + .4*rim
      ctx.globalAlpha = (compact ? .38 : .31) + .23*rim + .18*shimmer
      ctx.stroke()
    }

    // A few points travel along the strands. Their radius follows depth.
    ctx.fillStyle = gradient
    for (let n = 0; n < (compact ? 30 : 68); n++) {
      const j = ((n * .618034 + t * (.026 + (n%5)*.003)) % 1) * columns
      const k = ((n*17) % (rows+1)) * stride + Math.floor(j)*3
      const f = j - Math.floor(j)
      const x = mesh[k] + (mesh[k+3] - mesh[k])*f
      const y = mesh[k+1] + (mesh[k+4] - mesh[k+1])*f
      const r = (1.18 + mesh[k+2]*.42) * (compact ? .8 : 1)
      ctx.globalAlpha = .45 + .3*sin(t*1.4+n*3)
      ctx.beginPath()
      ctx.arc(x,y,r,0,Math.PI*2)
      ctx.fill()
    }
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
  }

  function animate(now) {
    if (!last || now-last >= 32) {
      if (last) t += min(now-last, 80) / 1000
      last = now
      tilt += (target-tilt)*.065
      draw()
    }
    frame = requestAnimationFrame(animate)
  }

  function sync() {
    cancelAnimationFrame(frame)
    last = 0
    toggle.hidden = reduced.matches
    if (reduced.matches) {
      tilt = target = t = 0
      draw()
    } else if (!paused && visible && !document.hidden && !stage.ownerDocument.querySelector('dialog[open]')) {
      frame = requestAnimationFrame(animate)
    }
  }
  toggle.addEventListener('click', () => {
    paused = !paused
    toggle.classList.toggle('paused', paused)
    toggle.setAttribute('aria-label', paused ? 'Play wave animation' : 'Pause wave animation')
    sync()
  })
  stage.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || paused || reduced.matches) return
    const bounds = stage.getBoundingClientRect()
    target = (e.clientY - bounds.top) / bounds.height - .5
  }, {passive:true})
  stage.addEventListener('pointerleave', () => { target = 0 })
  const observer = new ResizeObserver(resize)
  observer.observe(stage)
  observer.observe(devices)
  new IntersectionObserver(entries => {
    visible = entries[entries.length-1].isIntersecting
    sync()
  }).observe(stage)
  const dialogs = new MutationObserver(sync)
  document.querySelectorAll('dialog').forEach(d => dialogs.observe(d,{attributes:true,attributeFilter:['open']}))
  document.addEventListener('visibilitychange',sync)
  reduced.addEventListener('change',sync)
  window.addEventListener('pageshow',sync)
  resize()
  sync()
})()
