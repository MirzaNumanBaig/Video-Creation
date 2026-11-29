// hush.js: "Every hush is one dollar" (22.7 s, 5 shots). Original story beats retold from the owner's reference; original characters (Pip, Juno).
(() => {
  useText('In this town, every hush gives you $1.Grandma hushed in her sleep and woke up a millionaire.The mailman hushes at every house.My baby brother said hush before mom.And me? I hush more than anyone.Then it got out of hand.By Friday the money was up to the roofs.A giant wave of money rolled down the street, right toward grandma\'s house.And then it hit me.If a hush gives you $1, a backwards hush takes one away.JUNOPIP');
  const GY = 214, GRN = ['#1f6f3a', '#2f9a4b', '#4cc26a', '#8fe6a0'];
  const house = (x, wall, roof, o = {}) => {                 // a small town house, front on
    const w = o.w || 56, h = o.h || 44;
    rect(x, GY - h, w, h, wall); rect(x, GY - h, w, 2, shade(wall, 1)); rect(x, GY - 4, w, 4, shade(wall, -1));
    poly([[x - 5, GY - h], [x + w / 2, GY - h - 26], [x + w + 5, GY - h]], roof);
    rect(x + w / 2 - 5, GY - 22, 10, 22, shade(wall, -2)); rect(x + 7, GY - h + 12, 11, 11, '#bfe8ff'); rect(x + w - 18, GY - h + 12, 11, 11, '#bfe8ff');
    rect(x + 7, GY - h + 12, 11, 1, '#fff'); rect(x + w - 18, GY - h + 12, 11, 1, '#fff');
  };
  const street = (t, o = {}) => {
    sky(P.sky, { soft: .45 }); sunDisc(70, 42, 11, { par: 0 });
    clouds(t, { y: 46, n: 6, par: .12, speed: 4, dy: 36 });
    hills(176, { c: P.far[0], rim: P.far[1], amp: 14, freq: .009, par: .18, seed: 2 });
    ground(() => GY, { flowers: [P.accent[2], P.light[1], '#fff8e8'], tufts: .35 });
    rect(0, GY + 14, LW, 30, '#8c93a0'); rect(0, GY + 14, LW, 2, '#b9bfca');
    for (let x = 6; x < LW; x += 34) rect(x, GY + 30, 16, 2, '#e8ecf4');
    const hs = [['#f0c890', '#b5483a'], ['#a8c8f0', '#6a4a8a'], ['#f4a8a0', '#4a6a9a'], ['#c8e8a8', '#a0583a'], ['#f0e0a0', '#5a7a5a']];
    hs.forEach((c, i) => { if (!(o.skip || []).includes(i)) house(18 + i * 92, c[0], c[1], { h: 40 + (i % 2) * 8 }); });
  };
  const bill = (x, y, k) => {                                // one dollar bill, k 0..1 life
    const yy = y - 34 * k, a = k < .85;
    if (!a) return;
    rect(x - 6, yy - 3, 12, 7, GRN[1]); rect(x - 5, yy - 2, 10, 5, GRN[2]); disc(x, yy, 1, '#ffe27a'); rect(x - 6, yy - 3, 12, 1, GRN[3]);
  };
  const burst = (t, t0, x, y, n = 3) => { for (let i = 0; i < n; i++) { const k = (t - t0 - i * .09) / .9; if (k > 0 && k < 1) bill(x + (i - (n - 1) / 2) * 9, y, k); } };
  const money = lvl => {                                     // rising sea of bills, lvl in px
    if (lvl <= 0) return;
    rect(0, GY - lvl + 8, LW, lvl + 60, GRN[1]);
    for (let y = GY - lvl + 10; y < GY + 40; y += 7) rect(0, y, LW, 1, GRN[0]);
    for (let x = 0; x < LW; x += 11) disc(x, GY - lvl + 8 + Math.round(2 * Math.sin(x * .3)), 6, GRN[2]);
    for (let x = 4; x < LW; x += 29) rect(x, GY - lvl + 14, 6, 4, GRN[3]);
  };
  const IN = (t, t0) => dissolve(1 - seg(t, t0, t0 + .35));
  const OUT = (t, t1) => diamonds(seg(t, t1 - .4, t1), { dir: 'right', size: 22 });

  // 1: the rule (0–5.1) + grandma
  function s1(t) {
    pal('day'); camAt(240, 135); street(t, { skip: [] });
    const s = st(t);
    const jf = act(s, [[0, 'neutral'], [0.9, 'determined'], [1.5, 'happy'], [2.9, 'neutral']]);
    footShadow(150, GY + 4, 12);
    juno(150, GY + 4, { ...jf, t: s, view: 'front', arm: s > .9 && s < 1.6 ? [ARM.up * .8, ARM.up * .8] : [ARM.down, ARM.down], seed: 1 });
    [1.0, 1.4, 1.8].forEach(h => burst(t, h, 150, GY - 70, 2));
    // grandma (Pip) asleep at her house, wakes up rich
    const gf = act(s, [[0, 'sleepy'], [4.2, 'surprised', { look: [1, 0] }], [4.7, 'happy']]);
    footShadow(378, GY + 4, 11);
    pip(378, GY + 4, { ...gf, t: s, view: 'front', seed: 3, sq: 0 });
    if (t > 3.0 && t < 4.3) burst(t, 3.0, 378, GY - 44, 4);
    if (t > 3.0) for (let i = 0; i < Math.min(8, Math.floor((t - 3.0) * 7)); i++) { const x = 410 + (i % 4) * 9, y = GY + 3 - Math.floor(i / 4) * 6; rect(x, y, 12, 5, GRN[2]); rect(x, y, 12, 1, GRN[3]); }
    if (t > 4.2) sparkles(t, 360, GY - 70, 40, 30, { n: 6, seed: 7 });
    IN(t, 0); OUT(t, 5.1);
  }
  // 2: mailman, baby, me (5.1–11.3)
  function s2(t) {
    pal('day'); camAt(240, 135); street(t, {});
    const s = st(t);
    // mailman (Pip) runs door to door, a dollar pops at each house
    if (t < 7.2) {
      const mx = lerp(40, 440, seg(t, 5.2, 7.0)), w = walkTo(t, 5.2, 7.0, 40, 440, 24, ease);
      footShadow(mx, GY + 6, 11);
      pip(mx, GY + 6, { t: s, face: 'determined', view: 'side', walk: w.walk, seed: 2, hold: [null, (x, y) => rect(x, y - 2, 9, 6, '#d44a3a')] });
      [0, 1, 2, 3, 4].forEach(i => burst(t, 5.35 + i * .36, 46 + i * 92, GY - 24, 2));
    }
    // baby brother (small Pip) says hush
    if (t >= 7.2 && t < 9.4) {
      const bx = 240; footShadow(bx, GY + 8, 8);
      pip(bx, GY + 8, { t: s, face: act(s, [[7.2, 'neutral'], [8.0, 'laugh']]).face || 'laugh', view: 'front', seed: 4, z: 1, tint: ['#ffe27a', .1] });
      burst(t, 8.0, bx, GY - 40, 3); burst(t, 8.6, bx, GY - 40, 3);
    }
    // me: hushing like mad
    if (t >= 9.4) {
      footShadow(240, GY + 4, 12);
      juno(240, GY + 4, { t: s, face: 'excited', view: 'front', arm: [ARM.up * .9, ARM.up * .9], seed: 5, dy: -Math.round(Math.abs(Math.sin(s * 9)) * 3) });
      for (let i = 0; i < 9; i++) burst(t, 9.5 + i * .18, 240 + ((i * 37) % 70) - 35, GY - 70, 2);
    }
    IN(t, 5.1); OUT(t, 11.3);
  }
  // 3: out of hand, money to the roofs (11.3–14.3)
  function s3(t) {
    pal('day'); camAt(240, 135); street(t, {});
    const k = ease(seg(t, 11.5, 14.1));
    footShadow(150, GY + 4, 12);
    if (k < .55) juno(150, GY + 4 - Math.round(k * 40), { t: st(t), face: 'scared', view: 'front', arm: [ARM.up, ARM.up], seed: 1 });
    money(Math.round(k * 120));
    if (k > .55) juno(150, GY - 50, { t: st(t), face: 'scared', view: 'front', arm: [ARM.up, ARM.up], seed: 1 });
    for (let i = 0; i < 6; i++) burst(t, 11.4 + i * .3, 60 + i * 70, GY - 90, 1);
    IN(t, 11.3); OUT(t, 14.3);
  }
  // 4: the wave (14.3–18.7)
  function s4(t) {
    pal('dusk'); camAt(240, 135); street(t, { skip: [4] });
    house(386, '#f0e0a0', '#5a7a5a', { h: 46 });
    const s = st(t), f = act(s, [[14.3, 'scared'], [17.8, 'cry']]);
    footShadow(414, GY + 4, 11); pip(414, GY + 4, { ...f, t: s, view: 'front', seed: 3 });
    const xc = lerp(-80, 330, ease(seg(t, 14.4, 18.4)));
    poly([[xc - 170, GY + 40], [xc - 130, GY - 8], [xc - 70, GY - 60], [xc - 10, GY - 112], [xc + 34, GY - 128], [xc + 58, GY - 100], [xc + 66, GY - 60], [xc + 52, GY + 40]], GRN[1]);
    for (let y = GY - 120; y < GY + 40; y += 8) rect(xc - 150 + Math.max(0, (GY - 90 - y) * .5), y, 190, 1, GRN[0]);
    for (let i = 0; i < 10; i++) disc(xc + 34 - i * 14, GY - 126 + i * 11, 6, GRN[2]);
    for (let i = 0; i < 7; i++) burst(t, 14.4 + i * .5, xc + 10 + i * 12, GY - 90, 1);
    IN(t, 14.3); OUT(t, 18.7);
  }
  // 5: the twist (18.7–22.7)
  function s5(t) {
    pal('day'); camAt(240, 135); street(t, { skip: [] });
    const s = st(t), back = seg(t, 20.6, 22.0), lvl = Math.round(100 * (1 - ease(back)));
    footShadow(240, GY + 4, 12);
    const f = act(s, [[18.7, 'surprised'], [19.6, 'determined'], [21.6, 'happy'], [22.2, 'love']]);
    money(lvl);
    juno(240, GY + 4 - Math.round(lvl * .15), { ...f, t: s, view: 'front', arm: t > 19.8 && t < 21.8 ? [ARM.up, ARM.up * .5 - 1.2 * Math.sin(s * 7)] : [ARM.down, ARM.down], seed: 5 });
    for (let i = 0; i < 8; i++) { const k = (t - 20.0 - i * .12) / 1.2; if (k > 0 && k < 1) bill(240 + 40 * Math.cos(i * 1.2), GY - 60 + 40 * k, 0 + (1 - k) * .0); }
    if (t > 21.8) { footShadow(330, GY + 4, 11); pip(330, GY + 4, { t: s, face: 'love', view: 'front', seed: 3 }); sparkles(t, 300, GY - 70, 80, 40, { n: 8, seed: 3 }); }
    IN(t, 18.7); iris(seg(t, 22.2, 22.7), 240, GY - 30, { c: P.ink });
  }
  shots([[0, s1], [5.1, s2], [11.3, s3], [14.3, s4], [18.7, s5]]);
  const L = [[0, 2.7, 'In this town, every hush gives you $1.'], [2.8, 5.1, 'Grandma hushed in her sleep and woke up a millionaire.'], [5.4, 7.1, 'The mailman hushes at every house.'], [7.2, 9.4, 'My baby brother said hush before mom.'], [9.5, 11.2, 'And me? I hush more than anyone.'], [11.3, 12.3, 'Then it got out of hand.'], [12.4, 14.2, 'By Friday the money was up to the roofs.'], [14.3, 18.6, "A giant wave of money rolled down the street, right toward grandma's house."], [18.7, 19.5, 'And then it hit me.'], [19.6, 22.6, 'If a hush gives you $1, a backwards hush takes one away.']];
  window.overlayHook = (c, t) => { for (const [a, b, s] of L) if (t >= a && t < b) say(c, t, a, b, s, { name: '' }); };
})();
