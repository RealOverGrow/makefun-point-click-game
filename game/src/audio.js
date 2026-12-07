// audio.js — tiny WebAudio sounds, all synthesized: a blip, a pickup chime,
// the clock's chime, and the music box win. No audio files, no network.
// The context is created on the first user gesture; headless shots stay silent.

let audioContext = null;

function context() {
  if (audioContext) return audioContext;
  try {
    const AC = window.AudioContext ?? window.webkitAudioContext;
    if (!AC) return null;
    audioContext = new AC();
  } catch {
    return null;
  }
  return audioContext;
}

function tone(when, frequency, duration, type, gainValue) {
  const ctx = context();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = frequency;
  gain.gain.setValueAtTime(0, when);
  gain.gain.linearRampToValueAtTime(gainValue, when + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(when);
  osc.stop(when + duration + 0.05);
}

export function playSound(name) {
  const ctx = context();
  if (!ctx) return;
  if (ctx.state === 'suspended') void ctx.resume();
  const now = ctx.currentTime + 0.02;
  if (name === 'blip') {
    tone(now, 320, 0.12, 'sine', 0.12);
  } else if (name === 'pickup') {
    tone(now, 660, 0.16, 'triangle', 0.16);
    tone(now + 0.1, 880, 0.22, 'triangle', 0.16);
  } else if (name === 'chime') {
    [523, 659, 784, 1047].forEach((freq, i) => tone(now + i * 0.16, freq, 0.5, 'sine', 0.18));
  } else if (name === 'win') {
    [523, 587, 659, 784, 880, 1047].forEach((freq, i) => tone(now + i * 0.18, freq, 0.6, 'triangle', 0.16));
    tone(now + 1.1, 1319, 1.0, 'sine', 0.14);
  }
}

// Warm up the context on the first pointer press so later sounds play at once.
// (Kept separate from playSound so a silent first load never blocks the game.)
export function armAudioOnGesture() {
  const arm = () => {
    context();
    window.removeEventListener('pointerdown', arm);
  };
  window.addEventListener('pointerdown', arm);
}
