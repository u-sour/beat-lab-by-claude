'use strict';
// Synthesised drum sounds (Web Audio API) – no audio files needed.
BeatLab.Audio = (() => {
  let ctx, out, noise;

  const init = () => {
    if (ctx) return;
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    out = ctx.createDynamicsCompressor();
    out.connect(ctx.destination);
    noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  };

  const tone = (t, type, f0, f1, dur, vol) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(out);
    o.start(t); o.stop(t + dur);
  };

  const hiss = (t, filter, freq, dur, vol) => {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noise; f.type = filter; f.frequency.value = freq;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f).connect(g).connect(out);
    s.start(t); s.stop(t + dur);
  };

  const voices = {
    kick:    t => { tone(t, 'sine', 160, 42, 0.45, 1.3); hiss(t, 'lowpass', 400, 0.03, 0.4); },
    snare:   t => { hiss(t, 'highpass', 1800, 0.2, 0.8); tone(t, 'triangle', 220, 120, 0.12, 0.6); },
    hihat:   t => hiss(t, 'highpass', 7500, 0.05, 0.5),
    openhat: t => hiss(t, 'highpass', 7000, 0.4, 0.45),
    tom1:    t => tone(t, 'sine', 260, 130, 0.3, 0.9),
    tom2:    t => tone(t, 'sine', 190, 95, 0.35, 0.9),
    tom3:    t => tone(t, 'sine', 130, 65, 0.45, 1),
    crash:   t => { hiss(t, 'highpass', 5000, 1.4, 0.6); hiss(t, 'bandpass', 8500, 1.2, 0.4); },
    ride:    t => { hiss(t, 'highpass', 8000, 0.7, 0.35); tone(t, 'square', 3200, 3100, 0.5, 0.05); }
  };

  return {
    play(id) {
      init();
      if (ctx.state === 'suspended') ctx.resume();
      voices[id](ctx.currentTime);
    }
  };
})();
