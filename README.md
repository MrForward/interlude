<div align="center">

<img src="extension/icon.png" alt="" width="64">

# Interlude

[![Interlude CI](https://github.com/MrForward/interlude/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/MrForward/interlude/actions/workflows/ci.yml)

**Turn a new tab into a piano break.**

[Play in your browser](https://mrforward.github.io/interlude/) · [Download the extension](https://github.com/MrForward/interlude/releases/latest) · [Contribute](CONTRIBUTING.md)

![Interlude at night with letter cues falling toward a piano above a mountain lake](docs/images/01-Guided.png)

</div>

Click the glowing key. Play the next letter as it lands. If you pause, the melody waits. After the last note, see if you recognize the tune or the film that made it familiar.

Interlude is a free Chrome new-tab extension built with plain JavaScript, Canvas and Web Audio. It opens silently, works offline once installed, and asks for no API or host permissions.

## Your first five notes

Choose **Free play → Learn piano**, then type <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> <kbd>S</kbd> <kbd>A</kbd>. You just played C, D, E, D, C. Now try it without the glow.

| Learn a pattern | Pick a melody |
| --- | --- |
| ![C, D and E with note names and computer keys](docs/images/02-Learn-piano.png) | ![Five previewable melodies and the Surprise me button](docs/images/04-Library.png) |
| Practice three notes, major and minor patterns, and a scale. Try them again from memory. | Preview five picks, let Surprise me choose, or browse all 51 melodies. |

There are **56 rounds** across 51 melodies. Some pieces have more than one clue. The piano plays short reductions of historical compositions. Film, TV and artist names describe connections to those pieces. See the [music sources](extension/Sources.txt).

## Run it locally

**Just play.** Open [extension/index.html](extension/index.html) in a browser from your local checkout, or download the self-contained HTML file from [Releases](https://github.com/MrForward/interlude/releases). No package install is needed.

**Use it on new tabs.** Download and extract the release ZIP, open `chrome://extensions`, enable **Developer mode** and click **Load unpacked**. Select the extracted folder containing `manifest.json`, or select `extension/` in a checkout. Confirm the new-tab change if prompted. Disable or remove Interlude on the same page to undo it.

Chrome starts with the address bar focused. Click the piano once before using letter shortcuts. Use <kbd>←</kbd> and <kbd>→</kbd> to change octaves in Free play. Press <kbd>1</kbd> through <kbd>4</kbd> to answer a clue.

## Learn from the code

| Start here | Question to explore |
| --- | --- |
| [piano.js](extension/piano.js) | How does a browser synthesize a piano tone without an audio file? |
| [guide.js](extension/guide.js) | How can an animation keep rhythm and still wait for a beginner? |
| [studio.js](extension/studio.js) | How do pointer gestures, keyboard chords and practice interact? |
| [films.js](extension/films.js) | How can one passage support multiple clues without repeating a melody in a shuffle? |
| [lake.js](extension/lake.js) | How does the landscape change with local time and reduced motion? |
| [MIDI lab](experiments/midi/) | How do you turn local MIDI input into a playable exercise? |

The [architecture walkthrough](docs/architecture.md) follows one keystroke through the app.

## Make your first change

Clone the repo and run `npm test` with Node.js 22 or later. That checks the catalog and manifest without downloading dependencies. For browser tests on macOS or Linux, install the system `zip` utility and run:

```sh
npm ci
npx playwright install chromium
npm run check
```

The browser suite opens a temporary profile, switches it offline, and checks the extension and standalone page. Build products stay under `dist/`. See [CONTRIBUTING.md](CONTRIBUTING.md) for test cases, first contributions and the release process.

## Privacy and credits

The installed extension stores preferences and shuffle state locally. It has no account, analytics, ads or backend. The hosted demo loads static files from GitHub Pages. [Privacy policy](https://mrforward.github.io/interlude-privacy/) · [Security reporting](SECURITY.md)

Original project code is [MIT licensed](LICENSE). The fonts, icons, MIDI parser and music have separate [credits and terms](NOTICE.md).
