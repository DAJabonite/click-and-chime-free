# Click & Chime — 24 Free CC0 Cozy & Retro UI Sound Effects (`v1.1.1`)

24 ready-to-drop CC0 UI sound effects (`WAV` + `OGG`, `44.1 kHz`, `16-bit PCM` mono, category-balanced `-2.8` to `-0.9 dBFS`, zero clipping) plus an acoustic studio browser soundboard and Godot 4 / Unity helper scripts by **Angelo Jabonite**.

- **Audition live in your browser:** https://dajabonite.github.io/click-and-chime-free/
- **Full 220 WAV + 220 OGG pack (Free / Pay What You Want — `$0` min, `$3.00 USD` suggested):** https://repopreflight.itch.io/click-and-chime-ui-sfx
- **Need matching pixel UI, dialogue & sprite tools? 4-Kit Godot & Pixel Dev Winter Sale Bundle ($10.99, -70%):** https://itch.io/s/242263/godot-pixel-dev-winter-sale-2026-bundle

## Godot 4 Installation (`addons/click_and_chime_ui_sfx/`)
1. Copy `addons/click_and_chime_ui_sfx/` into your project's `res://addons/click_and_chime_ui_sfx/` folder (or install via the Godot Asset Store).
2. Register `res://addons/click_and_chime_ui_sfx/ui_sfx.gd` as an **Autoload** (`UiSfx`) and call `UiSfx.play_sfx(stream)` or `UiSfx.play_random(streams)`.

## Included Free CC0 Samples (`samples/` & `addons/click_and_chime_ui_sfx/samples/`)
3 curated sounds from each of the 8 categories (24 WAV + 24 OGG): wood clicks, cozy chimes, bubble pops, switches/toggles, fanfares/level-ups, soft errors/alerts, retro chiptune UI, and paper/swoosh transitions.

## Unity Helper
- **Unity:** [`unity/UiSfxPlayer.cs`](./unity/UiSfxPlayer.cs) — `AudioSource.PlayOneShot` component (`PlayClip` / `PlayRandom`) with configurable pitch jitter.

## License & AI Assistance Disclosure
- **License:** CC0 1.0 Universal (Public Domain) — unlimited commercial and non-commercial use, no attribution required.
- **How it was made:** Every sound was synthesized deterministically via custom Python DSP scripts (`numpy`/`scipy` modal synthesis, Moorer-Schroeder diffusion reverb, PolyBLEP oscillators, time-varying TPT SVF filters, and linear loudness balancing — zero generative AI audio models or scraped samples). The synthesis scripts, soundboard UI, and documentation were authored with AI coding assistance and verified with automated signal-quality tests and direct listening checks.
