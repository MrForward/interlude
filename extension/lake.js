// Paint the two endpoints once. Notes crossfade them without a continuous render loop.
function paint(canvas, bright) {
  const w = canvas.clientWidth,
    h = canvas.clientHeight,
    d = Math.min(devicePixelRatio, 1.6, 2300 / w)
  canvas.width = w * d
  canvas.height = h * d
  const ctx = canvas.getContext('2d', { alpha: false })
  ctx.scale(d, d)
  let seed = 301
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const horizon = h * 0.605,
    x = w * 0.765,
    y = h * 0.44,
    r = Math.min(w, h) * 0.046
  const grad = ctx.createLinearGradient(0, 0, 0, horizon)
  const colors = bright
    ? ['#080e27', '#252b58', '#604576', '#fa8064', '#ffdb8e']
    : ['#050d20', '#112448', '#3a5178', '#c48694', '#ffc098']
  ;[0, 0.5, 0.72, 0.91, 1].forEach((v, i) => grad.addColorStop(v, colors[i]))
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, w, h)
  function disk(a, b, z, color) {
    ctx.beginPath()
    ctx.arc(a, b, z, 0, 7)
    ctx.fillStyle = color
    ctx.fill()
  }
  function glow(a, b, z, rgb) {
    let g = ctx.createRadialGradient(a, b, 0, a, b, z)
    g.addColorStop(0, rgb)
    g.addColorStop(1, 'transparent')
    disk(a, b, z, g)
  }
  for (let i = 0; i < 1800; i++) {
    const a = random() * w,
      b = random() * h * 0.55,
      s = random() ** 6
    ctx.globalAlpha = (1 - b / h) * random() * (bright ? 1 : 0.77)
    disk(a, b, 0.25 + s, '#fff4df')
    if (s > 0.88) {
      glow(a, b, 10, '#ffdfac95')
      ctx.fillRect(a - 0.35, b - 4, 0.7, 8)
      ctx.fillRect(a - 3, b - 0.35, 6, 0.7)
    }
  }
  ctx.globalAlpha = 1
  glow(x, y, r * 6, '#ffb68870')
  glow(x, y, r * 2, '#ffe6ae77')
  disk(x, y, r, '#fff6d7')
  for (let j = 0; j < 55; j++) {
    let a = random() * w,
      b = (0.41 + random() * 0.16) * h
    for (let k = 0; k < 13; k++) {
      ctx.fillStyle = bright ? '#ffd88c19' : '#ffc4b615'
      ctx.beginPath()
      ctx.ellipse(
        a + random() * w * 0.1,
        b + random() * 10,
        random() * w * 0.053,
        random() * 1.5,
        0,
        0,
        7,
      )
      ctx.fill()
    }
  }
  function pine(a, b, t, color) {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.moveTo(a, b - t)
    for (let sign of [1, -1]) {
      for (let k = 1; k <= 13; k++) {
        let q = sign === 1 ? k : 14 - k
        ctx.lineTo(a + sign * t * q * (0.007 + random() * 0.009), b - t + (q * t) / 13)
        ctx.lineTo(a + sign * t * q * 0.005, b - t + ((q + 0.15) * t) / 13)
      }
      ctx.lineTo(a, b)
    }
    ctx.fill()
  }
  const layers = ['#695571', '#424264', '#253553', '#14233e', '#08172b', '#050f1d']
  for (let j = 0; j < 6; j++) {
    const color = layers[j],
      path = []
    let noise = 0
    for (let a = 0; a <= w + 2; a += 2) {
      const u = a / w,
        edge = Math.abs(u - 0.52) * 2
      noise = noise * 0.94 + (random() - 0.5) * 3
      const ragged =
        Math.sin(u * 18 + j * 3) * 0.025 +
        Math.cos(u * 52 + j * 4) * 0.012 +
        Math.sin(u * 99 + j) * 0.005
      let b =
        horizon -
        h *
          Math.max(
            0,
            0.058 -
              0.023 * j +
              edge ** (1.5 + j * 0.25) * (0.15 + j * 0.012) +
              ragged * (1 - j * 0.11),
          ) +
        noise
      if (j > 2 && b < horizon - 3)
        pine(a, b + 3, (horizon - b) * random() * (j - 2) * 0.19 + 4, color)
      path.push([a, b])
    }
    ctx.beginPath()
    ctx.moveTo(0, horizon)
    for (const [a, b] of path) ctx.lineTo(a, b)
    ctx.lineTo(w, horizon)
    ctx.fillStyle = color
    ctx.fill()
  }
  // Reflect the actual ridges and moon, breaking them into horizontal ripples.
  const mirror = document.createElement('canvas')
  mirror.width = canvas.width
  mirror.height = canvas.height
  mirror.getContext('2d').drawImage(canvas, 0, 0)
  for (let k = 0; k < h - horizon; k++) {
    let shift = (random() - 0.5) * (4 + k * 0.17)
    ctx.drawImage(
      mirror,
      0,
      (horizon - k * 0.93 - 1) * d,
      mirror.width,
      d,
      shift - 40,
      horizon + k - 1,
      w + 80,
      2,
    )
  }
  const water = ctx.createLinearGradient(0, horizon, 0, h)
  water.addColorStop(0, '#0a193a44')
  water.addColorStop(0.34, '#08152cce')
  water.addColorStop(1, '#040b18')
  ctx.fillStyle = water
  ctx.fillRect(0, horizon - 1, w, h)
  for (let j = 0; j < 1400; j++) {
    let a = random() * w,
      b = random() ** 2 * 0.36 * h
    ctx.fillStyle = Math.abs(a - x) < r * 1.2 ? '#ffeba636' : '#ffcaba16'
    ctx.fillRect(a, horizon + b, random() * w * 0.032, random() * 1.6)
  }
  for (let s of [0, 1]) {
    ctx.save()
    ctx.translate(w * s, 0)
    ctx.scale(s ? -1 : 1, 1)
    for (let j = 0; j < 85; j++) {
      let a = random() * w * 0.15,
        t = 1 - a / (w * 0.15)
      pine(a, h * (0.64 + 0.18 * t), h * t * (0.15 + random() * 0.37), '#050e1c')
    }
    ctx.restore()
  }
}
const dusk = document.querySelector('#sky'),
  sunrise = document.querySelector('#dawn')
const scenes = {
  Morning: [
    '#75bad8',
    '#ffefd6',
    '#ffc78b',
    '#ae9a98',
    '#6c8b98',
    '#35677d',
    '#123f56',
    '#ffc998',
    '#4b9aaa',
    '#123755',
  ],
  Day: [
    '#6ebae2',
    '#d9f5f4',
    '#fff8db',
    '#95c2c3',
    '#629bae',
    '#24718b',
    '#134b66',
    '#9ee2d9',
    '#239caf',
    '#0b3b5a',
  ],
  Sunset: [
    '#deb3bc',
    '#ffe2b7',
    '#fc9464',
    '#b86d76',
    '#8d566b',
    '#61465d',
    '#322e47',
    '#ffad75',
    '#96586c',
    '#201f3a',
  ],
}
function coast(canvas, bright, scene) {
  const w = canvas.clientWidth,
    h = canvas.clientHeight,
    d = Math.min(devicePixelRatio, 1.6, 2300 / w)
  canvas.width = w * d
  canvas.height = h * d
  const c = canvas.getContext('2d', { alpha: false })
  c.scale(d, d)
  let seed = 517
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const pal = scenes[scene],
    sea = 0.552 * h,
    X = w * 0.772,
    Y = h * (scene === 'Day' ? 0.37 : scene === 'Sunset' ? 0.485 : 0.445),
    R = Math.min(w, h) * 0.051
  function band(y, end, stops) {
    const g = c.createLinearGradient(0, y, 0, end)
    stops.forEach(([t, color]) => g.addColorStop(t, color))
    c.fillStyle = g
    c.fillRect(0, y, w, end - y + 1)
  }
  band(0, sea, [
    [0, pal[0]],
    [0.73, pal[1]],
    [1, pal[2]],
  ])
  const glow = c.createRadialGradient(X, Y, R, X, Y, R * (bright ? 8 : 5))
  glow.addColorStop(0, bright ? '#ffedaa' : '#ffeba6ac')
  glow.addColorStop(1, '#ffe4ac00')
  c.fillStyle = glow
  c.fillRect(0, 0, w, sea)
  c.fillStyle = '#fffde7'
  c.beginPath()
  c.arc(X, Y, R, 0, Math.PI * 2)
  c.fill()
  for (let j = 0; j < 24; j++) {
    let x = rand() * w,
      y = h * (0.13 + 0.37 * rand())
    if (x > w * 0.18 && x < w * 0.74 && y < h * 0.41) continue
    c.fillStyle = '#fffcef32'
    for (let k = 0; k < 10; k++) {
      c.beginPath()
      c.ellipse(
        x + (rand() - 0.5) * w * 0.17,
        y + rand() * 11,
        rand() * 0.054 * w,
        rand() * 4,
        0.01,
        0,
        7,
      )
      c.fill()
    }
  }
  band(sea, h, [
    [0, pal[7]],
    [0.24, pal[8]],
    [1, pal[9]],
  ])
  for (let i = 0; i < 3000; i++) {
    let x = rand() * w,
      y = rand() ** 2
    c.fillStyle =
      Math.abs(x - X) < R * (0.55 + rand() * 2)
        ? bright
          ? '#fffdeba1'
          : '#fff6cb77'
        : rand() < 0.6
          ? '#ffffff2a'
          : '#10234620'
    c.fillRect(x, sea + y * (h - sea), rand() * (8 + w * 0.043 * y), 0.35 + rand() * 1.5)
  }
  // Overlapping headlands recede into haze.
  for (let side = 0; side < 2; side++) {
    c.save()
    if (side) {
      c.translate(w, 0)
      c.scale(-1, 1)
    }
    for (let j = 0; j < 4; j++) {
      const reach = w * (side ? 0.275 : 0.51) * [1, 0.78, 0.55, 0.32][j],
        base = sea + h * [0, 0.012, 0.032, 0.083][j]
      c.fillStyle = pal[3 + j]
      c.beginPath()
      c.moveTo(0, base)
      let rough = 0
      for (let a = 0; a <= reach; a++) {
        const u = a / reach
        rough = rough * 0.91 + (rand() - 0.5) * 1.6
        const slope =
          (side ? 0.115 : 0.157) +
          0.032 * Math.sin(u * 10 + side + j * 2) +
          0.011 * Math.cos(u * 32 + j) +
          0.006 * Math.sin(u * 65 + j)
        c.lineTo(a, base - (h * slope + rough) * (1 - u) ** 0.74)
      }
      c.lineTo(reach, base)
      c.fill()
      for (let k = 0; k < 70; k++) {
        c.globalAlpha = 0.27 * rand()
        c.fillRect(0, base + rand() * h * 0.027, reach * rand(), 1.2)
      }
      c.globalAlpha = 1
    }
    c.restore()
  }
  // A single sailing boat gives the water scale.
  c.strokeStyle = '#18394ab0'
  c.lineWidth = 1.4
  for (const [u, v, s] of [
    [0.16, 0.34, 8],
    [0.19, 0.315, 6],
    [0.22, 0.35, 5],
    [0.134, 0.31, 4],
  ]) {
    let x = w * u,
      y = h * v,
      b = s * Math.min(1, w / 760)
    c.beginPath()
    c.moveTo(x - b, y - b * 0.35)
    c.quadraticCurveTo(x - b * 0.4, y - b * 0.4, x, y)
    c.quadraticCurveTo(x + b * 0.35, y - b * 0.65, x + b, y - b * 0.55)
    c.stroke()
  }
}
const waves = document.querySelector('#waves'),
  chooser = document.querySelector('#scenery'),
  motion = document.querySelector('#motion')
const calm = matchMedia('(prefers-reduced-motion: reduce)')
let scene,
  frame,
  lastFrame = -100
function boat(c, w, h, sea, t) {
  c.save()
  c.translate(0.614 * w, sea + h * 0.027 + Math.sin(t * 0.0016) * 1.65)
  c.rotate(0.04 * Math.sin(t * 0.0012))
  let z = Math.min(w / 850, h / 750)
  c.scale(z, z)
  c.fillStyle = '#fffbee'
  c.fill(new Path2D('M0 -34L-15 -5H0ZM2 -28L13 -6H2Z'))
  c.fillStyle = '#263f51'
  c.fill(new Path2D('M-16 -3H16L10 1H-11Z'))
  c.restore()
}
function ripple(t) {
  frame = requestAnimationFrame(ripple)
  if (t - lastFrame < 60) return
  lastFrame = t
  const c = waves.getContext('2d'),
    w = waves.width,
    h = waves.height
  c.clearRect(0, 0, w, h)
  c.strokeStyle = scene === 'Night' ? '#ffe1a0' : '#fffbdd'
  for (let i = 1; i <= 220; i++) {
    const phase = t * 0.001 * (0.52 + (i % 6) * 0.13) + i * 2.15,
      p = (i * 0.618034) % 1
    const x = w * ((i * 0.272761) % 1) + Math.sin(phase) * 12,
      y = p * h + Math.sin(phase * 1.5) * 3
    const size = (4 + (i % 28)) * (p + 0.3)
    if (scene !== 'Night') {
      const edge = p < 0.04 ? 0.39 : p < 0.09 ? 0.28 : p < 0.21 ? 0.164 : 0
      if (x < w * edge || x + size * 2 > w * (1 - edge * 0.55)) continue
    } else if (x < 0.14 * w || x + size * 2 > 0.86 * w) continue
    c.globalAlpha = (0.5 + 0.5 * Math.sin(phase)) * (scene === 'Night' ? 0.23 : 0.52)
    c.lineWidth = 0.6 + 1.3 * p
    c.beginPath()
    c.moveTo(x, y)
    c.quadraticCurveTo(x + size, y + Math.sin(phase) * 4, x + size * 2, y)
    c.stroke()
  }
  if (scene !== 'Night') boat(c, w, h / 0.445, (-h * 0.003) / 0.445, t)
}
function animateWater() {
  cancelAnimationFrame(frame)
  waves.hidden = !motion.checked || calm.matches
  if (!document.hidden && !waves.hidden) frame = requestAnimationFrame(ripple)
  if (scene && scene !== 'Night' && waves.hidden) {
    const c = waves.getContext('2d')
    waves.hidden = false
    c.clearRect(0, 0, waves.width, waves.height)
    boat(c, waves.width, waves.height / 0.445, (-waves.height * 0.003) / 0.445, 0)
  }
}
function draw() {
  if (scene === 'Night') {
    paint(dusk, false)
    paint(sunrise, true)
  } else {
    coast(dusk, false, scene)
    coast(sunrise, true, scene)
  }
  waves.style.height = scene === 'Night' ? '39%' : '44.5%'
  waves.style.top = scene === 'Night' ? '61%' : '55.5%'
  waves.width = Math.min(1500, dusk.clientWidth)
  waves.height = Math.round(
    (waves.width / dusk.clientWidth) * dusk.clientHeight * (scene === 'Night' ? 0.39 : 0.445),
  )
  animateWater()
}
function updateTime() {
  const hour = new Date().getHours()
  const auto =
    hour < 6 || hour >= 20 ? 'Night' : hour < 11 ? 'Morning' : hour < 17 ? 'Day' : 'Sunset'
  const next = chooser.value === 'Auto' ? auto : chooser.value
  if (scene === next) return
  scene = next
  document.body.classList.toggle('light', scene !== 'Night')
  document.querySelector('#view img').src =
    scene === 'Night'
      ? 'moon-stars-fill.svg'
      : scene === 'Day'
        ? 'sun-fill.svg'
        : 'sun-horizon-fill.svg'
  document.querySelector('#view').title = 'Scenery · ' + scene
  draw()
}
try {
  chooser.value = localStorage.getItem('scenery') || 'Auto'
  motion.checked = localStorage.getItem('water') !== 'off'
} catch {}
chooser.onchange = () => {
  try {
    localStorage.setItem('scenery', chooser.value)
  } catch {}
  updateTime()
}
motion.onchange = () => {
  try {
    localStorage.setItem('water', motion.checked ? 'on' : 'off')
  } catch {}
  animateWater()
}
function motionPolicy() {
  motion.disabled = calm.matches
  motion.parentNode.hidden = calm.matches
  animateWater()
}
calm.onchange = motionPolicy
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) updateTime()
  animateWater()
})
setInterval(() => {
  if (!document.hidden) updateTime()
}, 60000)
updateTime()
motionPolicy()
let redraw
addEventListener('resize', () => {
  clearTimeout(redraw)
  redraw = setTimeout(draw, 110)
})
function finale() {
  const trails = document.createElement('div')
  trails.id = 'trails'
  document.body.append(trails)
  for (let i = 0; i < 7; i++) {
    const star = document.createElement('i')
    star.className = 'star'
    star.style.left = [28, 95, 44, 108, 66, 33, 98][i] + '%'
    star.style.top = [9, 17, -6, 2, -5, 22, 9][i] + '%'
    trails.append(star)
    star.animate(
      [
        { opacity: 0, transform: 'rotate(-28deg) scaleX(.2)' },
        { opacity: 1, offset: 0.26 },
        { opacity: 0, transform: 'translate(-36vw,19vw) rotate(-28deg) scaleX(1.3)' },
      ],
      { duration: 1200 + i * 100, delay: 240 * i, easing: 'ease-out' },
    )
  }
  setTimeout(() => trails.remove(), 3600)
}
