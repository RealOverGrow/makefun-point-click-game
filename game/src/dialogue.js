// dialogue.js — the three hotspots: where they sit, what they are called,
// what the cursor says about them. Tobin remembers what the player did:
// his lines live in state.js and change with the stage.

// Hotspot rects are in the game's fixed 1280x720 space.
export const HOTSPOTS = [
  {
    id: 'drawer',
    key: '1',
    label: 'Workbench drawer',
    hint: 'Something brass glints inside…',
    rect: { x: 96, y: 398, width: 210, height: 118 },
  },
  {
    id: 'clock',
    key: '2',
    label: 'Grandfather clock',
    hint: 'Its hands have not moved in forty years.',
    rect: { x: 872, y: 150, width: 190, height: 366 },
  },
  {
    id: 'tobin',
    key: '3',
    label: 'Old Tobin, the clockmaker',
    hint: 'He watches you with worried, hopeful eyes.',
    rect: { x: 660, y: 240, width: 150, height: 276 },
  },
];

export function hotspotAt(x, y) {
  for (const spot of HOTSPOTS) {
    const r = spot.rect;
    if (x >= r.x && x <= r.x + r.width && y >= r.y && y <= r.y + r.height) return spot;
  }
  return null;
}

export function hotspotByKey(key) {
  return HOTSPOTS.find((spot) => spot.key === key) ?? null;
}

// What the hover chip under the cursor should read for this hotspot right now.
export function hotspotStatus(state, id) {
  // The chip always names the action the player can take right now.
  if (id === 'drawer') return state.inventory.key ? 'Empty drawer' : 'Workbench drawer — open it';
  if (id === 'clock') {
    if (!state.inventory.key) return 'Grandfather clock — needs its key';
    return state.clockWound ? 'Grandfather clock — ticking!' : 'Grandfather clock — wind it';
  }
  if (id === 'tobin') {
    if (state.stage === 3) return 'Old Tobin — delighted';
    if (state.stage === 2) return 'Old Tobin — give him the cogwheel';
    return 'Old Tobin — ask him';
  }
  return '';
}
