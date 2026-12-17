const SOUNDS = [
  {
    "name": "wood_tap_soft_02",
    "category": "Wood Clicks",
    "cat_dir": "01_wood_clicks",
    "desc": "Soft warm wood button tap (310Hz)",
    "duration_ms": 85,
    "peak_dbfs": -1.0,
    "ogg": "samples/wood_tap_soft_02.ogg",
    "wav": "samples/wood_tap_soft_02.wav"
  },
  {
    "name": "wood_click_crisp_04",
    "category": "Wood Clicks",
    "cat_dir": "01_wood_clicks",
    "desc": "Crisp tactile menu click (420Hz)",
    "duration_ms": 85,
    "peak_dbfs": -1.0,
    "ogg": "samples/wood_click_crisp_04.ogg",
    "wav": "samples/wood_click_crisp_04.wav"
  },
  {
    "name": "wood_tap_soft_05",
    "category": "Wood Clicks",
    "cat_dir": "01_wood_clicks",
    "desc": "Soft warm wood button tap (490Hz)",
    "duration_ms": 85,
    "peak_dbfs": -1.0,
    "ogg": "samples/wood_tap_soft_05.ogg",
    "wav": "samples/wood_tap_soft_05.wav"
  },
  {
    "name": "kalimba_note_03",
    "category": "Cozy Chimes",
    "cat_dir": "02_cozy_chimes",
    "desc": "Cozy kalimba UI chime",
    "duration_ms": 1018,
    "peak_dbfs": -1.5,
    "ogg": "samples/kalimba_note_03.ogg",
    "wav": "samples/kalimba_note_03.wav"
  },
  {
    "name": "celesta_confirm_03",
    "category": "Cozy Chimes",
    "cat_dir": "02_cozy_chimes",
    "desc": "Cozy celesta UI chime",
    "duration_ms": 1092,
    "peak_dbfs": -1.5,
    "ogg": "samples/celesta_confirm_03.ogg",
    "wav": "samples/celesta_confirm_03.wav"
  },
  {
    "name": "bell_quest_04",
    "category": "Cozy Chimes",
    "cat_dir": "02_cozy_chimes",
    "desc": "Cozy bell UI chime",
    "duration_ms": 1103,
    "peak_dbfs": -1.5,
    "ogg": "samples/bell_quest_04.ogg",
    "wav": "samples/bell_quest_04.wav"
  },
  {
    "name": "bubble_pop_up_02",
    "category": "Bubble Pops",
    "cat_dir": "03_bubble_pops",
    "desc": "Smooth cozy bubble pop up",
    "duration_ms": 209,
    "peak_dbfs": -1.4,
    "ogg": "samples/bubble_pop_up_02.ogg",
    "wav": "samples/bubble_pop_up_02.wav"
  },
  {
    "name": "bubble_pop_drop_17",
    "category": "Bubble Pops",
    "cat_dir": "03_bubble_pops",
    "desc": "Smooth cozy bubble pop drop",
    "duration_ms": 190,
    "peak_dbfs": -1.4,
    "ogg": "samples/bubble_pop_drop_17.ogg",
    "wav": "samples/bubble_pop_drop_17.wav"
  },
  {
    "name": "bubble_pop_double_21",
    "category": "Bubble Pops",
    "cat_dir": "03_bubble_pops",
    "desc": "Smooth cozy bubble pop double",
    "duration_ms": 224,
    "peak_dbfs": -1.4,
    "ogg": "samples/bubble_pop_double_21.ogg",
    "wav": "samples/bubble_pop_double_21.wav"
  },
  {
    "name": "ui_switch_on_02",
    "category": "Switches & Toggles",
    "cat_dir": "04_switches_toggles",
    "desc": "Tactile UI toggle (on)",
    "duration_ms": 147,
    "peak_dbfs": -1.0,
    "ogg": "samples/ui_switch_on_02.ogg",
    "wav": "samples/ui_switch_on_02.wav"
  },
  {
    "name": "ui_switch_off_11",
    "category": "Switches & Toggles",
    "cat_dir": "04_switches_toggles",
    "desc": "Tactile UI toggle (off)",
    "duration_ms": 153,
    "peak_dbfs": -1.0,
    "ogg": "samples/ui_switch_off_11.ogg",
    "wav": "samples/ui_switch_off_11.wav"
  },
  {
    "name": "ui_switch_slide_20",
    "category": "Switches & Toggles",
    "cat_dir": "04_switches_toggles",
    "desc": "Tactile UI toggle (slide)",
    "duration_ms": 170,
    "peak_dbfs": -1.0,
    "ogg": "samples/ui_switch_slide_20.ogg",
    "wav": "samples/ui_switch_slide_20.wav"
  },
  {
    "name": "reward_chime_01",
    "category": "Fanfares & Rewards",
    "cat_dir": "05_fanfares_levelups",
    "desc": "Warm harmonic reward / level-up arpeggio",
    "duration_ms": 1464,
    "peak_dbfs": -1.6,
    "ogg": "samples/reward_chime_01.ogg",
    "wav": "samples/reward_chime_01.wav"
  },
  {
    "name": "reward_chime_06",
    "category": "Fanfares & Rewards",
    "cat_dir": "05_fanfares_levelups",
    "desc": "Warm harmonic reward / level-up arpeggio",
    "duration_ms": 1615,
    "peak_dbfs": -1.6,
    "ogg": "samples/reward_chime_06.ogg",
    "wav": "samples/reward_chime_06.wav"
  },
  {
    "name": "reward_chime_14",
    "category": "Fanfares & Rewards",
    "cat_dir": "05_fanfares_levelups",
    "desc": "Warm harmonic reward / level-up arpeggio",
    "duration_ms": 1589,
    "peak_dbfs": -1.6,
    "ogg": "samples/reward_chime_14.ogg",
    "wav": "samples/reward_chime_14.wav"
  },
  {
    "name": "ui_cancel_thud_03",
    "category": "Soft Errors & Cancels",
    "cat_dir": "06_soft_errors_alerts",
    "desc": "Gentle non-harsh UI cancel/error (thud)",
    "duration_ms": 360,
    "peak_dbfs": -1.7,
    "ogg": "samples/ui_cancel_thud_03.ogg",
    "wav": "samples/ui_cancel_thud_03.wav"
  },
  {
    "name": "ui_cancel_descend_12",
    "category": "Soft Errors & Cancels",
    "cat_dir": "06_soft_errors_alerts",
    "desc": "Gentle non-harsh UI cancel/error (descend)",
    "duration_ms": 451,
    "peak_dbfs": -1.7,
    "ogg": "samples/ui_cancel_descend_12.ogg",
    "wav": "samples/ui_cancel_descend_12.wav"
  },
  {
    "name": "ui_cancel_descend_18",
    "category": "Soft Errors & Cancels",
    "cat_dir": "06_soft_errors_alerts",
    "desc": "Gentle non-harsh UI cancel/error (descend)",
    "duration_ms": 452,
    "peak_dbfs": -1.7,
    "ogg": "samples/ui_cancel_descend_18.ogg",
    "wav": "samples/ui_cancel_descend_18.wav"
  },
  {
    "name": "retro_coin_01",
    "category": "Retro 8-Bit UI",
    "cat_dir": "07_retro_chiptune_ui",
    "desc": "Crisp retro 8-bit coin sound",
    "duration_ms": 149,
    "peak_dbfs": -2.6,
    "ogg": "samples/retro_coin_01.ogg",
    "wav": "samples/retro_coin_01.wav"
  },
  {
    "name": "retro_powerup_04",
    "category": "Retro 8-Bit UI",
    "cat_dir": "07_retro_chiptune_ui",
    "desc": "Crisp retro 8-bit powerup sound",
    "duration_ms": 264,
    "peak_dbfs": -2.6,
    "ogg": "samples/retro_powerup_04.ogg",
    "wav": "samples/retro_powerup_04.wav"
  },
  {
    "name": "retro_confirm_15",
    "category": "Retro 8-Bit UI",
    "cat_dir": "07_retro_chiptune_ui",
    "desc": "Crisp retro 8-bit confirm sound",
    "duration_ms": 183,
    "peak_dbfs": -2.6,
    "ogg": "samples/retro_confirm_15.ogg",
    "wav": "samples/retro_confirm_15.wav"
  },
  {
    "name": "ui_page_open_02",
    "category": "Transitions & Paper",
    "cat_dir": "08_transitions_paper",
    "desc": "Soft filtered page open transition",
    "duration_ms": 324,
    "peak_dbfs": -1.5,
    "ogg": "samples/ui_page_open_02.ogg",
    "wav": "samples/ui_page_open_02.wav"
  },
  {
    "name": "ui_page_open_08",
    "category": "Transitions & Paper",
    "cat_dir": "08_transitions_paper",
    "desc": "Soft filtered page open transition",
    "duration_ms": 346,
    "peak_dbfs": -1.5,
    "ogg": "samples/ui_page_open_08.ogg",
    "wav": "samples/ui_page_open_08.wav"
  },
  {
    "name": "ui_page_close_16",
    "category": "Transitions & Paper",
    "cat_dir": "08_transitions_paper",
    "desc": "Soft filtered page close transition",
    "duration_ms": 289,
    "peak_dbfs": -1.5,
    "ogg": "samples/ui_page_close_16.ogg",
    "wav": "samples/ui_page_close_16.wav"
  }
];
const HELPERS = {
  "godot": {
    "title": "Godot 4 (integrations/godot/ui_sfx.gd)",
    "hint": "Register ui_sfx.gd as an Autoload (e.g. UiSfx), drop .ogg files into res://audio/ui/, and call UiSfx.play_sfx(\"res://audio/ui/01_wood_clicks/wood_tap_soft_02.ogg\").",
    "code": "extends Node\n## Lightweight Godot 4 UI Sound Effects Player with subtle pitch randomization.\n## Drop the .ogg files into res://audio/ui/ and register this script as an Autoload.\n\n@export_range(0.0, 0.5, 0.01) var pitch_jitter: float = 0.05\n@export var bus_name: String = \"Master\"\n\nvar _players: Array[AudioStreamPlayer] = []\nvar _next_idx: int = 0\nvar _cache: Dictionary = {}\n\nfunc _ready() -> void:\n\tvar target_bus := bus_name if AudioServer.get_bus_index(bus_name) != -1 else \"Master\"\n\tfor i in range(6):\n\t\tvar p := AudioStreamPlayer.new()\n\t\tp.bus = target_bus\n\t\tadd_child(p)\n\t\t_players.append(p)\n\nfunc play_sfx(resource_path: String, volume_db: float = 0.0, vary_pitch: bool = true) -> void:\n\tif _players.is_empty() or resource_path.is_empty():\n\t\treturn\n\tvar stream: AudioStream = _cache.get(resource_path)\n\tif stream == null:\n\t\tstream = load(resource_path)\n\t\tif stream == null:\n\t\t\tpush_warning(\"UiSfx: missing audio resource: \" + resource_path)\n\t\t\treturn\n\t\t_cache[resource_path] = stream\n\tvar p := _players[_next_idx]\n\t_next_idx = (_next_idx + 1) % _players.size()\n\tp.stream = stream\n\tp.volume_db = volume_db\n\tvar jitter := clampf(pitch_jitter, 0.0, 0.5)\n\tp.pitch_scale = randf_range(1.0 - jitter, 1.0 + jitter) if vary_pitch else 1.0\n\tp.play()\n\nfunc play_random(resource_paths: Array[String], volume_db: float = 0.0, vary_pitch: bool = true) -> void:\n\tif resource_paths.is_empty():\n\t\treturn\n\tplay_sfx(resource_paths[randi() % resource_paths.size()], volume_db, vary_pitch)"
  },
  "unity": {
    "title": "Unity (integrations/unity/UiSfxPlayer.cs)",
    "hint": "Attach UiSfxPlayer.cs to a UI Manager GameObject (AudioSource added automatically) and call PlayClip(clip) or PlayRandom(clips).",
    "code": "using UnityEngine;\n\n[RequireComponent(typeof(AudioSource))]\npublic class UiSfxPlayer : MonoBehaviour\n{\n    [Range(0f, 0.5f)]\n    [SerializeField] private float pitchJitter = 0.05f;\n\n    private AudioSource _source;\n\n    private void Awake()\n    {\n        _source = GetComponent<AudioSource>();\n        _source.playOnAwake = false;\n    }\n\n    public void PlayClip(AudioClip clip, float volume = 1f, bool varyPitch = true)\n    {\n        if (clip == null) return;\n        if (_source == null) _source = GetComponent<AudioSource>();\n        float jitter = Mathf.Clamp(pitchJitter, 0f, 0.5f);\n        _source.pitch = varyPitch ? Random.Range(1f - jitter, 1f + jitter) : 1f;\n        _source.PlayOneShot(clip, Mathf.Clamp01(volume));\n    }\n\n    public void PlayRandom(AudioClip[] clips, float volume = 1f, bool varyPitch = true)\n    {\n        if (clips == null || clips.Length == 0) return;\n        PlayClip(clips[Random.Range(0, clips.Length)], volume, varyPitch);\n    }\n}"
  }
};

const CAT_CLASSES = {
  "01_wood_clicks": "cat-terracotta",
  "02_cozy_chimes": "cat-sage",
  "03_bubble_pops": "cat-ochre",
  "04_switches_toggles": "cat-slate",
  "05_fanfares_levelups": "cat-terracotta",
  "06_soft_errors_alerts": "cat-sage",
  "07_retro_chiptune_ui": "cat-ochre",
  "08_transitions_paper": "cat-slate",
};

let audioCtx = null;
const bufferCache = new Map();
let activeCat = "All";
let searchQuery = "";
let activeHelper = "godot";
let currentSound = SOUNDS[0] || null;
let activeSource = null;
let activePadTimer = null;
let animFrameId = null;

function getCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

async function loadBuf(s) {
  if (bufferCache.has(s.name)) return bufferCache.get(s.name);
  const ctx = getCtx();
  for (const url of [s.ogg, s.wav]) {
    try {
      const res = await fetch(url);
      if (!res.ok) continue;
      const arr = await res.arrayBuffer();
      const buf = await ctx.decodeAudioData(arr);
      bufferCache.set(s.name, buf);
      return buf;
    } catch (err) {
      // Fallback to next format
    }
  }
  return null;
}

function drawReadyGrid(canvas) {
  const g = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  g.clearRect(0, 0, w, h);

  g.strokeStyle = "rgba(245, 239, 228, 0.10)";
  g.lineWidth = 1;
  for (let x = 32; x < w; x += 32) {
    g.beginPath();
    g.moveTo(x, 0);
    g.lineTo(x, h);
    g.stroke();
  }

  g.strokeStyle = "rgba(142, 208, 194, 0.35)";
  g.lineWidth = 1.4;
  g.beginPath();
  g.moveTo(0, h / 2);
  g.lineTo(w, h / 2);
  g.stroke();
}

function drawWave(buf, progress = -1) {
  const canvas = document.getElementById("scope");
  drawReadyGrid(canvas);
  if (!buf) return;

  const g = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  const ch = buf.getChannelData(0);
  const mid = h / 2;

  g.strokeStyle = "#8ed0c2";
  g.lineWidth = 1.7;
  g.beginPath();
  for (let x = 0; x < w; x++) {
    const i0 = Math.floor((x / w) * ch.length);
    const i1 = Math.max(i0 + 1, Math.floor(((x + 1) / w) * ch.length));
    let peak = 0;
    for (let i = i0; i < i1; i++) {
      const val = ch[i];
      if (Math.abs(val) > Math.abs(peak)) peak = val;
    }
    const y = mid - peak * (mid - 4);
    if (x === 0) g.moveTo(x, y);
    else g.lineTo(x, y);
  }
  g.stroke();

  if (progress >= 0 && progress <= 1) {
    const px = Math.round(progress * w);
    g.strokeStyle = "#ebb256";
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(px, 2);
    g.lineTo(px, h - 2);
    g.stroke();
  }
}

function clearPlayingHighlights() {
  document.querySelectorAll(".pad.playing").forEach((el) => {
    el.classList.remove("playing");
    const st = el.querySelector(".pad-state");
    if (st) st.textContent = "Play";
  });
  document.getElementById("transportBay").classList.remove("is-playing");
}

function stopPlayback() {
  if (animFrameId !== null) {
    cancelAnimationFrame(animFrameId);
    animFrameId = null;
  }
  if (activePadTimer !== null) {
    clearTimeout(activePadTimer);
    activePadTimer = null;
  }
  if (activeSource) {
    try {
      activeSource.stop();
    } catch (err) {
      // Source already ended
    }
    activeSource = null;
  }
  clearPlayingHighlights();
  if (currentSound && bufferCache.has(currentSound.name)) {
    drawWave(bufferCache.get(currentSound.name), -1);
  }
}

function selectSoundMetadata(s) {
  currentSound = s;
  document.getElementById("activeName").textContent = s.name;
  document.getElementById("activeCat").textContent = s.category;
  const peakStr = Number(s.peak_dbfs).toFixed(1);
  document.getElementById("activeMeta").textContent = `${s.duration_ms} ms · ${peakStr} dBFS · 44.1 kHz`;
  const wavLink = document.getElementById("dlWav");
  const oggLink = document.getElementById("dlOgg");
  wavLink.href = s.wav;
  wavLink.setAttribute("download", s.name + ".wav");
  oggLink.href = s.ogg;
  oggLink.setAttribute("download", s.name + ".ogg");
}

async function playSound(s, el) {
  if (!s) return;
  stopPlayback();
  selectSoundMetadata(s);

  const ctx = getCtx();
  const buf = await loadBuf(s);
  if (!buf) {
    document.getElementById("activeMeta").textContent = `Could not decode ${s.name} in this browser`;
    return;
  }

  const src = ctx.createBufferSource();
  src.buffer = buf;
  const rate = document.getElementById("pitchVar").checked ? 0.94 + Math.random() * 0.12 : 1.0;
  src.playbackRate.value = rate;

  const gain = ctx.createGain();
  gain.gain.value = parseFloat(document.getElementById("vol").value);
  src.connect(gain).connect(ctx.destination);

  activeSource = src;
  const bay = document.getElementById("transportBay");
  bay.classList.add("is-playing");

  if (el) {
    el.classList.add("playing");
    const st = el.querySelector(".pad-state");
    if (st) st.textContent = "Playing";
  }

  const startMs = performance.now();
  const durMs = Math.max(80, (buf.duration * 1000) / rate);

  function tick() {
    if (activeSource !== src) return;
    const elapsed = performance.now() - startMs;
    const progress = Math.min(1, elapsed / durMs);
    drawWave(buf, progress);
    if (progress < 1) {
      animFrameId = requestAnimationFrame(tick);
    } else {
      animFrameId = null;
      drawWave(buf, -1);
    }
  }
  animFrameId = requestAnimationFrame(tick);

  src.onended = () => {
    if (activeSource === src) {
      activeSource = null;
      clearPlayingHighlights();
      drawWave(buf, -1);
    }
  };

  src.start();
  activePadTimer = setTimeout(() => {
    if (activeSource === src) {
      clearPlayingHighlights();
    }
  }, Math.min(1800, Math.max(160, Math.round(durMs))));
}

function getCounts() {
  const counts = new Map();
  counts.set("All", SOUNDS.length);
  for (const s of SOUNDS) {
    counts.set(s.category, (counts.get(s.category) || 0) + 1);
  }
  return counts;
}

function render() {
  const counts = getCounts();
  const cats = ["All", ...Array.from(new Set(SOUNDS.map((s) => s.category)))];
  const tabs = document.getElementById("tabs");
  tabs.innerHTML = "";

  cats.forEach((c) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "tab" + (c === activeCat ? " active" : "");
    b.textContent = `${c} (${counts.get(c) || 0})`;
    b.setAttribute("aria-pressed", c === activeCat ? "true" : "false");
    b.addEventListener("click", () => {
      activeCat = c;
      render();
    });
    tabs.appendChild(b);
  });

  const q = searchQuery.trim().toLowerCase();
  const clearBtn = document.getElementById("clearSearchBtn");
  clearBtn.hidden = q.length === 0;

  const list = SOUNDS.filter((s) => {
    const catOk = activeCat === "All" || s.category === activeCat;
    if (!catOk) return false;
    if (!q) return true;
    return (
      s.name.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q) ||
      s.desc.toLowerCase().includes(q)
    );
  });

  document.getElementById("matchCount").textContent = `${list.length} / ${SOUNDS.length} samples`;

  const grid = document.getElementById("grid");
  grid.innerHTML = "";

  if (list.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    const msg = document.createElement("span");
    msg.textContent = `No preview sounds match "${searchQuery.trim()}" in ${activeCat}.`;
    const reset = document.createElement("button");
    reset.type = "button";
    reset.className = "btn btn-primary";
    reset.textContent = "Reset filters";
    reset.addEventListener("click", () => {
      activeCat = "All";
      searchQuery = "";
      document.getElementById("searchInput").value = "";
      render();
    });
    empty.appendChild(msg);
    empty.appendChild(reset);
    grid.appendChild(empty);
    return;
  }

  list.forEach((s, idx) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "pad";

    const top = document.createElement("div");
    top.className = "pad-top";

    const catEl = document.createElement("span");
    catEl.className = "cat-label " + (CAT_CLASSES[s.cat_dir] || "cat-terracotta");
    const dot = document.createElement("span");
    dot.className = "cat-dot";
    dot.setAttribute("aria-hidden", "true");
    const catText = document.createElement("span");
    catText.textContent = s.category;
    catEl.appendChild(dot);
    catEl.appendChild(catText);
    top.appendChild(catEl);

    if (idx < 9) {
      const keyEl = document.createElement("span");
      keyEl.className = "hotkey";
      keyEl.textContent = String(idx + 1);
      keyEl.setAttribute("aria-label", `Hotkey ${idx + 1}`);
      top.appendChild(keyEl);
    }

    const nameEl = document.createElement("div");
    nameEl.className = "name";
    nameEl.textContent = s.name;

    const descEl = document.createElement("div");
    descEl.className = "desc";
    descEl.textContent = s.desc;

    const foot = document.createElement("div");
    foot.className = "pad-foot";
    const durEl = document.createElement("span");
    durEl.textContent = `${s.duration_ms} ms`;
    const stateEl = document.createElement("span");
    stateEl.className = "pad-state";
    stateEl.textContent = "Play";
    foot.appendChild(durEl);
    foot.appendChild(stateEl);

    b.appendChild(top);
    b.appendChild(nameEl);
    b.appendChild(descEl);
    b.appendChild(foot);
    b.addEventListener("click", () => playSound(s, b));
    grid.appendChild(b);
  });
}

function renderHelper(kind) {
  activeHelper = kind;
  const info = HELPERS[kind];
  document.getElementById("helperHint").textContent = info.hint;
  document.getElementById("helperCode").textContent = info.code;
  document.getElementById("copyStatus").textContent = "";
  document.getElementById("tabGodot").classList.toggle("active", kind === "godot");
  document.getElementById("tabUnity").classList.toggle("active", kind === "unity");
}

const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  render();
});

document.getElementById("clearSearchBtn").addEventListener("click", () => {
  searchQuery = "";
  searchInput.value = "";
  searchInput.focus();
  render();
});

document.getElementById("playActiveBtn").addEventListener("click", () => {
  if (currentSound) playSound(currentSound, null);
});
document.getElementById("stopBtn").addEventListener("click", stopPlayback);

const helperDialog = document.getElementById("helperDialog");
document.getElementById("openHelpersBtn").addEventListener("click", () => {
  renderHelper(activeHelper);
  if (typeof helperDialog.showModal === "function") {
    helperDialog.showModal();
  } else {
    helperDialog.setAttribute("open", "");
  }
});
document.getElementById("closeHelpersBtn").addEventListener("click", () => helperDialog.close());
helperDialog.addEventListener("click", (e) => {
  if (e.target === helperDialog) helperDialog.close();
});
document.getElementById("tabGodot").addEventListener("click", () => renderHelper("godot"));
document.getElementById("tabUnity").addEventListener("click", () => renderHelper("unity"));
document.getElementById("copyCodeBtn").addEventListener("click", async () => {
  const code = HELPERS[activeHelper].code;
  const statusEl = document.getElementById("copyStatus");
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(code);
      statusEl.textContent = "Copied to clipboard.";
    } else {
      statusEl.textContent = "Copy manually from the box above.";
    }
  } catch (err) {
    statusEl.textContent = "Clipboard unavailable here — select and copy above.";
  }
});

document.addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : "";
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
    if (e.key === "Escape" && e.target.id === "searchInput") {
      searchQuery = "";
      e.target.value = "";
      render();
    }
    return;
  }
  if (e.key === "Escape") {
    if (helperDialog.open) {
      helperDialog.close();
      return;
    }
    stopPlayback();
    return;
  }
  if (/^[1-9]$/.test(e.key)) {
    const idx = parseInt(e.key, 10);
    const pads = document.querySelectorAll(".pad");
    if (pads[idx - 1]) pads[idx - 1].click();
  }
});

drawReadyGrid(document.getElementById("scope"));
if (SOUNDS.length > 0) {
  selectSoundMetadata(SOUNDS[0]);
}
render();
