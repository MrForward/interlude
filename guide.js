// A visible lead-in, then a soft stop at each missing note. The user drives the clock.
const lane = $('#rain'),
  speed = $('#tempo'),
  library = $('#library')
try {
  speed.value = localStorage.getItem('speed') || '235'
} catch {}
function tempo() {
  return [170, 235, 330].includes(+speed.value) ? +speed.value : 235
}
let offsets = [],
  markers = [],
  cursor = 0,
  anchor = 0,
  animation = 0,
  span = 5
function prepareGuide() {
  cancelAnimationFrame(animation)
  cursor = 0
  offsets = []
  lane.replaceChildren()
  let elapsed = 0
  markers = Array.from(phrase, (letter, n) => {
    offsets.push(elapsed)
    elapsed += film.beats[n]
    const node = document.createElement('span')
    node.textContent = letter
    lane.append(node)
    return node
  })
}
function alignGuide() {
  if (!markers.length) return
  const box = manual.getBoundingClientRect()
  const height = Math.max(60, box.top - $('#hint').getBoundingClientRect().bottom - 34)
  lane.style.height = height + 'px'
  span = Math.min(6.4, Math.max(3, height / 34))
  markers.forEach((marker, n) => {
    const key = keys[letters.indexOf(phrase[n])]
    marker.style.left = key.offsetLeft + key.offsetWidth / 2 + 'px'
  })
}
function renderGuide() {
  const still = reduced.matches
  for (let n = 0; n < markers.length; n++) {
    const marker = markers[n],
      distance = offsets[n] - cursor
    const level = still ? (n - position) * 1.6 : distance
    marker.hidden = n < position || level > span || n > position + 4
    if (marker.hidden) continue
    const y = Math.max(0, level / span)
    marker.style.bottom = y * 100 + '%'
    marker.style.opacity = String(Math.max(0, Math.min(1, (0.85 - y) * 6)))
    marker.classList.toggle('lead', n === position)
  }
  const atKey = still || cursor >= offsets[position]
  manual.classList.toggle('approach', !atKey)
}
function tick(now) {
  const target = offsets[position]
  cursor = Math.min(target, cursor + Math.max(0, now - anchor) / tempo())
  anchor = now
  renderGuide()
  if (cursor < target) animation = requestAnimationFrame(tick)
}
function advanceGuide() {
  // When played early the next cue starts at the intended interval.
  cursor = offsets[position]
}
function displayGuide(active) {
  cancelAnimationFrame(animation)
  lane.hidden = !active
  manual.classList.remove('approach')
  if (!active || document.hidden || library.open || $('#settings').matches(':popover-open')) return
  alignGuide()
  anchor = performance.now()
  if (reduced.matches) cursor = offsets[position]
  tick(anchor)
}
function resumeGuide() {
  displayGuide(!free && position < phrase.length)
}
speed.onchange = () => {
  try {
    localStorage.setItem('speed', speed.value)
  } catch {}
  resumeGuide()
}
reduced.addEventListener('change', resumeGuide)
addEventListener('resize', resumeGuide)
document.fonts.ready.then(() => {
  if (markers.length) resumeGuide()
})
document.addEventListener('visibilitychange', resumeGuide)
$('#settings').addEventListener('toggle', resumeGuide)
let previewButton, previewTimer
function stopPreview() {
  clearTimeout(previewTimer)
  if (previewButton) {
    previewButton.querySelector('img').src = 'play-fill.svg'
    previewButton.setAttribute('aria-pressed', 'false')
    previewButton = null
  }
}
function preview(button, song) {
  const cancel = button === previewButton
  stopPreview()
  if (cancel) return
  if (muted) $('#mute').click()
  previewButton = button
  button.querySelector('img').src = 'stop-fill.svg'
  button.setAttribute('aria-pressed', 'true')
  let n = 0
  function tick() {
    if (n === song.notes.length) return stopPreview()
    tone(song.notes[n], 60 + song.notes[n])
    previewTimer = setTimeout(tick, song.beats[n++] * tempo())
  }
  tick()
}
function openRound(mode, index) {
  stopPreview()
  library.close()
  if (free) $('#switch').click()
  if (index !== undefined) return selectRound(index, mode)
  begin()
}
let page = 0
function browse(mode) {
  stopPreview()
  $('#scrollList').scrollTop = 0
  for (const b of document.querySelectorAll('#mix button'))
    b.setAttribute('aria-pressed', b.dataset.mix === mode)
  const picks = mode === 'picks'
  const group = picks ? 'all' : mode
  const indices = picks ? featured.slice(page * 5, page * 5 + 5) : mixes[mode]
  $('#more').hidden = !picks
  $('#mixStatus').textContent = picks
    ? 'Picks ' + (page + 1) + ' of 3'
    : indices.length + ' melodies'
  $('#surprise').onclick = () => {
    const pool = mixes[group].filter((i) => rounds[i].score !== film.score)
    const remaining = group === mix ? pool.filter((i) => order.includes(i)) : []
    openRound(group, shuffle(remaining.length ? remaining : pool)[0])
  }
  $('#list').replaceChildren()
  for (const index of indices) {
    const song = rounds[index]
    const row = document.createElement('div')
    const listen = document.createElement('button')
    listen.className = 'preview'
    listen.setAttribute('aria-label', 'Preview ' + melody(song))
    listen.setAttribute('aria-pressed', 'false')
    listen.innerHTML = '<img src="play-fill.svg" alt="">'
    listen.onclick = () => preview(listen, song)
    const button = document.createElement('button')
    const text = document.createElement('span')
    const source = document.createElement('small')
    const detail = document.createElement('small')
    source.textContent = contextLine(song)
    detail.textContent = song.notes.length + ' notes'
    text.append(melody(song), source)
    button.append(text, detail)
    button.onclick = () => openRound(mixes[group].includes(index) ? group : 'screen', index)
    row.append(listen, button)
    $('#list').append(row)
  }
}
$('#more').onclick = () => {
  page = (page + 1) % 3
  browse('picks')
}
$('#browse').onclick = () => {
  stop()
  browse('picks')
  library.showModal()
  resumeGuide()
}
$('#leave').onclick = () => library.close()
library.onclose = () => {
  stopPreview()
  resumeGuide()
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopPreview()
})
for (const b of document.querySelectorAll('#mix button')) b.onclick = () => browse(b.dataset.mix)
$('#clear').onclick = () => {
  if (!confirm('Reset Interlude preferences and start a fresh shuffle?')) return
  try {
    for (const name of ['interlude-order', 'speed', 'scenery', 'quiet', 'water', 'cinema6'])
      localStorage.removeItem(name)
  } catch {}
  location.reload()
}
