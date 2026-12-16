using UnityEngine;

[RequireComponent(typeof(AudioSource))]
public class UiSfxPlayer : MonoBehaviour
{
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
        _source.pitch = varyPitch ? Random.Range(1f - pitchJitter, 1f + pitchJitter) : 1f;
        _source.PlayOneShot(clip, volume);
    }
}
