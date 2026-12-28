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
  const richtigZeigen = (k, gut) => { k.classList.add(gut ? 'richtig' : 'falsch'); Ton.spiel(gut ? 'richtig' : 'falsch'); vib(gut ? 25 : 90); if (gut) { funkenAn(k, 30); wumms(); } else blitz('#ff3d5e'); };
  const antworten = (f, mix) => `<div class="antworten">${mix.map((x, i) => `<button class="a" data-a="${x}" data-b="${'ABCD'[i]}">${esc(f.opt[x])}</button>`).join('')}</div>`;
  const ablauf = (key, tun, rest = 500) => { const u = setInterval(() => { if (G.key !== key) return clearInterval(u); const f = G.S.bonus.bis && G.S.bonus.bis[G.ich]; if (Math.min(uebrig(), f ? f - jetzt() : 1e9) < rest) { clearInterval(u); tun(); } }, 150); };
  const zahl = (n, jahr) => jahr ? String(n) : n.toLocaleString('de-AT');
  const istJahr = i => !SCHAETZEN[i][2] && SCHAETZEN[i][1] > 1000 && SCHAETZEN[i][1] < 2100;

  const spiel = {
    emoji(S) {
      const a = S.bonus.aufgabe, e = EMOJI[a.i]; G.bStart = performance.now(); let zu = false;
      panel(bKopf(S) + `<p class="emojis" style="--n:${[...e[0]].length}">${e[0]}</p><div class="antworten">${a.mix.map((x, i) => `<button class="a" data-a="${x}" data-b="${'ABCD'[i]}">${esc(e[1 + x])}</button>`).join('')}</div>` + fuss('Was ist das?'), { farbe: '#ffd23f' }); fertig(S); Ton.spiel('zapp');
      $$('.a', tafel).forEach(k => k.onclick = () => { if (zu) return; zu = true; $$('.a', tafel).forEach(y => { y.disabled = true; }); k.classList.add('fix'); Ton.spiel('einloggen'); vib(25); funkenAn(k, 16); bSenden(S, { a: +k.dataset.a }); sag('Eingeloggt!'); });
    },
    wette(S) { // erst setzen, dann sieht man die Frage
      const a = S.bonus.aufgabe, f = KATALOG[a.id], key = G.key; let e = 0, zu = false;
      const schwer = { 1: 'leicht', 3: 'mittel', 5: 'schwer', 10: 'sehr schwer' }[f.stufe] || 'schwer';
      panel(bKopf(S) + `<div class="setzen" style="--k:${KATS[f.kat].farbe}"><div class="themakarte">${h.katBild(f.kat)}<b>${KATS[f.kat].name}</b><span>${schwer}</span></div><p class="frage" style="text-align:center">Wie sicher bist du dir?</p><div class="einsatz">${[1, 2, 3].map(n => `<button data-e="${n}"><b>${n}</b><span>${['vorsichtig', 'mutig', 'alles'][n - 1]}</span></button>`).join('')}</div></div>` + fuss('Erst setzen, dann kommt die Frage'), { farbe: '#ffd23f' }); fertig(S);
      const los = n => { if (e || zu || G.key !== key) return; e = n; Ton.spiel('einloggen'); vib(30); $('.setzen', tafel).outerHTML = `<div class="gesetzt">Dein Einsatz: <b>${n}</b></div><p class="frage">${esc(f.frage)}</p>${antworten(f, a.mix)}`; sag(''); $$('.a', tafel).forEach(k => k.onclick = () => { if (zu) return; zu = true; const gut = k.dataset.a === '0'; $$('.a', tafel).forEach(x => { x.disabled = true; }); k.classList.add('fix'); Ton.spiel('einloggen'); vib(25); if (gut && e === 3) h.erfolg('poker'); abgeben(S, gut ? e : -e, 'Eingeloggt.'); }); };
      $$('[data-e]', tafel).forEach(k => k.onclick = () => { funkenAn(k, 20); los(+k.dataset.e); }); setTimeout(() => los(1), 11000); ablauf(key, () => { if (!zu) { zu = true; abgeben(S, e ? -e : 0, 'Zeit aus.'); } });
    },
    sprint(S) {
      const l = S.bonus.aufgabe.l, key = G.key; let i = 0, ok = 0, zu = false; panel(bKopf(S) + `<div class="sprintrad">${l.map((x, k) => `<i data-s="${k}" style="--k:${KATS[KATALOG[x.id].kat].farbe}">${h.katBild(KATALOG[x.id].kat)}</i>`).join('')}</div><div data-q></div>` + fuss(), { farbe: '#21e6ff' }); fertig(S); const q = $('[data-q]', tafel);
      const ende = () => { if (zu) return; zu = true; const sek = Math.max(0, Math.round(uebrig() / 1000)); if (ok === l.length) { h.erfolg('sprint'); h.kanonen(); } q.innerHTML = `<p class="rechnung">${ok} von ${l.length}</p>`; Ton.spiel(ok > l.length / 2 ? 'richtig' : 'klick'); abgeben(S, ok * 100 + (ok ? Math.min(99, sek) : 0)); };
      const zeig = () => { if (G.key !== key || zu) return; if (i >= l.length) return ende(); const x = l[i], f = KATALOG[x.id]; $$('[data-s]', tafel).forEach((e, k) => e.classList.toggle('dran', k === i)); q.innerHTML = `<p class="frage">${esc(f.frage)}</p>${antworten(f, x.mix)}`; $$('.a', q).forEach(k => k.onclick = () => { const gut = k.dataset.a === '0', w = $(`[data-s="${i}"]`, tafel); $$('.a', q).forEach(y => { y.disabled = true; if (y.dataset.a === '0') y.classList.add('richtig'); }); richtigZeigen(k, gut); w.classList.add(gut ? 'da' : 'weg'); if (gut) ok++; i++; setTimeout(zeig, gut ? 550 : 1500); }); }; zeig(); ablauf(key, ende);
    },
    knapp(S) {
      const a = S.bonus.aufgabe, d = SCHAETZEN[a.i], j = istJahr(a.i); let zu = false; panel(bKopf(S) + `<p class="frage">${esc(d[0])}</p><div class="zahlkarten">${a.l.map(n => `<button data-n="${n}"><b>${zahl(n, j)}</b>${d[2] ? `<span>${esc(d[2])}</span>` : ''}</button>`).join('')}</div>` + fuss('Je näher, desto mehr Punkte'), { farbe: '#d0ff2b' }); fertig(S);
      $$('[data-n]', tafel).forEach(k => k.onclick = () => { if (zu) return; zu = true; $$('[data-n]', tafel).forEach(x => { x.disabled = true; }); k.classList.add('wahl'); Ton.spiel('einloggen'); vib(25); funkenAn(k, 16); const rang = a.l.slice().sort((x, y) => Math.abs(x - d[1]) - Math.abs(y - d[1])).indexOf(+k.dataset.n); G.knapp = +k.dataset.n; abgeben(S, [5, 3, 2, 1, 0, -2][rang], 'Eingeloggt.'); }); G.knapp = null;
    },
    luege(S) {
      const l = S.bonus.aufgabe.l; G.bStart = performance.now(); let zu = false; panel(bKopf(S) + `<p class="frage" style="text-align:center">Was ist gelogen?</p><div class="luegen">${l.map(i => `<button data-v="${LUEGEN[i][1]}">${esc(LUEGEN[i][0])}</button>`).join('')}</div>` + fuss(), { farbe: '#ff3d5e' }); fertig(S);
      $$('.luegen button', tafel).forEach(k => k.onclick = () => { if (zu) return; zu = true; $$('.luegen button', tafel).forEach(x => { x.disabled = true; }); const gut = k.dataset.v === '0'; richtigZeigen(k, gut); abgeben(S, gut ? Math.round(performance.now() - G.bStart) : null, gut ? 'Erwischt!' : 'Das stimmt leider.'); });
    },
    werbin(S) {
      const a = S.bonus.aufgabe, w = WERBIN[a.i], key = G.key; let n = 0, zu = false; panel(bKopf(S) + `<div class="hinweise">${w[4].map((t, i) => `<div data-h="${i}"><b>${5 - i}</b><span></span></div>`).join('')}</div>${antworten({ opt: w }, a.mix)}` + fuss('Du hast nur einen Versuch'), { farbe: '#a66bff' }); fertig(S);
      const zeig = () => { if (G.key !== key || n > 4) return; const e = $(`[data-h="${n}"]`, tafel); if (!e) return; $$('[data-h]', tafel).forEach(x => x.classList.remove('neu')); e.classList.add('an', 'neu'); $('span', e).textContent = w[4][n]; if (n && !zu) { Ton.spiel('wirbel'); vib(10); } n++; setTimeout(zeig, 5000); }; zeig();
      $$('.a', tafel).forEach(k => k.onclick = () => { if (zu) return; zu = true; $$('.a', tafel).forEach(x => { x.disabled = true; }); const gut = k.dataset.a === '0', p = gut ? 6 - n : 0; richtigZeigen(k, gut); if (gut && n === 1) h.erfolg('raten'); abgeben(S, p, gut ? `Richtig, ${p} ${p === 1 ? 'Punkt' : 'Punkte'}!` : 'Falsch.'); });
    },
    paare(S) {
      const a = S.bonus.aufgabe, d = PAARE[a.i], key = G.key, t0 = performance.now(); let li = null, ok = 0, straf = 0, zu = false; panel(bKopf(S) + `<p class="frage" style="text-align:center">${esc(d[0])}</p><div class="paare">${[0, 1, 2, 3, 4].map(k => `<button data-l="${a.a[k]}">${esc(d[1][a.a[k]][0])}</button><button data-r="${a.b[k]}">${esc(d[1][a.b[k]][1])}</button>`).join('')}</div>` + fuss('Links antippen, dann rechts'), { farbe: '#1fe07a' }); fertig(S); const F = ['#ff2fd0', '#21e6ff', '#ffd23f', '#1fe07a', '#ff9b21'];
      const ende = () => { if (zu) return; zu = true; abgeben(S, ok === 5 ? Math.round(performance.now() - t0 + straf) : 1e6 + (5 - ok) * 1000, ok === 5 ? 'Alle gefunden!' : `${ok} von 5.`); };
      $$('[data-l]', tafel).forEach(k => k.onclick = () => { if (zu) return; $$('[data-l]', tafel).forEach(x => x.classList.toggle('wahl', x === k)); li = k; Ton.spiel('waehlen'); vib(10); });
      $$('[data-r]', tafel).forEach(k => k.onclick = () => { if (zu) return; if (!li) { sag('Zuerst links antippen'); return; } if (li.dataset.l === k.dataset.r) { [li, k].forEach(x => { x.disabled = true; x.classList.remove('wahl'); x.classList.add('gefunden'); x.style.setProperty('--f', F[ok]); }); ok++; li = null; Ton.spiel('schritt', ok * 2); vib(20); funkenAn(k, 18); if (ok === 5) { Ton.spiel('richtig'); wumms(); h.kanonen(); ende(); } } else { straf += 3000; Ton.spiel('falsch'); vib(80); blitz('#ff3d5e'); k.classList.remove('nein'); void k.offsetWidth; k.classList.add('nein'); sag('Falsch, 3 Sekunden Strafe'); } }); ablauf(key, ende);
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
  const plus = n => n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0', sek = ms => `${(ms / 1000).toFixed(1).replace('.', ',')} s`;
  const zeilen = {
    emoji: (e, i) => { const x = EMOJI[G.S.bonus.aufgabe.i]; return !e ? 'Keine Antwort' : e.a === 0 ? `Richtig nach ${sek(e.t)}` : esc(x[1 + e.a]); },
    wette: e => !e || !e.p ? 'Nicht gesetzt' : `${Math.abs(e.p)} gesetzt: ${plus(e.p)}`, sprint: e => !e ? 'Nichts' : `${Math.floor(e.p / 100)} richtig`, knapp: e => !e ? 'Keine Antwort' : plus(e.p),
    tippen: e => `${e ? e.p : 0}-mal getippt`, luege: e => !e || e.p === null ? 'Reingefallen' : `Erwischt nach ${sek(e.p)}`, werbin: e => !e ? 'Keine Antwort' : e.p ? plus(e.p) : 'Falsch', paare: e => !e ? 'Nichts' : e.p >= 1e6 ? `${5 - Math.round((e.p - 1e6) / 1000)} von 5` : sek(e.p)
  };
  const gut = t => `<div class="stand gut" style="justify-content:center;text-align:center">${esc(t)}</div>`, info = t => t ? `<p class="info">${esc(t)}</p>` : '';
  const kopf = {
    tippen: () => `<p class="frage" style="text-align:center">Wer war am schnellsten?</p>`,
    emoji: b => `<p class="emojis klein">${EMOJI[b.aufgabe.i][0]}</p>${gut(EMOJI[b.aufgabe.i][1])}`, wette: b => { const f = KATALOG[b.aufgabe.id]; return `<p class="frage">${esc(f.frage)}</p>${gut(f.opt[0])}${info(f.info)}`; },
    sprint: b => `<div class="loesungen">${b.aufgabe.l.map(x => { const f = KATALOG[x.id]; return `<div style="--k:${KATS[f.kat].farbe}"><span>${esc(f.frage)}</span><b>${esc(f.opt[0])}</b></div>`; }).join('')}</div>`,
    knapp: b => { const d = SCHAETZEN[b.aufgabe.i]; return `<p class="frage">${esc(d[0])}</p>${gut(zahl(d[1], istJahr(b.aufgabe.i)) + (d[2] ? ' ' + d[2] : ''))}${G.knapp !== null && G.knapp !== undefined && G.knapp !== d[1] ? info(`Dein Tipp: ${zahl(G.knapp, istJahr(b.aufgabe.i))}. ${d[3] || ''}`) : info(d[3])}`; },
    luege: b => `<p class="frage" style="text-align:center">Gelogen war:</p>${gut(LUEGEN[b.aufgabe.l.find(i => !LUEGEN[i][1])][0])}`, werbin: b => { const w = WERBIN[b.aufgabe.i]; return `<p class="frage" style="text-align:center">Gesucht war</p>${gut(w[0])}${info(w[4][4])}`; },
    paare: b => { const d = PAARE[b.aufgabe.i]; return `<p class="frage" style="text-align:center">${esc(d[0])}</p><div class="loesungen">${d[1].map(x => `<div style="--k:#1fe07a"><span>${esc(x[0])}</span><b>${esc(x[1])}</b></div>`).join('')}</div>`; }
  };
  const ergebnis = {}; Object.keys(zeilen).forEach(t => { ergebnis[t] = S => { const b = S.bonus; panel(bKopf(S) + kopf[t](b) + h.ergZeilen(S, (e, i) => zeilen[t](e, i)), { farbe: '#ffd23f' }); if (h.amBesten(S)) { Ton.spiel('richtig'); wumms(); h.kanonen(); vib([20, 30, 60]); } else Ton.spiel(b.zeig.g.some(x => x > 0) ? 'klau' : 'klick'); }; });
  ergebnis.bombe = S => { const b = S.bonus, o = b.dranp, ich = o === G.ich; panel(bKopf(S) + `<div class="bombe weg"><span>💥</span></div><p class="stand" style="justify-content:center">${ich ? 'Dich hat es erwischt!' : `Bumm! ${esc(S.sp[o].name)} fliegt in die Luft`}</p>`, { farbe: '#ff3d5e' }); knall('BUMM!', 'schlecht', S.sp[o].name, '', 1700); Ton.spiel('krach'); setTimeout(() => Ton.spiel('strafe'), 120); blitz('#ff8a1f'); Buehne.wackeln(.7); Buehne.funken(o, { n: 90, kraft: 1.6, farben: ['#ff3d1f', '#ff8a1f', '#ffd23f'] }); Buehne.gefuehl(o, 'traurig', 3); wumms(); vib(ich ? [200, 60, 200] : [80]); h.emojiRegen(ich ? '💥' : '😂', 10); funken(innerWidth / 2, innerHeight * .4, 80, ['#ff3d1f', '#ff8a1f', '#ffd23f']); };
  return { spiel, ergebnis };
};
