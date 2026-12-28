/* Stiegenjagd – Oberfläche der schnellen Spiele aus spiele.js. h sind die Helfer aus app.js */
export default h => {
  const { $, $$, G, tafel, panel, bKopf, bSenden, Ton, vib, funken, funkenAn, blitz, wumms, esc, jetzt, aktive, andere, namen, SF, paarKarten, paarVon, knall, Buehne, mehrere } = h;
  const uebrig = () => G.S.ende - jetzt(), fuss = t => `<p class="warte knapp" data-w>${t || ''}</p>`, sag = t => { const w = $('[data-w]', tafel); if (w) w.textContent = t; };
  const punkte = e => e.p === null ? '–' : e.p;
  // Zahlenfolge aus einem Startwert, damit alle genau dasselbe Spiel bekommen
  const wuerfel = s => () => { s = (s + 0x6D2B79F5) | 0; let q = Math.imul(s ^ (s >>> 15), 1 | s); q = (q + Math.imul(q ^ (q >>> 7), 61 | q)) ^ q; return ((q ^ (q >>> 14)) >>> 0) / 4294967296; };
  function fertig(S, e) { G.panel = N => { const l = andere(N, G.ich).filter(i => N.bonus.hat && N.bonus.hat[i]); if (l.length && !tafel.dataset.zu) { const w = $('[data-w]', tafel); if (w) w.dataset.f = 1; } if (e) e(N); }; }
  function abgeben(S, p, text) { if (tafel.dataset.zu === G.key) return; tafel.dataset.zu = G.key; bSenden(S, { p }); const o = andere(G.S, G.ich).filter(i => !G.S.bonus.hat[i]); sag((text ? text + ' ' : '') + (o.length ? `Warte auf ${mehrere(G.S) ? 'die anderen' : namen(G.S, o)} …` : '')); }
  // 3, 2, 1, los
  function start(los) { const b = $('[data-start]', tafel), key = G.key; let n = 3; const t = () => { if (G.key !== key || !b || !b.isConnected) return; if (n) { b.innerHTML = `<b>${n}</b>`; Ton.spiel('tick', n % 2); vib(15); n--; setTimeout(t, 480); } else { b.remove(); Ton.spiel('zapp'); wumms(); los(); } }; t(); }
  const warteDecke = '<div class="startdecke" data-start></div>';
  const PADS = ['#ff3d6e', '#16c8ff', '#d0ff2b', '#ff9b21', '#a66bff', '#1fe07a'];
  const FARBEN = [['ROT', '#ff3d4f'], ['BLAU', '#3d8bff'], ['GRÜN', '#1fe07a'], ['GELB', '#ffd23f']];

  const spiel = {
    reaktion(S) {
      const w = S.bonus.aufgabe.warte; G.bStart = performance.now(); let phase = 0, t0 = 0; const key = G.key;
      panel(bKopf(S) + `<button class="pad" data-pad><b>Warten …</b><span>Erst bei Grün tippen!</span></button>` + fuss(), { farbe: '#ff3d5e' }); fertig(S); const p = $('[data-pad]', tafel);
      setTimeout(() => { if (G.key !== key || phase) return; phase = 1; p.className = 'pad gruen'; p.innerHTML = '<b>JETZT!</b>'; requestAnimationFrame(() => { t0 = performance.now(); }); Ton.spiel('buzzer'); }, w);
      p.onpointerdown = ev => { ev.preventDefault(); if (phase === 2) return; if (!phase) { phase = 2; p.className = 'pad zufrueh'; p.innerHTML = '<b>Zu früh!</b>'; Ton.spiel('krach'); vib([90, 40, 90]); blitz('#ff3d5e'); return abgeben(S, null); } phase = 2; const ms = Math.max(1, Math.round(performance.now() - (t0 || performance.now()))); p.innerHTML = `<b>${ms} ms</b><span>${ms < 230 ? 'Wahnsinn!' : ms < 320 ? 'Schnell!' : 'Geht noch schneller'}</span>`; Ton.spiel('punkt'); vib(25); funkenAn(p, 30); wumms(); if (ms < 240) h.erfolg('flink'); abgeben(S, ms); };
      setTimeout(() => { if (G.key === key && phase !== 2) { phase = 2; p.className = 'pad zufrueh'; p.innerHTML = '<b>Eingeschlafen?</b>'; abgeben(S, 9999); } }, w + 3000);
    },
    stopp(S) {
      const z = S.bonus.aufgabe.ziel, key = G.key; let t0 = 0, zu = false; const f = ms => (ms / 1000).toFixed(2).replace('.', ',');
      panel(bKopf(S) + `<p class="frage" style="text-align:center">Stopp bei genau</p><p class="rechnung">${f(z)}</p><p class="stoppuhr" data-u>0,00</p><button class="knopf pink dick" data-stop disabled>Stopp!</button>` + fuss() + warteDecke, { farbe: '#21e6ff' }); fertig(S); const u = $('[data-u]', tafel), k = $('[data-stop]', tafel);
      const ende = () => { if (zu) return; zu = true; const ms = Math.round(performance.now() - t0), d = Math.abs(ms - z); k.disabled = true; u.textContent = f(ms); u.className = 'stoppuhr ' + (d < 150 ? 'super' : ''); Ton.spiel(d < 150 ? 'richtig' : d < 500 ? 'punkt' : 'klick'); if (d < 150) { blitz('#ffd23f'); wumms(); funkenAn(u, 40); } if (d < 50) h.erfolg('punkt'); vib(30); abgeben(S, d, d === 0 ? 'Perfekt!' : `${f(d)} s daneben.`); };
      start(() => { k.disabled = false; t0 = performance.now(); const lauf = () => { if (zu || G.key !== key) return; const ms = performance.now() - t0; u.textContent = ms < 2000 ? f(ms) : '?,??'; if (ms > z + 3500) return ende(); requestAnimationFrame(lauf); }; lauf(); }); k.onpointerdown = ev => { ev.preventDefault(); if (!k.disabled) ende(); };
    },
    merken(S) {
      const l = S.bonus.aufgabe.l, key = G.key; let n = 3, i = 0, darf = false, geschafft = 0, zu = false;
      panel(bKopf(S) + `<p class="frage" data-t style="text-align:center">Pass gut auf!</p><div class="pads">${PADS.map((f, k) => `<button data-k="${k}" style="--f:${f}" aria-label="Feld ${k + 1}"></button>`).join('')}</div>` + fuss() + warteDecke, { farbe: '#a66bff' }); fertig(S); const kn = $$('.pads button', tafel), t = $('[data-t]', tafel);
      const an = (k, ms) => { kn[k].classList.add('an'); Ton.spiel('waehlen', k * 2); setTimeout(() => kn[k].classList.remove('an'), ms); };
      const aus = text => { if (zu) return; zu = true; darf = false; t.textContent = text; abgeben(S, geschafft, `${geschafft} geschafft.`); };
      const zeig = () => { if (G.key !== key || zu) return; darf = false; i = 0; t.textContent = `${n} Farben, pass auf!`; for (let k = 0; k < n; k++) setTimeout(() => G.key === key && !zu && an(l[k], 260), 450 + k * 430); setTimeout(() => { if (G.key !== key || zu) return; darf = true; t.textContent = 'Jetzt du!'; }, 500 + n * 430); };
      kn.forEach((b, k) => b.onpointerdown = ev => { ev.preventDefault(); if (!darf) return; an(k, 160); vib(12); if (k !== l[i]) { Ton.spiel('krach'); blitz('#ff3d5e'); vib([90, 40, 90]); kn[l[i]].classList.add('richtig'); return aus('Falsch!'); } if (++i === n) { geschafft++; darf = false; Ton.spiel('punkt'); funkenAn(b, 20); wumms(); if (n === l.length) return aus('Alles geschafft!'); n++; setTimeout(zeig, 600); } });
      start(zeig); const uhr = setInterval(() => { if (G.key !== key || !t.isConnected) return clearInterval(uhr); if (uebrig() < 900) { clearInterval(uhr); aus('Zeit aus!'); } }, 200);
    },
    zahlen(S) {
      const m = S.bonus.aufgabe.mix, key = G.key; let n = 1, t0 = 0, straf = 0, zu = false;
      panel(bKopf(S) + `<p class="frage" style="text-align:center">Als Nächstes: <b class="naechste" data-n>1</b></p><div class="gitter">${m.map(x => `<button data-x="${x + 1}">${x + 1}</button>`).join('')}</div>` + fuss('Falsch getippt kostet eine Sekunde') + warteDecke, { farbe: '#ffd23f' }); fertig(S);
      const ende = () => { if (zu) return; zu = true; const voll = n > 16, ms = Math.round(performance.now() - t0 + straf); if (voll) { Ton.spiel('richtig'); blitz('#ffd23f'); wumms(); funken(innerWidth / 2, innerHeight / 2, 60); } abgeben(S, voll ? ms : 1e6 + (17 - n) * 1000, voll ? `Fertig in ${(ms / 1000).toFixed(1).replace('.', ',')} s!` : `Bis ${n - 1} gekommen.`); };
      $$('.gitter button', tafel).forEach(b => b.onpointerdown = ev => { ev.preventDefault(); if (zu || !t0) return; if (+b.dataset.x === n) { b.classList.add('weg'); b.disabled = true; Ton.spiel('schritt', n); vib(10); n++; $('[data-n]', tafel).textContent = n > 16 ? '✓' : n; if (n > 16) ende(); } else { straf += 1000; Ton.spiel('falsch'); vib(60); b.classList.remove('nein'); void b.offsetWidth; b.classList.add('nein'); } });
      start(() => { t0 = performance.now(); }); const uhr = setInterval(() => { if (G.key !== key) return clearInterval(uhr); const f = G.S.bonus.bis && G.S.bonus.bis[G.ich]; if (Math.min(uebrig(), f ? f - jetzt() : 1e9) < 500) { clearInterval(uhr); ende(); } }, 150);
    },
    emoji(S) {
      const a = S.bonus.aufgabe, e = EMOJI[a.i]; G.bStart = performance.now(); let zu = false;
      panel(bKopf(S) + `<p class="emojis" style="--n:${[...e[0]].length}">${e[0]}</p><div class="antworten">${a.mix.map((x, i) => `<button class="a" data-a="${x}" data-b="${'ABCD'[i]}">${esc(e[1 + x])}</button>`).join('')}</div>` + fuss('Was ist das?'), { farbe: '#ffd23f' }); fertig(S); Ton.spiel('zapp');
      $$('.a', tafel).forEach(k => k.onclick = () => { if (zu) return; zu = true; $$('.a', tafel).forEach(y => { y.disabled = true; }); k.classList.add('fix'); Ton.spiel('einloggen'); vib(25); funkenAn(k, 16); bSenden(S, { a: +k.dataset.a }); sag('Eingeloggt!'); });
    },
    muenzen(S) {
      const z = wuerfel(S.bonus.aufgabe.seed), key = G.key, D = 13; let p = 0, t0 = 0, zu = false, serie = 0; const teile = [], pop = [];
      for (let t = 0; t < D - 1.6; t += .42 - t * .017) { const q = z(); teile.push({ t, x: .1 + z() * .8, art: q < .16 ? 'b' : q < .26 ? 'd' : 'm', v: .42 + t * .022 + z() * .14, w: z() * 6 }); }
      panel(bKopf(S) + `<div class="regen"><canvas></canvas><b class="regenpunkte" data-p>0</b></div>` + fuss('Bomben nicht antippen!') + warteDecke, { voll: true, farbe: '#ffd23f' }); fertig(S); const c = $('.regen canvas', tafel), g = c.getContext('2d'), q = Math.min(2, devicePixelRatio || 1), W = c.clientWidth, H = c.clientHeight, R = Math.max(24, W * .085); c.width = W * q; c.height = H * q; g.scale(q, q); g.textAlign = 'center'; g.textBaseline = 'middle';
      const wo = (o, t) => [o.x * W, -R + (t - o.t) * o.v * (H + R)], zahl = $('[data-p]', tafel);
      c.onpointerdown = ev => { ev.preventDefault(); if (!t0 || zu) return; const r = c.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top, t = (performance.now() - t0) / 1000; let best = null, d0 = R * 1.55; teile.forEach(o => { if (o.weg || t < o.t) return; const [a, b] = wo(o, t), d = Math.hypot(a - x, b - y); if (d < d0) { d0 = d; best = o; } }); if (!best) { serie = 0; return; }
        best.weg = true; const n = best.art === 'b' ? -5 : (best.art === 'd' ? 5 : 1) + (++serie % 10 === 0 ? 3 : 0); if (n < 0) serie = 0; p = Math.max(0, p + n); zahl.textContent = p; zahl.animate([{ transform: 'scale(1.5)' }, { transform: 'none' }], 160); const [a, b] = wo(best, t); pop.push({ x: a, y: b, t, n }); if (n < 0) { Ton.spiel('krach'); vib([80, 30, 80]); blitz('#ff3d5e'); Buehne.wackeln(.2); } else { Ton.spiel(n > 1 ? 'bank' : 'waehlen', Math.min(12, serie)); vib(8); if (n > 3) wumms(); } };
      const mal = () => { if (G.key !== key || !c.isConnected || zu) return; const t = (performance.now() - t0) / 1000; g.clearRect(0, 0, W, H);
        teile.forEach(o => { if (o.weg || t < o.t) return; const [x, y] = wo(o, t); if (y > H + R) return; g.save(); g.translate(x, y); if (o.art === 'm') { g.scale(Math.abs(Math.cos(t * 4 + o.w)) * .75 + .25, 1); g.fillStyle = '#c98000'; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill(); g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(0, 0, R * .84, 0, 7); g.fill(); g.fillStyle = '#fff3b0'; g.beginPath(); g.arc(-R * .25, -R * .28, R * .22, 0, 7); g.fill(); } else { g.rotate(Math.sin(t * 5 + o.w) * .25); g.font = `${R * 1.9}px system-ui, sans-serif`; g.fillText(o.art === 'b' ? '💣' : '💎', 0, 0); } g.restore(); });
        g.font = `900 ${R}px Anybody, sans-serif`; pop.forEach(o => { const s = t - o.t; if (s > .7) return; g.globalAlpha = 1 - s / .7; g.fillStyle = o.n > 0 ? '#ffd23f' : '#ff3d5e'; g.fillText((o.n > 0 ? '+' : '−') + Math.abs(o.n), o.x, o.y - s * 70); g.globalAlpha = 1; });
        if (t > D || uebrig() < 400) { zu = true; g.clearRect(0, 0, W, H); Ton.spiel('bank'); return abgeben(S, p, `${p} Punkte!`); } requestAnimationFrame(mal); };
      start(() => { t0 = performance.now(); mal(); });
    },
    wort(S) {
      const a = S.bonus.aufgabe, [wort, tipp] = WORTE[a.i], key = G.key; let l = [], zu = false; const t0 = performance.now(); G.bStart = t0;
      panel(bKopf(S) + `<p class="frage" style="text-align:center">${esc(tipp)}</p><div class="woerter ziel" style="--n:${wort.length}">${[...wort].map(() => '<i></i>').join('')}</div><div class="woerter" style="--n:${Math.min(wort.length, 5)}">${[...a.m].map((b, i) => `<button data-i="${i}">${b}</button>`).join('')}</div><div class="leiste"><button class="joker" data-zur>Zurück</button><button class="joker" data-alle>Von vorne</button></div>` + fuss(), { farbe: '#1fe07a' }); fertig(S);
      const mal = () => { $$('.ziel i', tafel).forEach((e, i) => { e.textContent = l[i] === undefined ? '' : a.m[l[i]]; e.classList.toggle('voll', l[i] !== undefined); }); $$('[data-i]', tafel).forEach(b => { b.disabled = zu || l.includes(+b.dataset.i); }); };
      $$('[data-i]', tafel).forEach(b => b.onpointerdown = ev => { ev.preventDefault(); if (zu || b.disabled) return; l.push(+b.dataset.i); Ton.spiel('waehlen', l.length * 2); vib(10); mal(); if (l.length === wort.length) { if (l.map(i => a.m[i]).join('') === wort) { zu = true; mal(); const ms = Math.round(performance.now() - t0); $('.ziel', tafel).classList.add('super'); Ton.spiel('richtig'); blitz('#1fe07a'); wumms(); funken(innerWidth / 2, innerHeight * .5, 50); abgeben(S, ms, 'Geschafft!'); } else { Ton.spiel('falsch'); vib([60, 30, 60]); const z = $('.ziel', tafel); z.classList.remove('nein'); void z.offsetWidth; z.classList.add('nein'); setTimeout(() => { if (G.key === key && !zu) { l = []; mal(); } }, 420); } } });
      $('[data-zur]', tafel).onclick = () => { l.pop(); Ton.spiel('klick'); mal(); }; $('[data-alle]', tafel).onclick = () => { l = []; Ton.spiel('klick'); mal(); };
    },
    farben(S) {
      const z = wuerfel(S.bonus.aufgabe.seed), key = G.key, D = 14; let p = 0, t0 = 0, zu = false, soll = -1, serie = 0;
      panel(bKopf(S) + `<p class="farbwort" data-f>?</p><div class="zahlen">${FARBEN.map((f, i) => `<button data-c="${i}" style="background:${f[1]};color:#14052e">${f[0]}</button>`).join('')}</div>` + fuss('Es zählt die Farbe, nicht das Wort!') + warteDecke, { farbe: '#ff2fd0' }); fertig(S); const w = $('[data-f]', tafel);
      const neu = () => { let a, b; do { a = Math.floor(z() * 4); b = Math.floor(z() * 4); } while (a === b || b === soll); soll = b; w.textContent = FARBEN[a][0]; w.style.color = FARBEN[b][1]; w.animate([{ transform: 'scale(.6)' }, { transform: 'none' }], 110); };
      $$('[data-c]', tafel).forEach(b => b.onpointerdown = ev => { ev.preventDefault(); if (!t0 || zu) return; const gut = +b.dataset.c === soll; p = Math.max(0, p + (gut ? 1 : -1)); serie = gut ? serie + 1 : 0; Ton.spiel(gut ? 'waehlen' : 'krach', Math.min(14, serie)); vib(gut ? 8 : 70); if (!gut) blitz('#ff3d5e'); else if (serie % 8 === 0) { wumms(); funkenAn(w, 20); } sag(`${p} ${p === 1 ? 'Punkt' : 'Punkte'}`); neu(); });
      start(() => { t0 = performance.now(); neu(); const uhr = setInterval(() => { if (G.key !== key) return clearInterval(uhr); if (performance.now() - t0 > D * 1000 || uebrig() < 400) { clearInterval(uhr); zu = true; w.textContent = 'Stopp!'; w.style.color = '#fff'; Ton.spiel('bank'); abgeben(S, p, `${p} Punkte!`); } }, 100); });
    },
    tippen(S) {
      const key = G.key, D = 7; let p = 0, t0 = 0, zu = false; panel(bKopf(S) + `<p class="rechnung" data-n>0</p><div class="tippbahn"><i data-b></i></div><button class="pad heiss" data-pad><b>🔥</b><span>Drauf, drauf, drauf!</span></button>` + fuss() + warteDecke, { farbe: '#ff7a1a' }); fertig(S); const k = $('[data-pad]', tafel), n = $('[data-n]', tafel), b = $('[data-b]', tafel);
      k.onpointerdown = ev => { ev.preventDefault(); if (!t0 || zu) return; p++; n.textContent = p; b.style.transform = `scaleX(${Math.min(1, p / 70)})`; k.style.transform = `scale(${p % 2 ? .94 : 1.03}) rotate(${p % 2 ? -2 : 2}deg)`; if (p % 3 === 0) Ton.spiel('schritt', Math.floor(p / 3)); vib(6); if (p % 10 === 0) { wumms(); funkenAn(k, 14, ['#ff3d1f', '#ff8a1f', '#ffd23f']); } };
      start(() => { t0 = performance.now(); const uhr = setInterval(() => { if (G.key !== key) return clearInterval(uhr); if (performance.now() - t0 > D * 1000 || uebrig() < 400) { clearInterval(uhr); zu = true; k.disabled = true; k.style.transform = ''; Ton.spiel('buzzer'); blitz('#ffd23f'); abgeben(S, p, `${p} Tipper!`); } }, 60); });
    },
    bombe(S) {
      const key = G.key, t0 = performance.now(); let nr = -1, vor = -1, sperre = false; panel(bKopf(S) + `<div class="bombe" data-bo><span>💣</span></div><p class="stand egal" data-w style="margin:4px 0 10px;justify-content:center"></p><div data-q></div>`, { farbe: '#ff3d5e' }); const q = $('[data-q]', tafel), bo = $('[data-bo]', tafel);
      const ticken = () => { if (G.key !== key || !bo.isConnected) return; const s = (performance.now() - t0) / 1000, meine = G.S.bonus.dranp === G.ich; Ton.spiel('tick', Math.floor(s * 4) % 2); if (meine) vib(12); bo.animate([{ transform: 'scale(1.16)' }, { transform: 'none' }], 150); setTimeout(ticken, Math.max(170, 850 - s * 34)); }; ticken();
      G.panel = N => { const b = N.bonus; if (b.zeig) return; const meine = b.dranp === G.ich, w = $('[data-w]', tafel); if (b.dranp !== vor) { if (vor >= 0) { Ton.spiel(meine ? 'klau' : 'schnapp'); bo.animate([{ transform: `translateX(${meine ? -120 : 0}%) rotate(-200deg) scale(.5)` }, { transform: 'none' }], { duration: 260, easing: 'ease-out' }); if (meine) vib([40, 30, 40]); } vor = b.dranp; Buehne.gefuehl(vor, 'bang', 3); } w.style.setProperty('--f', SF[b.dranp]); w.className = 'stand ' + (meine ? '' : 'egal'); w.textContent = b.leben[G.ich] < 1 ? `${N.sp[b.dranp].name} hat die Bombe` : meine ? 'Du hast die Bombe!' : `${N.sp[b.dranp].name} hat die Bombe`; tafel.classList.toggle('heissedran', meine);
        if (b.nr === nr) return; nr = b.nr; sperre = false; q.innerHTML = `<p class="frage">${esc(paarVon(b.aufgabe).frage)}</p>${paarKarten(b.aufgabe)}`; $$('.zwei button', q).forEach(k => { k.disabled = !meine; k.onclick = () => { if (sperre) return; const gut = +k.dataset.v; sperre = true; k.classList.add(gut ? 'ok' : 'nein'); Ton.spiel(gut ? 'punkt' : 'falsch'); vib(gut ? 15 : 80); if (!gut) blitz('#ff3d5e'); const n = nr; setTimeout(() => { if (G.key === key) h.tun({ t: 'bonus', runde: S.bonus.runde, nr: n, a: gut }); }, gut ? 60 : 700); }; }); }; G.panel(S);
    }
  };

  // Auflösung einer Runde
  const zeilen = {
    reaktion: e => !e || e.p === null ? 'Zu früh!' : e.p > 9000 ? 'Verschlafen' : `${e.p} ms`,
    stopp: e => !e || e.p === null ? 'Nicht gestoppt' : `${(e.p / 1000).toFixed(2).replace('.', ',')} s daneben`,
    merken: e => e ? `${e.p} ${e.p === 1 ? 'Runde' : 'Runden'} geschafft` : 'Nichts', zahlen: e => !e ? 'Nichts' : e.p >= 1e6 ? `bis ${16 - Math.round((e.p - 1e6) / 1000)} gekommen` : `${(e.p / 1000).toFixed(1).replace('.', ',')} s`,
    emoji: (e, i) => { const x = EMOJI[G.S.bonus.aufgabe.i]; return !e ? 'Keine Antwort' : e.a === 0 ? `Richtig nach ${(e.t / 1000).toFixed(1).replace('.', ',')} s` : esc(x[1 + e.a]); },
    muenzen: e => `${e ? punkte(e) : 0} Punkte`, wort: e => !e || e.p === null ? 'Nicht geschafft' : `${(e.p / 1000).toFixed(1).replace('.', ',')} s`, farben: e => `${e ? punkte(e) : 0} Punkte`, tippen: e => `${e ? punkte(e) : 0}-mal getippt`
  };
  const kopf = { emoji: b => `<p class="emojis klein">${EMOJI[b.aufgabe.i][0]}</p><div class="stand gut" style="justify-content:center">${esc(EMOJI[b.aufgabe.i][1])}</div>`, wort: b => `<div class="stand gut" style="justify-content:center">${WORTE[b.aufgabe.i][0]}</div>`, stopp: b => `<p class="frage" style="text-align:center">Ziel: ${(b.aufgabe.ziel / 1000).toFixed(2).replace('.', ',')} Sekunden</p>` };
  const ergebnis = {}; Object.keys(zeilen).forEach(t => { ergebnis[t] = S => { const b = S.bonus; panel(bKopf(S) + (kopf[t] ? kopf[t](b) : `<p class="frage" style="text-align:center">${SPIELE[t].name}</p>`) + h.ergZeilen(S, (e, i) => zeilen[t](e, i)), { farbe: '#ffd23f' }); if (h.amBesten(S)) { Ton.spiel('richtig'); wumms(); h.kanonen(); vib([20, 30, 60]); } else Ton.spiel(b.zeig.g.some(x => x > 0) ? 'klau' : 'klick'); }; });
  ergebnis.bombe = S => { const b = S.bonus, o = b.dranp, ich = o === G.ich; panel(bKopf(S) + `<div class="bombe weg"><span>💥</span></div><p class="stand" style="justify-content:center">${ich ? 'Dich hat es erwischt!' : `Bumm! ${esc(S.sp[o].name)} fliegt in die Luft`}</p>`, { farbe: '#ff3d5e' }); knall('BUMM!', 'schlecht', S.sp[o].name, '', 1700); Ton.spiel('krach'); setTimeout(() => Ton.spiel('strafe'), 120); blitz('#ff8a1f'); Buehne.wackeln(.7); Buehne.funken(o, { n: 90, kraft: 1.6, farben: ['#ff3d1f', '#ff8a1f', '#ffd23f'] }); Buehne.gefuehl(o, 'traurig', 3); wumms(); vib(ich ? [200, 60, 200] : [80]); h.emojiRegen(ich ? '💥' : '😂', 10); funken(innerWidth / 2, innerHeight * .4, 80, ['#ff3d1f', '#ff8a1f', '#ffd23f']); };
  return { spiel, ergebnis };
};
