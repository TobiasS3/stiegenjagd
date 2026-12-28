/* Stiegenjagd – Spielleitung. Läuft nur beim Host.
   Der ganze Spielstand steckt in this.S, der wird nach jeder Änderung an beide Geräte geschickt.
   Alles, was der Gegner nicht wissen soll, liegt in this.P. */
const GIPFEL_TOPF = [10, 20]; // die letzte Frage ist immer schwer
const TEMPO = { gemuetlich: 1.6, normal: 1, schnell: .7 };
// Stufen pro Stock. Eine normale Frage zählt im 1. Stock 1 Stufe, im 2. Stock 2, ... im 5. Stock 5
const LAENGEN = { kurz: [4, 5, 11, 7], tv: [5, 6, 15, 8, 9], normal: [6, 8, 21, 10, 11, 12] };
const HTL_WELT = 2; // im 3. Stock wählt man HTL-Fächer statt der normalen Themen
const STOCK_TOPF = [[1, 1, 3], [3], [3, 5], [3, 5], [5, 10], [5, 10, 10, 20]]; // Fragen werden nach oben hin schwerer
const STOCK_ZEIT = [24, 27, 30, 32, 35, 38];
const WELTEN = ['Keller', 'Neon-Disco', 'HTL-Labor', 'Dschungel', 'Eispalast', 'Weltall'];
const HINDERNISSE = ['nebel', 'kopf', 'dreh', 'tipp', 'dunkel']; // machen die Frage schwieriger, bringen aber 2 Stufen extra
const SPEZIAL = ['aufzug', 'rutsche', 'geschenk', 'wackel'];
const SERIE_MAX = 3;
const SCHAETZ_ART = f => f[2] === 'Jahr' ? 'jahr' : 'bunt';
const BONUS_NAME = { schaetzen: 'Schätzduell', karte: 'Karten-Duell', blitz: 'Blitzrunde', bild: 'Bild-Puzzle', reihe: 'Reihenfolge', finde: 'Finde alle', schnapp: 'Schnapp-Duell', buzzer: 'Buzzer-Duell', ko: 'K.-o.-Runde', kette: 'Heiße Kette', greif: 'Greif zu!' };
const RUNDEN = { buzzer: 4, ko: 9 };
const STRAFEN = ['minus2', 'minus4', 'minus6', 'rad', 'druck', 'gegner']; // Strafrad nach einer falschen Übernahme
const ZEHNER_MAX = 3; // so oft darf jeder pro Partie die 10 nehmen
const DINGE = ['turbo', 'schild', 'nebel', 'druck', 'fifty']; // Extras für ein volles Rad
const RISIKO_ZEIT = { 1: 25, 3: 30, 5: 35, 10: 45 };

const SPRUCH = {
  intro: ['Willkommen in der Stiegenjagd! Ich bin Poldi, und heute wird’s bunt. {a} fängt an!', 'Licht an, Musik an! Fünf Welten, eine Treppe, ein Sieger. {a} beginnt!'],
  thema: ['{a}, such dir ein Thema aus!', 'Drei Themen, {a}. Welches kannst du?', '{a} ist dran!', 'Weiter geht’s, {a}!', 'Auf geht’s, {a}!'],
  risiko: ['Neue Welt, neues Risiko! {a}, wie viele Stufen traust du dir zu?', '{a} darf ins Risiko. 1, 3, 5 oder 10?'],
  richtig: ['Richtig!', 'Stimmt genau!', 'Bravo!', 'So geht das!', 'Volltreffer!'],
  serie: ['{a} ist nicht zu stoppen!', '{a} brennt!', 'Eine Serie für {a}!'],
  richtig10: ['Eine 10er-Frage geknackt! Wahnsinn!'],
  falsch: ['Leider nein. {b}, übernimmst du?', 'Daneben! {b}, weißt du’s?', 'Falsch! {b} darf übernehmen!'],
  zeit: ['Zeit ist um! {b}, jetzt du.'],
  klauOk: ['Übernommen! {b} sagt danke.', '{b} schnappt sich die Stufen!'],
  klauFehler: ['Das gibt Strafe, {b}! Dreh das Strafrad.', 'Zu gierig, {b}! Ab zum Strafrad.'],
  klauNix: ['Kein Risiko, keine Stufen.', 'Dann eben nicht. Weiter!'],
  richtung: ['{a}, selber rauf oder {b} hinunterschicken?'],
  gipfelwahl: ['{a} steht vor der goldenen Tür! Eine Frage noch.'],
  gipfelfrage: ['Jetzt gilt’s, {a}!'], gipfelfalsch: ['Knapp daneben! Fünf Stufen zurück, {a}.'],
  ende: ['{a} gewinnt die Stiegenjagd!'],
  duell: ['Schnapp-Duell! Sechs Karten, jeder nimmt eine. Wer schneller ist, bekommt die beste.'],
  htl: ['{a}, welches Fach liegt dir?', 'Wir sind an der HTL, {a}. Such dir ein Fach aus!', '{a}, zeig, was du in der Schule gelernt hast!'],
  duellwahl: ['{a}, such das Thema aus!', '{a} hat gewonnen und wählt das nächste Thema.'],
  mini: ['Überraschung! Ein Minispiel für beide.', 'Achtung, Minispiel! Beide spielen mit.'],
  bonusSieg: ['{a} holt sich die Stufen!'], bonusGleich: ['Gleichstand! Beide steigen ein Stück.']
};

class Motor {
  constructor(o = {}) { this.zufall = o.zufall || Math.random; this.jetzt = o.jetzt || (() => Date.now()); this.melden = o.melden || (() => { }); this.S = null; this.P = { benutzt: [], kaputt: [], spiel: [] }; }
  neu(code, host) {
    this.S = { v: 5, epoche: Math.floor(this.jetzt()), rev: 0, code, phase: 'lobby', ende: 0, dauer: 0, pause: null, opt: { laenge: 'normal', tempo: 'normal' }, sp: [this.spieler(host), null], siege: [0, 0], dran: 0, zugNr: 0, spruch: '' };
    this.geaendert();
  }
  spieler(s) { return { id: s.id, name: String(s.name || 'Gast').slice(0, 14), da: true, bereit: false, pos: 0, steine: [], joker: { fifty: 1, doppelt: 1 }, zurueck: 3, zehner: ZEHNER_MAX, serie: 0, rad: 0, welt: 0, risiko: false, geoprofi: !!s.geoprofi, figur: s.figur ?? null, dinge: [], schild: 0, fluch: null, st: { ok: 0, nein: 0, klau: 0, bonus: 0, best: 0, kat: {} } }; }
  geaendert() { this.S.rev++; this.melden(this.S); }
  sag(k, extra) {
    const S = this.S, l = SPRUCH[k]; let t = Array.isArray(l) ? l[Math.floor(this.zufall() * l.length)] : l;
    if (Array.isArray(l) && l.length > 1 && t === this.P['spr' + k]) t = l[(l.indexOf(t) + 1) % l.length];
    this.P['spr' + k] = t; const a = extra ?? S.dran; S.spruch = t.replaceAll('{a}', S.sp[a].name).replaceAll('{b}', S.sp[1 - a].name);
  }
  setz(phase, sek) { const S = this.S; S.phase = phase; S.dauer = sek * 1000; S.start = this.jetzt(); S.ende = sek ? S.start + S.dauer : 0; S.weiter = [false, false]; }
  get T() { return TEMPO[this.S.opt.tempo] || 1; }
  get L() { return LAENGEN[this.S.opt.laenge] || LAENGEN.normal; }
  wahlAus(a) { return a[Math.floor(this.zufall() * a.length)]; }

  // ---------- Lobby ----------
  beitreten(s) {
    const S = this.S, da = S.sp[1];
    if (da && da.id !== s.id && da.da) return 'voll';
    if (da && (da.id === s.id || S.phase !== 'lobby')) { da.id = s.id; da.da = true; if (S.phase === 'lobby') da.name = String(s.name || da.name).slice(0, 14); }
    else { S.sp[1] = this.spieler(s); if (S.sp[1].name === S.sp[0].name) S.sp[1].name = (S.sp[1].name + ' 2').slice(0, 14); }
    (s.benutzt || []).forEach(id => this.merken(id));
    this.pauseWeg(1); this.geaendert(); return 'ok';
  }
  weg(i) { const S = this.S; if (!S.sp[i] || !S.sp[i].da) return; S.sp[i].da = false; if (S.phase === 'lobby') { S.sp[i].bereit = false; } else if (S.phase !== 'ende' && !S.pause) S.pause = { wer: i, seit: this.jetzt() }; this.geaendert(); }
  wiederDa(i) { const S = this.S; if (!S.sp[i] || S.sp[i].da) return; S.sp[i].da = true; this.pauseWeg(i); this.geaendert(); }
  pauseWeg(i) { const S = this.S; if (S.pause && S.pause.wer === i) { const d = this.jetzt() - S.pause.seit; this.schieben(d); S.pause = null; } }
  schieben(d) { const S = this.S; if (S.ende) { S.ende += d; S.start += d; } if (S.bonus && S.bonus.bis) S.bonus.bis = S.bonus.bis.map(x => x ? x + d : x); }
  merken(id) { const b = this.P.benutzt, i = b.indexOf(id); if (i >= 0) b.splice(i, 1); b.push(id); }

  // ---------- Spielstart ----------
  start() {
    const S = this.S; if (!S.sp[1] || !S.sp[1].da) return;
    S.sp = S.sp.map(s => ({ ...this.spieler(s), da: s.da }));
    const L = this.L; S.n = L.reduce((a, b) => a + b, 0); S.tore = []; L.slice(0, -1).reduce((a, b) => { S.tore.push(a + b); return a + b; }, 0);
    S.stock = S.tore.map(p => ({ p, weg: false })); S.event = S.tore.flatMap((p, i) => (i + 1 === HTL_WELT && L[i + 1] > 13 ? [1 / 3, 2 / 3] : [1 / 2]).map(q => ({ p: p + Math.ceil(L[i + 1] * q), weg: false }))); /* das HTL-Labor ist der längste Stock und hat zwei Minispiele */ S.zone = S.tore[1];
    // Spezialstufen zufällig verteilen, nie direkt vor oder auf einem Tor
    S.spezial = {}; const frei = mischen([...Array(S.n - 4).keys()].map(i => i + 3).filter(p => !S.tore.includes(p)), this.zufall), anzahl = Math.round(S.n * .24); let k = 0;
    for (const p of frei) { if (k >= anzahl) break; if (S.spezial[p - 1] || S.spezial[p + 1]) continue; const art = SPEZIAL[k % 4]; if (art === 'rutsche' && p < 5) continue; S.spezial[p] = art; k++; }
    S.dran = this.P.letzterStart === undefined ? (this.zufall() < .5 ? 0 : 1) : 1 - this.P.letzterStart; this.P.letzterStart = S.dran;
    S.zugNr = 0; S.q = null; S.wahl = null; S.zuege = null; S.bonus = null; S.sieger = null; S.von = this.jetzt();
    this.P.spiel = []; this.P.letzteArt = ''; this.P.zehnerThema = [[], []]; this.P.duellSieger = null; this.P.themen = [[], []]; this.P.genommen = [[], []]; this.P.htlSpiele = null;
    this.P.minis = mischen(['schaetzen', 'blitz', 'kette', 'reihe', 'bild', 'finde', ...(this.geoprofi || this.zufall() < .6 ? [] : ['karte'])], this.zufall);
    this.P.duelle = mischen(['ko', 'buzzer', 'greif'], this.zufall); this.P.duelle.splice(1, 0, 'schnapp'); if (this.zufall() < .5) this.P.duelle.push('schnapp');
    this.sag('intro'); this.setz('intro', 14);
  }
  get geoprofi() { return this.S.sp.some(s => s && s.geoprofi); }
  weltVon(pos) { return this.S.tore.filter(t => pos >= t).length; }
  topfFuer(i, kat, topf) { return kat === 'GEO' && this.S.sp[i].geoprofi ? [30] : topf; } // der GeoProfi bekommt eigene Fragen

  // ---------- Fragen auswählen ----------
  sucheFrage(kat, topf, auch = [], nurText) {
    let vorrat = topf.flatMap(t => NACH_KAT[kat][t]); if (nurText) vorrat = vorrat.filter(id => KATALOG[id].art === 'text');
    const kaputt = new Set(this.P.kaputt), spiel = new Set(this.P.spiel), alle = vorrat.filter(id => !kaputt.has(id) && !spiel.has(id) && !auch.includes(id));
    const alt = this.P.benutzt, benutzt = new Set(alt), gleich = new Set(this.P.spiel.concat(auch).map(id => KATALOG[id] && KATALOG[id].opt[0]));
    let pool = alle.filter(id => !benutzt.has(id) && !gleich.has(KATALOG[id].opt[0]));
    if (!pool.length) pool = alle.filter(id => !benutzt.has(id));
    if (!pool.length) pool = alle.slice().sort((a, b) => alt.indexOf(a) - alt.indexOf(b)).slice(0, 5); // am längsten nicht gespielt
    if (!pool.length) pool = vorrat.filter(id => !kaputt.has(id));
    const gew = { text: 3, foto: topf[0] === 30 ? 1.1 : kat === 'GEO' ? 3.2 : 1.4, flagge: 1.3, umriss: 1.2, karte: 1.2 }, arten = [...new Set(pool.map(id => KATALOG[id].art))];
    let summe = 0; const g = arten.map(a => summe += gew[a] * (a !== 'text' && a === this.P.letzteArt && arten.length > 1 ? .15 : 1)); const w = this.zufall() * summe, art = arten[g.findIndex(x => w < x)] || arten[0];
    return this.wahlAus(pool.filter(id => KATALOG[id].art === art));
  }
  naechsterZug() {
    const S = this.S; if (S.zugNr) S.dran = 1 - S.dran; S.zugNr++; S.q = null; S.zuege = null; S.bonus = null; S.doppelt = false; S.turbo = false; S.geschenk = null;
    if (S.sp[S.dran].risiko && this.weltVon(S.sp[S.dran].pos) !== HTL_WELT) this.risikoPhase(); else this.themaPhase();
  }
  frei(i, l) { const g = this.P.genommen[i].slice(-2); return l.filter(k => !g.includes(k)); } // ein gewähltes Thema ist die nächsten zwei Züge nicht dabei
  themaPhase() { // normal: drei Themen zur Auswahl, der Stock bestimmt Wert und Schwierigkeit
    const S = this.S, i = S.dran, a = S.sp[i], w = this.weltVon(a.pos), alt = this.P.themen[i], rang = k => alt.lastIndexOf(k), schon = [], htl = w === HTL_WELT;
    const fehlt = mischen(this.frei(i, KAT_FOLGE).filter(k => !a.steine.includes(k)), this.zufall).sort((x, y) => rang(x) - rang(y)), rest = mischen(this.frei(i, KAT_FOLGE).filter(k => a.steine.includes(k)), this.zufall).sort((x, y) => rang(x) - rang(y));
    const k = htl ? mischen(this.frei(i, HTL_FOLGE), this.zufall).sort((x, y) => rang(x) - rang(y)).slice(0, 3) : [...fehlt.slice(0, 2), ...rest.slice(0, 1), ...fehlt.slice(2), ...rest.slice(1)].slice(0, 3); k.forEach(x => alt.push(x));
    const felder = mischen(k, this.zufall).map(kat => { const id = this.sucheFrage(kat, this.topfFuer(i, kat, STOCK_TOPF[w]), schon); schon.push(id); return { kat, id }; });
    S.wahl = { art: 'thema', welt: w, wert: w + 1, felder, chaos: w > 0 && this.zufall() < .34 ? this.wahlAus(HINDERNISSE) : null };
    this.sag(htl ? 'htl' : 'thema'); this.setz('wahl', 22 * this.T);
  }
  risikoPhase() { // beim Betreten einer neuen Welt: 1, 3, 5 oder 10
    const S = this.S, i = S.dran, a = S.sp[i], alt = this.P.zehnerThema[i], schon = []; a.risiko = false;
    const zehn = mischen(this.frei(i, KAT_FOLGE).filter(k => k !== 'GEO'), this.zufall).sort((x, y) => alt.lastIndexOf(x) - alt.lastIndexOf(y))[0]; alt.push(zehn); const andere = mischen(this.frei(i, KAT_FOLGE).filter(k => k !== zehn), this.zufall);
    const felder = PUNKTE.map((zahl, k) => { const kat = zahl === 10 ? zehn : andere[k], id = this.sucheFrage(kat, this.topfFuer(i, kat, TOPF[zahl]), schon); schon.push(id); return { zahl, kat, id }; });
    S.wahl = { art: 'zahl', welt: this.weltVon(a.pos), felder }; this.sag('risiko'); this.setz('wahl', 26 * this.T);
  }
  stelle(id, x) { // x: stufe, topf, zeit und alles, was an der Frage hängt
    const S = this.S, f = KATALOG[id], anz = (x.sechs || f.stufe === 30) && f.opt.length >= 6 ? 6 : 4; this.P.spiel.push(id); this.merken(id); this.P.letzteArt = f.art;
    S.q = { id, kat: f.kat, mix: mischen([...Array(anz).keys()], this.zufall), weg: [], sel: null, tipp: null, klau: null, profi: f.stufe === 30, ...x }; S.wahl = null;
    this.setz('frage', (x.zeit + (f.art === 'text' ? 0 : 4) + (x.chaos ? 6 : 0)) * this.T * (x.fluch === 'druck' ? .5 : 1));
  }

  // ---------- Eingaben der Spieler ----------
  aktion(i, m) {
    const S = this.S; if (!S || !S.sp[i]) return;
    if (m.t === 'bildfehler') return this.bildfehler(m.id);
    if (S.phase === 'lobby') {
      if (m.t === 'name') { S.sp[i].name = String(m.name).trim().slice(0, 14) || S.sp[i].name; return this.geaendert(); }
      if (m.t === 'bereit') { S.sp[i].bereit = !!m.an; return this.geaendert(); }
      if (m.t === 'figur' && m.nr >= 0 && m.nr < 8) { S.sp[i].figur = +m.nr; return this.geaendert(); }
      if (m.t === 'geoprofi' && S.sp[m.wer]) { S.sp[m.wer].geoprofi = !!m.an; return this.geaendert(); }
      if (m.t === 'opt' && i === 0) { if (LAENGEN[m.laenge]) S.opt.laenge = m.laenge; if (TEMPO[m.tempo]) S.opt.tempo = m.tempo; S.sp[1] && (S.sp[1].bereit = false); return this.geaendert(); }
      if (m.t === 'start' && i === 0 && S.sp[1] && S.sp[1].da && S.sp[1].bereit) { this.start(); return this.geaendert(); }
      return;
    }
    if (S.pause) return;
    if (m.zug !== undefined && m.zug !== S.zugNr) return; // verspätete Nachricht aus altem Zug
    const dran = i === S.dran;
    switch (S.phase) {
      case 'intro': case 'aufloesung': case 'bonusende': case 'bonusintro':
        if (m.t === 'weiter' && m.phase === S.phase && !S.weiter[i]) { S.weiter[i] = true; if (S.weiter[0] && S.weiter[1]) this.ablauf(); this.geaendert(); } break;
      case 'wahl':
        if (!dran) break;
        if (m.t === 'doppelt' && S.sp[i].joker.doppelt) { S.doppelt = !S.doppelt; this.geaendert(); }
        if (m.t === 'ding') return this.dingNehmen(i, m.ding);
        if (m.t === 'feld' && S.wahl.felder[m.feld] && !(S.wahl.felder[m.feld].zahl === 10 && (S.doppelt || S.sp[i].zehner < 1))) { this.nimm(m.feld); this.geaendert(); } break;
      case 'frage':
        if (!dran) break;
        if (m.t === 'zeig' && this.offen(m.a)) { S.q.sel = m.a; this.geaendert(); }
        if (m.t === 'antwort' && this.offen(m.a)) { S.q.sel = S.q.tipp = m.a; this.setz('spannung', 1.8); this.geaendert(); }
        if (m.t === 'fifty' && S.sp[i].joker.fifty && !S.q.weg.length) { S.sp[i].joker.fifty--; S.q.fifty = true; S.q.weg = mischen(S.q.mix.filter(x => x > 0), this.zufall).slice(0, S.q.mix.length - 2); if (S.q.weg.includes(S.q.sel)) S.q.sel = null; this.geaendert(); } break;
      case 'klau':
        if (dran) break;
        if (m.t === 'passen') { S.q.sel = null; S.q.klau = -1; this.auswerten(); return this.geaendert(); }
        if (m.t === 'zeig' && this.offen(m.a)) { S.q.sel = m.a; this.geaendert(); }
        if (m.t === 'antwort' && this.offen(m.a)) { S.q.sel = S.q.klau = m.a; this.setz('spannung', 1.6); this.geaendert(); } break;
      case 'richtung':
        if (dran && m.t === 'richtung') { this.richtung(m.wohin === 'zurueck'); this.geaendert(); } break;
      case 'gipfelwahl':
        if (i === S.waehler && m.t === 'kat' && KATS[m.kat]) { this.gipfelfrage(m.kat); this.geaendert(); } break;
      case 'duellwahl': if (i === S.bonus.waehler && m.t === 'kat' && S.bonus.auswahl.includes(m.kat)) { this.duellRunde(m.kat); this.geaendert(); } break;
      case 'bonus': this.bonusEingabe(i, m); break;
      case 'ende': if (m.t === 'nochmal') { S.weiter[i] = true; if (S.weiter[0] && S.weiter[1] && S.sp[0].da && S.sp[1].da) this.start(); this.geaendert(); } if (m.t === 'lobby' && i === 0) { this.zurLobby(); this.geaendert(); }
    }
  }
  zurLobby() { const S = this.S; S.phase = 'lobby'; S.pause = null; S.ende = 0; S.q = S.wahl = S.bonus = S.zuege = null; S.sp.forEach(s => { if (s) { s.bereit = false; s.pos = 0; } }); S.sp[0].da = true; if (S.sp[1] && !S.sp[1].da) S.sp[1] = null; S.spruch = ''; }
  offen(a) { return Number.isInteger(a) && this.S.q.mix.includes(a) && !this.S.q.weg.includes(a); }
  nimm(nr) {
    const S = this.S, W = S.wahl, w = W.felder[nr], a = S.sp[S.dran], risiko = W.art === 'zahl', d = S.doppelt && w.zahl !== 10; if (d) a.joker.doppelt = 0;
    this.P.genommen[S.dran].push(w.kat); const sechs = w.zahl === 10 && Motor.sechser(a); if (w.zahl === 10) a.zehner--; const fluch = a.fluch; a.fluch = null;
    this.stelle(w.id, { stufe: risiko ? w.zahl : W.wert, topf: risiko ? TOPF[w.zahl] : STOCK_TOPF[W.welt], zeit: risiko ? RISIKO_ZEIT[w.zahl] : STOCK_ZEIT[W.welt], risiko, welt: W.welt, doppelt: d, turbo: S.turbo, fluch, sechs, chaos: W.chaos || null }); S.spruch = '';
  }
  behalten(q) { const { stufe, topf, zeit, risiko, welt, doppelt, turbo, fluch, sechs, chaos, gipfel } = q; return { stufe, topf, zeit, risiko, welt, doppelt, turbo, fluch, sechs, chaos, gipfel }; }
  ersatz(q, i) { return this.sucheFrage(q.kat, this.topfFuer(i, q.kat, q.topf)); }
  bildfehler(id) {
    const S = this.S; if (!KATALOG[id] || KATALOG[id].art !== 'foto' || this.P.kaputt.includes(id)) return; this.P.kaputt.push(id);
    if (S.phase === 'wahl') { const x = S.wahl.felder.find(f => f.id === id); if (x) { x.id = this.sucheFrage(x.kat, this.topfFuer(S.dran, x.kat, S.wahl.art === 'zahl' ? TOPF[x.zahl] : STOCK_TOPF[S.wahl.welt]), S.wahl.felder.map(f => f.id)); this.geaendert(); } }
    else if (S.phase === 'frage' && S.q.id === id) { this.stelle(this.ersatz(S.q, S.dran), this.behalten(S.q)); this.geaendert(); }
    else if (S.phase === 'bonus' && S.bonus.typ === 'bild' && S.bonus.aufgabe.id === id && !S.bonus.zeig) { this.bonusRunde(); this.geaendert(); }
  }

  // ---------- Zeit ----------
  tick() {
    const S = this.S, t = this.jetzt(); if (!S || S.pause || !S.ende) { this.P.tick = t; return; }
    const luecke = t - (this.P.tick ?? t); this.P.tick = t; if (luecke > 4000) { this.schieben(luecke); this.geaendert(); return; } // Gerät hat geschlafen
    if (S.phase === 'bonus' && !S.bonus.zeig && S.bonus.bis && S.bonus.typ !== 'greif') { const zu = [0, 1].every(i => S.bonus.hat[i] || (S.bonus.bis[i] && t > S.bonus.bis[i])); if (zu) { this.bonusAuswerten(); return this.geaendert(); } }
    const kulanz = ['frage', 'klau'].includes(S.phase) || (S.phase === 'bonus' && !S.bonus.zeig) ? 900 : 0; // Antwort könnte noch unterwegs sein
    if (t >= S.ende + kulanz) { this.ablauf(); this.geaendert(); }
  }
  ablauf() { // eine Phase ist zu Ende
    const S = this.S;
    switch (S.phase) {
      case 'intro': return this.naechsterZug();
      case 'wahl': return this.nimm(0);
      case 'frage': S.q.sel = null; S.q.tipp = -1; return this.auswerten();
      case 'spannung': return this.auswerten();
      case 'klau': S.q.sel = null; S.q.klau = -1; return this.auswerten();
      case 'aufloesung': return this.nachAufloesung();
      case 'richtung': return this.richtung(false);
      case 'zug': return this.nachZug();
      case 'gipfelwahl': return this.gipfelfrage(this.wahlAus(KAT_FOLGE));
      case 'bonusintro': return S.bonus.modus === 'duell' ? this.duellWahl() : this.bonusRunde();
      case 'duellwahl': return this.duellRunde(this.wahlAus(S.bonus.auswahl));
      case 'bonus': { const b = S.bonus;
        if (b.zeig) { if (b.runde >= b.runden || (b.leben && (b.leben[0] < 1 || b.leben[1] < 1))) return this.bonusFertig(); if (b.modus === 'duell') return this.duellWahl(); b.runde++; return this.bonusRunde(); }
        if (b.typ === 'greif') { b.raus[b.dranp] = true; return this.greifWeiter(); } // zu lange überlegt
        return this.bonusAuswerten(); }
      case 'bonusende': return this.bonusZug();
    }
  }

  // ---------- Auswertung einer Frage ----------
  auswerten() {
    const S = this.S, q = S.q, a = S.sp[S.dran], b = S.sp[1 - S.dran], n = q.stufe;
    if (q.klau === null) {
      if (q.tipp === 0) { // Antwort 0 ist immer die richtige, gemischt wird nur die Anzeige
        q.ok = 'a'; a.serie++; a.st.serie = Math.max(a.st.serie || 0, a.serie); a.st.ok++; a.st.best = Math.max(a.st.best, n); if (!q.gipfel) this.stein(S.dran, q.kat); a.st.kat[q.kat] = (a.st.kat[q.kat] || 0) + 1; if (!q.gipfel) q.serie = Math.max(0, Math.min(SERIE_MAX, a.serie - 1)); q.lauf = a.serie; this.sag(n === 10 ? 'richtig10' : q.serie ? 'serie' : 'richtig');
        return this.setz('aufloesung', 13 * Math.max(1, this.T));
      }
      a.serie = 0; a.st.nein++;
      if (q.gipfel) { q.ok = '-'; this.sag('gipfelfalsch'); return this.setz('aufloesung', 13 * Math.max(1, this.T)); }
      if (q.fifty || (q.kat === 'GEO' && a.geoprofi !== b.geoprofi)) { // nach 50:50 wäre die Antwort schon klar, und der GeoProfi klaut nur Profi-Fragen: neue Frage
        const zeit = q.tipp < 0; this.stelle(this.ersatz(q, 1 - S.dran), { ...this.behalten(q), chaos: null, fluch: null, sechs: false, turbo: false, tipp: -2, neueFrage: true }); this.sag(zeit ? 'zeit' : 'falsch'); return this.setz('klau', 19 * this.T);
      }
      if (q.tipp > 0 && !q.weg.includes(q.tipp)) q.weg.push(q.tipp); q.sel = null; this.sag(q.tipp < 0 ? 'zeit' : 'falsch'); return this.setz('klau', 16.5 * this.T);
    }
    if (q.klau === 0) { q.ok = 'b'; b.st.klau++; this.stein(1 - S.dran, q.kat); this.sag('klauOk'); } else { q.ok = '-'; this.sag(q.klau > 0 ? 'klauFehler' : 'klauNix'); }
    this.setz('aufloesung', 13 * Math.max(1, this.T));
  }
  stein(i, k) { const o = this.S.sp[i].steine; if (KATS[k].htl) k = this.wahlAus(KAT_FOLGE.filter(x => !o.includes(x))); // HTL-Fragen füllen irgendein freies Stück
    // neues Stück im Rad. Ein volles Rad bringt 6 Stufen und ein Extra, dann beginnt ein neues
    const S = this.S, s = S.sp[i]; if (s.steine.includes(k)) return; s.steine.push(k); const alle = s.steine.slice(), voll = alle.length === 6; let ding = null;
    if (voll) { s.rad++; s.steine = []; ding = this.wahlAus(DINGE); if (ding === 'schild') s.schild++; else if (ding === 'fifty') s.joker.fifty++; else s.dinge.push(ding); }
    S.q.neu = { p: i, kat: k, ding, voll, n: alle.length, alle };
  }
  dingNehmen(i, d) {
    const S = this.S, s = S.sp[i], g = S.sp[1 - i], k = s.dinge.indexOf(d); if (k < 0) return;
    if (d === 'turbo') { if (S.turbo) return; S.turbo = true; } else { if (g.fluch) return; g.fluch = d; }
    s.dinge.splice(k, 1); this.geaendert();
  }
  static klauWert(n) { return n === 10 ? 5 : Math.ceil((n + 1) / 2); } // 1:1 2:2 3:2 4:3 5:3
  nachAufloesung() {
    const S = this.S, q = S.q, d = S.dran, a = S.sp[d];
    if (q.gipfel) { if (q.ok === 'a') return this.gewonnen(d); return this.ziehen([{ p: d, nach: S.n - 5, grund: 'gipfel' }]); }
    if (q.ok === 'a') { if (a.pos >= S.zone && a.zurueck > 0 && S.sp[1 - d].pos > 0) { this.sag('richtung'); return this.setz('richtung', 20 * this.T); } return this.richtung(false); }
    const z = [], voll = q.neu && q.neu.voll ? q.neu.p : -1;
    if (q.doppelt) z.push({ p: d, nach: a.pos - q.stufe, grund: 'doppelt' });
    if (q.ok === 'b') z.push({ p: 1 - d, nach: S.sp[1 - d].pos + Motor.klauWert(q.stufe), grund: 'klau' });
    if (q.klau > 0) this.strafe(1 - d, z); // wer beim Übernehmen danebenliegt, muss ans Strafrad
    if (S.spezial[a.pos] === 'wackel') { delete S.spezial[a.pos]; z.push({ p: d, plus: -2, grund: 'bricht' }); } // Wackelstufe bricht bei einer falschen Antwort
    if (voll >= 0) z.push({ p: voll, plus: 6, grund: 'torte' });
    this.ziehen(z);
  }
  strafe(i, z) {
    const S = this.S, s = S.sp[i], art = this.wahlAus(STRAFEN.filter(x => x !== 'rad' || s.steine.length)); let plus = { minus2: -2, minus4: -4, minus6: -6 }[art] || -1; s.serie = 0;
    if (art === 'rad') s.steine.splice(Math.floor(this.zufall() * s.steine.length), 1); if (art === 'druck') s.fluch = 'druck';
    z.push({ p: i, plus, grund: 'strafe', was: art }); if (art === 'gegner') z.push({ p: 1 - i, plus: 3, grund: 'geschenkt' });
  }
  richtung(zurueck) {
    const S = this.S, q = S.q, d = S.dran, w = Motor.wert(q), z = [];
    if (zurueck) { S.sp[d].zurueck--; z.push({ p: 1 - d, nach: S.sp[1 - d].pos - w, grund: 'zurueck' }); if (q.serie) z.push({ p: d, plus: q.serie, grund: 'serie' }); }
    else z.push({ p: d, nach: S.sp[d].pos + w + q.serie, grund: q.serie ? 'serie' : 'weiter' });
    if (q.neu && q.neu.voll) z.push({ p: q.neu.p, plus: 6, grund: 'torte' });
    this.ziehen(z);
  }
  ziehen(z, ohneFangen) {
    const S = this.S; S.zuege = []; S.spruch = '';
    const mach = (p, nach, grund, extra) => {
      const von = S.sp[p].pos;
      if (['zurueck', 'erwischt', 'rutsche', 'bricht'].includes(grund) && S.sp[p].schild > 0) { S.sp[p].schild--; S.zuege.push({ p, von, nach: von, grund: 'schild' }); return; }
      nach = Math.max(0, Math.min(S.n, nach)); S.sp[p].pos = nach; if (von !== nach || extra) S.zuege.push({ p, von, nach, grund, ...extra });
    };
    z.forEach(x => mach(x.p, x.plus ? Math.min(x.grund === 'geschenkt' ? S.n - 1 : S.n, S.sp[x.p].pos + x.plus) : x.nach, x.grund, x.was ? { was: x.was } : undefined)); const l = S.zuege[S.zuege.length - 1];
    if (!ohneFangen && l && l.nach > l.von && l.nach < S.n) {
      const p = l.p, art = S.spezial[S.sp[p].pos], hier = S.sp[p].pos;
      if (S.sp[1 - p].pos === hier) mach(1 - p, hier - 3, 'erwischt');
      if (art === 'rutsche') mach(p, hier - 3, 'rutsche');
      if (art === 'aufzug') mach(p, Math.min(S.n - 1, hier + 4), 'aufzug');
      if (art === 'geschenk') {
        delete S.spezial[hier]; const was = this.wahlAus(['plus3', 'plus5', 'minus2', 'ding', 'gegner', 'schild']);
        if (was === 'ding') S.sp[p].dinge.push(this.wahlAus(['turbo', 'nebel', 'druck'])); if (was === 'schild') S.sp[p].schild++;
        const weit = { plus3: 3, plus5: 5, minus2: -2 }[was] || 0; mach(p, Math.min(S.n - 1, hier + weit), 'geschenk', { was }); if (was === 'gegner') mach(1 - p, S.sp[1 - p].pos - 3, 'zurueck');
      }
    }
    this.setz('zug', S.zuege.length ? .6 + S.zuege.reduce((s, x) => s + Motor.zugZeit(x), 0) : .3);
  }
  static sechser(s) { return (ZEHNER_MAX - s.zehner) % 2 === 1; } // jede zweite 10er-Frage hat sechs Antworten und zählt 12
  static wert(q) { return q.stufe * (q.doppelt ? 2 : 1) + (q.turbo ? 3 : 0) + (q.sechs ? 2 : 0) + (q.chaos ? 2 : 0); }
  static zugZeit(x) { return Math.min(3.6, .3 * Math.abs(x.nach - x.von)) + ({ geschenk: 2.4, strafe: 4.6, schild: 1.4, aufzug: 1.5, rutsche: 1.4, bricht: 1.4, erwischt: 1.4, zurueck: 1.3, torte: 1.4 }[x.grund] || .8); }
  nachZug() {
    const S = this.S, oben = S.sp.findIndex(s => s.pos >= S.n), max = Math.max(S.sp[0].pos, S.sp[1].pos);
    S.sp.forEach(s => { const w = this.weltVon(s.pos); if (w > s.welt) { s.welt = w; s.risiko = w !== HTL_WELT; } }); // neue Welt: beim nächsten Zug gibt es die Risikofrage
    if (oben >= 0) { S.dran = oben; S.waehler = S.sp[oben].rad > 0 ? oben : 1 - oben; this.sag('gipfelwahl'); return this.setz('gipfelwahl', 20 * this.T); }
    if (!(S.bonus && S.bonus.fertig)) {
      const st = S.stock.findIndex(x => !x.weg && max >= x.p); if (st >= 0) { S.stock[st].weg = true; const art = st + 1 === HTL_WELT ? this.htlSpiel(true) : this.P.duelle.shift() || 'schnapp'; return art === 'schnapp' ? this.duellStart(st + 1) : this.miniStart(art, st + 1); }
      const ev = S.event.findIndex(x => !x.weg && max >= x.p); if (ev >= 0) { S.event[ev].weg = true; return this.weltVon(max) === HTL_WELT ? this.miniStart(this.htlSpiel(), 0) : this.miniStart(); }
    }
    this.naechsterZug();
  }
  gipfelfrage(kat) { const S = this.S; this.stelle(this.sucheFrage(kat, this.topfFuer(S.dran, kat, GIPFEL_TOPF)), { stufe: 5, topf: GIPFEL_TOPF, zeit: 40, welt: this.S.tore.length, gipfel: true }); this.sag('gipfelfrage'); }
  gewonnen(i) { const S = this.S; S.sieger = i; S.siege[i]++; S.bis = this.jetzt(); this.sag('ende', i); this.setz('ende', 0); }

  // ---------- Bonusrunden ----------
  hinten() { const S = this.S; return S.sp[0].pos === S.sp[1].pos ? 1 - S.dran : S.sp[0].pos < S.sp[1].pos ? 0 : 1; }
  duellStart(welt) { // Schnapp-Duell am Tor zu einer neuen Welt: drei Runden, der Gewinner wählt das nächste Thema
    const S = this.S; S.q = null; S.bonus = { modus: 'duell', typ: 'schnapp', welt, runde: 0, runden: 3, punkte: [0, 0], hat: [false, false], waehler: this.hinten(), dran: [] };
    this.sag('duell'); this.setz('bonusintro', 10);
  }
  duellWahl() {
    const S = this.S, b = S.bonus, da = b.welt === HTL_WELT ? HTL_FOLGE.filter(k => !b.dran.includes(k)) : KAT_FOLGE.filter(k => !b.dran.includes(k) && (k !== 'GEO' || (!this.geoprofi && this.zufall() < .25)));
    b.zeig = null; b.runde++; b.aufgabe = null; b.auswahl = mischen(da, this.zufall).slice(0, 3); this.P.abgabe = [null, null]; this.sag('duellwahl', b.waehler); if (b.runde === 1) S.spruch = SPRUCH.duellwahl[0].replaceAll('{a}', S.sp[b.waehler].name); this.setz('duellwahl', 14 * this.T);
  }
  duellRunde(kat) {
    const S = this.S, b = S.bonus; b.dran.push(kat); b.kat = kat; b.hat = [false, false]; b.karten = [null, null]; this.P.abgabe = [null, null];
    b.aufgabe = { i: this.frisch([...SCHNAPP.keys()].filter(i => SCHNAPP[i][0] === kat), 'c'), mix: mischen([0, 1, 2, 3, 4, 5], this.zufall) }; S.spruch = ''; this.setz('bonus', 20 * this.T);
  }
  htlSpiel(tor) { if (!this.P.htlSpiele || !this.P.htlSpiele.length) this.P.htlSpiele = mischen(['buzzer', 'greif', 'ko', 'kette'], this.zufall); if (tor && this.zufall() < .4) return 'schnapp'; return this.P.htlSpiele.shift(); } // im HTL-Labor haben auch alle Spiele HTL-Fragen
  miniStart(art, tor) { const S = this.S, w = this.weltVon(Math.max(S.sp[0].pos, S.sp[1].pos)); art = art || this.P.minis.shift() || 'schaetzen'; S.q = null; S.bonus = { modus: 'mini', typ: art, tor: tor || 0, htl: w === HTL_WELT, welt: w, runde: 1, runden: RUNDEN[art] || 1, punkte: [0, 0], hat: [false, false], waehler: 0 }; this.sag('mini'); this.setz('bonusintro', 9); }
  ohneGeo(liste, text) { return liste.filter(i => !/Länd|Hauptst|Bundesl|Flüss|Fluss|Städte|Westen|Norden|Einwohner|Berg/.test(text(i))); } // Erdkunde kommt in Minispielen kaum vor
  frisch(liste, key) { // eine Aufgabe, die am längsten nicht dran war
    const alt = this.P.benutzt, neu = liste.filter(i => !alt.includes(key + i)), l = neu.length ? neu : liste.slice().sort((a, b) => alt.indexOf(key + a) - alt.indexOf(key + b)).slice(0, 4), i = this.wahlAus(l); this.merken(key + i); return i;
  }
  bonusRunde() {
    const S = this.S, b = S.bonus, alle = l => [...l.keys()]; b.zeig = null; b.hat = [false, false]; b.bis = null; b.stand = null; this.P.abgabe = [null, null]; let z;
    if (b.typ === 'schaetzen') { b.aufgabe = { i: this.frisch(alle(SCHAETZEN), 's') }; z = 32; }
    if (b.typ === 'karte') { b.aufgabe = { i: this.frisch(alle(ORTE), 'o') }; z = 25; }
    if (b.typ === 'reihe') { let m; do m = mischen([0, 1, 2, 3, 4], this.zufall); while (m.every((x, j) => x === j)); b.aufgabe = { i: this.frisch(this.ohneGeo(alle(REIHEN), i => REIHEN[i][0]), 'r'), mix: m }; z = 45; }
    if (b.typ === 'finde') { b.aufgabe = { i: this.frisch(this.ohneGeo(alle(FINDE), i => FINDE[i][0]), 'd'), mix: mischen([0, 1, 2, 3, 4, 5, 6, 7, 8], this.zufall) }; z = 30; }
    if (b.typ === 'blitz') { const l = []; for (let j = 0; j < 8; j++) l.push(this.frisch(alle(BLITZ).filter(i => !l.includes(i)), 'w')); b.aufgabe = { l }; this.P.abgabe = [{}, {}]; z = 40; }
    if (b.typ === 'buzzer') { const id = this.sucheFrage(b.htl ? this.wahlAus(HTL_FOLGE) : this.wahlAus(KAT_FOLGE.filter(k => k !== 'GEO')), b.htl ? [3] : [3, 5], [], true); this.P.spiel.push(id); this.merken(id); b.aufgabe = { id, mix: mischen([0, 1, 2, 3], this.zufall) }; z = 18; }
    if (b.typ === 'ko') { b.leben = b.leben || [2, 2]; b.aufgabe = this.paar(b.runde > 6 ? 1 : b.runde > 3 ? 2 : 3); z = 11; }
    if (b.typ === 'kette') { const l = []; for (let j = 0; j < 10; j++) l.push(this.paar(j < 3 ? 4 : j < 6 ? 3 : j < 8 ? 2 : 1)); b.aufgabe = { l }; b.stand = [0, 0]; b.raus = [null, null]; this.P.abgabe = [{}, {}]; z = 45; }
    if (b.typ === 'greif') { const l = [...GREIF.keys()].filter(i => !!GREIF[i][3] === b.htl); b.aufgabe = { i: this.frisch(l, 'g'), mix: mischen([...Array(12).keys()], this.zufall) }; b.feld = Array(12).fill(null); b.raus = [false, false]; b.stand = [0, 0]; b.dranp = this.hinten(); return this.setz('bonus', 11 * this.T); }
    if (b.typ === 'bild') {
      const kaputt = new Set(this.P.kaputt), alt = new Set(this.P.benutzt), da = new Set(this.P.spiel); let l = Object.keys(KATALOG).filter(id => KATALOG[id].art === 'foto' && KATALOG[id].kat !== 'GEO' && KATALOG[id].stufe <= 5 && !kaputt.has(id) && !da.has(id));
      if (!l.length) l = Object.keys(KATALOG).filter(id => KATALOG[id].art === 'umriss' && KATALOG[id].stufe <= 5); const neu = l.filter(id => !alt.has(id)); if (neu.length > 3) l = neu; const id = this.wahlAus(l); this.P.spiel.push(id); this.merken(id);
      b.aufgabe = { id, mix: mischen([0, 1, 2, 3], this.zufall) }; z = 24;
    }
    S.spruch = ''; this.setz('bonus', b.typ === 'bild' ? z : z * this.T);
  }
  paar(abstand) { // zwei Karten aus einem Schnapp-Satz: Welche ist besser? k ist der Satz, a die richtige, b die falsche
    const S = this.S, htl = S.bonus.htl, k = this.frisch([...SCHNAPP.keys()].filter(i => htl ? KATS[SCHNAPP[i][0]].htl : SCHNAPP[i][0] !== 'GEO' && !KATS[SCHNAPP[i][0]].htl), 'k'), a = Math.floor(this.zufall() * (6 - abstand)); return { k, a, b: a + abstand, um: this.zufall() < .5 };
  }
  greifWeiter() { // nächster Spieler, wer draußen ist, wird übersprungen
    const S = this.S, b = S.bonus; if ((b.raus[0] && b.raus[1]) || b.feld.filter((x, i) => i < 7 && x !== null).length === 7) return this.bonusAuswerten(); if (!b.raus[1 - b.dranp]) b.dranp = 1 - b.dranp; this.setz('bonus', 11 * this.T);
  }
  bonusEingabe(i, m) {
    const S = this.S, b = S.bonus; if (b.zeig || m.t !== 'bonus' || m.runde !== b.runde || b.hat[i]) return; const A = this.P.abgabe, t = Math.max(0, +m.ms || 0);
    if (b.typ === 'schnapp') { const a = +m.a; if (!(a >= 0 && a < 6) || (b.karten[1 - i] === a)) return this.geaendert(); b.karten[i] = a; A[i] = { a, t }; b.hat[i] = true; }
    else if (b.typ === 'buzzer') { const a = +m.a; if (!(a >= 0 && a < 4)) return; A[i] = { a, t }; b.hat[i] = true; if (!b.hat[1 - i]) { b.bis = [null, null]; b.bis[1 - i] = this.jetzt() + 5000; } }
    else if (b.typ === 'ko') { A[i] = { a: m.a ? 1 : 0, t }; b.hat[i] = true; }
    else if (b.typ === 'greif') { const k = +m.a; if (i !== b.dranp || b.raus[i] || !(k >= 0 && k < 12) || b.feld[k] !== null) return; b.feld[k] = i; if (k < 7) b.stand[i]++; else b.raus[i] = true; this.greifWeiter(); return this.geaendert(); }
    else if (b.typ === 'kette') { const x = A[i]; if (m.s !== undefined) x.s = +m.s; else x[+m.i] = m.a ? 1 : 0; /* Nachrichten können verdreht ankommen, darum der Reihe nach abarbeiten */ while (!b.hat[i]) { const n = b.stand[i]; if (x[n] === 0) { b.raus[i] = 0; b.hat[i] = true; } else if (x[n] === 1) { if (++b.stand[i] === 10) { b.raus[i] = 10; b.hat[i] = true; } } else if (x.s === n) { b.raus[i] = n; b.hat[i] = true; } else break; } }
    else if (b.typ === 'blitz') { const k = +m.i; if (!(k >= 0 && k < 8) || A[i][k] !== undefined) return; A[i][k] = m.a ? 1 : 0; const n = Object.keys(A[i]).length; b.stand = b.stand || [0, 0]; b.stand[i] = n; if (n === 8) b.hat[i] = true; }
    else if (b.typ === 'schaetzen') { const w = +m.w; if (!isFinite(w)) return; A[i] = { w, t }; b.hat[i] = true; }
    else if (b.typ === 'karte') { if (!isFinite(m.lat) || !isFinite(m.lon)) return; A[i] = { p: [+m.lat, +m.lon], t }; b.hat[i] = true; }
    else if (b.typ === 'reihe') { if (!Array.isArray(m.l) || m.l.slice().sort().join() !== '0,1,2,3,4') return; A[i] = { l: m.l, t }; b.hat[i] = true; }
    else if (b.typ === 'finde') { if (!Array.isArray(m.l) || m.l.some(x => !(x >= 0 && x < 9))) return; A[i] = { l: [...new Set(m.l)], t }; b.hat[i] = true; }
    else if (b.typ === 'bild') { A[i] = { a: +m.a, t }; b.hat[i] = true; if (A[i].a === 0 && !b.hat[1 - i]) { b.bis = [null, null]; b.bis[1 - i] = this.jetzt() + 1500; } }
    if (b.hat[0] && b.hat[1]) this.bonusAuswerten(); this.geaendert();
  }
  bonusAuswerten() {
    const S = this.S, b = S.bonus, A = this.P.abgabe, e = [null, null]; let g = [0, 0], z = 8;
    if (b.typ === 'schnapp') { A.forEach((x, i) => { if (x) { e[i] = { a: x.a }; g[i] = 6 - x.a; } }); z = 9; }
    if (b.typ === 'buzzer') { const ok = i => A[i] && A[i].a === 0; A.forEach((x, i) => { if (x) { e[i] = { a: x.a, t: x.t }; g[i] = x.a === 0 ? 2 : -1; } }); if (ok(0) || ok(1)) g[ok(0) && (!ok(1) || A[0].t <= A[1].t) ? 0 : 1]++; z = 7; }
    if (b.typ === 'ko') { [0, 1].forEach(i => { e[i] = A[i] || null; if (!A[i] || !A[i].a) b.leben[i]--; }); if (b.leben[0] < 1 && b.leben[1] < 1) b.leben = [1, 1]; z = 4.5; }
    if (b.typ === 'kette') { [0, 1].forEach(i => { const v = b.raus[i] ?? 0; e[i] = { n: b.stand[i], ok: v }; g[i] = v; }); z = 9; }
    if (b.typ === 'greif') { g = b.stand.slice(); [0, 1].forEach(i => { e[i] = { ok: b.stand[i] }; }); z = 10; }
    if (b.typ === 'schaetzen') { const r = SCHAETZEN[b.aufgabe.i][1]; A.forEach((x, i) => { if (x) e[i] = { w: x.w, d: Math.abs(x.w - r) }; }); g = this.naeher(e); }
    if (b.typ === 'karte') { const o = ORTE[b.aufgabe.i]; A.forEach((x, i) => { if (x) e[i] = { p: x.p, d: Math.round(abstandKm(x.p, [o[2], o[3]])) }; }); g = this.naeher(e); }
    if (b.typ === 'reihe') { A.forEach((x, i) => { if (x) e[i] = { l: x.l, ok: x.l.filter((v, j) => v === j).length, t: x.t }; }); const w = i => e[i] ? e[i].ok * 1e7 - Math.min(e[i].t, 1e6) : -1; if (w(0) !== w(1)) g[w(0) > w(1) ? 0 : 1] = 1; z = 11; }
    if (b.typ === 'blitz') { A.forEach((x, i) => { e[i] = { l: x, ok: b.aufgabe.l.filter((w, j) => x[j] === BLITZ[w][1]).length }; }); if (e[0].ok !== e[1].ok) g[e[0].ok > e[1].ok ? 0 : 1] = 1; z = 13; }
    if (b.typ === 'finde') { const r = FINDE[b.aufgabe.i][1].length; A.forEach((x, i) => { if (x) e[i] = { l: x.l, ok: x.l.filter(v => v < r).length - x.l.filter(v => v >= r).length, t: x.t }; }); const w = i => e[i] ? e[i].ok * 1e7 - Math.min(e[i].t, 1e6) : -1e12; if (w(0) !== w(1)) g[w(0) > w(1) ? 0 : 1] = 1; z = 11; }
    if (b.typ === 'bild') { A.forEach((x, i) => { if (x) e[i] = { a: x.a, t: x.t }; }); const w = i => e[i] && e[i].a === 0 ? e[i].t : 1e12; if (w(0) !== w(1)) g[w(0) < w(1) ? 0 : 1] = 1; z = 7; }
    b.punkte = b.typ === 'ko' ? b.leben.slice() : b.punkte.map((p, i) => p + g[i]); b.zeig = { e, g }; b.bis = null; if (g[0] !== g[1]) b.waehler = g[0] > g[1] ? 0 : 1; /* Gewinner sucht das nächste Thema aus */ this.setz('bonus', z * Math.max(1, this.T));
  }
  naeher(e) { const d = i => e[i] ? e[i].d : Infinity; if (d(0) === d(1)) return d(0) === Infinity ? [0, 0] : [1, 1]; return d(0) < d(1) ? [1, 0] : [0, 1]; }
  bonusFertig() {
    const S = this.S, b = S.bonus; b.fertig = true; const [x, y] = b.punkte;
    if (x === y) { b.sieger = -1; this.sag('bonusGleich'); } else { b.sieger = x > y ? 0 : 1; S.sp[b.sieger].st.bonus++; this.sag('bonusSieg', b.sieger); }
    this.setz('bonusende', 9);
  }
  bonusZug() {
    const S = this.S, s = S.bonus.sieger, hoch = (p, d) => ({ p, nach: Math.max(S.sp[p].pos, Math.min(S.n - 1, S.sp[p].pos + d)), grund: 'bonus' });
    this.ziehen(s < 0 ? [hoch(0, 2), hoch(1, 2)] : [hoch(s, 4)], true);
  }

  sichern() { return JSON.stringify({ S: this.S, P: this.P }); }
  laden(t) { const o = JSON.parse(t); this.S = o.S; this.P = o.P; const S = this.S, l = this.jetzt() - (this.P.tick || this.jetzt()); if (l > 0) { if (S.pause) S.pause.seit = Math.min(S.pause.seit, this.jetzt()); else this.schieben(l); } this.P.tick = this.jetzt(); this.geaendert(); }
}
if (typeof module !== 'undefined') module.exports = { Motor, LAENGEN, BONUS_NAME };
