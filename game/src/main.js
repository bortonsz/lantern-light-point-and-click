// Lantern Light — the conductor.
// Fixed-step updates, one render per animation frame, and three views:
// the title, the game itself, and the ending. In shot mode
// (?shot=start|play|end) the game poses instead of playing, paints twice,
// and raises window.__shotReady so the photographer knows to click.
import { PIP_SAYS, THINGS } from './config.js';
import { freshGame, noteOf, speak } from './state.js';
import { advance, pressStage } from './world.js';
import { makeControls } from './input.js';
import { makeSoundBox } from './audio.js';
import { makePainter, VIEW_END, VIEW_PLAY, VIEW_TITLE } from './render.js';
import { poseShot } from './shots.js';

const TICK = 1 / 60;
const LONGEST_FRAME = 0.25;

const query = new URLSearchParams(window.location.search);
const shotName = query.get('shot');

const canvas = document.getElementById('stage');
const live = document.getElementById('live');
const game = freshGame();
const painter = makePainter(canvas);
const sound = makeSoundBox();
speak(game, PIP_SAYS.opening);

function resetStory() {
  const clean = freshGame();
  game.heroX = clean.heroX;
  game.destination = null;
  game.pendingJob = null;
  game.facesRight = true;
  game.inMotion = false;
  game.satchel = clean.satchel.slice();
  game.chosen = null;
  game.done = { ...clean.done };
  game.moves = 0;
  speak(game, PIP_SAYS.opening);
}

// Which inventory slot, if any, a point falls in.
function slotThingAt(x, y) {
  const slot = painter.slotAt(x, y);
  if (y < slot.y || y > slot.y + slot.h) return null;
  const index = Math.floor((x - slot.x) / slot.step);
  if (index < 0 || index >= game.satchel.length) return null;
  if (x > slot.x + index * slot.step + slot.w) return null;
  return game.satchel[index];
}

function poseAndReport() {
  const posed = poseShot(shotName, game);
  const fakePointer = posed.hoverId
    ? { x: 0, y: 0, words: '', place: { id: posed.hoverId } }
    : null;
  let frames = 0;
  function paintOnce() {
    painter.paint(game, posed.view, fakePointer, 4.2);
    frames += 1;
    if (frames < 2) requestAnimationFrame(paintOnce);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paintOnce);
}

function playForReal() {
  const controls = makeControls(canvas, game);
  let view = VIEW_TITLE;
  let backlog = 0;
  let previous = performance.now();
  let paused = false;

  function sayToScreenReader(text) {
    live.textContent = text;
  }

  function begin() {
    view = VIEW_PLAY;
    sayToScreenReader('Playing. Light the great lamp before the fog rolls in.');
  }

  function onClick(point) {
    sound.unlock();
    sound.click();
    if (view === VIEW_TITLE) { begin(); return; }
    if (view === VIEW_END) { resetStory(); view = VIEW_TITLE; return; }
    const thing = slotThingAt(point.x, point.y);
    if (thing) {
      if (game.chosen === thing) {
        speak(game, noteOf(thing));
        game.chosen = null;
      } else {
        game.chosen = thing;
        sayToScreenReader('Chosen: ' + THINGS[thing].label + '. Click where it belongs.');
      }
      return;
    }
    pressStage(game, point.x, point.y);
  }

  function frame(now) {
    requestAnimationFrame(frame);
    backlog += Math.min((now - previous) / 1000, LONGEST_FRAME);
    previous = now;

    const keys = controls.takeKeys();
    if (keys.mute) sound.flipMute();
    if (keys.pause && view === VIEW_PLAY) {
      paused = !paused;
      if (paused) speak(game, 'Pip: "Paused. The fog can wait a moment — so can I."');
    }
    if (keys.confirm && view !== VIEW_PLAY) {
      if (view === VIEW_TITLE) begin();
      else { resetStory(); view = VIEW_TITLE; }
    }
    const click = controls.takeClick();
    if (click && !paused) onClick(click);

    if (view === VIEW_PLAY && !paused) {
      const wasFinished = game.done.finished;
      const wasAblaze = game.done.lampAblaze;
      const carriedBefore = game.satchel.length;
      while (backlog >= TICK) {
        advance(game, TICK);
        backlog -= TICK;
      }
      if (game.satchel.length > carriedBefore) sound.pickup();
      if (game.done.lampAblaze && !wasAblaze) sound.chime();
      if (game.done.finished && !wasFinished) {
        sound.fanfare();
        view = VIEW_END;
        sayToScreenReader('The light is back. You win.');
      }
    } else {
      backlog = 0;
    }

    painter.paint(game, view, view === VIEW_PLAY ? controls.pointer() : null, now / 1000);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && view === VIEW_PLAY && !paused) {
      paused = true;
      speak(game, 'Pip: "Paused. The fog can wait a moment — so can I."');
    }
  });

  sayToScreenReader('Lantern Light. Press Space or click to start.');
  requestAnimationFrame(frame);
}

if (shotName) poseAndReport();
else playForReal();
