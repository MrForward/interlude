const shortlist = Array.from({ length: 50 }, (_, i) => [
  'Practice',
  'Sketch ' + String(i + 1).padStart(2, '0'),
  'Slot ' + (i + 1),
])
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
const privateKey = 'interlude-private-v1'
const rounds = shortlist.map(([category, title, song], i) => ({
  category,
  title,
  song,
  credit: 'Your local MIDI',
  clue: 'Which title goes with ' + song + '?',
  options: shuffle(
    shortlist.filter((r) => r[0] === category && r[1] !== title).map((r) => r[1]),
  ).slice(0, 3),
}))
function attach(i, clip) {
  if (
    !Array.isArray(clip?.pitches) ||
    clip.pitches.length < 2 ||
    clip.pitches.length > 32 ||
    !clip.pitches.every((v) => Number.isInteger(v) && v >= 0 && v <= 127) ||
    clip.beats?.length !== clip.pitches.length ||
    !clip.beats.every((v) => v > 0 && v <= 20)
  )
    return
  const notes = clip.pitches.map((v) => (v % 12 === 0 && v >= 72 ? 12 : v % 12))
  Object.assign(rounds[i], { notes, beats: clip.beats, pitches: clip.pitches })
}
try {
  JSON.parse(localStorage.getItem(privateKey) || '[]')
    .slice(0, 50)
    .forEach((c, i) => attach(i, c))
} catch {}
function ready() {
  return rounds.flatMap((r, i) => (r.pitches ? [i] : []))
}
let mix = 'all',
  last = -1,
  queue = []
function pick() {
  if (!queue.length) queue = shuffle(ready())
  if (queue[0] === last && queue.length > 1) queue.reverse()
  return (last = queue.shift())
}
function melody(r) {
  return r.title
}
function contextLine(r) {
  return r.song
}
function track() {
  return true
}
