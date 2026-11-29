// hush.js (whiteboard): "Every hush is one dollar", 22.7 s, 5 shots. Characters: Bo (me), Mochi (grandma).
(() => {
  const coins = (x, y, n, t0, step, size = 90) => { for (let i = 0; i < n; i++) drawOn(ICON.coin(x + (i % 4) * (size + 14), y - Math.floor(i / 4) * (size + 10), size, { col: INK.green }), t0 + i * step, t0 + i * step + .35); };
  function A(t, lt, dur) {                       // 0-5.1 the rule + grandma
    wbBegin(lt, { cam: [[0, [900, 540, 1.05]], [dur, [960, 545, 1.0]]] });
    const title = writeOn('every hush = $1', 220, 260, .1, 1.6, { size: 150, col: INK.green });
    drawOn(S.underline(title.x, title.y2 + 4, title.w, { col: INK.orange }), 1.6, 1.9);
    const m = mood(lt, [[0, 'neutral'], [.9, 'excited']]);
    bo(520, 940, 40, { face: m.face, blink: m.blink, draw: [.3, 1.2], arm: lt > .9 && lt < 1.8 ? [[150, 20], [150, 20]] : null });
    coins(380, 600, 3, 1.0, .4, 80);
    drawOn(ICON.house(1400, 760, 300, { col: INK.red }), 2.7, 3.4);
    const gm = mood(lt, [[0, 'sleepy'], [4.2, 'surprised', .5], [4.6, 'love']]);
    mochi(1400, 960, 34, { face: gm.face, blink: gm.blink, draw: [2.6, 3.3] });
    writeOn('grandma: zzz...', 1150, 470, 3.0, 4.0, { size: 90, col: INK.purple });
    coins(1560, 940, 6, 4.1, .12, 70);
    writeOn('millionaire!', 1050, 330, 4.3, 5.0, { size: 100, col: INK.orange });
    camEnd(); eraseWipe(seg(lt, dur - .6, dur));
  }
  function B(t, lt, dur) {                       // 5.1-11.3 mailman, baby, me
    wbBegin(lt, { cam: [[0, [700, 540, 1]], [2.2, [1000, 540, 1]], [dur, [1100, 540, 1.03]]] });
    for (let i = 0; i < 4; i++) { drawOn(ICON.house(300 + i * 360, 700, 210, { col: [INK.red, INK.blue, INK.purple, INK.orange][i] }), .1 + i * .3, .4 + i * .3); drawOn(ICON.coin(300 + i * 360, 470, 70, { col: INK.green }), .5 + i * .4, .8 + i * .4); }
    writeOn('mailman: hush! hush!', 280, 250, .2, 1.8, { size: 90, col: INK.blue });
    const bm = mood(lt, [[0, 'neutral'], [3.0, 'laugh']]);
    mochi(1500, 950, 20, { face: bm.face, blink: bm.blink, draw: [2.2, 2.9] });
    writeOn('baby: "hush" before "mom"', 1180, 700, 2.4, 3.8, { size: 70, col: INK.pink });
    const hm = mood(lt, [[0, 'excited']]);
    bo(1850, 940, 38, { face: hm.face, blink: hm.blink, draw: [4.1, 4.9], arm: [[150, 20], [150, 20]], dy: lt > 5 ? -Math.abs(Math.sin(lt * 9)) * 18 : 0 });
    coins(1640, 560, 8, 5.0, .12, 60);
    writeOn('me: hush hush hush', 1550, 240, 4.4, 5.8, { size: 80, col: INK.red });
    camEnd(); eraseWipe(seg(lt, dur - .6, dur));
  }
  function C(t, lt, dur) {                       // 11.3-14.3 out of hand
    wbBegin(lt, { cam: [[0, [960, 540, 1]], [dur, [960, 500, 1.03]]] });
    writeOn('then it got out of hand', 300, 230, .1, 1.3, { size: 120, col: INK.red });
    for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) drawOn(ICON.coin(220 + c * 190, 960 - r * 130, 100, { col: INK.green }), .5 + (r * 8 + c) * .06, .8 + (r * 8 + c) * .06);
    drawOn(ICON.house(1400, 560, 260, { col: INK.blue }), 1.2, 1.7);
    writeOn('money up to the roofs!', 760, 740, 2.0, 2.9, { size: 100, col: INK.orange });
    camEnd(); eraseWipe(seg(lt, dur - .5, dur));
  }
  function D(t, lt, dur) {                       // 14.3-18.7 the wave
    wbBegin(lt, { cam: [[0, [960, 540, 1]], [dur, [1000, 540, 1.04]]] });
    drawOn(ICON.house(1500, 760, 330, { col: INK.red }), .1, .8);
    const gm = mood(lt, [[0, 'scared'], [3.5, 'cry']]);
    mochi(1500, 960, 30, { face: gm.face, blink: gm.blink, draw: [.2, .9] });
    for (let i = 0; i < 5; i++) drawOn(S.wave(100 + i * 40, 900 - i * 120, 1100 + i * 40, 840 - i * 130, 40, 5, { col: INK.green, key: 'w' + i }), 1.0 + i * .35, 1.6 + i * .5);
    for (let i = 0; i < 12; i++) drawOn(ICON.coin(150 + i * 90, 820 - (i % 5) * 120, 70, { col: INK.green }), 1.2 + i * .15, 1.5 + i * .15);
    writeOn('a giant wave of money!', 260, 220, .2, 1.6, { size: 120, col: INK.green });
    camEnd(); eraseWipe(seg(lt, dur - .5, dur));
  }
  function E(t, lt, dur) {                       // 18.7-22.7 the twist
    wbBegin(lt, { cam: [[0, [960, 540, 1]], [dur, [960, 545, 1.05]]] });
    const m = mood(lt, [[0, 'surprised'], [.9, 'thinking'], [1.9, 'excited'], [3.2, 'love']]);
    bo(600, 940, 42, { face: m.face, blink: m.blink, draw: [0, .6], arm: lt > 1.9 && lt < 3.2 ? [[150, 20], [150, 20]] : null });
    drawOn(PROPS.bulb(600, 560, 42, 'b1'), 1.0, 1.4);
    const w1 = writeOn('backwards hush', 900, 330, 1.5, 2.6, { size: 130, col: INK.purple });
    writeOn('= -$1', 1000, 520, 2.7, 3.4, { size: 190, col: INK.red });
    drawOn(S.underline(1000, 560, 480, { col: INK.orange, double: true }), 3.4, 3.7);
    const gm = mood(lt, [[0, 'neutral'], [3.1, 'love']]);
    mochi(1500, 960, 32, { face: gm.face, blink: gm.blink, draw: [3.0, 3.6] });
    camEnd(); eraseWipe(seg(lt, dur - .5, dur));
  }
  shots([[0, A], [5.1, B], [11.3, C], [14.3, D], [18.7, E]]);
  wbCaptions([[0, 2.7, 'In this town, every *hush* gives you $1'], [2.8, 5.1, 'Grandma hushed in her sleep and woke up a *millionaire*'], [5.4, 7.1, 'The *mailman* hushes at every house'], [7.2, 9.4, 'My *baby brother* said hush before mom'], [9.5, 11.2, 'And me? I hush *more than anyone*'], [11.3, 12.3, 'Then it got *out of hand*'], [12.4, 14.2, 'By Friday the money was up to the *roofs*'], [14.3, 18.6, "A giant *wave of money* rolled toward grandma's house"], [18.7, 19.5, 'And then it *hit me*'], [19.6, 22.6, 'If a hush gives you $1, a *backwards hush* takes one away']]);
})();
