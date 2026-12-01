// Web Audio API Temple Bell Chime
export function playTempleChime(freq = 528, count = 1) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const playTone = (frequency, delay = 0, duration = 1.4) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(frequency, now + delay);

      gain.gain.setValueAtTime(0.001, now + delay);
      gain.gain.linearRampToValueAtTime(0.28, now + delay + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + duration);
    };

    if (count >= 108) {
      playTone(528, 0.0, 1.8);
      playTone(660, 0.15, 2.0);
      playTone(792, 0.3, 2.4);
    } else {
      playTone(freq, 0, 1.2);
    }
  } catch {
    // AudioContext blocked or not supported
  }
}
