// A short, original two-hit "power-on" chime synthesized with the Web Audio
// API — no external audio file, nothing sampled or copied.
export function playBootChime() {
  try {
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;

    const tone = (
      freq: number,
      start: number,
      duration: number,
      peak: number,
      type: OscillatorType = "sine"
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + start);
      gain.gain.setValueAtTime(0, now + start);
      gain.gain.linearRampToValueAtTime(peak, now + start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + start + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + duration + 0.05);
    };

    // First impact
    tone(85, 0, 0.5, 0.5, "sine");
    tone(170, 0, 0.3, 0.15, "triangle");

    // Second, higher impact — gives the "two-hit" cadence
    tone(140, 0.32, 0.6, 0.55, "sine");
    tone(210, 0.32, 0.35, 0.18, "triangle");

    // A short burst of filtered noise layered under the first hit for texture
    const bufferSize = Math.floor(ctx.sampleRate * 0.15);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.08, now);
    noise.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);

    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 1200);
  } catch {
    // Web Audio unsupported or blocked — fail silently, the loader still works.
  }
}