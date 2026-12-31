const $ = (s) => document.querySelector(s)
const letters = 'AWSEDFTGYHUJK'
let phrase, film, id, dots, answered
let position = 0,
  playing = false,
  muted = false,
  context,
  master,
  timer
const samples = new Map(),
  reduced = matchMedia('(prefers-reduced-motion: reduce)')
try {
  muted = localStorage.getItem('quiet') === 'yes'
} catch {}
function updateSound() {
  if (!playing) $('#replay span').textContent = muted ? 'Unmute' : 'Listen'
  $('#mute img').src = muted ? 'speaker-slash-fill.svg' : 'speaker-high-fill.svg'
  $('#mute').title = muted ? 'Unmute' : 'Mute'
  $('#mute').setAttribute('aria-label', $('#mute').title)
  if (master) master.gain.setTargetAtTime(muted ? 0 : 0.65, context.currentTime, 0.008)
}
updateSound()
$('#mute').onclick = () => {
  muted = !muted
  updateSound()
  try {
    localStorage.setItem('quiet', muted ? 'yes' : 'no')
  } catch {}
  if (!muted) unlock()
}
function unlock() {
  if (!context) {
    context = new AudioContext({ latencyHint: 'interactive' })
    master = context.createGain()
    const limiter = context.createDynamicsCompressor()
    master.connect(limiter).connect(context.destination)
    const delay = context.createDelay(),
      wet = context.createGain()
    delay.delayTime.value = 0.123
    wet.gain.value = 0.12
    master.connect(delay).connect(wet).connect(limiter)
    wet.connect(delay)
    updateSound()
  }
  if (context.state === 'suspended') context.resume()
}
function tone(index, pitch = 12 * (octave + 1) + index) {
  if (muted) return
  unlock()
  if (!samples.has(pitch)) {
    // Two slightly detuned strings and a brief hammer transient per note.
    const rate = 24000,
      buffer = context.createBuffer(1, rate * 3, rate),
      data = buffer.getChannelData(0)
    const f = 440 * 2 ** ((pitch - 69) / 12)
    for (const [n, level] of [1, 0.33, 0.17, 0.084, 0.042, 0.021, 0.012].entries()) {
      const phase = (2 * Math.PI * f * (n + 1) * (1 + 0.00013 * n * n)) / rate
      let amp = level * 0.32
      const decay = Math.exp(-(2.1 + n * 1.25) / rate)
      for (let i = 0; i < data.length; i++) {
        data[i] += amp * (Math.sin(phase * i) + 0.52 * Math.sin(phase * i * 1.0017))
        amp *= decay
      }
    }
    for (let i = 0; i < data.length; i++)
      data[i] =
        (data[i] + (Math.random() - 0.5) * 0.033 * Math.exp(-i / 190)) *
        Math.min(1, i / 75, (data.length - i) / 1600)
    samples.set(pitch, buffer)
  }
  const src = context.createBufferSource()
  src.buffer = samples.get(pitch)
  src.connect(master)
  src.start()
}
function flash(i, key = keys[i]) {
  key.classList.add('hit')
  clearTimeout(key.release)
  key.release = setTimeout(() => key.classList.remove('hit'), 145)
  if (reduced.matches) return

  const rect = key.getBoundingClientRect()
  for (let n = 0; n < 7; n++) {
    const spark = document.createElement('span'),
      size = 2 + Math.random() * 4
    spark.className = 'spark'
    spark.style.cssText =
      'left:' +
      (rect.left + Math.random() * rect.width) +
      'px;top:' +
      (rect.top + scrollY) +
      'px;width:' +
      size +
      'px;height:' +
      size +
      'px'
    document.getElementById('particles').append(spark)
    spark.animate(
      [
        { opacity: 1 },
        {
          transform:
            'translate(' + (Math.random() * 100 - 50) + 'px,-' + (35 + Math.random() * 135) + 'px)',
          opacity: 0,
        },
      ],
      { duration: 700 + Math.random() * 800, easing: 'ease-out' },
    ).onfinish = () => spark.remove()
  }
}
