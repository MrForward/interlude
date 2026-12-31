# MIDI lab

An isolated playground for local MIDI clips. Run `npm run build` from the repository root, then open `dist/MIDI-Lab.html` or load `dist/midi/` as an unpacked extension. This build uses its own library and 50 blank slots. The main extension never reads MIDI files.

Choose Add MIDI next to a slot or batch-select numbered files such as `01.mid` and `02.mid`. Use files you have permission to use. The importer accepts files up to 1 MiB and extracts up to 32 notes from the first suitable non-percussion track. It keeps the highest note at a simultaneous onset. Visual cues map pitches to a single octave while playback keeps the original pitch.

Excerpts stay in local browser storage where available. Reset local data clears them. Never commit someone’s MIDI, recordings or personal library. The automated test creates its own three-note exercise in memory.
