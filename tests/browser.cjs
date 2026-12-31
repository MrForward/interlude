const { chromium } = require('playwright'),
  assert = require('node:assert/strict'),
  path = require('path')
;(async () => {
  const dir = path.resolve('dist/extension')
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
    await p.waitForSelector('.active')
    const snap = async (name) => {
      await p.evaluate(() => document.activeElement.blur())
      await p.waitForTimeout(890)
      await p.screenshot({ path: 'dist/' + name + '.png' })
    }
    const scene = async (name) => {
      await p.click('#view')
      await p.selectOption('#scenery', name)
      await p.keyboard.press('Escape')
    }
    assert(p.url().startsWith('chrome-extension:'))
    for (const m of [0, 1]) {
      if (m) {
        await p.goto('file://' + path.resolve('dist/Interlude.html'))
        await p.setViewportSize({ width: 375, height: 720 })
      }
      await scene('Night')
      await snap('start' + m)
      await p.click('#browse')
      await snap('library' + m)
      for (const [mode, count] of [
        ['india', 10],
        ['pop', 4],
        ['screen', 9],
        ['all', 51],
      ]) {
        await p.click('[data-mix=' + mode + ']')
        assert.equal(await p.locator('.preview').count(), count)
        assert(await p.evaluate(() => library.scrollWidth <= library.clientWidth))
        await p.locator('.preview').first().click()
        assert(await p.evaluate(() => previewButton !== null && samples.size > 0))
        await p.locator('.preview').first().click()
        assert(await p.evaluate(() => !previewButton))
      }
      await p.click('[data-mix=picks]')
      const options = new Set()
      for (let page = 0; page < 3; page++) {
        for (const t of await p.locator('.preview').evaluateAll((xs) => xs.map((x) => x.ariaLabel)))
          options.add(t)
        await p.click('#more')
      }
      assert.equal(options.size, 15)
      await p.locator('#list button:last-child', { hasText: 'Squid Game' }).click()
      assert(await p.evaluate(() => film.title === 'Squid Game'))
      await p.click('#browse')
      await p.locator('#list button:last-child', { hasText: 'Wednesday' }).click()
      await p.click('.active')
      await p.waitForFunction(() => cursor === offsets[1])
      await p.keyboard.type((await p.evaluate(() => phrase.slice(1))).toLowerCase())
      await p.click('#guess')
      assert.equal(await p.innerText('#guess span'), 'Guess the show')
      await p.locator('#answers button', { hasText: 'Wednesday' }).click()
      assert(await p.evaluate(() => caption === 'You remembered'))
      await p.click('#browse')
      await p.click('[data-mix=all]')
      await p.locator('#list button:last-child', { hasText: 'Jingle Bells' }).click()
      assert(await p.evaluate(() => film.tune === 'Jingle Bells'))
      await p.keyboard.type((await p.evaluate(() => phrase)).toLowerCase())
      await p.click('#guess')
      await p.locator('#answers button', { hasText: 'Jingle Bells' }).click()
      assert(await p.evaluate(() => caption === 'You remembered'))
      await p.click('#retry')
      await p.click('#browse')
      await p.click('[data-mix=india]')
      await p.locator('#list button:last-child').first().click()
      await p.keyboard.type((await p.evaluate(() => phrase)).toLowerCase())
      await p.click('#guess')
      if (!m) await snap('quiznew')
      await p.locator('#answers button', { hasText: 'Kahaani' }).click()
      await snap('revealnew' + m)
      await p.click('#switch')
      if (!m) {
        await scene('Morning')
        await snap('piano14')
      }
      await p.click('#learn')
      for (let j = 0; j < 4; j++) {
        assert(
          await p.evaluate(
            () =>
              lesson >= 0 && step === 0 && document.querySelectorAll('.key.active').length === 1,
          ),
        )
        const seq = await p.evaluate(() =>
          lessons[lesson].notes
            .map((n) => letters[n])
            .join('')
            .toLowerCase(),
        )
        await p.keyboard.press('w')
        assert(await p.evaluate(() => step === 0 && miss))
        await p.keyboard.press(seq[0])
        if (j === 0) await snap('lesson14' + m)
        await p.keyboard.type(seq.slice(1))
        await p.click('#advanceLesson')
        assert(
          await p.evaluate(() => recall && step === 0 && !document.querySelector('.key.active')),
        )
        await p.keyboard.press('a')
        await p.keyboard.press('w')
        assert(await p.evaluate(() => step === 0 && miss))
        await p.keyboard.type(seq)
        assert(
          await p.evaluate(
            () =>
              step === lessons[lesson].notes.length &&
              document.querySelector('#advanceLesson').getBoundingClientRect().right <= innerWidth,
          ),
        )
        await p.click('#advanceLesson')
      }
      assert(await p.evaluate(() => lesson === -1 && free))
      await p.click('#learn')
      await p.keyboard.press('Escape')
      assert(await p.evaluate(() => lesson === -1 && free))
      console.log('Lessons passed', m)
      for (const k of 'adg') await p.keyboard.down(k)
      assert.equal(await p.locator('.down').count(), 3)
      for (const k of 'adg') await p.keyboard.up(k)
      await p.click('#browse')
      await p.click('[data-mix=all]')
      await p.click('#surprise')
      const previous = await p.evaluate(() => film.score)
      await p.reload()
      await p.waitForSelector('.active')
      assert(await p.evaluate(() => mix === 'all' && !free))
      assert.notEqual(previous, await p.evaluate(() => film.score))
      await p.emulateMedia({ reducedMotion: 'reduce' })
      const result = await p.evaluate(async () => {
        const checked = new Set()
        if (
          scores.length !== 51 ||
          rounds.length !== 56 ||
          new Set(scores.map((s) => s.notes.join(','))).size !== 51
        )
          throw Error('counts')
        for (const mode of Object.keys(mixes)) {
          mix = mode
          order = []
          const ids = new Set()
          for (const i of mixes[mode]) {
            begin()
            ids.add(film.score)
            if (checked.has(id)) continue
            checked.add(id)
            if (
              new Set([film.title, ...film.options]).size !== 4 ||
              film.notes.length !== film.beats.length ||
              !film.beats.every((b) => b > 0)
            )
              throw Error(film.title)
            for (const letter of phrase) strike(letters.indexOf(letter))
            if (
              position !== phrase.length ||
              markers.length !== phrase.length ||
              !film.notes.every((n) =>
                samples
                  .get(60 + n)
                  ?.getChannelData(0)
                  .some((v) => Math.abs(v) > 0.001),
              )
            )
              throw Error(film.title)
            document.querySelector('#replay').click()
            if (!playing) throw Error('listen')
            stop()
            document.querySelector('#guess').click()
            const buttons = [...document.querySelectorAll('#answers button')]
            buttons.find((b) => b.textContent.slice(1) === film.title).click()
            if (
              caption !== 'You remembered' ||
              document.querySelector('h1').textContent !== melody(film)
            )
              throw Error(film.title)
            if (
              document.querySelector('#hint').getBoundingClientRect().bottom >
              manual.getBoundingClientRect().top
            )
              throw Error('layout ' + film.title)
            await new Promise((r) => setTimeout(r, 15))
          }
          if (ids.size !== mixes[mode].length) throw Error(mode)
        }
        return checked.size
      })
      assert.equal(result, 56)
      console.log('Passed', m, result)
    }
    assert.deepEqual(errors, [])
    console.log('OK')
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exit(1)
})
