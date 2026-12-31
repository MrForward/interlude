let octave = 4,
  free = false,
  whiteCount = 0
const names = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B', 'C']
const dialog = $('dialog'),
  manual = $('#manual')
const keys = [...letters].map((letter, i) => {
  const b = document.createElement('button')
  b.className = 'key'
  b.setAttribute('aria-keyshortcuts', letter)
  b.innerHTML = '<span>' + letter + '</span>'
  if (names[i].includes('♯')) {
    b.classList.add('black')
    b.style.left = whiteCount * 12.5 + '%'
  } else whiteCount++
  b.onclick = (e) => {
    if (e.detail === 0) strike(i)
  }
  manual.append(b)
  return b
})
// Keep each contact separate for chords and glissandos.
const pointers = new Map(),
  holds = new Map()
function release(handle) {
  const key = holds.get(handle)
  holds.delete(handle)
  if (key && ![...holds.values()].includes(key)) key.classList.remove('down')
}
function touch(e) {
  const i = keys.indexOf(document.elementFromPoint(e.clientX, e.clientY)?.closest('.key'))
  if (i === pointers.get(e.pointerId)) return
  pointers.set(e.pointerId, i)
  release(e.pointerId)
  if (i >= 0) strike(i, e.pointerId)
}
manual.onpointerdown = (e) => {
  if (e.button !== 0) return
  manual.setPointerCapture(e.pointerId)
  touch(e)
}
manual.onpointermove = (e) => {
  if (pointers.has(e.pointerId)) touch(e)
}
manual.onlostpointercapture = (e) => {
  pointers.delete(e.pointerId)
  release(e.pointerId)
}
function tune(change) {
  octave = Math.max(2, Math.min(6, octave + change))
  $('#lower').disabled = octave === 2
  $('#higher').disabled = octave === 6
  $('#octave').textContent = 'C' + octave + ' – C' + (octave + 1)
  keys.forEach((b, i) => {
    const title = names[i] + (octave + Number(i === 12))
    b.setAttribute('aria-label', title + ', ' + letters[i])
  })
}
function begin(restart = false, choice) {
  stop()
  $('#trails')?.remove()
  if (!restart) {
    id = choice ?? pick()
    film = rounds[id]
  }
  position = 0
  answered = false
  phrase = film.notes.map((n) => letters[n]).join('')
  const target = film.category === 'Tune' ? 'tune' : track(film) ? 'track' : 'film'
  $('#guess span').textContent = 'Guess the ' + target
  $('#pass').textContent = 'Show me the ' + target
  $('dialog .label').textContent = film.category === 'Tune' ? 'TUNE CLUE' : 'TRACK CLUE'
  prepareGuide()
  $('#progress').replaceChildren()
  dots = Array.from(phrase, (l) => {
    const bar = document.createElement('i')
    bar.style.height = 8 + letters.indexOf(l) * 1.9 + 'px'
    return $('#progress').appendChild(bar)
  })
  $('#answers').replaceChildren()
  $('#clue').textContent = film.clue
  shuffle([film.title, ...film.options]).forEach((title, i) => {
    const b = document.createElement('button')
    b.innerHTML = '<small>' + (i + 1) + '</small>' + title
    b.onclick = () => reveal(title === film.title ? 'You remembered' : 'Now playing')
    $('#answers').append(b)
  })
  show()
}
let caption
function reveal(label) {
  dialog.close()
  caption = label
  answered = true
  show()
  if (!reduced.matches) {
    finale()
    $('#intro').animate(
      [
        { opacity: 0, transform: 'translateY(10px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 800 },
    )
  }
}
function show() {
  $('#connection').hidden = free || !answered || film.category === 'Tune'
  $('#connection').textContent = contextLine(film)
  $('#retry').hidden = !answered
  const end = position === phrase.length,
    active = !free && !end
  $('#range').hidden = !free
  $('#tracker').hidden = !active
  $('#actions').hidden = free || !end
  $('#guess').hidden = $('#reveal').hidden = answered
  $('#again').hidden = !answered
  $('#restart').disabled = !position
  $('#switch').textContent = free ? 'Guided' : 'Free play'
  sunrise.style.opacity = free ? 0.4 : answered ? 1 : (0.8 * position) / phrase.length
  keys.forEach((b, i) => b.classList.toggle('active', active && letters[i] === phrase[position]))
  dots.forEach((d, i) => (d.className = i < position ? 'lit' : i === position ? 'now' : ''))
  $('.label span').textContent = free
    ? 'FREE PLAY'
    : answered
      ? caption.toUpperCase()
      : mix === 'all'
        ? 'MYSTERY MELODY'
        : film.category.toUpperCase()
  const title = free
    ? 'Make it yours'
    : answered
      ? melody(film)
      : end
        ? 'Ring a bell?'
        : 'A familiar tune'
  if ($('h1').textContent !== title) $('h1').textContent = title
  $('h1').className = title.length > 15 ? 'long' : ''
  const repeat = position > 0 && phrase[position] === phrase[position - 1]
  $('#hint').textContent = free
    ? 'Play a chord or glide across the keys.'
    : answered
      ? film.credit
      : end
        ? 'Take a guess, or just keep playing.'
        : !position
          ? 'Tap the glowing key to begin.'
          : reduced.matches
            ? 'Follow the glowing keys.'
            : 'Play each note as it lands.'
  $('#status').textContent = active
    ? 'Play ' + phrase[position] + '. Note ' + (position + 1) + ' of ' + phrase.length
    : title + '. ' + $('#hint').textContent
  displayGuide(active)
  if (active && repeat && !reduced.matches)
    manual
      .querySelector('.active span')
      .animate(
        [{ transform: 'scale(.7)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }],
        { duration: 380 },
      )
}
function strike(i, handle) {
  if (playing) stop()
  if (handle !== undefined) {
    holds.set(handle, keys[i])
    keys[i].classList.add('down')
  }
  tone(i, !free && letters[i] === phrase[position] ? film.pitches[position] : undefined)
  flash(i)
  if (!free && letters[i] === phrase[position]) {
    advanceGuide()
    position++
    show()
  }
}
function stop() {
  clearTimeout(timer)
  playing = false
  $('#replay span').textContent = muted ? 'Unmute' : 'Listen'
  $('#replay img').src = 'play-fill.svg'
}
$('#replay').onclick = () => {
  if (playing) return stop()
  if (muted) $('#mute').click()
  playing = true
  $('#replay span').textContent = 'Stop'
  $('#replay img').src = 'stop-fill.svg'
  let n = 0
  function beat() {
    if (n === phrase.length) return stop()
    const i = letters.indexOf(phrase[n])
    flash(i)
    tone(i, film.pitches[n])
    timer = setTimeout(beat, film.beats[n++] * tempo())
  }
  beat()
}
$('#guess').onclick = () => {
  stop()
  dialog.showModal()
}
$('#dismiss').onclick = () => dialog.close()
$('#pass').onclick = $('#reveal').onclick = () => reveal('Now playing')
$('#again').onclick = $('#skip').onclick = () => begin()
$('#retry').onclick = $('#restart').onclick = () => begin(true)
$('#lower').onclick = () => tune(-1)
$('#higher').onclick = () => tune(1)
let lastOctave = 4
$('#switch').onclick = () => {
  stop()
  $('#trails')?.remove()
  if (free && !ready().length) return $('#browse').click()
  if (free && !film.pitches) {
    free = false
    octave = 4
    tune(0)
    return begin()
  }
  if (free) lastOctave = octave
  free = !free
  octave = free ? lastOctave : 4
  tune(0)
  show()
}
addEventListener('keydown', (e) => {
  if (
    $('#library').open ||
    e.ctrlKey ||
    e.metaKey ||
    e.altKey ||
    e.repeat ||
    e.isComposing ||
    $('#settings').matches(':popover-open')
  )
    return
  if (dialog.open) {
    if (/^[1-4]$/.test(e.key)) $('#answers').children[Number(e.key) - 1].click()
    return
  }
  if (e.key === 'Escape') {
    if (free) $('#switch').click()
    else stop()
    return
  }
  if (free && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
    e.preventDefault()
    return tune(e.key === 'ArrowLeft' ? -1 : 1)
  }
  const i = letters.indexOf(e.key.toUpperCase())
  if (i >= 0) {
    e.preventDefault()
    strike(i, e.code)
  }
})
addEventListener('keyup', (e) => release(e.code))
addEventListener('blur', () => {
  for (const handle of holds.keys()) release(handle)
})
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stop()
})
tune(0)
if (ready().length) begin()
else {
  free = true
  film = { notes: [], beats: [], category: 'Private', song: '' }
  phrase = ''
  position = 0
  dots = []
  answered = false
  show()
  $('#browse').click()
}
