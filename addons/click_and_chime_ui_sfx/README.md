# Click & Chime — 24 Free CC0 UI Sound Effects (`addons/click_and_chime_ui_sfx/`)

24 ready-to-drop CC0 UI sound effects (WAV + OGG, 44.1 kHz, 16-bit PCM mono) plus a pooled Godot 4 `AudioStreamPlayer` Autoload helper (`ui_sfx.gd`).

## Setup in Godot 4
1. Add `res://addons/click_and_chime_ui_sfx/ui_sfx.gd` as an **Autoload** (`UiSfx`) in **Project Settings -> Globals -> Autoload**.
2. Load any `.ogg` or `.wav` from `res://addons/click_and_chime_ui_sfx/samples/` and call `UiSfx.play_sfx(stream)` or `UiSfx.play_random(streams)`.

## Full 220-SFX Pack & Companion Godot Tools
- **Full 220 WAV + 220 OGG Pack (Free / Pay What You Want, CC0):** https://repopreflight.itch.io/click-and-chime-ui-sfx
- **Interactive Browser Soundboard:** https://dajabonite.github.io/click-and-chime-free/
- **Godot & Pixel Dev 4-Kit Winter Sale Bundle ($10.99, -70% — CrispUI + TalkBox + PixelMacros + AtlasLint):** https://itch.io/s/242263/godot-pixel-dev-winter-sale-2026-bundle

## License & Disclosure
CC0 1.0 Universal (Public Domain). Every sound was synthesized deterministically via Python DSP (`numpy`/`scipy`, zero generative AI audio models or scraped samples). Build scripts and docs were authored with AI coding assistance and verified with signal-quality tests.
