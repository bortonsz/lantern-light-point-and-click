// Lantern Light — the mutable heart of the game.
// One object holds where Pip is, what he is carrying, which story beats
// are done, and the line currently being spoken. Helpers keep the rest of
// the code from reaching into that object by hand.
import { THINGS } from './config.js';

export function freshGame() {
  return {
    // Where Pip stands on the harbour path, where he is headed, and the
    // job waiting for him when he gets there.
    heroX: 300,
    destination: null,
    pendingJob: null,
    facesRight: true,
    inMotion: false,
    // What Pip carries, left to right as the strip draws it. He sets out
    // with a flint and an empty lantern: the two things every keeper owns.
    satchel: ['flint', 'lantern'],
    chosen: null,
    // The story so far. Bram's memory is these flags: once he is fed he
    // never asks for a fish again, and his later lines know it.
    done: {
      fishTaken: false,
      gullFed: false,
      keyHandedOver: false,
      chestUnlocked: false,
      lampFilled: false,
      lampAblaze: false,
      finished: false,
    },
    // The spoken line on screen and how long it has been there.
    speech: '',
    speechFor: 99,
    // Productive clicks so far — the ending panel reports this count.
    moves: 0,
    clock: 0,
  };
}

export function carrying(game, id) {
  return game.satchel.indexOf(id) !== -1;
}

export function addThing(game, id) {
  if (!carrying(game, id)) game.satchel.push(id);
}

export function removeThing(game, id) {
  const at = game.satchel.indexOf(id);
  if (at !== -1) game.satchel.splice(at, 1);
  if (game.chosen === id) game.chosen = null;
}

export function swapThing(game, oldId, newId) {
  const at = game.satchel.indexOf(oldId);
  if (at === -1) { addThing(game, newId); return; }
  game.satchel[at] = newId;
  if (game.chosen === oldId) game.chosen = newId;
}

export function speak(game, line) {
  game.speech = line;
  game.speechFor = 0;
}

export function labelOf(id) {
  return THINGS[id] ? THINGS[id].label : id;
}

export function noteOf(id) {
  return THINGS[id] ? THINGS[id].note : '';
}
