extends Node
## Lightweight Godot 4 UI Sound Effects Player with subtle pitch randomization.
## Drop the .ogg files into res://audio/ui/ and register this script as an Autoload.

@export_range(0.0, 0.5, 0.01) var pitch_jitter: float = 0.05
@export var bus_name: String = "Master"

var _players: Array[AudioStreamPlayer] = []
var _next_idx: int = 0
var _cache: Dictionary = {}

func _ready() -> void:
	var target_bus := bus_name if AudioServer.get_bus_index(bus_name) != -1 else "Master"
	for i in range(6):
		var p := AudioStreamPlayer.new()
		p.bus = target_bus
		add_child(p)
		_players.append(p)

func play_sfx(resource_path: String, volume_db: float = 0.0, vary_pitch: bool = true) -> void:
	if _players.is_empty() or resource_path.is_empty():
		return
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
	var jitter := clampf(pitch_jitter, 0.0, 0.5)
	p.pitch_scale = randf_range(1.0 - jitter, 1.0 + jitter) if vary_pitch else 1.0
	p.play()

func play_random(resource_paths: Array[String], volume_db: float = 0.0, vary_pitch: bool = true) -> void:
	if resource_paths.is_empty():
		return
	play_sfx(resource_paths[randi() % resource_paths.size()], volume_db, vary_pitch)
