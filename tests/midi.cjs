const { chromium } = require('playwright'),
  assert = require('node:assert/strict'),
  path = require('path')
;(async () => {
  const dir = path.resolve('dist/midi')
  const browser = await chromium.launchPersistentContext('', {
    channel: 'chromium',
    args: ['--disable-gpu', '--disable-extensions-except=' + dir, '--load-extension=' + dir],
    viewport: { width: 1280, height: 800 },
  })
  try {
    const p = browser.pages()[0],
      errors = []
    p.setDefaultTimeout(10000)
    p.on('pageerror', (e) => errors.push(e.message))
    p.on('request', (r) => {
      if (/^https?:/.test(r.url())) errors.push(r.url())
    })
    await browser.setOffline(true)
    await p.goto('chrome://newtab/')
    console.log(await p.title(), p.url(), (await p.locator('body').innerText()).slice(0, 100))
    await p.waitForSelector('#library[open]')
    for (const v of [0, 1]) {
      if (v) {
        await p.goto('file://' + path.resolve('dist/MIDI-Lab.html'))
        await p.setViewportSize({ width: 375, height: 720 })
      }
      await p.waitForSelector('#library[open]')
      assert.equal(await p.locator('.choice').count(), 50)
      assert.equal(await p.evaluate(() => ready().length), 0)
      await p.screenshot({ path: 'dist/lab' + v + '.png' })
      const buffer = Buffer.from(
        '4d546864000000060000000100604d54726b0000001c00903c4060803c0000903e4060803e00009040406080400000ff2f00',
        'hex',
      )
      const fixture = (i) => ({
        name: String(i).padStart(2, '0') + '.mid',
        mimeType: 'audio/midi',
        buffer,
      })
      await p.setInputFiles('#files', [fixture(1), fixture(50), fixture(51)])
      await p
        .waitForFunction(() => ready().length === 2, null, { polling: 100, timeout: 4000 })
        .catch(async (e) => {
          console.log(
            errors,
            await p.evaluate(() => [
              document.hidden,
              typeof Midi,
              ready(),
              document.querySelector('#mixStatus').textContent,
            ]),
          )
          throw e
        })
      assert.deepEqual(await p.evaluate(() => ready()), [0, 49])
      await p.locator('.choice').first().click()
      await p.keyboard.type('asd')
      await p.click('#guess')
      await p.locator('#answers button', { hasText: 'Sketch 01' }).click()
      assert(await p.evaluate(() => answered && caption === 'You remembered'))
      await p.click('#again')
      assert.equal(await p.evaluate(() => id), 49)
      await p.reload()
      await p.waitForSelector('.active')
      assert.deepEqual(await p.evaluate(() => ready()), [0, 49])
      await p.click('#browse')
      await p.setInputFiles(
        '#files',
        Array.from({ length: 50 }, (_, i) => fixture(i + 1)),
      )
      await p.waitForFunction(() => ready().length === 50, null, { polling: 100 })
      assert.equal(
        await p.evaluate(() => new Set(Array.from({ length: 50 }, () => pick())).size),
        50,
      )
      console.log('passed', v)
    }
    assert.deepEqual(errors, [])
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exit(1)
})
