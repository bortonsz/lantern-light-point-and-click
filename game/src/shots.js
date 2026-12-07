// Lantern Light — the three photographs the game poses for.
// ?shot=start|play|end rebuilds the story to a chosen moment by pressing
// the real hotspots in the real order, so a screenshot is a frame the
// game genuinely reaches, never a collage. The stager returns which view
// to paint, and for the middle shot which hotspot to hold highlighted.
import { PIP_SAYS } from './config.js';
import { freshGame, speak } from './state.js';
import { pressStage, advance } from './world.js';
import { VIEW_END, VIEW_PLAY, VIEW_TITLE } from './render.js';

const TICK = 1 / 60;

// Press a point and let Pip finish walking there, tick by tick.
function pressAndWait(game, x, y) {
  pressStage(game, x, y);
  for (let i = 0; i < 900; i += 1) {
    advance(game, TICK);
    if (game.destination === null && game.pendingJob === null) return;
  }
}

function feedTheGull(game) {
  pressAndWait(game, 235, 500); // the bucket: take the sardine
  game.chosen = 'sardine';
  pressAndWait(game, 935, 370); // Bram: trade the fish for the key
}

export function poseShot(name, game) {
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
  game.clock = 0;
  speak(game, '');

  if (name === 'end') {
    feedTheGull(game);
    game.chosen = 'key';
    pressAndWait(game, 1095, 500); // the chest: unlock it, take the oil
    game.chosen = 'oilcan';
    pressAndWait(game, 640, 260); // the lamp: pour the oil in
    game.chosen = 'flint';
    pressAndWait(game, 640, 260); // the lamp again: strike it alight
    pressAndWait(game, 665, 460); // the door: climb and finish
    speak(game, PIP_SAYS.finale);
    return { view: VIEW_END, hoverId: null };
  }

  if (name === 'play') {
    feedTheGull(game);
    game.heroX = 980;
    game.chosen = 'key';
    speak(game, 'Bram: "The chest, keeper! Right there! You have the key, now use those thumbs."');
    return { view: VIEW_PLAY, hoverId: 'chest' };
  }

  speak(game, PIP_SAYS.opening);
  return { view: VIEW_TITLE, hoverId: null };
}
