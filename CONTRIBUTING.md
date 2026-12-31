# Contributing to Interlude

Start by playing one round. Pay attention to the moment you hesitate. A report about what you expected at that moment is a useful contribution.

## Get set up

Fork the repo, clone your fork, and create a branch. Open `extension/index.html` directly for quick UI changes. For the actual new-tab experience, load `extension/` unpacked from `chrome://extensions` in a spare profile. Reload the extension after changing the manifest.

Read [Follow one note](docs/architecture.md) for a tour of input, audio, timing and state.

## First contributions

- **Keyboard navigation** — Add a browser test in `tests/browser.cjs` that opens the melody picker, moves focus using Tab and closes it with Escape. Verify that focus returns to the opener. Fix the behavior if the test fails.
- **Small screens** — Try the longest clue at 320 CSS pixels and 200% zoom separately. Report clipping with a cropped screenshot or add a layout regression test.
- **Audio** — Write a short illustrated explanation of the harmonic envelope in `extension/piano.js`. Explain what a beginner can change locally and hear.
- **Accessibility** — Test a complete lesson with a screen reader. Include the OS, browser, reader and exact announcements that helped or confused you.

Check [open issues](https://github.com/MrForward/interlude/issues) before starting. For larger changes, share a sketch of the interaction and how you would test it. Keep discussion kind, specific and focused on the work.

## Check your change

Use Node 22+, npm and the system zip utility on macOS or Linux.

```sh
npm test
npm ci
npx playwright install chromium
npm run check
```

The first command checks catalog and release invariants with Node alone. The last checks formatting, repeats those tests, builds both versions and runs the Chromium suite. Use `npx prettier --write path/to/changed.js` for individual files. If a browser test fails, include the failing step and browser version.

[GitHub Actions](https://github.com/MrForward/interlude/actions/workflows/ci.yml) runs `npm run check` on Ubuntu with Node 22 for pull requests and pushes to main. First-time contributors may need a maintainer to approve a run. Open the Checks tab on your pull request to inspect failures. Pushing a fix starts a fresh run and cancels the previous one.

For interaction changes, try mouse, keyboard, touch and reduced motion. Verify the tab stays silent until input. Pause halfway through a tune, switch to Free play, then return. Include before and after screenshots for visual changes. Leave browser chrome, account details and unrelated tabs out of screenshots.

## Music and privacy

Provide a verifiable source edition, author, date, reuse terms and credit for any proposed score. Explain reductions and octave changes. Check [the notices](NOTICE.md) first. Keep recordings, commercial transcriptions, personal MIDI libraries and generated builds out of commits. Keep runtime assets local and preserve the permission-free manifest.

Submit focused pull requests with the reason for the change and tests run. Original code contributions use the project's MIT license. Identify third-party material separately.

## Release checklist

1. Match versions in the manifest, package and lockfile. Review sources, notices and privacy disclosures.
2. Run the complete suite from a clean checkout. Inspect the ZIP for a root manifest and absence of lab files.
3. Load the extracted ZIP in a fresh profile and open the standalone HTML offline.
4. Tag the tested commit. Attach the extension ZIP, standalone HTML and SHA-256 checksums to the release. Publish the extension directory to the gh-pages branch and check the live demo.
