/**
 * Optional ambient sound, off by default. Synthesised with Web Audio
 * (no download). Later replaced by a short loop file (≤ 300 KB).
 */
let ctx = null;
let master = null;

function build() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) throw new Error('Web Audio unavailable');
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0;
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 900;
  lp.connect(master);
  master.connect(ctx.destination);
  [110, 164.81, 220, 277.18].forEach((f, i) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = i % 2 ? 'triangle' : 'sine';
    o.frequency.value = f;
    g.gain.value = 0.18 / (i + 1);
    const lfo = ctx.createOscillator();
    const lg = ctx.createGain();
    lfo.frequency.value = 0.07 + i * 0.03;
    lg.gain.value = 0.08 / (i + 1);
    lfo.connect(lg);
    lg.connect(g.gain);
    o.connect(g);
    g.connect(lp);
    o.start();
    lfo.start();
  });
}

export async function setAmbient(on) {
  if (!ctx) build();
  if (on) await ctx.resume();
  master.gain.setTargetAtTime(on ? 0.05 : 0, ctx.currentTime, 0.6);
}

export function isAmbientSupported() {
  return typeof window !== 'undefined' && !!(window.AudioContext || window.webkitAudioContext);
}
