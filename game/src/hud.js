// hud.js — the frame around the scene: title bar with score, time and the
// objective checklist; the dialogue bar; the inventory strip with two objects.

import { OBJECTIVES, elapsedSeconds, formatTime, objectiveDone } from './state.js';

const W = 1280;

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawTopBar(ctx, state) {
  ctx.fillStyle = '#241608';
  ctx.fillRect(0, 0, W, 64);
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(0, 62, W, 2);
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('The Clockmaker’s Last Key', 16, 28);
  ctx.fillStyle = '#efe3c2';
  ctx.font = '16px Georgia, serif';
  ctx.fillText('A point & click adventure', 16, 50);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 18px Georgia, serif';
  ctx.fillText(`SCORE  ${state.score}`, 470, 28);
  ctx.fillStyle = '#efe3c2';
  ctx.font = '16px Georgia, serif';
  ctx.fillText(`TIME  ${formatTime(elapsedSeconds(state))}`, 470, 50);
  ctx.fillText(`CLICKS  ${state.clicks}`, 620, 50);

  // Objective checklist, right side: heading + three rows, all inside the 64px bar.
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText('OBJECTIVES', 800, 15);
  ctx.font = '13px Georgia, serif';
  OBJECTIVES.forEach((obj, i) => {
    const done = objectiveDone(state, obj.id);
    ctx.fillStyle = done ? '#8fd694' : '#efe3c2';
    ctx.fillText(`${done ? '✓' : '○'}  ${obj.label}`, 800, 28 + i * 12);
  });
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line !== '') lines.push(line);
  return lines.slice(0, 2);
}

function drawDialogueBar(ctx, state) {
  ctx.fillStyle = '#241608';
  ctx.fillRect(0, 560, W, 80);
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(0, 560, W, 2);
  // Speaker portrait dot.
  ctx.fillStyle = state.speaker === 'Tobin' ? '#5a4a6b' : '#7a2a26';
  ctx.beginPath();
  ctx.arc(48, 600, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#efe3c2';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(state.speaker === 'Tobin' ? 'TB' : 'MI', 48, 605);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText(state.speaker, 84, 588);
  ctx.fillStyle = '#efe3c2';
  ctx.font = '17px Georgia, serif';
  const lines = wrapText(ctx, `“${state.dialogue}”`, 1150);
  lines.forEach((line, i) => ctx.fillText(line, 84, 612 + i * 20));
}

function drawKeyIcon(ctx, x, y) {
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, 8, 0, Math.PI * 2);
  ctx.moveTo(x + 7, y + 4);
  ctx.lineTo(x + 22, y + 18);
  ctx.moveTo(x + 16, y + 12);
  ctx.lineTo(x + 20, y + 8);
  ctx.moveTo(x + 20, y + 16);
  ctx.lineTo(x + 24, y + 12);
  ctx.stroke();
}

function drawCogIcon(ctx, x, y) {
  ctx.strokeStyle = '#c9d6d2';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, 10, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, 4, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * 10, y + Math.sin(a) * 10);
    ctx.lineTo(x + Math.cos(a) * 15, y + Math.sin(a) * 15);
    ctx.stroke();
  }
}

function drawInventoryStrip(ctx, state) {
  ctx.fillStyle = '#1d1208';
  ctx.fillRect(0, 640, W, 80);
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(0, 640, W, 2);
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('INVENTORY', 16, 688);
  ctx.fillStyle = '#efe3c2';
  ctx.font = '14px Georgia, serif';
  ctx.fillText('Click a glowing hotspot — keys 1 / 2 / 3 work too', 16, 708);

  const slots = [
    { key: 'key', label: 'Brass Key', draw: drawKeyIcon },
    { key: 'cog', label: 'Cogwheel', draw: drawCogIcon },
  ];
  slots.forEach((slot, i) => {
    const x = 480 + i * 220;
    const y = 652;
    const owned = state.inventory[slot.key];
    ctx.fillStyle = owned ? '#3a2a1a' : '#241608';
    roundRect(ctx, x, y, 200, 56, 8);
    ctx.fill();
    ctx.strokeStyle = owned ? '#d9a441' : '#6b5a3a';
    ctx.setLineDash(owned ? [] : [5, 4]);
    ctx.lineWidth = 2;
    roundRect(ctx, x, y, 200, 56, 8);
    ctx.stroke();
    ctx.setLineDash([]);
    if (owned) {
      slot.draw(ctx, x + 28, y + 28);
      ctx.fillStyle = '#efe3c2';
      ctx.font = 'bold 16px Georgia, serif';
      ctx.fillText(slot.label, x + 52, y + 33);
    } else {
      ctx.fillStyle = '#8a7a5a';
      ctx.font = '15px Georgia, serif';
      ctx.fillText(`— ${slot.label} —`, x + 52, y + 33);
    }
  });

  ctx.textAlign = 'right';
  ctx.fillStyle = '#8a7a5a';
  ctx.font = '14px Georgia, serif';
  ctx.fillText('No network · plays offline · original art, story & sound', W - 16, 688);
  ctx.fillText('Mira & Tobin — The Clockmaker’s Last Key', W - 16, 708);
  ctx.textAlign = 'left';
}

export function drawHud(ctx, state) {
  drawTopBar(ctx, state);
  drawDialogueBar(ctx, state);
  drawInventoryStrip(ctx, state);
}
