// hush.js (paper cut-out): "Every hush is one dollar", 22.7 s, 5 shots. Original puppets Pom and Lulu.
(() => {
  const GY = 985;
  const house2 = (x, roof, door, s = 1) => house(x, 830, s, { roof, door });
  const sceneBack = (lt, o = {}) => {
    backdrop(o.sky || PC.sky, { to: 'rgba(255,240,210,.35)' });
    layer(.25, () => { sun(1560, 190, 85); cloud(420, 210, 300, { hang: 'string', seed: 1 }); cloud(1180, 150, 230, { hang: 'string', seed: 2 }); });
    layer(.5, () => hills(960, 700, 3800, 120, PC.mint, { seed: 3, bumps: 3 }));
    layer(.8, () => { house2(260, PC.tomato, PC.teal); house2(760, PC.violet, PC.yellow, .95); house2(1260, PC.blue, PC.red, 1.05); house2(1740, PC.mustard, PC.teal); });
    hills(960, 925, 3800, 60, PC.leaf, { seed: 5, bumps: 2 });
    piece(SH.hills(3800, 30, 2, 9, 200), { x: 960, y: 1000, col: PC.sand, mat: 'kraft', torn: 'top', depth: .6, seed: 9 });
  };
  const bill = (x, y, rot, k, sd) => piece(SH.rect(78, 40), { x, y, rot, col: PC.leaf, mat: 'card', depth: 1.6, seed: 700 + sd, jit: 0, alpha: k });
  const bills = (st, t0, x, y, n = 3, sd = 0) => { for (let i = 0; i < n; i++) { const k = (st - t0 - i * .12) / 1.0; if (k > 0 && k < 1) { bill(x + (i - (n - 1) / 2) * 70, y - 220 * k, -12 + i * 12, 1 - k * .6, sd + i); piece(SH.circle(8), { x: x + (i - (n - 1) / 2) * 70, y: y - 220 * k, col: PC.yellow, depth: 1.7, seed: 800 + sd + i, jit: 0 }); } } };
  const sea = (lvl, st) => {                                  // rising sea of bills, lvl px
    if (lvl <= 4) return;
    for (let i = 0; i < 3; i++) piece(SH.hills(3800, 40 + lvl, 3, 20 + i, 80), { x: 960, y: GY + 120 - lvl + i * 24 + Math.sin(st * 3 + i) * 6, col: [PC.leaf, PC.grass, PC.forest][i], mat: 'paper', torn: 'top', depth: 1.4 + i * .1, seed: 40 + i, jit: 0 });
  };

  // A 0–5.1: the rule, grandma
  function shotA(t, lt, dur) {
    const st = sm(lt);
    paperCam(lt, [[0, [960, 540, 1]], [dur, [940, 545, 1.08]]]);
    sceneBack(lt);
    const lm = moods(lt, [[0, 'neutral'], [.9, 'determined'], [1.5, 'happy']]);
    lulu(640, GY, 44, { view: '3q', ...lm, armR: st > .9 && st < 1.7 ? [120, 20] : [-8, 6], armL: st > .9 && st < 1.7 ? [-120, -20] : [8, -6], look: [.4, -.2] });
    [1.0, 1.45, 1.9].forEach((h, i) => bills(st, h, 640, GY - 180, 2, i * 5));
    const gm = moods(lt, [[0, 'sleepy'], [4.2, 'surprised'], [4.7, 'happy']]);
    pom(1380, GY + 5, 62, { view: 'front', ...gm, flip: true });
    if (st > 3.0 && st < 4.4) bills(st, 3.0, 1380, GY - 120, 4, 30);
    if (st > 3.0) for (let i = 0; i < Math.min(10, Math.floor((st - 3.0) * 8)); i++) piece(SH.rect(80, 36), { x: 1530 + (i % 5) * 60, y: GY + 20 - Math.floor(i / 5) * 40, rot: (i % 3 - 1) * 7, col: PC.leaf, mat: 'card', depth: 1.3, seed: 900 + i, jit: 0 });
    if (st > 4.2) emote('sparkle', 1380, GY - 260, 50, st - 4.2);
    camEnd();
    trBook(t, seg(sm(lt), 0, .8));
  }
  // B 5.1–11.3: mailman, baby, me
  function shotB(t, lt, dur) {
    const st = sm(lt);
    paperCam(lt, [[0, [960, 540, 1]], [dur, [960, 545, 1.05]]], { stepped: true, fps: 6 });
    sceneBack(lt);
    if (st < 2.1) {
      const mx = lerp(150, 1800, clamp(st / 1.8)), wc = walkCycle(st, { stride: 1.1, rate: 2.6 });
      pom(mx, GY, 58, { view: '3q', ...moods(lt, [[0, 'determined']]), ...wc, lean: 4 });
      [0, 1, 2, 3].forEach(i => bills(st, .1 + i * .42, 260 + i * 500, GY - 280, 2, 50 + i * 4));
    } else if (st < 4.3) {
      const s2 = st - 2.1; lulu(960, GY + 20, 26, { view: 'front', ...moods(lt, [[0, 'neutral'], [2.5, 'laugh']]) });
      bills(st, 2.8 - 0, 960, GY - 90, 3, 70); bills(st, 3.4, 960, GY - 90, 3, 80);
    } else {
      const s3 = st - 4.3; lulu(960, GY, 60, { view: 'front', ...moods(lt, [[0, 'excited']]), armR: [110, 20], armL: [-110, -20], dy: -Math.abs(Math.sin(st * 9)) * .12 });
      for (let i = 0; i < 9; i++) bills(st, 4.4 + i * .18, 700 + ((i * 97) % 520), GY - 260, 1, 100 + i * 3);
    }
    camEnd();
    trTear(t, seg(sm(lt), 0, .75));
  }
  // C 11.3–14.3: out of hand, to the roofs
  function shotC(t, lt, dur) {
    const st = sm(lt), k = ease(seg(st, .3, 2.8));
    paperCam(lt, [[0, [960, 540, 1]], [dur, [960, 500, 1.04]]]);
    sceneBack(lt);
    lulu(900, GY - k * 260, 52, { view: 'front', ...moods(lt, [[0, 'scared']]), armR: [120, 20], armL: [-120, -20] });
    sea(Math.round(k * 340), st);
    for (let i = 0; i < 6; i++) bills(st, .1 + i * .4, 200 + i * 320, GY - 400, 1, 120 + i);
    camEnd();
    trFlip(t, seg(sm(lt), 0, .8));
  }
  // D 14.3–18.7: the wave
  function shotD(t, lt, dur) {
    const st = sm(lt), xc = lerp(-300, 1500, ease(seg(st, .2, 4.1)));
    paperCam(lt, [[0, [960, 540, 1]], [dur, [980, 540, 1.04]]]);
    sceneBack(lt, { sky: PC.peach });
    house(1640, 830, 1.15, { roof: PC.rose, door: PC.teal });
    pom(1480, GY, 60, { view: 'front', flip: true, ...moods(lt, [[0, 'scared'], [3.4, 'cry']]) });
    piece(SH.poly([[-700, 360], [-560, 140], [-300, -60], [0, -230], [170, -300], [270, -210], [300, 0], [250, 360]]), { x: xc, y: GY - 100, col: PC.leaf, mat: 'paper', torn: 'all', depth: 1.8, seed: 61, jit: 0 });
    piece(SH.poly([[-560, 360], [-420, 160], [-160, -30], [60, -150], [150, -190], [190, -80], [200, 360]]), { x: xc - 60, y: GY - 60, col: PC.grass, mat: 'paper', depth: 1.9, seed: 62, jit: 0 });
    for (let i = 0; i < 8; i++) bills(st, .3 + i * .5, xc + 40 - i * 40, GY - 360, 1, 140 + i);
    camEnd();
    trSlide(t, seg(sm(lt), 0, .7), { dir: 'left' });
  }
  // E 18.7–22.7: the twist
  function shotE(t, lt, dur) {
    const st = sm(lt), back = ease(seg(st, 1.9, 3.3));
    paperCam(lt, [[0, [960, 540, 1]], [dur, [960, 545, 1.08]]]);
    sceneBack(lt);
    sea(Math.round(330 * (1 - back)), st);
    const m = moods(lt, [[0, 'surprised'], [.9, 'determined'], [2.9, 'happy'], [3.5, 'love']]);
    lulu(900, GY - 80 * (1 - back), 56, { view: 'front', ...m, armR: st > 1.1 && st < 3.2 ? [120, 30 + Math.sin(st * 7) * 25] : [-8, 6], armL: st > 1.1 && st < 3.2 ? [-120, -30] : [8, -6] });
    if (st > 3.1) { pom(1300, GY, 62, { view: 'front', flip: true, ...moods(lt, [[0, 'love']]) }); confetti(lt, 1000, 700, { t0: 3.2, n: 30, power: 1 }); }
    camEnd();
    trBook(t, seg(sm(lt), 0, .8));
    sheetOut(seg(sm(lt), dur - .5, dur), { col: PC.cream });
  }
  shots([[0, shotA], [5.1, shotB], [11.3, shotC], [14.3, shotD], [18.7, shotE]]);
  captionTrack([[0, 2.7, 'In this town, every hush gives you $1', { style: 'label', size: 66 }], [2.8, 5.1, 'Grandma hushed in her sleep and woke up a millionaire', { style: 'label', size: 66 }], [5.4, 7.1, 'The mailman hushes at every house', { style: 'label', size: 66 }], [7.2, 9.4, 'My baby brother said hush before mom', { style: 'label', size: 66 }], [9.5, 11.2, 'And me? I hush more than anyone', { style: 'label', size: 66 }], [11.3, 12.3, 'Then it got out of hand', { style: 'label', size: 66 }], [12.4, 14.2, 'By Friday the money was up to the roofs', { style: 'label', size: 66 }], [14.3, 18.6, "A giant wave of money rolled toward grandma's house", { style: 'label', size: 66 }], [18.7, 19.5, 'And then it hit me', { style: 'label', size: 66 }], [19.6, 22.6, 'If a hush gives you $1, a backwards hush takes one away', { style: 'label', size: 66 }]]);
})();
