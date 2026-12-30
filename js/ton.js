/* Stiegenjagd – Musik und Geräusche, alles selbst erzeugt (Web Audio).
   Die Musik liegt als kleine Dateien bereit, die Geräusche entstehen live. */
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

  // ---------- Musik: fertige Schleifen aus dem Ordner musik (selbst komponiert, je 8 Takte) ----------
  TEMPO: { lobby: 112, welt0: 108, welt1: 124, welt2: 132, welt3: 104, welt4: 96, welt5: 128, frage: 100, bonus: 138, finale: 126 },
  async laden(name) {
    if (this.puffer[name]) return this.puffer[name];
    const behalten = [name, 'frage', 'bonus', this.soll, this.laeuft && this.laeuft.name]; for (const k in this.puffer) if (!behalten.includes(k)) delete this.puffer[k]; // nicht mehr gebrauchte Stücke freigeben, sonst wird am Handy der Speicher knapp
    const lade = (async () => { const a = await fetch('musik/' + name + '.mp3?v=1'); if (!a.ok) throw Error('Musik fehlt'); const b = await a.arrayBuffer(); return new Promise((ok, nein) => { const p = this.ctx.decodeAudioData(b, ok, nein); p && p.catch && p.catch(nein); }); })();
    this.puffer[name] = lade; lade.catch(() => { delete this.puffer[name]; }); return lade;
  },
  async musik(name) {
    this.soll = name; if (!this.ctx) return; if (this.laeuft && this.laeuft.name === name) return;
    const c = this.ctx, alt = this.laeuft; this.laeuft = null; if (alt) { const g = alt.g.gain, v = g.value; g.cancelScheduledValues(0); g.setValueAtTime(v, c.currentTime); g.linearRampToValueAtTime(0, c.currentTime + .4); try { alt.s.stop(c.currentTime + .45); } catch (e) { } } /* altes Stück ganz weg, bevor das neue laut ist */
    if (!name) return; let p; try { p = await this.laden(name); } catch (e) { return; } if (this.soll !== name || (this.laeuft && this.laeuft.name === name)) return;
    const s = c.createBufferSource(); s.buffer = p; s.loop = true; const L = 8 * 4 * 60 / this.TEMPO[name]; s.loopStart = .3; s.loopEnd = .3 + L; const g = c.createGain(); g.gain.setValueAtTime(0, c.currentTime); g.gain.linearRampToValueAtTime(1, c.currentTime + .7); s.connect(g); g.connect(this.mGain); s.start(0, .3); this.laeuft = { name, s, g };
  },
  schlafen() { if (this.ctx) this.ctx.suspend().catch(() => { }); }, // im Hintergrund still, sonst spielen zwei offene Tabs gleichzeitig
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
      serie: () => { for (let i = 0; i < 5; i++) I.zupf(c, z, hz(62 + x * 2 + [0, 4, 7, 12, 16][i]), t + .35 + i * .07, .28, .3); I.krach(c, z, r, t + .3, .5, .22, 'bandpass', 900 + x * 250, .8); },
      zapp: () => { const g = I.env(c, z, t, .01, .7, .16), o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(160, t); o.frequency.exponentialRampToValueAtTime(1900, t + .35); o.frequency.exponentialRampToValueAtTime(700, t + .7); o.connect(g); o.start(t); o.stop(t + .8); I.krach(c, z, r, t, .6, .2, 'highpass', 3000); [74, 78, 81, 86].forEach((n, i) => I.glocke(c, z, hz(n), t + .3 + i * .06, .12, .7)); },
      rakete: () => { I.krach(c, z, r, t, 1.6, .35, 'lowpass', 1400); const g = I.env(c, z, t, .4, 1.2, .16), o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(900, t + 1.5); o.connect(g); o.start(t); o.stop(t + 1.7); },
      rutsche: () => { const g = I.env(c, z, t, .02, 1.2, .2), o = c.createOscillator(); o.type = 'triangle'; o.frequency.setValueAtTime(1300, t); o.frequency.exponentialRampToValueAtTime(140, t + 1.2); o.connect(g); o.start(t); o.stop(t + 1.3); },
      krach: () => { for (let i = 0; i < 6; i++) I.krach(c, z, r, t + i * .07, .16, .5 - i * .06, 'lowpass', 1600 - i * 200); I.tom(c, z, t, 45, .9); },
      schnapp: () => { I.krach(c, z, r, t, .06, .5, 'bandpass', 1500, 1); I.zupf(c, z, hz(81), t + .03, .25, .15); I.zupf(c, z, hz(88), t + .09, .2, .2); },
      tipp: () => I.krach(c, z, r, t, .02, .16, 'bandpass', 3000, 3),
      rad: () => I.krach(c, z, r, t, .02, .4, 'bandpass', 2600 - x * 40, 6),
      rolle: () => I.glocke(c, z, hz(76 + (x % 4) * 3), t, .07, .08),
      strafe: () => { I.blech(c, z, [41, 44, 47].map(hz), t, .9, .13); I.tom(c, z, t, 40, 1); I.krach(c, z, r, t, .5, .35, 'lowpass', 700); },
      buzzer: () => { const g = I.env(c, z, t, .005, .35, .22), o = c.createOscillator(); o.type = 'square'; o.frequency.setValueAtTime(330, t); o.frequency.setValueAtTime(440, t + .08); o.connect(g); o.start(t); o.stop(t + .4); I.kick(c, z, t, .6); },
      bank: () => { for (let i = 0; i < 7; i++) I.glocke(c, z, hz(88 + i % 3 * 4), t + i * .05, .14, .3); },
      applaus: () => { const n = 26 + x * 22; for (let i = 0; i < n; i++) { const q = t + Math.abs(Math.sin(i * 12.9)) * (.7 + x * .35); I.krach(c, z, r, q, .025, .05 + .05 * Math.abs(Math.sin(i * 7.1)), 'bandpass', 1100 + 900 * Math.abs(Math.sin(i * 3.3)), 1.4); } if (x > 1) I.krach(c, z, r, t, .9 + x * .2, .05 + x * .02, 'bandpass', 1500, .6); },
      ohje: () => { [300, 250, 205].forEach((f, i) => { const g = I.env(c, z, t + .1 + i * .19, .03, i === 2 ? .6 : .17, .12), o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f, t + .1 + i * .19); o.frequency.linearRampToValueAtTime(f * .9, t + .3 + i * .19 + (i === 2 ? .4 : 0)); const l = c.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = 900; o.connect(l); l.connect(g); o.start(t + .1 + i * .19); o.stop(t + .9 + i * .19); }); },
      erfolg: () => { [74, 78, 81, 86, 90].forEach((n, i) => { I.glocke(c, z, hz(n), t + i * .08, .2, .9); I.zupf(c, z, hz(n - 12), t + i * .08, .2, .25); }); I.krach(c, z, r, t + .3, .5, .08, 'highpass', 5000); },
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

  // ---------- Stimme von Poldi ----------
  stimmeSuchen() { if (!('speechSynthesis' in window)) return null; const v = speechSynthesis.getVoices(); return v.find(x => /de[-_]AT/i.test(x.lang)) || v.find(x => /de[-_]DE/i.test(x.lang) && /premium|enhanced|natural|google/i.test(x.name)) || v.find(x => /^de/i.test(x.lang)) || null; },
  sprich(text) {
    if (!this.an.stimme || !text || !('speechSynthesis' in window) || document.hidden) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text.replace(/[„“]/g, '')); const v = this.stimmeSuchen(); if (v) u.voice = v; u.lang = v ? v.lang : 'de-DE'; u.rate = 1.08; u.pitch = 1; this.leiser(true); u.onend = u.onerror = () => this.leiser(false); clearTimeout(this._l); this._l = setTimeout(() => this.leiser(false), 15000); speechSynthesis.speak(u); } catch (e) { this.leiser(false); }
  },
  still() { try { speechSynthesis.cancel(); } catch (e) { } this.leiser(false); }
};
Ton.init();
