// Lantern Light — the rules of the harbour.
// The five hotspots, the walk-there-first movement, and the six beats of
// the puzzle. A click on a hotspot never acts from across the yard: Pip
// walks to it and the stored job fires the moment he arrives, which is
// what makes it feel like a point and click game and not a menu.
import { BRAM_SAYS, NEAR_ENOUGH, PACE, PIP_SAYS, STAGE } from './config.js';
import { addThing, carrying, labelOf, removeThing, speak, swapThing } from './state.js';

// Each hotspot: its rectangle on the stage, the verb the cursor shows for
// it, and the ground point Pip walks to before he touches it.
export const PLACES = [
  { id: 'bucket', name: 'Fish Bucket', verb: 'Take', x: 180, y: 470, w: 110, h: 90, standX: 235 },
  { id: 'lamp', name: 'Great Lamp', verb: 'Light', x: 560, y: 180, w: 160, h: 180, standX: 640 },
  { id: 'door', name: 'Lighthouse Door', verb: 'Enter', x: 620, y: 380, w: 90, h: 180, standX: 665 },
  { id: 'gull', name: 'Bram the Gull', verb: 'Talk', x: 880, y: 300, w: 130, h: 150, standX: 830 },
  { id: 'chest', name: 'Sea Chest', verb: 'Open', x: 1020, y: 470, w: 150, h: 95, standX: 1095 },
];

export function placeAt(x, y) {
  for (const place of PLACES) {
    const insideX = x >= place.x && x <= place.x + place.w;
    const insideY = y >= place.y && y <= place.y + place.h;
    if (insideX && insideY) return place;
  }
  return null;
}

// The words that ride beside the pointer: a verb for a bare hotspot, a
// full "Use X on Y" sentence when something is chosen, "Walk" on the path.
export function pointerWords(game, x, y) {
  const place = placeAt(x, y);
  if (place) {
    if (game.chosen) return 'Use ' + labelOf(game.chosen) + ' on ' + place.name;
    return place.verb;
  }
  return y >= STAGE.floorY - 40 ? 'Walk' : '';
}

// A click anywhere: walk to the hotspot and queue its job, or just walk
// to the clicked point on the path.
export function pressStage(game, x, y) {
  const place = placeAt(x, y);
  if (place) {
    game.destination = place.standX;
    game.pendingJob = place.id;
    return;
  }
  if (y >= STAGE.floorY - 60) {
    game.destination = Math.max(60, Math.min(STAGE.width - 60, x));
    game.pendingJob = null;
  }
}

// One beat of the story. Every branch answers in words — the right tool
// advances the tale, the wrong one explains itself — because a silent
// refusal teaches a player nothing.
function interact(game, id) {
  const done = game.done;
  game.moves += 1;

  if (id === 'bucket') {
    if (done.fishTaken) { speak(game, PIP_SAYS.bucketAgain); return; }
    done.fishTaken = true;
    addThing(game, 'sardine');
    speak(game, PIP_SAYS.bucketFirst);
    return;
  }

  if (id === 'gull') {
    if (done.lampAblaze) { speak(game, BRAM_SAYS.proud); return; }
    if (done.gullFed) { speak(game, BRAM_SAYS.goOn); return; }
    if (game.chosen === 'sardine') {
      removeThing(game, 'sardine');
      done.gullFed = true;
      done.keyHandedOver = true;
      addThing(game, 'key');
      speak(game, BRAM_SAYS.thanks);
      return;
    }
    speak(game, carrying(game, 'sardine') ? BRAM_SAYS.stillHungry : BRAM_SAYS.greeting);
    return;
  }

  if (id === 'chest') {
    if (done.chestUnlocked) { speak(game, PIP_SAYS.chestEmptied); return; }
    const keyInHand = game.chosen === 'key';
    if (keyInHand || done.keyHandedOver) {
      if (keyInHand) removeThing(game, 'key');
      done.chestUnlocked = true;
      addThing(game, 'oilcan');
      speak(game, PIP_SAYS.chestOpens);
      return;
    }
    speak(game, game.chosen ? PIP_SAYS.chestWrongTool : PIP_SAYS.chestShut);
    return;
  }

  if (id === 'lamp') {
    if (done.lampAblaze) { speak(game, PIP_SAYS.lampAlready); return; }
    if (game.chosen === 'oilcan' && !done.lampFilled) {
      removeThing(game, 'oilcan');
      done.lampFilled = true;
      speak(game, PIP_SAYS.lampFilled);
      return;
    }
    if (game.chosen === 'flint' && done.lampFilled) {
      done.lampAblaze = true;
      swapThing(game, 'lantern', 'litlantern');
      speak(game, PIP_SAYS.lampAblaze);
      return;
    }
    speak(game, game.chosen ? PIP_SAYS.lampWrongTool : PIP_SAYS.lampThirsty);
    return;
  }

  if (id === 'door') {
    if (done.finished) return;
    if (!done.lampAblaze) { speak(game, PIP_SAYS.doorShut); return; }
    done.finished = true;
    speak(game, PIP_SAYS.doorOpens);
  }
}

// Advance the world one tick: the speech ages, Pip walks, and a queued
// job fires on the tick he reaches its mark.
export function advance(game, dt) {
  game.clock += dt;
  game.speechFor += dt;
  if (game.destination === null) { game.inMotion = false; return; }
  const gap = game.destination - game.heroX;
  if (Math.abs(gap) <= NEAR_ENOUGH) {
    game.destination = null;
    game.inMotion = false;
    if (game.pendingJob) {
      const job = game.pendingJob;
      game.pendingJob = null;
      interact(game, job);
    }
    return;
  }
  game.facesRight = gap > 0;
  game.inMotion = true;
  const stride = Math.sign(gap) * PACE * dt;
  game.heroX += Math.abs(stride) < Math.abs(gap) ? stride : gap;
}
