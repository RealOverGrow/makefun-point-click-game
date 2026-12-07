// main.js — boots the game: reads ?shot= for staged screenshots, starts the
// render loop, and wires input and sound. The game auto-starts into gameplay:
// there is no title screen, no start button, no waiting.

import { STAGE, createGameState } from './state.js';
import { HOTSPOTS, hotspotStatus } from './dialogue.js';
import { drawScene } from './scene.js';
import { drawHud } from './hud.js';
import { attachInput } from './input.js';
import { armAudioOnGesture, playSound } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const state = createGameState();
window.__game = { state, HOTSPOTS };

function applyShot(query) {
  const shot = query.get('shot');
  if (!shot) return;
  // Fixed stages for the maker's screenshots: every shot is mid-gameplay.
  if (shot === '1') {
    state.elapsedFixed = 7;
    state.clicks = 0;
  } else if (shot === '2') {
    state.elapsedFixed = 23;
    state.clicks = 1;
    state.inventory.key = true;
    state.drawerOpen = true;
    state.stage = STAGE.HAVE_KEY;
    state.score = 100;
    state.speaker = 'Tobin';
    state.dialogue = 'You found the key! Now wind the grandfather clock — gently, she is older than me.';
  } else if (shot === '3') {
    state.elapsedFixed = 41;
    state.clicks = 2;
    state.inventory.key = true;
    state.inventory.cog = true;
    state.drawerOpen = true;
    state.clockWound = true;
    state.panelOpen = true;
    state.stage = STAGE.HAVE_COG;
    state.tobinMood = 'hopeful';
    state.score = 200;
    state.speaker = 'Mira';
    state.dialogue = 'The key turns! The clock coughs, chimes — and a cogwheel drops into my palm.';
  } else if (shot === '4') {
    state.elapsedFixed = 65;
    state.clicks = 3;
    state.inventory.key = true;
    state.inventory.cog = true;
    state.drawerOpen = true;
    state.clockWound = true;
    state.panelOpen = true;
    state.stage = STAGE.WON;
    state.tobinMood = 'delighted';
    state.score = 355;
    state.banner = 'THE SHOP TICKS AGAIN';
    state.musicNotes = 8;
    state.wonAt = Date.now();
    state.speaker = 'Tobin';
    state.dialogue = 'The cog! Fit it here — listen… music! Real music, after forty silent years!';
  }
}

applyShot(new URLSearchParams(window.location.search));

attachInput(canvas, state, playSound);
armAudioOnGesture();

// The scene is 1280x720; the canvas element fills the window, so the drawing
// is scaled by the browser. Keep the loop cheap: one scene + one HUD per frame.
// The first frame is flagged for screenshot tooling that waits on it.
let firstFrame = true;
function frame(t) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawScene(ctx, state, t, HOTSPOTS, hotspotStatus);
  drawHud(ctx, state);
  if (firstFrame) {
    firstFrame = false;
    window.__firstFrame = true;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
