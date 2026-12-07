// state.js — the whole game state: puzzle stages, inventory, score, timer.
// One clear job: hold what is true about the world and answer what a click does.

export const STAGE = { NEED_KEY: 0, HAVE_KEY: 1, HAVE_COG: 2, WON: 3 };

export const OBJECTIVES = [
  { id: 'key', label: 'Find the brass winding key' },
  { id: 'clock', label: 'Wind the grandfather clock' },
  { id: 'cog', label: 'Return the cogwheel to Tobin' },
];

export function createGameState() {
  return {
    stage: STAGE.NEED_KEY,
    score: 0,
    clicks: 0,
    startedAt: Date.now(),
    elapsedFixed: null, // set by ?shot= so screenshots show a fixed clock
    inventory: { key: false, cog: false },
    drawerOpen: false,
    clockWound: false,
    panelOpen: false,
    tobinMood: 'worried', // worried -> hopeful -> delighted
    speaker: 'Mira',
    dialogue: 'The shop has been silent for forty years. Tobin says only the old clock can wake it.',
    banner: null, // win banner text once the music box plays
    musicNotes: 0, // floating notes after the win, 0..8
    hovered: null, // hotspot id under the cursor
    selected: null, // hotspot id picked by keyboard (1/2/3)
    flash: null, // {x, y, until} click ripple
    wonAt: null, // timestamp of the win, for the final score line
  };
}

export function elapsedSeconds(state) {
  if (state.elapsedFixed !== null) return state.elapsedFixed;
  return Math.floor((Date.now() - state.startedAt) / 1000);
}

export function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function objectiveDone(state, id) {
  if (id === 'key') return state.inventory.key;
  if (id === 'clock') return state.clockWound;
  if (id === 'cog') return state.stage === STAGE.WON;
  return false;
}

// Apply a hotspot click. Returns the sound to play: 'pickup' | 'chime' | 'win' | 'blip' | null.
export function applyHotspot(state, id) {
  state.clicks++;
  if (id === 'drawer') return useDrawer(state);
  if (id === 'clock') return useClock(state);
  if (id === 'tobin') return useTobin(state);
  return null;
}

function useDrawer(state) {
  if (!state.inventory.key) {
    state.inventory.key = true;
    state.drawerOpen = true;
    state.stage = STAGE.HAVE_KEY;
    state.score += 100;
    state.speaker = 'Mira';
    state.dialogue = 'There it is — the brass winding key, warm as if it was waiting for me.';
    return 'pickup';
  }
  state.speaker = 'Mira';
  state.dialogue = 'The drawer is empty now, just dust and one bent nail.';
  return 'blip';
}

function useClock(state) {
  if (!state.inventory.key) {
    state.speaker = 'Tobin';
    state.dialogue = 'That clock is stiff as a miser’s heart. It needs its winding key first, child.';
    return 'blip';
  }
  if (!state.clockWound) {
    state.clockWound = true;
    state.panelOpen = true;
    state.inventory.cog = true;
    state.stage = STAGE.HAVE_COG;
    state.tobinMood = 'hopeful';
    state.score += 100;
    state.speaker = 'Mira';
    state.dialogue = 'The key turns! The clock coughs, chimes — and a cogwheel drops into my palm.';
    return 'chime';
  }
  state.speaker = 'Mira';
  state.dialogue = 'Tick… tock… tick… tock. The old clock is alive again, and it sounds proud of it.';
  return 'blip';
}

function useTobin(state) {
  if (state.stage === STAGE.HAVE_COG) {
    state.stage = STAGE.WON;
    state.tobinMood = 'delighted';
    state.score += 100 + Math.max(0, 120 - elapsedSeconds(state));
    state.banner = 'THE SHOP TICKS AGAIN';
    state.musicNotes = 8;
    state.wonAt = Date.now();
    state.speaker = 'Tobin';
    state.dialogue = 'The cog! Fit it here — listen… music! Real music, after forty silent years!';
    return 'win';
  }
  if (state.stage === STAGE.WON) {
    state.speaker = 'Tobin';
    state.dialogue = 'Play it again, Mira. I never thought I would hear that tune twice in one life.';
    return 'blip';
  }
  if (state.stage === STAGE.HAVE_KEY) {
    state.speaker = 'Tobin';
    state.dialogue = 'You found the key! Now wind the grandfather clock — gently, she is older than me.';
    return 'blip';
  }
  state.speaker = 'Tobin';
  state.dialogue = 'Forty years silent, and the answer is in this room. The drawer, the clock — look closely.';
  return 'blip';
}
