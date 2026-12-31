# Follow one note

Open the local extension page and choose **Free play → Learn piano**. Tap the A key.

1. **Input.** The keydown listener in [studio.js](../extension/studio.js) ignores held repeats, browser shortcuts, modal interactions and composition events. A maps to the first position in the 13-key chromatic row. Pointer contacts use the same strike path but track their own holds, so releasing one finger leaves other notes down.
2. **Sound.** [piano.js](../extension/piano.js) creates the audio context on demand. The pitch selects a cached buffer of decaying harmonics, two slightly detuned strings and a short hammer transient. Each strike starts its own source. Mute changes the master gain.
3. **Feedback.** A key flashes. In guided practice the expected note advances the step. A different note still sounds. In recall, a miss restarts the current exercise. Leaving practice restores improvisation and the mystery round keeps its earlier position.
4. **Time.** In a mystery round, [guide.js](../extension/guide.js) adds the beat intervals into offsets. The animation advances to the next expected note, then stops. An early correct key advances the cursor. Reduced motion replaces travel with static cues.
5. **Scene.** [lake.js](../extension/lake.js) draws the scene endpoints. The round adjusts their opacity. Water motion pauses on hidden tabs.

## Where state lives

The scripts load in the order declared in [index.html](../extension/index.html) and share a browser global scope. Keep startup calls after their dependencies. Local storage holds settings and a versioned queue of round indices. Lesson steps, current key holds and guesses live in memory. Changing round indices requires invalidating saved queues.

## How to change the catalog

One score contains a title, credit, semitone offsets from C in the range 0–12, and a positive interval per note. A round points to that score and carries a prompt, its answer and three alternatives. Multiple rounds can point to one score. A collection must contain each score at most once.

Append records to preserve stable indices. Check the curated order, alternate clues, collection counts in the UI, the standalone test and the README. Keep the source register in sync. An original example for experimenting locally is the three-note exercise C, D, C with offsets `[0, 2, 0]` and intervals `[1, 1, 2]`.
