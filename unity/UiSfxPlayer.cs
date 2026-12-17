using UnityEngine;

[RequireComponent(typeof(AudioSource))]
public class UiSfxPlayer : MonoBehaviour
{
    [Range(0f, 0.5f)]
    [SerializeField] private float pitchJitter = 0.05f;

    private AudioSource _source;

    private void Awake()
    {
        _source = GetComponent<AudioSource>();
        _source.playOnAwake = false;
    }

    public void PlayClip(AudioClip clip, float volume = 1f, bool varyPitch = true)
    {
        if (clip == null) return;
        if (_source == null) _source = GetComponent<AudioSource>();
        float jitter = Mathf.Clamp(pitchJitter, 0f, 0.5f);
        _source.pitch = varyPitch ? Random.Range(1f - jitter, 1f + jitter) : 1f;
        _source.PlayOneShot(clip, Mathf.Clamp01(volume));
    }

    public void PlayRandom(AudioClip[] clips, float volume = 1f, bool varyPitch = true)
    {
        if (clips == null || clips.Length == 0) return;
        PlayClip(clips[Random.Range(0, clips.Length)], volume, varyPitch);
    }
}
