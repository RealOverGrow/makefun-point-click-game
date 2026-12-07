// scene.js — paints the clockmaker's workshop: dusk window, shelves of clocks,
// workbench, grandfather clock, Tobin, and Mira. All art is drawn in code;
// nothing is loaded from a file. One clear job: draw the world.

const W = 1280;
const H = 720;

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawWallAndWindow(ctx, t) {
  // Warm plaster wall, darker toward the floor.
  const wall = ctx.createLinearGradient(0, 64, 0, 560);
  wall.addColorStop(0, '#6b4a2f');
  wall.addColorStop(0.6, '#54371f');
  wall.addColorStop(1, '#3d2716');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 64, W, 496);

  // Arched dusk window, upper left: violet sky, low sun, rooftops.
  ctx.fillStyle = '#2c1e33';
  ctx.beginPath();
  ctx.moveTo(70, 200);
  ctx.lineTo(70, 120);
  ctx.quadraticCurveTo(170, 40, 270, 120);
  ctx.lineTo(270, 200);
  ctx.closePath();
  ctx.fill();
  const sky = ctx.createLinearGradient(0, 60, 0, 200);
  sky.addColorStop(0, '#3a2b5c');
  sky.addColorStop(0.55, '#b65a4a');
  sky.addColorStop(1, '#e8a34c');
  ctx.fillStyle = sky;
  ctx.beginPath();
  ctx.moveTo(80, 200);
  ctx.lineTo(80, 122);
  ctx.quadraticCurveTo(170, 52, 260, 122);
  ctx.lineTo(260, 200);
  ctx.closePath();
  ctx.fill();
  // Sun and rooftops inside the window.
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(205, 150, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#241a2e';
  ctx.beginPath();
  ctx.moveTo(80, 200);
  ctx.lineTo(120, 168);
  ctx.lineTo(160, 200);
  ctx.lineTo(200, 172);
  ctx.lineTo(260, 200);
  ctx.closePath();
  ctx.fill();
  // Window frame bars.
  ctx.strokeStyle = '#2c1e33';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(170, 52);
  ctx.lineTo(170, 200);
  ctx.moveTo(80, 130);
  ctx.lineTo(260, 130);
  ctx.stroke();

  // A shaft of evening light falling across the floor.
  ctx.save();
  ctx.globalAlpha = 0.10 + 0.02 * Math.sin(t / 900);
  ctx.fillStyle = '#ffcf7a';
  ctx.beginPath();
  ctx.moveTo(90, 200);
  ctx.lineTo(260, 200);
  ctx.lineTo(560, 560);
  ctx.lineTo(300, 560);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawFloorAndRug(ctx) {
  ctx.fillStyle = '#4a2f1c';
  ctx.fillRect(0, 516, W, 44);
  ctx.fillStyle = '#3a2413';
  for (let x = 0; x < W; x += 96) {
    ctx.fillRect(x, 516, 2, 44);
  }
  // Deep red rug with a gold border, centre of the room.
  ctx.fillStyle = '#7a2a26';
  roundRect(ctx, 380, 522, 520, 38, 8);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 3;
  roundRect(ctx, 390, 527, 500, 28, 6);
  ctx.stroke();
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(640, 541, 9, 0, Math.PI * 2);
  ctx.fill();
}

function drawShelves(ctx) {
  // Two shelves of small clocks, upper right.
  ctx.fillStyle = '#2e1c0e';
  ctx.fillRect(950, 96, 290, 12);
  ctx.fillRect(950, 178, 290, 12);
  const faces = ['#e8c87a', '#c9d6d2', '#e8b48a', '#d9c9a8'];
  for (let i = 0; i < 4; i++) {
    const x = 975 + i * 68;
    const y = i % 2 === 0 ? 66 : 148;
    ctx.fillStyle = '#1d1208';
    roundRect(ctx, x - 4, y - 6, 52, 36, 4);
    ctx.fill();
    ctx.fillStyle = faces[i];
    ctx.beginPath();
    ctx.arc(x + 22, y + 12, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#241608';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 22, y + 12);
    ctx.lineTo(x + 22, y + 2);
    ctx.moveTo(x + 22, y + 12);
    ctx.lineTo(x + 30, y + 15);
    ctx.stroke();
  }
  // Hanging pendulum clock on the wall.
  ctx.fillStyle = '#241608';
  roundRect(ctx, 420, 96, 64, 84, 8);
  ctx.fill();
  ctx.fillStyle = '#efe3c2';
  ctx.beginPath();
  ctx.arc(452, 122, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#241608';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(452, 122);
  ctx.lineTo(452, 106);
  ctx.moveTo(452, 122);
  ctx.lineTo(464, 128);
  ctx.stroke();
}

function drawWorkbench(ctx, state) {
  // Heavy oak bench, left side, with the drawer hotspot.
  ctx.fillStyle = '#5a3a20';
  ctx.fillRect(80, 400, 240, 16);
  ctx.fillStyle = '#6b4526';
  ctx.fillRect(92, 416, 216, 100);
  ctx.fillStyle = '#3d2716';
  ctx.fillRect(92, 416, 10, 100);
  ctx.fillRect(298, 416, 10, 100);
  // The drawer: closed, or open with the key gone.
  ctx.fillStyle = state.drawerOpen ? '#2e1c0e' : '#7a4e2a';
  ctx.fillRect(120, 430, 160, 46);
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  ctx.strokeRect(120, 430, 160, 46);
  if (state.drawerOpen) {
    ctx.fillStyle = '#1d1208';
    ctx.fillRect(126, 436, 148, 34);
    if (!state.inventory.key) {
      ctx.fillStyle = '#e8c87a';
      ctx.fillRect(150, 448, 46, 10);
    }
  } else {
    ctx.fillStyle = '#d9a441';
    ctx.beginPath();
    ctx.arc(200, 453, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  // Tools and the little music box resting on the bench.
  ctx.fillStyle = '#8a8f96';
  ctx.fillRect(240, 388, 52, 8);
  ctx.fillStyle = '#b0413e';
  ctx.fillRect(288, 384, 10, 14);
  ctx.fillStyle = '#3a2a1a';
  roundRect(ctx, 96, 372, 62, 28, 4);
  ctx.fill();
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(100, 368, 54, 6);
  ctx.fillStyle = '#e8c87a';
  ctx.beginPath();
  ctx.arc(164, 372, 5, 0, Math.PI * 2);
  ctx.fill();
}

function drawGrandfatherClock(ctx, state, t) {
  const x = 872;
  const y = 150;
  // Tall walnut case with a brass-trimmed face.
  ctx.fillStyle = '#2e1a0c';
  roundRect(ctx, x, y, 190, 366, 10);
  ctx.fill();
  ctx.fillStyle = '#4a2c14';
  roundRect(ctx, x + 10, y + 10, 170, 346, 8);
  ctx.fill();
  ctx.fillStyle = '#efe3c2';
  ctx.beginPath();
  ctx.arc(x + 95, y + 92, 62, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x + 95, y + 92, 62, 0, Math.PI * 2);
  ctx.stroke();
  // Hands: stuck at 11:58 until wound, then they tick.
  const wound = state.clockWound;
  const tick = wound ? Math.floor(t / 1000) % 60 : 0;
  const minuteAngle = wound ? -Math.PI / 2 + tick * 0.02 : -Math.PI / 2 - 0.12;
  const hourAngle = wound ? -Math.PI / 2 - 0.5 + tick * 0.002 : -Math.PI / 2 - 0.55;
  ctx.strokeStyle = '#241608';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + 95, y + 92);
  ctx.lineTo(x + 95 + Math.cos(hourAngle) * 32, y + 92 + Math.sin(hourAngle) * 32);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 95, y + 92);
  ctx.lineTo(x + 95 + Math.cos(minuteAngle) * 48, y + 92 + Math.sin(minuteAngle) * 48);
  ctx.stroke();
  // Numerals: twelve, three, six, nine.
  ctx.fillStyle = '#241608';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('12', x + 95, y + 46);
  ctx.fillText('3', x + 143, y + 97);
  ctx.fillText('6', x + 95, y + 148);
  ctx.fillText('9', x + 47, y + 97);
  // Pendulum window: still, or swinging once wound.
  ctx.fillStyle = '#1d1208';
  roundRect(ctx, x + 55, y + 190, 80, 130, 6);
  ctx.fill();
  const swing = wound ? Math.sin(t / 450) * 0.35 : 0;
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 95, y + 196);
  ctx.lineTo(x + 95 + Math.sin(swing) * 34, y + 290);
  ctx.stroke();
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(x + 95 + Math.sin(swing) * 34, y + 296, 12, 0, Math.PI * 2);
  ctx.fill();
  // Open panel with the cogwheel's empty cradle once wound.
  if (state.panelOpen) {
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath();
    ctx.arc(x + 95, y + 250, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8a6a20';
    ctx.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(x + 95 + Math.cos(a) * 16, y + 250 + Math.sin(a) * 16);
      ctx.lineTo(x + 95 + Math.cos(a) * 23, y + 250 + Math.sin(a) * 23);
      ctx.stroke();
    }
  }
}

function drawPerson(ctx, x, y, scale, palette, bob, opts) {
  // A readable silhouette: coat, head, hair, arms. opts: {apron, beard, hat}.
  const s = scale;
  const lift = Math.sin(bob) * 2;
  ctx.save();
  ctx.translate(x, y + lift);
  ctx.scale(s, s);
  // Coat.
  ctx.fillStyle = palette.coat;
  ctx.beginPath();
  ctx.moveTo(-16, -58);
  ctx.quadraticCurveTo(0, -66, 16, -58);
  ctx.lineTo(20, 10);
  ctx.lineTo(-20, 10);
  ctx.closePath();
  ctx.fill();
  // Apron or waistcoat.
  ctx.fillStyle = palette.trim;
  ctx.fillRect(-12, -52, 24, 56);
  // Arms.
  ctx.strokeStyle = palette.coat;
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-13, -48);
  ctx.lineTo(-24, -14);
  ctx.moveTo(13, -48);
  ctx.lineTo(opts.armUp ? 26 : 24, opts.armUp ? -52 : -14);
  ctx.stroke();
  // Head.
  ctx.fillStyle = palette.skin;
  ctx.beginPath();
  ctx.arc(0, -76, 14, 0, Math.PI * 2);
  ctx.fill();
  // Hair.
  ctx.fillStyle = palette.hair;
  ctx.beginPath();
  ctx.arc(0, -80, 14, Math.PI, Math.PI * 2);
  ctx.fill();
  if (opts.longHair) {
    ctx.fillRect(-14, -82, 6, 26);
    ctx.fillRect(8, -82, 6, 26);
  }
  if (opts.beard) {
    ctx.fillStyle = palette.hair;
    ctx.beginPath();
    ctx.moveTo(-11, -70);
    ctx.quadraticCurveTo(0, -52, 11, -70);
    ctx.quadraticCurveTo(0, -64, -11, -70);
    ctx.fill();
  }
  if (opts.hat) {
    ctx.fillStyle = palette.hat;
    ctx.fillRect(-15, -92, 30, 6);
    ctx.fillRect(-10, -106, 20, 16);
  }
  // Eyes.
  ctx.fillStyle = '#1d1208';
  ctx.beginPath();
  ctx.arc(-5, -77, 1.8, 0, Math.PI * 2);
  ctx.arc(5, -77, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawMusicNotes(ctx, state, t) {
  if (state.musicNotes === 0) return;
  ctx.fillStyle = '#ffd98a';
  ctx.font = '28px Georgia, serif';
  ctx.textAlign = 'center';
  for (let i = 0; i < state.musicNotes; i++) {
    const x = 300 + i * 62 + Math.sin(t / 500 + i) * 8;
    const y = 400 - ((t / 14 + i * 53) % 260);
    ctx.globalAlpha = 0.9;
    ctx.fillText(i % 2 === 0 ? '♪' : '♫', x, y);
  }
  ctx.globalAlpha = 1;
}

function drawWinBanner(ctx, state) {
  if (!state.banner) return;
  ctx.fillStyle = 'rgba(20, 12, 4, 0.72)';
  ctx.fillRect(0, 150, W, 110);
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 3;
  ctx.strokeRect(6, 156, W - 12, 98);
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(state.banner, W / 2, 205);
  ctx.fillStyle = '#efe3c2';
  ctx.font = '20px Georgia, serif';
  const winSeconds = state.elapsedFixed !== null
    ? state.elapsedFixed
    : Math.floor((Date.now() - state.startedAt) / 1000);
  ctx.fillText(`Score ${state.score}  ·  Solved in ${winSeconds}s  ·  ${state.clicks} clicks`, W / 2, 240);
}

export function drawScene(ctx, state, t, hotspots, hotspotStatus) {
  drawWallAndWindow(ctx, t);
  drawShelves(ctx);
  drawFloorAndRug(ctx);
  drawWorkbench(ctx, state);
  drawGrandfatherClock(ctx, state, t);
  // Tobin, the old clockmaker, by the clock — worried, hopeful, delighted.
  const tobinPalette = {
    coat: state.tobinMood === 'delighted' ? '#3f6b4f' : '#5a4a6b',
    trim: '#d9c9a8',
    skin: '#e8b48a',
    hair: '#e8e2d2',
  };
  drawPerson(ctx, 735, 516, 1.5, tobinPalette, t / 700, { beard: true, hat: false, armUp: state.tobinMood === 'delighted' });
  // Tobin's mood word floats just above his head.
  ctx.fillStyle = '#efe3c2';
  ctx.font = 'italic 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(state.tobinMood === 'worried' ? 'Tobin — worried' : state.tobinMood === 'hopeful' ? 'Tobin — hopeful' : 'Tobin — delighted!', 735, 368);
  // Mira, the player character, centre-left with her red scarf.
  const miraPalette = { coat: '#7a2a26', trim: '#d9a441', skin: '#f0c8a0', hair: '#3a2416' };
  drawPerson(ctx, 470, 516, 1.5, miraPalette, t / 600, { longHair: true });
  ctx.fillStyle = '#efe3c2';
  ctx.font = 'italic 15px Georgia, serif';
  ctx.fillText('Mira — you', 470, 368);

  // Hotspot glows: a pulsing dashed outline on the hovered / selected one.
  for (const spot of hotspots) {
    const active = state.hovered === spot.id || state.selected === spot.id;
    const r = spot.rect;
    ctx.save();
    ctx.strokeStyle = active ? '#ffd98a' : 'rgba(255, 217, 138, 0.45)';
    ctx.lineWidth = active ? 3 : 2;
    ctx.setLineDash([8, 6]);
    ctx.lineDashOffset = -t / 60;
    roundRect(ctx, r.x - 6, r.y - 6, r.width + 12, r.height + 12, 10);
    ctx.stroke();
    ctx.restore();
    if (active) {
      ctx.fillStyle = 'rgba(20, 12, 4, 0.85)';
      const label = hotspotStatus(state, spot.id);
      ctx.font = 'bold 15px Georgia, serif';
      const w = ctx.measureText(label).width + 20;
      const lx = Math.max(8, Math.min(W - w - 8, r.x + r.width / 2 - w / 2));
      const ly = r.y - 30;
      roundRect(ctx, lx, ly, w, 24, 6);
      ctx.fill();
      ctx.fillStyle = '#ffd98a';
      ctx.textAlign = 'center';
      ctx.fillText(label, lx + w / 2, ly + 17);
    }
  }

  // Click ripple.
  if (state.flash && Date.now() < state.flash.until) {
    const age = 1 - (state.flash.until - Date.now()) / 300;
    ctx.strokeStyle = `rgba(255, 217, 138, ${1 - age})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(state.flash.x, state.flash.y, 6 + age * 26, 0, Math.PI * 2);
    ctx.stroke();
  }

  drawMusicNotes(ctx, state, t);
  drawWinBanner(ctx, state);
}
