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
  b.innerHTML = '<span>' + letter + '</span><small>' + names[i] + '</small>'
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
  const target =
    film.category === 'TV'
      ? 'show'
      : film.category === 'Tune'
        ? 'tune'
        : track(film)
          ? 'track'
          : 'film'
  $('#guess span').textContent = 'Guess the ' + target
  $('#pass').textContent = 'Show me the ' + target
  $('dialog .label').textContent =
    film.category === 'Tune' ? 'TUNE CLUE' : track(film) ? 'TRACK CLUE' : 'SCENE CLUE'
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
    const number = document.createElement('small')
    number.textContent = i + 1
    b.append(number, title)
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
const lessons = [
  {
    title: 'Three notes',
    hint: 'Find C just left of the pair of black keys.',
    notes: [0, 2, 4, 2, 0],
  },
  { title: 'C major', hint: 'Skip a white key each time to build a chord.', notes: [0, 4, 7] },
  { title: 'C minor', hint: 'Lower E by one black key to E♭, also called D♯.', notes: [0, 3, 7] },
  {
    title: 'Up the scale',
    hint: 'Play the white keys from low C to high C.',
    notes: [0, 2, 4, 5, 7, 9, 11, 12],
  },
]
let lesson = -1,
  step = 0,
  recall = false,
  miss = false
function lessonState(next, fromMemory = false) {
  lesson = next
  step = 0
  recall = fromMemory
  miss = false
  show()
}
function noteName(i) {
  return names[i] + (octave + Number(i === 12))
}
function teach() {
  const l = lessons[lesson],
    done = step === l.notes.length,
    target = l.notes[step]
  const top = done ? (recall ? 'You remembered' : 'Try it from memory') : l.title
  $('.label span').textContent =
    'PIANO ' + (lesson + 1) + ' / ' + lessons.length + ' · ' + (recall ? 'RECALL' : 'FOLLOW')
  $('h1').textContent = top
  $('h1').className = top.length > 15 ? 'long' : ''
  const hint = done
    ? recall
      ? 'Play it again or move on.'
      : 'Repeat the pattern without the glow.'
    : miss
      ? recall
        ? 'Start again, or choose Show me for a hint.'
        : 'Try ' + noteName(target) + ' with the ' + letters[target] + ' key.'
      : recall
        ? 'Play the same notes in order.'
        : l.hint
  $('#hint').textContent = hint
  $('#status').textContent =
    top +
    '. ' +
    hint +
    (!done && !recall ? ' Play ' + noteName(target) + ' with ' + letters[target] + '.' : '')
  $('#advanceLesson').hidden = !done
  $('#advanceLesson').textContent = !recall
    ? 'Try from memory'
    : lesson === lessons.length - 1
      ? 'Finish'
      : 'Next pattern'
  $('#repeatLesson').textContent = recall && !done ? 'Show me' : 'Restart'
  $('#steps').replaceChildren(
    ...l.notes.map((n, i) => {
      const item = document.createElement('span')
      item.textContent = recall && i >= step ? '·' : names[n]
      item.className = i < step ? 'done' : i === step && !recall ? 'next' : ''
      return item
    }),
  )
  if (!done && !recall) keys[target].classList.add('active')
  sunrise.style.opacity = 0.3 + (0.7 * step) / l.notes.length
}
$('#learn').onclick = () => lessonState(0)
$('#exitLesson').onclick = () => lessonState(-1)
$('#repeatLesson').onclick = () => lessonState(lesson)
$('#advanceLesson').onclick = () =>
  recall ? lessonState(lesson === lessons.length - 1 ? -1 : lesson + 1) : lessonState(lesson, true)
function show() {
  $('#connection').hidden = free || !answered || film.category === 'Tune'
  $('#connection').textContent = contextLine(film)
  $('#retry').hidden = !answered
  const end = position === phrase.length,
    active = !free && !end
  manual.classList.toggle('showNotes', free)
  $('#range').hidden = !free || lesson >= 0
  $('#practice').hidden = $('#steps').hidden = lesson < 0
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
    ? 'Play your way'
    : answered
      ? melody(film)
      : end
        ? 'Ring a bell?'
        : 'A familiar tune'
  if ($('h1').textContent !== title) $('h1').textContent = title
  $('h1').className = title.length > 15 ? 'long' : ''
  const repeat = position > 0 && phrase[position] === phrase[position - 1]
  $('#hint').textContent = free
    ? 'Use the letters to play. Note names appear below.'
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
  if (lesson >= 0) teach()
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
  tone(i)
  flash(i)
  if (lesson >= 0) {
    const seq = lessons[lesson].notes
    if (step === seq.length) return
    miss = i !== seq[step]
    if (!miss) step++
    else if (recall) step = 0
    show()
    if (step === seq.length && recall && !reduced.matches) {
      $('#trails')?.remove()
      finale()
    }
    return
  }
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
    tone(i)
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
  lesson = -1
  step = 0
  recall = false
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
    if (lesson >= 0) lessonState(-1)
    else if (free) $('#switch').click()
    else stop()
    return
  }
  if (free && lesson < 0 && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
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
begin()
