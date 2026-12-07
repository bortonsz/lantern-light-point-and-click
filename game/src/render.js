// Lantern Light — the painting.
// Every frame is drawn here from the game state: dusk sky, sea, the
// red-and-cream tower, Bram on his post, Pip in his yellow coat, then the
// furniture of an adventure game — hotspot sparkles, the speech bar and
// the inventory strip. No pictures are loaded; the canvas is the paint.
import { INK, SANS, SERIF, STAGE } from './config.js';
import { PLACES } from './world.js';
import { labelOf } from './state.js';

export const VIEW_TITLE = 'title';
export const VIEW_PLAY = 'play';
export const VIEW_END = 'end';

// The bottom furniture: speech sits directly above the inventory strip.
const SPEECH_TOP = 578;
const STRIP_TOP = 648;
const SLOT_W = 168;
const SLOT_STEP = 180;
const SLOT_X = 180;

function pill(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

export function makePainter(canvas) {
  const c = canvas.getContext('2d');
  const frame = { scale: 1, ox: 0, oy: 0 };

  function fitCanvas() {
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(window.innerWidth * ratio);
    canvas.height = Math.round(window.innerHeight * ratio);
    frame.scale = Math.min(canvas.width / STAGE.width, canvas.height / STAGE.height);
    frame.ox = (canvas.width - STAGE.width * frame.scale) / 2;
    frame.oy = (canvas.height - STAGE.height * frame.scale) / 2;
  }

  function write(words, x, y, size, colour, align, font) {
    c.font = size + 'px ' + (font || SERIF);
    c.fillStyle = colour;
    c.textAlign = align || 'left';
    c.textBaseline = 'alphabetic';
    c.fillText(words, x, y);
  }

  function paintSky(t) {
    const sky = c.createLinearGradient(0, 0, 0, 430);
    sky.addColorStop(0, INK.night);
    sky.addColorStop(0.55, INK.duskRose);
    sky.addColorStop(1, INK.duskGold);
    c.fillStyle = sky;
    c.fillRect(0, 0, STAGE.width, 430);
    // Stars prick through the dark at the top.
    c.fillStyle = 'rgba(255,255,255,0.85)';
    for (let i = 0; i < 26; i += 1) c.fillRect((i * 173) % 1280, (i * 61) % 118, 2, 2);
    // Two slow clouds.
    c.fillStyle = 'rgba(255,238,208,0.5)';
    for (let i = 0; i < 3; i += 1) {
      const cx = ((t * 6 + i * 460) % 1500) - 120;
      c.beginPath();
      c.ellipse(cx, 92 + i * 44, 92, 20, 0, 0, Math.PI * 2);
      c.ellipse(cx + 62, 102 + i * 44, 58, 15, 0, 0, Math.PI * 2);
      c.fill();
    }
    // The sun, caught halfway into the sea.
    c.fillStyle = 'rgba(255,227,161,0.35)';
    c.beginPath(); c.arc(210, 392, 76, 0, Math.PI * 2); c.fill();
    c.fillStyle = INK.sunCore;
    c.beginPath(); c.arc(210, 392, 46, 0, Math.PI * 2); c.fill();
  }

  function paintSea(t) {
    c.fillStyle = INK.ocean;
    c.fillRect(0, 420, STAGE.width, 140);
    c.strokeStyle = INK.oceanLine;
    c.lineWidth = 3;
    for (let row = 0; row < 4; row += 1) {
      c.beginPath();
      for (let x = 0; x <= STAGE.width; x += 40) {
        const y = 442 + row * 28 + Math.sin((x + t * 30 + row * 90) / 90) * 5;
        if (x === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke();
    }
    // The mail boat, small and patient, waiting for a light to steer by.
    c.fillStyle = '#182c3e';
    c.fillRect(978, 398, 92, 17);
    c.fillRect(1009, 373, 8, 27);
    c.fillStyle = INK.duskGold;
    c.fillRect(1023, 381, 14, 10);
  }

  function paintTower(game) {
    const lit = game.done.lampAblaze;
    if (lit) {
      const beam = c.createLinearGradient(640, 210, 1280, 250);
      beam.addColorStop(0, 'rgba(255,215,106,0.55)');
      beam.addColorStop(1, 'rgba(255,215,106,0)');
      c.fillStyle = beam;
      c.beginPath();
      c.moveTo(640, 188);
      c.lineTo(1280, 118);
      c.lineTo(1280, 338);
      c.lineTo(640, 242);
      c.closePath();
      c.fill();
    }
    // The tapered shaft, cream with two red bands.
    c.fillStyle = INK.towerCream;
    c.beginPath();
    c.moveTo(590, STAGE.floorY);
    c.lineTo(610, 250);
    c.lineTo(670, 250);
    c.lineTo(690, STAGE.floorY);
    c.closePath();
    c.fill();
    c.fillStyle = INK.towerRed;
    c.fillRect(598, 330, 84, 44);
    c.fillRect(606, 440, 68, 40);
    // Lamp room: dark glass by day, a small sun by night.
    if (lit) {
      c.fillStyle = 'rgba(255,215,106,0.4)';
      c.beginPath(); c.arc(640, 205, 66, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = INK.roofDark;
    c.fillRect(596, 168, 88, 84);
    c.fillStyle = lit ? INK.gold : '#39485a';
    c.fillRect(606, 178, 68, 58);
    c.fillStyle = INK.roofDark;
    c.beginPath();
    c.moveTo(588, 168); c.lineTo(640, 138); c.lineTo(692, 168);
    c.closePath(); c.fill();
    // A round window midway, lit once the lamp is.
    c.fillStyle = lit ? INK.gold : '#2b394b';
    c.beginPath(); c.arc(640, 300, 10, 0, Math.PI * 2); c.fill();
    // The tower door at ground level.
    c.fillStyle = INK.timberDark;
    pill(c, 618, 470, 46, 90, 8); c.fill();
    c.fillStyle = INK.gold;
    c.beginPath(); c.arc(654, 518, 4, 0, Math.PI * 2); c.fill();
  }

  function paintPath() {
    const g = c.createLinearGradient(0, STAGE.floorY, 0, STAGE.height);
    g.addColorStop(0, INK.rockLight);
    g.addColorStop(1, INK.rock);
    c.fillStyle = g;
    c.fillRect(0, STAGE.floorY, STAGE.width, STAGE.height - STAGE.floorY);
    c.fillStyle = '#96795a';
    for (let i = 0; i < 14; i += 1) {
      c.beginPath();
      c.ellipse((i * 97) % 1280, STAGE.floorY + 18 + (i % 3) * 22, 26, 7, 0, 0, Math.PI * 2);
      c.fill();
    }
  }

  function paintBucket(game) {
    const x = 180; const y = 470;
    c.fillStyle = '#7d6445';
    c.beginPath();
    c.moveTo(x + 8, y); c.lineTo(x + 102, y);
    c.lineTo(x + 92, y + 88); c.lineTo(x + 18, y + 88);
    c.closePath(); c.fill();
    c.fillStyle = INK.rockLight;
    c.fillRect(x + 4, y + 18, 102, 8);
    if (!game.done.fishTaken) {
      c.fillStyle = '#c9d9e2';
      c.beginPath(); c.ellipse(x + 55, y + 8, 26, 8, -0.3, 0, Math.PI * 2); c.fill();
      c.fillStyle = INK.roofDark;
      c.beginPath(); c.arc(x + 76, y + 4, 3, 0, Math.PI * 2); c.fill();
    }
    write('Fish Bucket', x + 55, y + 112, 15, INK.soft, 'center', SANS);
  }

  function paintChest(game) {
    const x = 1020; const y = 470;
    c.fillStyle = INK.timber;
    pill(c, x, y, 150, 88, 10); c.fill();
    c.fillStyle = INK.timberDark;
    c.fillRect(x, y + 30, 150, 10);
    c.fillStyle = game.done.chestUnlocked ? '#2b394b' : INK.gold;
    c.fillRect(x + 66, y + 26, 18, 22);
    if (game.done.chestUnlocked) {
      c.fillStyle = INK.panelFill;
      c.fillRect(x + 10, y - 26, 130, 30);
      write('open!', x + 75, y - 34, 15, INK.gold, 'center', SANS);
    }
    write('Sea Chest', x + 75, y + 112, 15, INK.soft, 'center', SANS);
  }

  function paintGull(game, t) {
    c.fillStyle = INK.timberDark;
    c.fillRect(928, 430, 14, 130);
    c.fillRect(906, 424, 58, 12);
    const bob = Math.sin(t * 2) * 3;
    const x = 935; const y = 392 + bob;
    c.fillStyle = '#f4f6f8';
    c.beginPath(); c.ellipse(x, y, 34, 24, -0.15, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#99a6b1';
    c.beginPath(); c.ellipse(x - 8, y - 6, 30, 12, -0.5, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#f4f6f8';
    c.beginPath(); c.arc(x + 26, y - 22, 15, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ef8a2d';
    c.beginPath();
    c.moveTo(x + 38, y - 24); c.lineTo(x + 56, y - 18); c.lineTo(x + 38, y - 14);
    c.closePath(); c.fill();
    c.fillStyle = INK.roofDark;
    c.beginPath(); c.arc(x + 30, y - 26, 3, 0, Math.PI * 2); c.fill();
    if (game.done.gullFed) write('\u2665', x + 52, y - 40, 22, INK.gold, 'center', SANS);
    write('Bram the Gull', x, y + 52, 15, INK.soft, 'center', SANS);
  }

  function paintHero(game, t) {
    const bob = game.inMotion ? Math.abs(Math.sin(t * 10)) * 5 : Math.sin(t * 2) * 2;
    const x = game.heroX;
    const y = STAGE.floorY - bob;
    const dir = game.facesRight ? 1 : -1;
    // Boots first, then the famous yellow coat, then the red cap: Pip is
    // readable from across the room, which is the point of a silhouette.
    c.fillStyle = '#2b2b33';
    c.fillRect(x - 9, y - 8, 8, 22);
    c.fillRect(x + 2, y - 8, 8, 22);
    c.fillStyle = '#f0bf2c';
    c.beginPath();
    c.moveTo(x - 20, y - 10); c.lineTo(x + 20, y - 10);
    c.lineTo(x + 14, y - 62); c.lineTo(x - 14, y - 62);
    c.closePath(); c.fill();
    c.fillStyle = INK.alert;
    c.beginPath(); c.arc(x, y - 74, 14, 0, Math.PI * 2); c.fill();
    c.fillStyle = INK.towerRed;
    c.beginPath();
    c.moveTo(x - 18, y - 82); c.lineTo(x + 18, y - 82);
    c.lineTo(x + 10, y - 94); c.lineTo(x - 10, y - 94);
    c.closePath(); c.fill();
    c.fillStyle = INK.roofDark;
    c.beginPath(); c.arc(x + dir * 5, y - 76, 2.5, 0, Math.PI * 2); c.fill();
    // His hand lantern, dark or glowing with the story.
    c.fillStyle = game.done.lampAblaze ? INK.gold : '#8a7a5c';
    c.fillRect(x + dir * 18, y - 44, 12, 16);
    if (game.done.lampAblaze) {
      c.fillStyle = 'rgba(255,215,106,0.35)';
      c.beginPath(); c.arc(x + dir * 24, y - 36, 26, 0, Math.PI * 2); c.fill();
    }
    write('Pip, the keeper', x, y + 34, 15, INK.paper, 'center', SANS);
  }

  function paintSparkles(game, hovered, t) {
    const alpha = 0.55 + Math.sin(t * 3) * 0.3;
    for (const place of PLACES) {
      const cx = place.x + place.w / 2;
      const cy = place.y - 14;
      c.fillStyle = 'rgba(255,215,106,' + alpha + ')';
      c.beginPath();
      c.moveTo(cx, cy - 9); c.lineTo(cx + 7, cy);
      c.lineTo(cx, cy + 9); c.lineTo(cx - 7, cy);
      c.closePath(); c.fill();
      if (!hovered || hovered.id !== place.id) continue;
      c.strokeStyle = INK.gold;
      c.lineWidth = 3;
      c.setLineDash([8, 6]);
      pill(c, place.x - 6, place.y - 6, place.w + 12, place.h + 12, 14);
      c.stroke();
      c.setLineDash([]);
      const caption = game.chosen ? 'Use ' + labelOf(game.chosen) + ' here' : place.verb + ' — ' + place.name;
      c.font = '16px ' + SANS;
      const w = c.measureText(caption).width + 24;
      c.fillStyle = 'rgba(28,36,56,0.92)';
      pill(c, cx - w / 2, place.y - 44, w, 30, 8); c.fill();
      write(caption, cx, place.y - 24, 16, INK.paper, 'center', SANS);
    }
  }

  function paintSpeech(game) {
    if (!game.speech || game.speechFor > 9) return;
    c.fillStyle = 'rgba(28,36,56,0.94)';
    pill(c, 40, SPEECH_TOP, STAGE.width - 80, 58, 12); c.fill();
    c.strokeStyle = INK.panelRim;
    c.lineWidth = 2;
    pill(c, 40, SPEECH_TOP, STAGE.width - 80, 58, 12); c.stroke();
    write(game.speech, 64, SPEECH_TOP + 37, 21, INK.paper, 'left', SERIF);
  }

  function paintThingGlyph(id, x, y) {
    if (id === 'flint') {
      c.fillStyle = '#99a6b1';
      c.beginPath();
      c.moveTo(x - 10, y + 6); c.lineTo(x + 10, y - 4); c.lineTo(x + 6, y + 8);
      c.closePath(); c.fill();
      c.fillStyle = INK.gold;
      c.fillRect(x + 8, y - 8, 3, 3);
    } else if (id === 'lantern' || id === 'litlantern') {
      c.fillStyle = id === 'litlantern' ? INK.gold : '#8a7a5c';
      c.fillRect(x - 6, y - 8, 12, 16);
      c.fillStyle = INK.roofDark;
      c.fillRect(x - 7, y - 11, 14, 3);
    } else if (id === 'sardine') {
      c.fillStyle = '#c9d9e2';
      c.beginPath(); c.ellipse(x, y, 12, 5, -0.3, 0, Math.PI * 2); c.fill();
    } else if (id === 'key') {
      c.strokeStyle = INK.gold;
      c.lineWidth = 3;
      c.beginPath(); c.arc(x - 4, y - 2, 6, 0, Math.PI * 2); c.stroke();
      c.beginPath(); c.moveTo(x + 2, y); c.lineTo(x + 12, y + 4); c.stroke();
    } else if (id === 'oilcan') {
      c.fillStyle = '#c39f45';
      c.fillRect(x - 8, y - 6, 16, 14);
      c.fillRect(x - 2, y - 12, 6, 6);
    }
  }

  function paintStrip(game) {
    c.fillStyle = 'rgba(28,36,56,0.94)';
    pill(c, 40, STRIP_TOP, STAGE.width - 80, 58, 12); c.fill();
    write('Inventory', 60, STRIP_TOP + 37, 17, INK.soft, 'left', SANS);
    write('Click a thing, then click where it belongs', 1240, STRIP_TOP + 37, 14, INK.soft, 'right', SANS);
    game.satchel.forEach((id, i) => {
      const x = SLOT_X + i * SLOT_STEP;
      const picked = game.chosen === id;
      c.fillStyle = picked ? '#3a2f14' : '#2c3550';
      pill(c, x, STRIP_TOP + 8, SLOT_W, 42, 8); c.fill();
      c.strokeStyle = picked ? INK.gold : '#5a6a8a';
      c.lineWidth = picked ? 3 : 1;
      pill(c, x, STRIP_TOP + 8, SLOT_W, 42, 8); c.stroke();
      paintThingGlyph(id, x + 20, STRIP_TOP + 29);
      write(labelOf(id), x + 38, STRIP_TOP + 35, 15, INK.paper, 'left', SANS);
    });
  }

  function paintPointerTag(pointer) {
    if (!pointer || !pointer.words) return;
    c.font = '15px ' + SANS;
    const w = c.measureText(pointer.words).width + 22;
    c.fillStyle = 'rgba(28,36,56,0.92)';
    pill(c, pointer.x + 16, pointer.y + 14, w, 28, 8); c.fill();
    write(pointer.words, pointer.x + 27, pointer.y + 33, 15, INK.gold, 'left', SANS);
  }

  function paintNotice(title, lines, prompt, alignLeft) {
    const w = 700; const h = 268;
    const x = alignLeft ? 48 : (STAGE.width - w) / 2;
    const y = 36;
    c.fillStyle = INK.panelFill;
    pill(c, x, y, w, h, 16); c.fill();
    c.strokeStyle = INK.panelRim;
    c.lineWidth = 3;
    pill(c, x, y, w, h, 16); c.stroke();
    const cx = x + w / 2;
    write(title, cx, y + 64, 42, INK.gold, 'center', SERIF);
    lines.forEach((line, i) => write(line, cx, y + 112 + i * 32, 20, INK.paper, 'center', SERIF));
    write(prompt, cx, y + h - 28, 19, INK.soft, 'center', SANS);
  }

  function paint(game, view, pointer, t) {
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.fillStyle = INK.panelFill;
    c.fillRect(0, 0, canvas.width, canvas.height);
    c.setTransform(frame.scale, 0, 0, frame.scale, frame.ox, frame.oy);
    paintSky(t);
    paintSea(t);
    paintTower(game);
    paintPath();
    paintBucket(game);
    paintChest(game);
    paintGull(game, t);
    paintHero(game, t);
    paintSparkles(game, pointer ? pointer.place : null, t);
    paintSpeech(game);
    paintStrip(game);
    if (pointer) paintPointerTag(pointer);
    if (view === VIEW_TITLE) {
      paintNotice('Lantern Light', [
        'Pip and the Last Lighthouse',
        'The lamp went out at dusk. Feed a gull, find the oil,',
        'and light the way home before the fog rolls in.',
      ], 'Click or press Space to begin', false);
    } else if (view === VIEW_END) {
      paintNotice('The Light Is Back!', [
        'Ships turn for home, and the harbour glows gold.',
        'Pip finished in ' + game.moves + ' clever moves.',
        'Bram the gull is already asking for a second sardine.',
      ], 'Press Space or click to play again', true);
    }
  }

  fitCanvas();
  window.addEventListener('resize', fitCanvas);
  return {
    paint,
    slotAt(x, y) {
      return { x: SLOT_X, y: STRIP_TOP + 8, w: SLOT_W, h: 42, step: SLOT_STEP };
    },
  };
}
