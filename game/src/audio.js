// Lantern Light — a tiny orchestra of one.
// All of the sound is synthesised with Web Audio: a click, a two-note
// pickup, a rising success and a small fanfare for the ending. Nothing is
// downloaded and nothing is recorded; the notes are just frequencies.
export function makeSoundBox() {
  let ctx = null;
  let silenced = false;

  function wake() {
    if (ctx) return ctx;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
    } catch {
      ctx = null;
    }
    return ctx;
  }

  function note(freq, delay, length, shape, volume) {
    const ac = wake();
    if (!ac || silenced) return;
    const start = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const amp = ac.createGain();
    osc.type = shape || 'sine';
    osc.frequency.value = freq;
    amp.gain.setValueAtTime(0, start);
    amp.gain.linearRampToValueAtTime(volume || 0.08, start + 0.02);
    amp.gain.exponentialRampToValueAtTime(0.001, start + length);
    osc.connect(amp);
    amp.connect(ac.destination);
    osc.start(start);
    osc.stop(start + length + 0.05);
  }

  return {
    unlock() { wake(); },
    flipMute() { silenced = !silenced; return silenced; },
    click() { note(520, 0, 0.07, 'triangle', 0.05); },
    pickup() { note(660, 0, 0.09, 'sine', 0.07); note(880, 0.07, 0.12, 'sine', 0.07); },
    chime() { note(523, 0, 0.14); note(659, 0.1, 0.14); note(784, 0.2, 0.22); },
    fanfare() {
      [523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.14, 0.3, 'triangle', 0.09));
      note(1319, 0.6, 0.5, 'sine', 0.07);
    },
  };
}
