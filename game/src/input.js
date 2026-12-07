// Lantern Light — ears for the mouse and the keyboard.
// This file only reports: where the pointer is in stage coordinates, what
// was clicked, and which keys went down. What any of that means is the
// caller's business.
import { STAGE } from './config.js';
import { placeAt, pointerWords } from './world.js';

export function makeControls(canvas, game) {
  let px = STAGE.width / 2;
  let py = STAGE.height / 2;
  let queuedClick = null;
  let hitConfirm = false;
  let hitPause = false;
  let hitMute = false;

  function toStage(event) {
    const box = canvas.getBoundingClientRect();
    const scale = Math.min(box.width / STAGE.width, box.height / STAGE.height);
    const ox = (box.width - STAGE.width * scale) / 2;
    const oy = (box.height - STAGE.height * scale) / 2;
    return {
      x: (event.clientX - box.left - ox) / scale,
      y: (event.clientY - box.top - oy) / scale,
    };
  }

  canvas.addEventListener('mousemove', (event) => {
    const p = toStage(event);
    px = p.x; py = p.y;
  });
  canvas.addEventListener('click', (event) => {
    const p = toStage(event);
    px = p.x; py = p.y;
    queuedClick = p;
  });
  window.addEventListener('keydown', (event) => {
    if (event.code === 'Space' || event.code === 'Enter') {
      hitConfirm = true;
      event.preventDefault();
    }
    if (event.code === 'KeyP' || event.code === 'Escape') hitPause = true;
    if (event.code === 'KeyM') hitMute = true;
  });

  return {
    pointer() {
      return { x: px, y: py, words: pointerWords(game, px, py), place: placeAt(px, py) };
    },
    takeClick() {
      const click = queuedClick;
      queuedClick = null;
      return click;
    },
    takeKeys() {
      const keys = { confirm: hitConfirm, pause: hitPause, mute: hitMute };
      hitConfirm = false; hitPause = false; hitMute = false;
      return keys;
    },
  };
}
