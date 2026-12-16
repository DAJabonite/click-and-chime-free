extends Node
## Lightweight Godot 4 UI Sound Effects Player with subtle pitch randomization.
## Drop the CC0 .ogg files from samples/ into res://audio/ui/ and register as an Autoload.

@export var pitch_jitter: float = 0.05
@export var bus_name: String = "Master"

var _players: Array[AudioStreamPlayer] = []
var _next_idx: int = 0
var _cache: Dictionary = {}

func _ready() -> void:
	for i in range(6):
		var p := AudioStreamPlayer.new()
		p.bus = bus_name
		add_child(p)
		_players.append(p)

func play_sfx(resource_path: String, volume_db: float = 0.0, vary_pitch: bool = true) -> void:
	var stream: AudioStream = _cache.get(resource_path)
	if stream == null:
		stream = load(resource_path)
		if stream == null:
			push_warning("UiSfx: missing audio resource: " + resource_path)
			return
		_cache[resource_path] = stream
	var p := _players[_next_idx]
	_next_idx = (_next_idx + 1) % _players.size()
	p.stream = stream
	p.volume_db = volume_db
	p.pitch_scale = randf_range(1.0 - pitch_jitter, 1.0 + pitch_jitter) if vary_pitch else 1.0
	p.play()
