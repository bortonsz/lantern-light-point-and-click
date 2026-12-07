// Lantern Light — constants for the whole game.
// Everything here is plain data: the stage size, the colours of a harbour
// at dusk, the things Pip can carry, and every spoken line in the story.
// The rules, the renderer and the screenshot stager all read from this
// file, so a line or a colour only ever has to be changed in one place.

export const STAGE = { width: 1280, height: 720, floorY: 560 };
export const SERIF = 'Georgia, "Times New Roman", serif';
export const SANS = '"Trebuchet MS", Verdana, sans-serif';

// Pip strolls rather than teleports: roughly this many pixels a second,
// and an action counts as "arrived" once he is this close to its mark.
export const PACE = 260;
export const NEAR_ENOUGH = 26;

export const INK = {
  night: '#232c47',
  duskRose: '#e08a72',
  duskGold: '#f6c26e',
  sunCore: '#ffe3a1',
  ocean: '#26455e',
  oceanLine: '#3f718c',
  rock: '#6d543c',
  rockLight: '#8a6d4b',
  towerCream: '#efe0bd',
  towerRed: '#a84b39',
  roofDark: '#22303f',
  timber: '#6b4a2f',
  timberDark: '#48311f',
  gold: '#ffd76a',
  paper: '#fff6e0',
  soft: '#d9c9a6',
  panelFill: '#1c2438',
  panelRim: '#f6c26e',
  alert: '#e86a5a',
};

// The carryable things. The label is what the inventory strip prints; the
// note is what Pip says to himself when the player picks the thing up and
// clicks it a second time to look at it.
export const THINGS = {
  flint: {
    id: 'flint', label: 'Flint',
    note: 'Pip: "Grandad\u2019s flint. It has struck a thousand lights and never once complained."',
  },
  lantern: {
    id: 'lantern', label: 'Empty Lantern',
    note: 'Pip: "My hand lantern, bone dry. Pretty to look at, useless to a ship."',
  },
  sardine: {
    id: 'sardine', label: 'Sardine',
    note: 'Pip: "One plump sardine, bright as a coin. Bram would sell his feathers for it."',
  },
  key: {
    id: 'key', label: 'Brass Key',
    note: 'Pip: "A brass key, still warm. Gull treasure, freely given — well, traded."',
  },
  oilcan: {
    id: 'oilcan', label: 'Oil Can',
    note: 'Pip: "Lamp oil, full up. Enough to keep the light talking all night."',
  },
  litlantern: {
    id: 'litlantern', label: 'Lit Lantern',
    note: 'Pip: "There she glows. Small flame, big promise."',
  },
};

// Bram the gull keeps score. Each entry is the line he gives Pip in one
// situation, and the rules pick between them from what has happened.
export const BRAM_SAYS = {
  greeting: 'Bram: "Evening, keeper. Lamp\u2019s out, belly\u2019s empty. Bring me a sardine and I\u2019ll tell you a secret worth oil."',
  stillHungry: 'Bram: "Talk is cheap, Pip. Sardines are not. The bucket by the path — go on, I\u2019ll wait."',
  thanks: 'Bram: "Oh, that hit the spot! Fair\u2019s fair: your lamp oil is locked in the sea chest. This brass key was just lying about — take it."',
  goOn: 'Bram: "The chest, keeper! Right there! You have the key, now use those thumbs."',
  proud: 'Bram: "Look at that beam! I helped, you know. History should record the gull."',
};

// Pip's own lines for the beats of the puzzle, plus the refusals he gives
// when a tool is wrong for the job — a wrong guess should still teach.
export const PIP_SAYS = {
  opening: 'Pip: "The lamp died at sundown and the mail boat is due. Light it, Pip. Light it before the fog does its worst."',
  bucketFirst: 'Pip: "One sardine left, glistening. Sorry, little fish — Bram drive a hard bargain."',
  bucketAgain: 'Pip: "Nothing left in the bucket but brine and good intentions."',
  chestShut: 'Pip: "The sea chest is locked, and its lock is picky: brass key or nothing."',
  chestWrongTool: 'Pip: "No. The chest wants its key, not improvisation."',
  chestOpens: 'Pip: "It turns! And inside — a full oil can, kept dry all these years. Thank you, past keeper."',
  chestEmptied: 'Pip: "Empty now. Everything the chest had is already at work."',
  lampThirsty: 'Pip: "The great lamp is parched. Oil in first, spark second — keeper\u2019s order, no shortcuts."',
  lampWrongTool: 'Pip: "That won\u2019t light a lamp. Oil first, then the flint — in that order, like Grandad taught me."',
  lampFilled: 'Pip: "Oil\u2019s in, wick\u2019s drinking. Now a single honest spark."',
  lampAblaze: 'Pip: "She\u2019s lit! Steady and gold. Now up the tower, quick as gulls."',
  lampAlready: 'Pip: "Burning bright. The bay can see us again."',
  doorShut: 'Pip: "The tower door sticks until the lamp is lit. House rule: no climbing in the dark."',
  doorOpens: 'Pip: "The door gives! Up the stairs, keeper — the light must be seen tonight."',
  noSense: 'Pip: "That helps nothing here. Think like a keeper, not a magpie."',
  finale: 'The light is back. Out on the water the mail boat turns for home, and on his post a well-fed gull takes full credit.',
};
