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
let slot = null,
  filter = 'all'
function draw(msg) {
  const list = $('#list'),
    q = $('#find').value.trim().toLowerCase()
  $('#count').textContent = ready().length + ' of 50 playable · Local files only'
  $('#mixStatus').textContent =
    msg ||
    'Choose Add MIDI beside a title, or select files numbered 01.mid to 50.mid. Uses the first 32 notes of the first melodic track.'
  list.replaceChildren()
  for (const b of document.querySelectorAll('[data-mix]'))
    b.setAttribute('aria-pressed', b.dataset.mix === filter)
  rounds.forEach((r, i) => {
    if (
      (filter === 'ready' && !r.pitches) ||
      ![r.title, r.song, r.category, String(i + 1)].join(' ').toLowerCase().includes(q)
    )
      return
    const el = (t) => document.createElement(t),
      row = el('div'),
      n = el('span'),
      b = el('button'),
      s = el('span'),
      d = el('small'),
      edit = el('button')
    n.className = 'number'
    n.textContent = String(i + 1).padStart(2, '0')
    b.className = 'choice'
    d.textContent = r.song + (r.pitches ? ' · ' + r.notes.length + ' notes' : '')
    s.append(r.title, d)
    b.append(s)
    edit.className = 'edit'
    edit.textContent = r.pitches ? 'Replace' : 'Add MIDI'
    edit.setAttribute('aria-label', edit.textContent + ' for ' + r.title)
    edit.onclick = () => choose(i)
    b.onclick = () => (r.pitches ? playSlot(i) : choose(i))
    row.append(n, b, edit)
    list.append(row)
  })
  if (!list.children.length)
    $('#mixStatus').textContent = q
      ? 'No matching titles.'
      : 'No playable tracks yet. Add a MIDI file in All 50.'
}
function playSlot(i) {
  library.close()
  free = false
  octave = 4
  tune(0)
  last = i
  queue = shuffle(ready().filter((k) => k !== i))
  begin(false, i)
}
function choose(i) {
  slot = i
  const f = $('#files')
  f.multiple = i === null
  f.value = ''
  f.click()
}
$('#files').onchange = async (e) => {
  const selected = slot,
    files = [...e.target.files],
    bad = [],
    used = new Set()
  for (const f of files) {
    try {
      const i = selected ?? Number(/^(\d{1,2})(?:\D|$)/.exec(f.name)?.[1]) - 1
      if (!rounds[i] || used.has(i) || !f.size || f.size > 1048576) throw Error()
      const data = await f.arrayBuffer()
      if (new DataView(data).getUint32(0) !== 0x4d546864) throw Error()
      const tracks = new Midi(data).tracks
      let notes = []
      for (const t of tracks) {
        if (t.instrument.percussion) continue
        notes = []
        for (const n of t.notes) {
          if (n.ticks === notes.at(-1)?.ticks) {
            if (n.midi > notes.at(-1).midi) notes[notes.length - 1] = n
          } else if (notes.length < 32) notes.push(n)
          else break
        }
        if (notes.length >= 2) break
      }
      if (notes.length < 2 || !notes.every((n) => Number.isFinite(n.time))) throw Error()
      attach(i, {
        pitches: notes.map((n) => n.midi),
        beats: notes.map((n, k) =>
          Math.min(20, Math.max(0.3, (notes[k + 1]?.time - n.time || n.duration || 0.5) / 0.235)),
        ),
      })
      used.add(i)
    } catch {
      bad.push(f.name)
    }
  }
  queue = []
  let msg =
    used.size +
    ' added.' +
    (bad.length
      ? ' Skipped ' + bad.join(', ') + '. Use a numbered melodic MIDI file up to 1 MB.'
      : '')
  try {
    localStorage.setItem(
      privateKey,
      JSON.stringify(rounds.map(({ pitches, beats }) => (pitches ? { pitches, beats } : null))),
    )
  } catch {
    msg += ' Session only. Storage unavailable.'
  }
  draw(msg)
  if (selected !== null && used.has(selected) && !msg.includes('Session')) playSlot(selected)
}
$('#batch').onclick = () => choose(null)
$('#find').oninput = () => draw()
for (const b of document.querySelectorAll('[data-mix]'))
  b.onclick = () => {
    filter = b.dataset.mix
    draw()
  }
$('#browse').onclick = () => {
  stop()
  $('#find').value = ''
  draw()
  library.showModal()
  library.scrollTop = 0
  resumeGuide()
}
$('#leave').onclick = () => library.close()
library.onclose = resumeGuide
$('#clear').onclick = () => {
  if (confirm('Clear all private MIDI excerpts and preferences?')) {
    try {
      for (const k of [privateKey, 'speed', 'quiet', 'scenery', 'water']) localStorage.removeItem(k)
    } catch {}
    location.reload()
  }
}
