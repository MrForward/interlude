const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const read = (f) => fs.readFileSync('extension/' + f, 'utf8')
const { scores, rounds, mixes, featured, firstRun } = vm.runInNewContext(
  read('films.js') + ';({scores,rounds,mixes,featured,firstRun})',
)
test('one keyboard, distinct phrases, positive timing', () => {
  assert.equal(scores.length, 51)
  assert.equal(new Set(scores.map((s) => s.notes.join(','))).size, scores.length)
  for (const s of scores) {
    assert(s.tune && s.credit && s.notes.length > 1, s.tune)
    assert(
      s.notes.every((n) => Number.isInteger(n) && n >= 0 && n <= 12),
      s.tune,
    )
    assert.equal(s.notes.length, s.beats.length, s.tune)
    assert(
      s.beats.every((t) => Number.isFinite(t) && t > 0),
      s.tune,
    )
  }
})
test('every clue is reachable and each collection has unique melodies', () => {
  const reachable = new Set(Object.values(mixes).flat())
  assert.equal(reachable.size, rounds.length)
  for (const i of reachable) {
    const s = rounds[i]
    assert(s?.notes && s.clue && s.title, 'invalid round ' + i)
    assert.equal(s.options.length, 3)
    assert.equal(new Set([s.title, ...s.options]).size, 4, s.title)
  }
  for (const mix of [...Object.values(mixes), featured, firstRun]) {
    assert.equal(new Set(mix.map((i) => rounds[i].score)).size, mix.length)
  }
  assert(firstRun.every((i) => mixes.all.includes(i)))
  assert.equal(mixes.all.length, scores.length)
})
test('release metadata, policy and local assets agree', () => {
  const m = JSON.parse(read('manifest.json'))
  assert.equal(m.version, require('../package.json').version)
  assert(read('privacy.html').includes(m.version))
  assert.equal(m.manifest_version, 3)
  assert.deepEqual(m.chrome_url_overrides, { newtab: 'index.html' })
  for (const k of [
    'permissions',
    'host_permissions',
    'optional_permissions',
    'optional_host_permissions',
  ])
    assert(!m[k]?.length)
  for (const f of fs.readdirSync('extension').filter((f) => /\.(html|js|css)$/.test(f))) {
    const content = read(f)
    assert.doesNotMatch(content, /https?:\/\/|fetch\(|XMLHttpRequest|WebSocket|eval\(|shortlist/)
    if (f.endsWith('.js')) new vm.Script(content, { filename: f })
  }
  for (const [, f] of read('index.html').matchAll(/(?:src|href)="([^"]+)"/g))
    assert(fs.existsSync('extension/' + f), f)
})
