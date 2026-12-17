# Click & Chime — 24 Free CC0 Cozy & Retro UI Sound Effects (`v1.1.0`)

24 ready-to-drop CC0 UI sound effects (`WAV` + `OGG`, `44.1 kHz`, `16-bit PCM` mono, category-balanced `-2.8` to `-0.9 dBFS`, zero clipping) plus an acoustic studio browser soundboard and Godot 4 / Unity helper scripts by **Angelo Jabonite**.

- **Audition live in your browser:** https://dajabonite.github.io/click-and-chime-free/
- **Full 220 WAV + 220 OGG pack (Free / Pay What You Want — `$0` min, `$3.00 USD` suggested):** https://repopreflight.itch.io/click-and-chime-ui-sfx

## What's New in `v1.1.0`
- **Upgraded Deterministic DSP:** Physical-modeled wood clicks with mallet transients, clean additive chimes/bells with Moorer-Schroeder diffusion reverb (zero metallic comb flutter), 2-stage mechanical microswitch toggles, band-limited PolyBLEP & Fourier retro chiptune voices with per-note fade envelopes, muted felt-marimba alerts, and swept SVF paper/UI transitions.
- **Acoustic Studio Soundboard (`index.html`):** Persistent audition & waveform oscilloscope transport bar, live search, category filters, `1–9` keyboard hotkeys, `±6%` pitch jitter preview, and one-click WAV/OGG downloads.

## Included Free CC0 Samples (`samples/`)
3 curated sounds from each of the 8 categories (24 WAV + 24 OGG):
- `01_wood_clicks` — physical-modeled wood clicks & tactile menu taps
- `02_cozy_chimes` — clean additive kalimba, celesta & quest bell chimes
- `03_bubble_pops` — resonant pitch-swept droplet pops & chat blips
- `04_switches_toggles` — 2-stage mechanical microswitch detents & slider ticks
- `05_fanfares_levelups` — warm harmonic reward chimes & level-up arpeggios
- `06_soft_errors_alerts` — muted felt-marimba intervals & damped `<1400 Hz` thuds
- `07_retro_chiptune_ui` — band-limited PolyBLEP 8-bit coins, cursors & power-ups
- `08_transitions_paper` — swept SVF swooshes & delicate paper page turns

## Drop-In Engine Helpers
- **Godot 4:** [`godot/ui_sfx.gd`](./godot/ui_sfx.gd) — Pooled `AudioStreamPlayer` Autoload (`play_sfx` / `play_random`) with subtle `0.95–1.05` pitch jitter
- **Unity:** [`unity/UiSfxPlayer.cs`](./unity/UiSfxPlayer.cs) — `AudioSource.PlayOneShot` component (`PlayClip` / `PlayRandom`) with configurable pitch jitter

## License & Transparency
- **License:** CC0 1.0 Universal — unlimited commercial and non-commercial game use, no attribution required.
- **How it was made:** Every sound was synthesized deterministically via custom Python DSP scripts (`numpy`/`scipy` modal synthesis, Moorer-Schroeder diffusion reverb, PolyBLEP oscillators, time-varying TPT SVF filters, and linear loudness balancing — zero generative AI audio models or scraped samples). The synthesis scripts, soundboard UI, and documentation were authored with AI coding assistance and verified with automated signal-quality tests and direct listening checks.
