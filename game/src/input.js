// input.js — mouse and keyboard: hover glow, click ripples, keys 1/2/3 + Enter.
// One clear job: turn pointer and key events into hotspot actions.

import { applyHotspot } from './state.js';
import { HOTSPOTS, hotspotAt, hotspotByKey } from './dialogue.js';

export function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

export function attachInput(canvas, state, onSound) {
  canvas.addEventListener('mousemove', (event) => {
    const point = canvasPoint(canvas, event);
    const spot = hotspotAt(point.x, point.y);
    state.hovered = spot ? spot.id : null;
    canvas.style.cursor = spot ? 'pointer' : 'default';
  });

  canvas.addEventListener('mouseleave', () => {
    state.hovered = null;
    canvas.style.cursor = 'default';
  });

  canvas.addEventListener('click', (event) => {
    const point = canvasPoint(canvas, event);
    const spot = hotspotAt(point.x, point.y);
    if (!spot) return;
    state.flash = { x: point.x, y: point.y, until: Date.now() + 300 };
    const sound = applyHotspot(state, spot.id);
    if (sound) onSound(sound);
    announce(canvas, state);
  });

  window.addEventListener('keydown', (event) => {
    if (event.key >= '1' && event.key <= '3') {
      const spot = hotspotByKey(event.key);
      if (spot) {
        state.selected = spot.id;
        state.hovered = spot.id;
      }
      return;
    }
    if (event.key === 'Enter' && state.selected) {
      const spot = HOTSPOTS.find((s) => s.id === state.selected);
      if (spot) {
        state.flash = {
          x: spot.rect.x + spot.rect.width / 2,
          y: spot.rect.y + spot.rect.height / 2,
          until: Date.now() + 300,
        };
      }
      const sound = applyHotspot(state, state.selected);
      if (sound) onSound(sound);
      announce(canvas, state);
    }
    if (event.key === 'Escape') {
      state.selected = null;
      state.hovered = null;
    }
  });
}

function announce(canvas, state) {
  const status = document.getElementById('status');
  if (status) status.textContent = `${state.speaker}: ${state.dialogue}`;
}
