/* Stiegenjagd – Musik und Geräusche, alles selbst erzeugt (Web Audio).
   Jede Musik wird einmal im Hintergrund berechnet und dann nur noch abgespielt. Das spart am Handy viel Leistung. */
const Ton = {
  ctx: null, an: { musik: true, effekte: true, stimme: true }, puffer: {}, laeuft: null, soll: null, mGain: null, eGain: null, rausch: null,
  init() {
    try { const g = JSON.parse(localStorage.getItem('sj_ton')); if (g) Object.assign(this.an, g); } catch (e) { }
  },
  wecken() { // muss durch ein Antippen ausgelöst werden
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; this.ctx = new AC({ latencyHint: 'playback' });
      const k = this.ctx.createDynamicsCompressor(); k.threshold.value = -14; k.ratio.value = 5; k.connect(this.ctx.destination);
      this.mGain = this.ctx.createGain(); this.mGain.gain.value = this.an.musik ? .5 : 0; this.mGain.connect(k); this.eGain = this.ctx.createGain(); this.eGain.gain.value = this.an.effekte ? .85 : 0; this.eGain.connect(k);
      this.rausch = this.rauschen(this.ctx);
      try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch (e) { }
    }
    if (this.ctx.state !== 'running') this.ctx.resume().catch(() => { });
    if (this.soll && !this.laeuft) this.musik(this.soll);
  },
  setze(was, an) { this.an[was] = an; try { localStorage.setItem('sj_ton', JSON.stringify(this.an)); } catch (e) { } if (this.ctx) { const t = this.ctx.currentTime; this.mGain.gain.setTargetAtTime(this.an.musik ? .5 : 0, t, .1); this.eGain.gain.setTargetAtTime(this.an.effekte ? .85 : 0, t, .05); } if (was === 'stimme' && !an) this.still(); },
  rauschen(c) { const b = c.createBuffer(1, c.sampleRate, c.sampleRate), d = b.getChannelData(0); let s = 7; for (let i = 0; i < d.length; i++) { s = (s * 16807) % 2147483647; d[i] = s / 1073741823.5 - 1; } return b; },
  hz(n) { return 440 * Math.pow(2, (n - 69) / 12); },

  // ---------- Instrumente ----------
  I: {
    env(c, z, t, a, d, v) { const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); g.connect(z); return g; },
    osz(c, z, typ, f, t, ende, verst) { const o = c.createOscillator(); o.type = typ; o.frequency.setValueAtTime(f, t); if (verst) o.detune.value = verst; o.connect(z); o.start(t); o.stop(ende); return o; },
    zupf(c, z, f, t, v = .3, d = .35) { const g = this.env(c, z, t, .004, d, v), l = c.createBiquadFilter(); l.type = 'lowpass'; l.frequency.setValueAtTime(f * 7, t); l.frequency.exponentialRampToValueAtTime(f * 1.6, t + d * .7); l.connect(g); this.osz(c, l, 'triangle', f, t, t + d + .1); this.osz(c, l, 'sawtooth', f, t, t + d + .1, 5); },
    bass(c, z, f, t, d = .3, v = .4) { const g = this.env(c, z, t, .008, d, v), l = c.createBiquadFilter(); l.type = 'lowpass'; l.frequency.setValueAtTime(700, t); l.frequency.exponentialRampToValueAtTime(160, t + d); l.connect(g); this.osz(c, l, 'sawtooth', f, t, t + d + .1); this.osz(c, g, 'sine', f, t, t + d + .1); },
    flaeche(c, z, fs, t, d, v = .06, hell = 900) { const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + d * .3); g.gain.setValueAtTime(v, t + d * .7); g.gain.linearRampToValueAtTime(0.0001, t + d * 1.05); const l = c.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = hell; l.connect(g); g.connect(z); fs.forEach(f => { this.osz(c, l, 'sawtooth', f, t, t + d * 1.06, -7); this.osz(c, l, 'sawtooth', f, t, t + d * 1.06, 7); }); },
    glocke(c, z, f, t, v = .15, d = 1) { const g = this.env(c, z, t, .002, d, v); this.osz(c, g, 'sine', f, t, t + d + .1); const h = this.env(c, z, t, .002, d * .4, v * .35); this.osz(c, h, 'sine', f * 3.01, t, t + d * .5); },
    blech(c, z, fs, t, d, v = .1) { const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + .03); g.gain.setValueAtTime(v * .8, t + d * .6); g.gain.linearRampToValueAtTime(0.0001, t + d); const l = c.createBiquadFilter(); l.type = 'lowpass'; l.frequency.setValueAtTime(600, t); l.frequency.linearRampToValueAtTime(3200, t + .08); l.connect(g); g.connect(z); fs.forEach(f => { this.osz(c, l, 'sawtooth', f, t, t + d + .05, 4); this.osz(c, l, 'square', f, t, t + d + .05, -6); }); },
    krach(c, z, r, t, d, v, typ, freq, q = 1) { const s = c.createBufferSource(); s.buffer = r; s.loop = true; const f = c.createBiquadFilter(); f.type = typ; f.frequency.value = freq; f.Q.value = q; const g = this.env(c, z, t, .001, d, v); s.connect(f); f.connect(g); s.start(t, (t * 7.3) % .9); s.stop(t + d + .05); },
    kick(c, z, t, v = .7) { const g = this.env(c, z, t, .002, .22, v), o = c.createOscillator(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + .12); o.connect(g); o.start(t); o.stop(t + .3); },
    tom(c, z, t, f = 90, v = .5) { const g = this.env(c, z, t, .003, .35, v), o = c.createOscillator(); o.frequency.setValueAtTime(f * 1.6, t); o.frequency.exponentialRampToValueAtTime(f, t + .1); o.connect(g); o.start(t); o.stop(t + .45); }
  },

  // ---------- Musikstücke: je 8 Takte, laufen als Schleife ----------
  STUECKE: {
    lobby: { bpm: 112, schlag: 4, spiel(c, z, r, T, b, I, hz) { // schleichender Stiegenhaus-Groove in d-Moll
      const ak = [[50, 53, 57], [50, 53, 57], [55, 58, 62], [50, 53, 57], [46, 50, 53], [45, 49, 52], [50, 53, 57], [45, 49, 55]], mel = [[74, 0, 77, 0, 76, 74, 0, 69], [0, 0, 72, 74, 0, 0, 69, 0], [79, 0, 77, 74, 0, 70, 74, 0], [69, 0, 0, 0, 72, 0, 74, 0], [77, 0, 74, 0, 70, 0, 74, 77], [76, 0, 73, 0, 69, 0, 73, 0], [74, 0, 77, 0, 81, 0, 77, 74], [73, 76, 79, 76, 73, 0, 69, 0]];
      for (let t = 0; t < 8; t++) { const s = T + t * 4 * b, a = ak[t]; I.bass(c, z, hz(a[0] - 12), s, .4, .42); I.bass(c, z, hz(a[2] - 24), s + b * 1.5, .22, .3); I.bass(c, z, hz(a[0] - 12), s + b * 2, .35, .38); I.bass(c, z, hz(a[1] - 12), s + b * 3, .22, .28); I.bass(c, z, hz(a[2] - 12), s + b * 3.5, .2, .26);
        for (const q of [1, 3]) { a.forEach(n => I.zupf(c, z, hz(n + 12), s + b * q, .11, .2)); I.krach(c, z, r, s + b * q, .09, .12, 'bandpass', 1900, .8); } mel[t].forEach((n, i) => { if (n) I.zupf(c, z, hz(n), s + i * b / 2 + (i % 2 ? b * .08 : 0), .2, .4); }); for (let i = 0; i < 8; i++) I.krach(c, z, r, s + i * b / 2 + (i % 2 ? b * .08 : 0), .035, i % 2 ? .05 : .09, 'highpass', 7500); I.kick(c, z, s, .5); I.kick(c, z, s + b * 2.5, .32); if (t % 2) I.glocke(c, z, hz(a[1] + 36), s + b * 3, .04, .8); } } },
    wahl: { bpm: 120, schlag: 4, spiel(c, z, r, T, b, I, hz) { // treibend, zuversichtlich
      const ak = [[50, 57, 62, 65], [50, 57, 62, 65], [46, 53, 58, 62], [48, 55, 60, 64], [50, 57, 62, 65], [53, 60, 65, 69], [46, 53, 58, 62], [45, 52, 57, 61]];
      for (let t = 0; t < 8; t++) { const s = T + t * 4 * b, a = ak[t]; for (let i = 0; i < 8; i++) { I.bass(c, z, hz(a[0] - 12 + (i === 6 ? 12 : 0)), s + i * b / 2, .16, i % 2 ? .22 : .36); I.krach(c, z, r, s + i * b / 2, .03, i % 2 ? .1 : .05, 'highpass', 8000); } for (let i = 0; i < 16; i++) { const m = [1, 2, 3, 2, 1, 3, 2, 3][i % 8]; if ((i + t) % 3 !== 1) I.zupf(c, z, hz(a[m] + 12), s + i * b / 4, .1, .18); } for (let i = 0; i < 4; i++) I.kick(c, z, s + i * b, .55); for (const q of [1, 3]) I.krach(c, z, r, s + q * b, .12, .16, 'bandpass', 1500, .7); I.flaeche(c, z, [hz(a[1]), hz(a[2]), hz(a[3])], s, 4 * b, .022, 1100); } } },
    frage: { bpm: 100, schlag: 4, spiel(c, z, r, T, b, I, hz) { // Spannung: Puls, Uhr und tiefe Fläche
      const ak = [[38, 50, 57, 62], [38, 50, 58, 62], [38, 51, 57, 63], [38, 50, 57, 65], [36, 48, 55, 63], [36, 48, 56, 63], [34, 46, 53, 62], [33, 45, 52, 61]];
      for (let t = 0; t < 8; t++) { const s = T + t * 4 * b, a = ak[t]; I.flaeche(c, z, [hz(a[1]), hz(a[2]), hz(a[3])], s, 4 * b, .034, 650); for (let i = 0; i < 8; i++) I.bass(c, z, hz(a[0]), s + i * b / 2, .18, i % 4 === 0 ? .42 : .22); I.tom(c, z, s, 55, .5); I.tom(c, z, s + b * .5, 55, .22); if (t % 2) I.tom(c, z, s + b * 3.5, 80, .3); for (let i = 0; i < 4; i++) { I.krach(c, z, r, s + i * b, .025, .12, 'bandpass', i % 2 ? 2600 : 3400, 6); I.krach(c, z, r, s + (i + .5) * b, .02, .05, 'bandpass', 3000, 6); } I.glocke(c, z, hz(a[3] + 12), s + b * 2, .035, 1.4); if (t === 3 || t === 7) for (let i = 0; i < 4; i++) I.zupf(c, z, hz(a[3] + [0, -1, 0, 3][i]), s + (2 + i / 2) * b, .09, .3); } } },
    bonus: { bpm: 138, schlag: 4, spiel(c, z, r, T, b, I, hz) { // schnell und frech in G-Dur
      const ak = [[43, 59, 62, 67], [43, 59, 62, 67], [48, 60, 64, 67], [50, 57, 62, 66], [40, 59, 64, 67], [48, 60, 64, 67], [45, 60, 64, 69], [50, 57, 62, 66]], mel = [[79, 0, 83, 0, 86, 83, 79, 0], [81, 0, 83, 81, 0, 79, 74, 0], [76, 0, 79, 0, 84, 79, 76, 0], [78, 0, 81, 0, 86, 0, 84, 0], [83, 0, 79, 0, 76, 79, 83, 0], [84, 0, 83, 0, 79, 0, 76, 0], [81, 84, 88, 84, 81, 0, 84, 0], [86, 0, 84, 0, 81, 0, 78, 0]];
      for (let t = 0; t < 8; t++) { const s = T + t * 4 * b, a = ak[t]; for (let i = 0; i < 4; i++) { I.kick(c, z, s + i * b, .5); I.bass(c, z, hz(a[0]), s + i * b, .16, .36); a.slice(1).forEach(n => I.zupf(c, z, hz(n), s + (i + .5) * b, .085, .13)); I.krach(c, z, r, s + (i + .5) * b, .04, .12, 'highpass', 7000); } for (const q of [1, 3]) I.krach(c, z, r, s + q * b, .1, .2, 'bandpass', 1700, .7); mel[t].forEach((n, i) => n && I.glocke(c, z, hz(n), s + i * b / 2, .07, .35)); } } },
    finale: { bpm: 126, schlag: 4, spiel(c, z, r, T, b, I, hz) { // Dachboden: alles steht am Spiel
      const ak = [[38, 50, 57, 62], [38, 53, 57, 62], [34, 50, 58, 62], [36, 52, 55, 60], [38, 50, 57, 65], [41, 53, 60, 65], [43, 55, 58, 62], [45, 52, 57, 61]];
      for (let t = 0; t < 8; t++) { const s = T + t * 4 * b, a = ak[t]; for (let i = 0; i < 16; i++) I.bass(c, z, hz(a[0]), s + i * b / 4, .1, i % 4 ? .16 : .36); I.flaeche(c, z, a.slice(1).map(hz), s, 4 * b, .035, 700 + t * 160); I.tom(c, z, s, 60, .6); I.tom(c, z, s + b * 1.5, 60, .4); I.tom(c, z, s + b * 3, 75, .45); I.tom(c, z, s + b * 3.5, 95, .4); for (let i = 0; i < 8; i++) I.krach(c, z, r, s + i * b / 2, .03, .09, 'highpass', 6500); if (t % 2 === 0) I.blech(c, z, a.slice(1).map(n => hz(n)), s, b * 1.6, .022); } } }
  },
  async rendern(name) {
    if (this.puffer[name]) return this.puffer[name];
    return this.puffer[name] = (async () => {
      const st = this.STUECKE[name], b = 60 / st.bpm, L = 8 * st.schlag * b, R = 32000, OC = window.OfflineAudioContext || window.webkitOfflineAudioContext, vor = 4 * b, c = new OC(1, Math.ceil((L + vor + 1.5) * R), R);
      const z = c.createGain(); z.gain.value = .8; z.connect(c.destination); const e = c.createDelay(1); e.delayTime.value = b * .75; const eg = c.createGain(); eg.gain.value = .16; const ef = c.createBiquadFilter(); ef.type = 'lowpass'; ef.frequency.value = 1800; z.connect(e); e.connect(ef); ef.connect(eg); eg.connect(c.destination); eg.connect(e);
      st.spiel(c, z, this.rauschen(c), 0, b, this.I, this.hz); const roh = await new Promise((ok, nein) => { c.oncomplete = x => ok(x.renderedBuffer); const p = c.startRendering(); p && p.catch && p.catch(nein); });
      const n = Math.round(L * R), q = roh.getChannelData(0), aus = this.ctx.createBuffer(1, n, R), d = aus.getChannelData(0); let m = 0; for (let i = 0; i < n; i++) { d[i] = q[i] + (q[i + n] || 0); m = Math.max(m, Math.abs(d[i])); } const f = m ? 2.6 / m : 1; for (let i = 0; i < n; i++) d[i] = Math.tanh(d[i] * f) * .62; // Ausklang an den Anfang falten, damit die Schleife nahtlos ist
      return aus;
    })();
  },
  async musik(name) {
    this.soll = name; if (!this.ctx) return; if (this.laeuft && this.laeuft.name === name) return;
    const c = this.ctx, alt = this.laeuft; this.laeuft = null; if (alt) { alt.g.gain.setTargetAtTime(0, c.currentTime, .35); try { alt.s.stop(c.currentTime + 2); } catch (e) { } }
    if (!name) return; let p; try { p = await this.rendern(name); } catch (e) { return; } if (this.soll !== name || (this.laeuft && this.laeuft.name === name)) return;
    const s = c.createBufferSource(); s.buffer = p; s.loop = true; const g = c.createGain(); g.gain.setValueAtTime(0, c.currentTime); g.gain.linearRampToValueAtTime(1, c.currentTime + .7); s.connect(g); g.connect(this.mGain); s.start(); this.laeuft = { name, s, g };
  },
  leiser(an) { if (this.ctx && this.an.musik) this.mGain.gain.setTargetAtTime(an ? .2 : .5, this.ctx.currentTime, .15); },

  // ---------- Geräusche ----------
  spiel(was, x = 0) {
    const c = this.ctx; if (!c || c.state !== 'running' || !this.an.effekte) return; const t = c.currentTime + .01, z = this.eGain, I = this.I, r = this.rausch, hz = this.hz;
    ({
      klick: () => I.krach(c, z, r, t, .03, .3, 'bandpass', 2200, 2),
      waehlen: () => { I.zupf(c, z, hz(69 + x), t, .3, .2); I.zupf(c, z, hz(76 + x), t + .06, .25, .25); },
      einloggen: () => { I.tom(c, z, t, 70, .8); I.krach(c, z, r, t, .12, .25, 'lowpass', 900); I.glocke(c, z, hz(62), t + .05, .14, 1.2); },
      wirbel: () => { for (let i = 0; i < 26; i++) I.krach(c, z, r, t + i * .055, .05, .05 + i * .007, 'bandpass', 420, .8); },
      richtig: () => { [62, 66, 69, 74, 78, 81].forEach((n, i) => I.glocke(c, z, hz(n + 12), t + i * .07, .2, .9)); I.blech(c, z, [62, 66, 69, 74].map(hz), t + .02, .8, .05); I.kick(c, z, t, .5); },
      falsch: () => { I.blech(c, z, [50, 53, 56].map(hz), t, .28, .08); I.blech(c, z, [46, 49, 52].map(hz), t + .3, .7, .09); I.tom(c, z, t + .3, 50, .7); },
      klau: () => { [57, 60, 63, 66, 69, 72].forEach((n, i) => I.zupf(c, z, hz(n + 12), t + i * .05, .25, .16)); },
      schritt: () => { I.tom(c, z, t, 150 + x * 3, .35); I.krach(c, z, r, t, .05, .22, 'bandpass', 900 + x * 25, 1.5); I.zupf(c, z, hz(57 + [0, 2, 4, 7, 9][((x % 5) + 5) % 5] + 12 * Math.floor(x / 5 % 3)), t, .2, .25); },
      runter: () => { I.tom(c, z, t, 120 - x, .4); I.zupf(c, z, hz(62 - (x % 12)), t, .2, .2); },
      tick: () => { I.krach(c, z, r, t, .03, .5, 'bandpass', x ? 3600 : 2500, 7); I.glocke(c, z, x ? 1320 : 990, t, .05, .08); },
      zeitaus: () => { I.blech(c, z, [45, 46].map(hz), t, .7, .12); },
      bonus: () => { [[67, 71, 74], [67, 71, 74], [67, 71, 74], [72, 76, 79]].forEach((a, i) => I.blech(c, z, a.map(hz), t + [0, .16, .32, .48][i], i === 3 ? .8 : .14, .08)); },
      punkt: () => { I.glocke(c, z, hz(84), t, .2, .4); I.glocke(c, z, hz(91), t + .09, .2, .7); },
      erwischt: () => { const g = I.env(c, z, t, .01, .8, .2), o = c.createOscillator(); o.type = 'square'; o.frequency.setValueAtTime(700, t); o.frequency.exponentialRampToValueAtTime(90, t + .75); o.connect(g); o.start(t); o.stop(t + .85); },
      start: () => { [62, 69, 74].forEach((n, i) => I.blech(c, z, [n, n + 4, n + 7].map(hz), t + i * .18, i === 2 ? .7 : .16, .06)); },
      sieg: () => { [[62, 66, 69], [62, 66, 69], [62, 66, 69], [67, 71, 74], [69, 73, 76], [74, 78, 81]].forEach((a, i) => { const s = t + [0, .17, .34, .55, .85, 1.15][i]; I.blech(c, z, a.map(hz), s, i === 5 ? 1.8 : .2, .1); I.kick(c, z, s, .5); }); for (let i = 0; i < 16; i++) I.glocke(c, z, hz(86 + [0, 4, 7, 12][i % 4]), t + 1.3 + i * .09, .08, .6); }
    }[was] || (() => { }))();
  },

  // ---------- Stimme vom Hausmeister ----------
  stimmeSuchen() { if (!('speechSynthesis' in window)) return null; const v = speechSynthesis.getVoices(); return v.find(x => /de[-_]AT/i.test(x.lang)) || v.find(x => /de[-_]DE/i.test(x.lang) && /premium|enhanced|natural|google/i.test(x.name)) || v.find(x => /^de/i.test(x.lang)) || null; },
  sprich(text) {
    if (!this.an.stimme || !text || !('speechSynthesis' in window) || document.hidden) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text.replace(/[„“]/g, '')); const v = this.stimmeSuchen(); if (v) u.voice = v; u.lang = v ? v.lang : 'de-DE'; u.rate = 1.08; u.pitch = .85; this.leiser(true); u.onend = u.onerror = () => this.leiser(false); clearTimeout(this._l); this._l = setTimeout(() => this.leiser(false), 15000); speechSynthesis.speak(u); } catch (e) { this.leiser(false); }
  },
  still() { try { speechSynthesis.cancel(); } catch (e) { } this.leiser(false); }
};
Ton.init();
