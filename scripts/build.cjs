// Release files come exclusively from the extension directory. The MIDI lab
// overlays its own UI on the shared engine in an independent staging folder.
const fs = require('node:fs')
const path = require('node:path')
const { execFileSync } = require('node:child_process')
process.chdir(path.resolve(__dirname, '..'))
const root = 'extension'
const version = require('../extension/manifest.json').version
const files = fs
  .readdirSync(root)
  .filter((f) => !f.startsWith('.'))
  .sort()
for (const f of files) {
  if (
    !/^[\w.-]+\.(js|css|txt|svg|png|woff2|html|json)$/.test(f) ||
    !fs.lstatSync(path.join(root, f)).isFile()
  )
    throw Error('Unexpected file ' + f)
}
function stage(dest) {
  fs.rmSync(dest, { recursive: true, force: true })
  fs.mkdirSync(dest, { recursive: true })
  for (const f of files) fs.copyFileSync(path.join(root, f), path.join(dest, f))
}
stage('dist/extension')
stage('dist/midi')
fs.cpSync('experiments/midi', 'dist/midi', {
  recursive: true,
  filter: (src) => !src.endsWith('.md'),
})
fs.writeFileSync(
  'dist/midi/Sources.txt',
  'Local MIDI study. No music is bundled. See midi-licenses.txt for library credits.',
)
function standalone(src, out) {
  const read = (f) => fs.readFileSync(path.join(src, f), 'utf8')
  function url(f) {
    const mime = { svg: 'image/svg+xml', png: 'image/png', woff2: 'font/woff2' }[f.split('.').pop()]
    return 'data:' + mime + ';base64,' + fs.readFileSync(path.join(src, f)).toString('base64')
  }
  const css = read('style.css').replace(
    /url\(["']?([\w.-]+\.woff2)["']?\)/g,
    (_, f) => 'url(' + url(f) + ')',
  )
  let html = read('index.html')
    .replace(/<a href="privacy.html".*?<\/a>/, '')
    .replace('<link rel="stylesheet" href="style.css">', () => '<style>' + css + '</style>')
    .replace(/<script src="(.*?)"><\/script>/g, (_, f) => '<script>' + read(f) + '\n</script>')
    .replace(/[\w-]+-fill\.svg|icon\.png/g, url)
  for (const f of fs.readdirSync(src).filter((f) => f.endsWith('.txt')))
    html += '\n<!-- ' + read(f).replaceAll('--', '- -') + ' -->'
  fs.writeFileSync(out, html)
}
standalone('dist/extension', 'dist/Interlude.html')
standalone('dist/midi', 'dist/MIDI-Lab.html')
const archive = 'interlude-' + version + '.zip'
fs.rmSync('dist/' + archive, { force: true })
execFileSync('zip', ['-qX', '../' + archive, ...files], { cwd: 'dist/extension' })
console.log('Built dist/' + archive + ', offline HTML and MIDI lab')
