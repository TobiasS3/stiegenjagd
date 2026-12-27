/* Stiegenjagd – Spielleitung. Läuft nur beim Host.
   Der ganze Spielstand steckt in this.S, der wird nach jeder Änderung an beide Geräte geschickt.
   Alles, was der Gegner nicht wissen soll, liegt in this.P. */
const GIPFEL_TOPF = [10, 20]; // die letzte Frage ist immer schwer
const TEMPO = { gemuetlich: 1.6, normal: 1, schnell: .7 };
const LAENGEN = { kurz: { n: 30, zone: 15, stock: [9, 19] }, tv: { n: 50, zone: 25, stock: [10, 20, 30, 40] }, normal: { n: 65, zone: 33, stock: [11, 23, 35, 47, 58] } };
// Spieltafel: 18 Felder, jedes gibt es nur einmal pro Partie
const TAFEL = [['schaetzen', 'jahr', 'Jahr schätzen'], ['schaetzen', 'laenge', 'Länge schätzen'], ['schaetzen', 'bunt', 'Zahl schätzen'], ['karte', 'welt', 'Welt'], ['karte', 'europa', 'Europa'], ['karte', 'oesterreich', 'Österreich'], ['bild', 'foto', 'Foto'], ['bild', 'flagge', 'Flagge'], ['bild', 'umriss', 'Umriss'],
  ['blitz', 1, 'Blitz 1'], ['blitz', 2, 'Blitz 2'], ['blitz', 3, 'Blitz 3'], ['reihe', 1, 'Reihe 1'], ['reihe', 2, 'Reihe 2'], ['reihe', 3, 'Reihe 3'], ['finde', 1, 'Finde 1'], ['finde', 2, 'Finde 2'], ['finde', 3, 'Finde 3']];
const SCHAETZ_ART = f => f[2] === 'Jahr' ? 'jahr' : /meter/i.test(f[2]) && !/pro|quadrat/i.test(f[2]) ? 'laenge' : 'bunt';
const BONUS_NAME = { schaetzen: 'Schätzduell', karte: 'Karten-Duell', blitz: 'Blitzrunde', bild: 'Bild-Puzzle', reihe: 'Reihenfolge', finde: 'Finde alle' };
const ZEHNER_MAX = 3; // so oft darf jeder pro Partie die 10 nehmen
const DINGE = ['turbo', 'schild', 'nebel', 'druck', 'fifty']; // Extras, die es für ein neues Tortenstück gibt
const FRAGE_ZEIT = { 1: 25, 3: 30, 5: 35, 10: 45 };

const SPRUCH = {
  intro: ['Servus im Stiegenhaus! Ich bin der Poldi, der Hausmeister. Wer zuerst am Dachboden ist, gewinnt. {a} fängt an.', 'So, Schuhe abputzen und los! Oben am Dachboden wartet der Sieg. {a} macht den Anfang.'],
  wahl: ['{a}, wie viele Stufen darf’s sein?', '{a} ist dran. Sag eine Zahl!', 'Und jetzt {a}. Leicht oder mutig?', '{a}, such dir was aus.', 'Weiter geht’s, {a}!'],
  wahlHinten: ['{a}, du bist hinten. Vielleicht einmal die 10?', '{a}, da oben ist noch Luft. Trau dich!'],
  richtig: ['Richtig! Sauber.', 'Stimmt! Da hat wer aufgepasst.', 'Jawohl, das passt!', 'Bravo, genau so ist es.', 'Richtig! Da schau her.'],
  richtig10: ['Bist du g’scheit! Zehn Stufen auf einmal!', 'Eine 10er-Frage geknackt! Respekt.'],
  falsch: ['Leider nein. {b}, traust du dich klauen?', 'Das war nix. {b}, weißt du’s?', 'Autsch, falsch. {b} darf klauen!'],
  zeit: ['Zeit ist um! {b}, jetzt du.', 'Eingeschlafen? {b} darf klauen.'],
  klauOk: ['Geklaut! {b} sagt danke.', '{b} schnappt sich die Stufen!'],
  klauFehler: ['Verklaut! {b} muss hinunter.', 'Gierig war’s, {b}. Falsch heißt zurück!'],
  klauNix: ['Kein Risiko, keine Stufen. Weiter geht’s.', 'Passiert nix. Merkt’s euch fürs nächste Mal.'],
  richtung: ['{a}, selber rauf oder {b} hinunterschicken?'],
  erwischt: ['Erwischt! Auf einer Stufe ist nur Platz für einen.'],
  torte: ['Die ganze Torte beisammen! Fünf Stufen und ein Extra dazu.'],
  schild: ['Der Schild hält! Da fällt keiner hinunter.'],
  serie: ['Drei in Folge! Zwei Extrastufen dazu.'],
  gipfelwahl: ['{a} steht vor der Dachbodentür! Aber die geht nur mit einer letzten Frage auf.'],
  gipfelfrage: ['Jetzt gilt’s, {a}. Richtig heißt gewonnen!'],
  gipfelfalsch: ['Knapp daneben! Fünf Stufen zurück, {a}.'],
  ende: ['Die Tür ist offen! {a} gewinnt die Stiegenjagd!'],
  bonus: ['Duellzeit! Drei Minispiele. {a} darf das erste aussuchen.', 'Kurze Pause vom Stiegensteigen: Es wird gespielt! {a} sucht aus.'],
  tafel: ['{a}, tipp ein Spiel an!', '{a} sucht das nächste Spiel aus.'],
  bonusSieg: ['{a} holt die Bonusrunde und darf 4 Stufen rauf!'], bonusGleich: ['Unentschieden! Beide dürfen 2 Stufen rauf.']
};

class Motor {
  constructor(o = {}) { this.zufall = o.zufall || Math.random; this.jetzt = o.jetzt || (() => Date.now()); this.melden = o.melden || (() => { }); this.S = null; this.P = { benutzt: [], kaputt: [], spiel: [] }; }
  neu(code, host) {
    this.S = { v: 3, epoche: Math.floor(this.jetzt()), rev: 0, code, phase: 'lobby', ende: 0, dauer: 0, pause: null, opt: { laenge: 'normal', tempo: 'normal' }, sp: [this.spieler(host), null], siege: [0, 0], dran: 0, zugNr: 0, spruch: '' };
    this.geaendert();
  }
  spieler(s) { return { id: s.id, name: String(s.name || 'Gast').slice(0, 14), da: true, bereit: false, pos: 0, steine: [], joker: { fifty: 1, tausch: 1, doppelt: 1 }, zurueck: 3, zehner: ZEHNER_MAX, serie: 0, dinge: [], schild: 0, fluch: null, st: { ok: 0, nein: 0, klau: 0, bonus: 0, best: 0, kat: {} } }; }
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
    S.sp = S.sp.map(s => ({ ...this.spieler(s), id: s.id, name: s.name, da: s.da }));
    const L = this.L; S.n = L.n; S.zone = L.zone; S.stock = L.stock.map(p => ({ p, weg: false }));
    S.dran = this.P.letzterStart === undefined ? (this.zufall() < .5 ? 0 : 1) : 1 - this.P.letzterStart; this.P.letzterStart = S.dran;
    S.zugNr = 0; S.q = null; S.wahl = null; S.zuege = null; S.bonus = null; S.sieger = null; S.von = this.jetzt(); S.protokoll = [];
    this.P.spiel = []; this.P.letzteArt = ''; S.brett = TAFEL.map(() => 0); this.P.zehnerThema = [[], []]; this.P.duellSieger = null;
    this.sag('intro'); this.setz('intro', 14);
  }
  kategorie(pos) { return KAT_FOLGE[pos % 6]; }

  // ---------- Fragen auswählen ----------
  sucheFrage(kat, zahl, auch = [], topf = TOPF[zahl]) {
    const vorrat = topf.flatMap(t => NACH_KAT[kat][t]);
    const kaputt = new Set(this.P.kaputt), spiel = new Set(this.P.spiel), alle = vorrat.filter(id => !kaputt.has(id) && !spiel.has(id) && !auch.includes(id));
    const alt = this.P.benutzt, benutzt = new Set(alt), gleich = new Set(this.P.spiel.concat(auch).map(id => KATALOG[id] && KATALOG[id].opt[0]));
    let pool = alle.filter(id => !benutzt.has(id) && !gleich.has(KATALOG[id].opt[0]));
    if (!pool.length) pool = alle.filter(id => !benutzt.has(id));
    if (!pool.length) pool = alle.slice().sort((a, b) => alt.indexOf(a) - alt.indexOf(b)).slice(0, 5); // am längsten nicht gespielt
    if (!pool.length) pool = vorrat.filter(id => !kaputt.has(id));
    const gew = { text: 3, foto: kat === 'GEO' ? 3.2 : 1.4, flagge: 1.3, umriss: 1.2, karte: 1.2 }, arten = [...new Set(pool.map(id => KATALOG[id].art))];
    let summe = 0; const g = arten.map(a => summe += gew[a] * (a !== 'text' && a === this.P.letzteArt && arten.length > 1 ? .15 : 1)); const w = this.zufall() * summe, art = arten[g.findIndex(x => w < x)] || arten[0];
    return this.wahlAus(pool.filter(id => KATALOG[id].art === art));
  }
  naechsterZug() {
    const S = this.S; if (S.zugNr) S.dran = 1 - S.dran; S.zugNr++; S.q = null; S.zuege = null; S.bonus = null; S.doppelt = false; S.turbo = false;
    this.wahlPhase();
  }
  wahlPhase() {
    const S = this.S, a = S.sp[S.dran]; S.wahl = {}; const schon = [];
    PUNKTE.forEach(p => {
      let kat = this.kategorie(a.pos + p);
      if (p === 10) { // nie Erdkunde, und jede Runde ein anderes Thema: das, was am längsten nicht da war
        const da = [1, 3, 5].map(x => this.kategorie(a.pos + x)), alt = this.P.zehnerThema[S.dran] || (this.P.zehnerThema[S.dran] = []), moegl = mischen(KAT_FOLGE.filter(k => k !== 'GEO' && !da.includes(k)), this.zufall);
        kat = moegl.sort((x, y) => alt.lastIndexOf(x) - alt.lastIndexOf(y))[0]; alt.push(kat);
      }
      const id = this.sucheFrage(kat, p, schon); schon.push(id); S.wahl[p] = { kat, id }; });
    this.sag(a.pos + 9 < S.sp[1 - S.dran].pos && this.zufall() < .6 ? 'wahlHinten' : 'wahl'); this.setz('wahl', 30 * this.T);
  }
  stelle(id, stufe, extra = {}) {
    const S = this.S, f = KATALOG[id]; this.P.spiel.push(id); this.merken(id); this.P.letzteArt = f.art;
    S.q = { id, stufe, kat: f.kat, mix: mischen([...Array(extra.sechs && f.opt.length >= 6 ? 6 : 4).keys()], this.zufall), weg: [], sel: null, tipp: null, klau: null, ...extra }; S.wahl = null; const f2 = S.q.fluch === 'druck' ? .5 : 1;
    this.setz('frage', (FRAGE_ZEIT[stufe] + (f.art === 'text' ? 0 : 4)) * this.T * f2);
  }

  // ---------- Eingaben der Spieler ----------
  aktion(i, m) {
    const S = this.S; if (!S || !S.sp[i]) return;
    if (m.t === 'bildfehler') return this.bildfehler(m.id);
    if (S.phase === 'lobby') {
      if (m.t === 'name') { S.sp[i].name = String(m.name).trim().slice(0, 14) || S.sp[i].name; return this.geaendert(); }
      if (m.t === 'bereit') { S.sp[i].bereit = !!m.an; return this.geaendert(); }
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
        if (m.t === 'zahl' && S.wahl[m.zahl] && !(m.zahl === 10 && (S.doppelt || S.sp[i].zehner < 1))) { this.nimm(m.zahl); this.geaendert(); } break;
      case 'frage':
        if (!dran) break;
        if (m.t === 'zeig' && this.offen(m.a)) { S.q.sel = m.a; this.geaendert(); }
        if (m.t === 'antwort' && this.offen(m.a)) { S.q.sel = S.q.tipp = m.a; this.setz('spannung', 1.8); this.geaendert(); }
        if (m.t === 'fifty' && S.sp[i].joker.fifty && !S.q.weg.length) { S.sp[i].joker.fifty--; S.q.fifty = true; S.q.weg = mischen(S.q.mix.filter(x => x > 0), this.zufall).slice(0, S.q.mix.length - 2); if (S.q.weg.includes(S.q.sel)) S.q.sel = null; this.geaendert(); }
        if (m.t === 'tausch' && S.sp[i].joker.tausch) { S.sp[i].joker.tausch--; const q = S.q; this.stelle(this.ersatz(q), q.stufe, this.behalten(q)); this.geaendert(); } break;
      case 'klau':
        if (dran) break;
        if (m.t === 'passen') { S.q.sel = null; S.q.klau = -1; this.auswerten(); return this.geaendert(); }
        if (m.t === 'zeig' && this.offen(m.a)) { S.q.sel = m.a; this.geaendert(); }
        if (m.t === 'antwort' && this.offen(m.a)) { S.q.sel = S.q.klau = m.a; this.setz('spannung', 1.6); this.geaendert(); } break;
      case 'richtung':
        if (dran && m.t === 'richtung') { this.richtung(m.wohin === 'zurueck'); this.geaendert(); } break;
      case 'gipfelwahl':
        if (i === S.waehler && m.t === 'kat' && KATS[m.kat]) { this.gipfelfrage(m.kat); this.geaendert(); } break;
      case 'spielwahl': if (i === S.bonus.waehler && m.t === 'feld' && S.brett[m.feld] === 0) { this.feldNehmen(m.feld); this.geaendert(); } break;
      case 'bonus': this.bonusEingabe(i, m); break;
      case 'ende': if (m.t === 'nochmal') { S.weiter[i] = true; if (S.weiter[0] && S.weiter[1] && S.sp[0].da && S.sp[1].da) this.start(); this.geaendert(); } if (m.t === 'lobby' && i === 0) { this.zurLobby(); this.geaendert(); }
    }
  }
  zurLobby() { const S = this.S; S.phase = 'lobby'; S.pause = null; S.ende = 0; S.q = S.wahl = S.bonus = S.zuege = null; S.sp.forEach(s => { if (s) { s.bereit = false; s.pos = 0; } }); S.sp[0].da = true; if (S.sp[1] && !S.sp[1].da) S.sp[1] = null; S.spruch = ''; }
  offen(a) { return Number.isInteger(a) && this.S.q.mix.includes(a) && !this.S.q.weg.includes(a); }
  nimm(zahl) {
    const S = this.S, w = S.wahl[zahl], d = S.doppelt && zahl !== 10, a = S.sp[S.dran]; if (d) a.joker.doppelt = 0; const sechs = zahl === 10 && Motor.sechser(a); if (zahl === 10) a.zehner--;
    const fluch = a.fluch; a.fluch = null; this.stelle(w.id, zahl, { doppelt: d, turbo: S.turbo, fluch, sechs }); S.spruch = '';
  }
  behalten(q) { return { gipfel: q.gipfel, doppelt: q.doppelt, turbo: q.turbo, fluch: q.fluch, sechs: q.sechs }; }
  ersatz(q) { return this.sucheFrage(q.kat, q.stufe, [], q.gipfel ? GIPFEL_TOPF : TOPF[q.stufe]); }
  bildfehler(id) {
    const S = this.S; if (!KATALOG[id] || KATALOG[id].art !== 'foto' || this.P.kaputt.includes(id)) return; this.P.kaputt.push(id);
    if (S.phase === 'wahl') { for (const p of PUNKTE) if (S.wahl[p].id === id) S.wahl[p].id = this.sucheFrage(S.wahl[p].kat, p, PUNKTE.map(x => S.wahl[x].id)); this.geaendert(); }
    else if (S.phase === 'frage' && S.q.id === id) { const q = S.q; this.stelle(this.ersatz(q), q.stufe, this.behalten(q)); this.geaendert(); }
    else if (S.phase === 'bonus' && S.bonus.typ === 'bild' && S.bonus.aufgabe.id === id && !S.bonus.zeig) { this.bonusRunde(); this.geaendert(); }
  }

  // ---------- Zeit ----------
  tick() {
    const S = this.S, t = this.jetzt(); if (!S || S.pause || !S.ende) { this.P.tick = t; return; }
    const luecke = t - (this.P.tick ?? t); this.P.tick = t; if (luecke > 4000) { this.schieben(luecke); this.geaendert(); return; } // Gerät hat geschlafen
    if (S.phase === 'bonus' && !S.bonus.zeig && S.bonus.bis) { const zu = [0, 1].every(i => S.bonus.hat[i] || (S.bonus.bis[i] && t > S.bonus.bis[i])); if (zu) { this.bonusAuswerten(); return this.geaendert(); } }
    const kulanz = ['frage', 'klau'].includes(S.phase) || (S.phase === 'bonus' && !S.bonus.zeig) ? 900 : 0; // Antwort könnte noch unterwegs sein
    if (t >= S.ende + kulanz) { this.ablauf(); this.geaendert(); }
  }
  ablauf() { // eine Phase ist zu Ende
    const S = this.S;
    switch (S.phase) {
      case 'intro': return this.naechsterZug();
      case 'wahl': return this.nimm(S.doppelt ? 1 : 3);
      case 'frage': S.q.sel = null; S.q.tipp = -1; return this.auswerten();
      case 'spannung': return this.auswerten();
      case 'klau': S.q.sel = null; S.q.klau = -1; return this.auswerten();
      case 'aufloesung': return this.nachAufloesung();
      case 'richtung': return this.richtung(false);
      case 'zug': return this.nachZug();
      case 'gipfelwahl': return this.gipfelfrage(this.wahlAus(KAT_FOLGE));
      case 'bonusintro': return this.spielWahl();
      case 'spielwahl': { const frei = S.brett.map((x, i) => x ? -1 : i).filter(i => i >= 0); return this.feldNehmen(this.wahlAus(frei)); }
      case 'bonus': return S.bonus.zeig ? (S.bonus.runde < S.bonus.runden ? this.spielWahl() : this.bonusFertig()) : this.bonusAuswerten();
      case 'bonusende': return this.bonusZug();
    }
  }

  // ---------- Auswertung einer Frage ----------
  auswerten() {
    const S = this.S, q = S.q, a = S.sp[S.dran], b = S.sp[1 - S.dran], n = q.stufe;
    if (q.klau === null) {
      if (q.tipp === 0) { // Antwort 0 ist immer die richtige, gemischt wird nur die Anzeige
        q.ok = 'a'; a.serie++; a.st.ok++; a.st.best = Math.max(a.st.best, n); if (!q.gipfel) this.stein(S.dran, q.kat); a.st.kat[q.kat] = (a.st.kat[q.kat] || 0) + 1; this.sag(n === 10 ? 'richtig10' : 'richtig');
        if (!q.gipfel && a.serie % 3 === 0) q.serie = true;
        return this.setz('aufloesung', 13 * Math.max(1, this.T));
      }
      a.serie = 0; a.st.nein++;
      if (q.gipfel) { q.ok = '-'; this.sag('gipfelfalsch'); return this.setz('aufloesung', 13 * Math.max(1, this.T)); }
      if (q.fifty) { // nach 50:50 wäre die Antwort schon klar, darum gibt es zum Klauen eine neue Frage
        const zeit = q.tipp < 0; this.stelle(this.ersatz(q), n, { doppelt: q.doppelt, tipp: -2, neueFrage: true }); this.sag(zeit ? 'zeit' : 'falsch'); return this.setz('klau', 19 * this.T);
      }
      if (q.tipp > 0 && !q.weg.includes(q.tipp)) q.weg.push(q.tipp); q.sel = null; this.sag(q.tipp < 0 ? 'zeit' : 'falsch'); return this.setz('klau', 16.5 * this.T);
    }
    if (q.klau === 0) { q.ok = 'b'; b.st.klau++; this.stein(1 - S.dran, q.kat); this.sag('klauOk'); } else { q.ok = '-'; this.sag(q.klau > 0 ? 'klauFehler' : 'klauNix'); }
    this.setz('aufloesung', 13 * Math.max(1, this.T));
  }
  stein(i, k) { // neues Tortenstück. Erst die volle Torte bringt Stufen und ein Extra
    const S = this.S, s = S.sp[i]; if (s.steine.includes(k)) return; s.steine.push(k); const voll = s.steine.length === 6; let ding = null;
    if (voll) { ding = this.wahlAus(DINGE); if (ding === 'schild') s.schild++; else if (ding === 'fifty') s.joker.fifty++; else s.dinge.push(ding); }
    S.q.neu = { p: i, kat: k, ding, voll, n: s.steine.length };
  }
  dingNehmen(i, d) {
    const S = this.S, s = S.sp[i], g = S.sp[1 - i], k = s.dinge.indexOf(d); if (k < 0) return;
    if (d === 'turbo') { if (S.turbo) return; S.turbo = true; } else { if (g.fluch) return; g.fluch = d; }
    s.dinge.splice(k, 1); this.geaendert();
  }
  static klauWert(n) { return { 1: 1, 3: 2, 5: 3, 10: 5 }[n]; }
  nachAufloesung() {
    const S = this.S, q = S.q, d = S.dran, a = S.sp[d];
    if (q.gipfel) { if (q.ok === 'a') return this.gewonnen(d); return this.ziehen([{ p: d, nach: S.n - 5, grund: 'gipfel' }]); }
    if (q.ok === 'a') { if (a.pos >= S.zone && a.zurueck > 0 && S.sp[1 - d].pos > 0) { this.sag('richtung'); return this.setz('richtung', 20 * this.T); } return this.richtung(false); }
    const z = [], voll = q.neu && q.neu.voll ? q.neu.p : -1;
    if (q.doppelt) z.push({ p: d, nach: a.pos - q.stufe, grund: 'doppelt' });
    if (q.ok === 'b') z.push({ p: 1 - d, nach: S.sp[1 - d].pos + Motor.klauWert(q.stufe), grund: 'klau' });
    if (q.klau > 0) z.push({ p: 1 - d, nach: S.sp[1 - d].pos - Motor.klauWert(q.stufe), grund: 'klaufehler' }); // wer beim Klauen danebenliegt, verliert die Stufen
    if (voll >= 0) z.push({ p: voll, plus: 5, grund: 'torte' });
    this.ziehen(z);
  }
  richtung(zurueck) {
    const S = this.S, q = S.q, d = S.dran, w = Motor.wert(q), z = [];
    if (zurueck) { S.sp[d].zurueck--; z.push({ p: 1 - d, nach: S.sp[1 - d].pos - w, grund: 'zurueck' }); if (q.serie) z.push({ p: d, nach: S.sp[d].pos + 2, grund: 'serie' }); }
    else z.push({ p: d, nach: S.sp[d].pos + w + (q.serie ? 2 : 0), grund: q.serie ? 'serie' : 'weiter' });
    if (q.neu && q.neu.voll) z.push({ p: q.neu.p, plus: 5, grund: 'torte' });
    this.ziehen(z);
  }
  ziehen(z, ohneFangen) {
    const S = this.S; S.zuege = [];
    const mach = (p, nach, grund) => { if (['zurueck', 'erwischt'].includes(grund) && S.sp[p].schild > 0) { S.sp[p].schild--; S.zuege.push({ p, von: S.sp[p].pos, nach: S.sp[p].pos, grund: 'schild' }); return; } const von = S.sp[p].pos; nach = Math.max(0, Math.min(S.n, nach)); S.sp[p].pos = nach; if (von !== nach) S.zuege.push({ p, von, nach, grund }); };
    z.forEach(x => mach(x.p, x.plus ? S.sp[x.p].pos + x.plus : x.nach, x.grund)); S.spruch = z.some(x => x.grund === 'torte') ? SPRUCH.torte[0] : S.zuege.some(x => x.grund === 'schild') ? SPRUCH.schild[0] : z.some(x => x.grund === 'serie') ? SPRUCH.serie[0] : '';
    if (!ohneFangen) { const l = S.zuege[S.zuege.length - 1]; if (l && l.nach > l.von && l.nach < S.n && S.sp[1 - l.p].pos === l.nach) { mach(1 - l.p, l.nach - 3, 'erwischt'); S.spruch = S.zuege[S.zuege.length - 1].grund === 'schild' ? SPRUCH.schild[0] : SPRUCH.erwischt[0]; } }
    this.setz('zug', S.zuege.length ? .5 + S.zuege.reduce((s, x) => s + Motor.zugZeit(x), 0) : .3);
  }
  static sechser(s) { return (ZEHNER_MAX - s.zehner) % 2 === 1; } // jede zweite 10er-Frage hat sechs Antworten und zählt 12
  static wert(q) { return q.stufe * (q.doppelt ? 2 : 1) + (q.turbo ? 3 : 0) + (q.sechs ? 2 : 0); }
  static zugZeit(x) { return Math.min(4, .34 * Math.abs(x.nach - x.von)) + .8; }
  nachZug() {
    const S = this.S, oben = S.sp.findIndex(s => s.pos >= S.n);
    if (oben >= 0) { S.dran = oben; S.waehler = KAT_FOLGE.every(k => S.sp[oben].steine.includes(k)) ? oben : 1 - oben; this.sag('gipfelwahl'); return this.setz('gipfelwahl', 20 * this.T); }
    const st = S.stock.findIndex(x => !x.weg && Math.max(S.sp[0].pos, S.sp[1].pos) >= x.p);
    if (st >= 0 && !(S.bonus && S.bonus.fertig)) { S.stock[st].weg = true; return this.bonusStart(st); }
    this.naechsterZug();
  }
  gipfelfrage(kat) { this.stelle(this.sucheFrage(kat, 5, [], GIPFEL_TOPF), 5, { gipfel: true, fluch: null }); this.sag('gipfelfrage'); }
  gewonnen(i) { const S = this.S; S.sieger = i; S.siege[i]++; S.bis = this.jetzt(); this.sag('ende', i); this.setz('ende', 0); }

  // ---------- Bonusrunden ----------
  bonusStart(stock) { // drei Minispiele von der Spieltafel, der Gewinner wählt immer das nächste
    const S = this.S, hinten = S.sp[0].pos === S.sp[1].pos ? 1 - S.dran : S.sp[0].pos < S.sp[1].pos ? 0 : 1;
    S.q = null; S.bonus = { typ: null, stock: stock + 1, runde: 0, runden: 3, punkte: [0, 0], hat: [false, false], waehler: this.P.duellSieger ?? hinten, letzter: null };
    this.sag('bonus', S.bonus.waehler); this.setz('bonusintro', 9);
  }
  spielWahl() { const S = this.S, b = S.bonus; b.zeig = null; b.runde++; b.typ = null; b.aufgabe = null; this.sag('tafel', b.waehler); this.setz('spielwahl', 16 * this.T); }
  feldNehmen(f) { const S = this.S; S.brett[f] = 1; S.bonus.typ = TAFEL[f][0]; S.bonus.art = TAFEL[f][1]; S.bonus.feld = f; this.bonusRunde(); }
  frisch(liste, key) { // eine Aufgabe, die am längsten nicht dran war
    const alt = this.P.benutzt, neu = liste.filter(i => !alt.includes(key + i)), l = neu.length ? neu : liste.slice().sort((a, b) => alt.indexOf(key + a) - alt.indexOf(key + b)).slice(0, 4), i = this.wahlAus(l); this.merken(key + i); return i;
  }
  bonusRunde() {
    const S = this.S, b = S.bonus, alle = l => [...l.keys()]; b.zeig = null; b.hat = [false, false]; b.bis = null; b.stand = null; this.P.abgabe = [null, null]; let z;
    if (b.typ === 'schaetzen') { b.aufgabe = { i: this.frisch(alle(SCHAETZEN).filter(i => SCHAETZ_ART(SCHAETZEN[i]) === b.art), 's') }; z = 32; }
    if (b.typ === 'karte') { b.aufgabe = { i: this.frisch(alle(ORTE).filter(i => ORTE[i][1] === b.art), 'o') }; z = 25; }
    if (b.typ === 'reihe') { let m; do m = mischen([0, 1, 2, 3, 4], this.zufall); while (m.every((x, j) => x === j)); b.aufgabe = { i: this.frisch(alle(REIHEN), 'r'), mix: m }; z = 45; }
    if (b.typ === 'finde') { b.aufgabe = { i: this.frisch(alle(FINDE), 'd'), mix: mischen([0, 1, 2, 3, 4, 5, 6, 7, 8], this.zufall) }; z = 30; }
    if (b.typ === 'blitz') { const l = []; for (let j = 0; j < 8; j++) l.push(this.frisch(alle(BLITZ).filter(i => !l.includes(i)), 'w')); b.aufgabe = { l }; this.P.abgabe = [{}, {}]; z = 40; }
    if (b.typ === 'bild') {
      const kaputt = new Set(this.P.kaputt), alt = new Set(this.P.benutzt), da = new Set(this.P.spiel); let l = Object.keys(KATALOG).filter(id => KATALOG[id].art === b.art && KATALOG[id].stufe <= 5 && !kaputt.has(id) && !da.has(id));
      if (!l.length) l = Object.keys(KATALOG).filter(id => KATALOG[id].art === 'umriss' && KATALOG[id].stufe <= 5); const neu = l.filter(id => !alt.has(id)); if (neu.length > 3) l = neu; const id = this.wahlAus(l); this.P.spiel.push(id); this.merken(id);
      b.aufgabe = { id, mix: mischen([0, 1, 2, 3], this.zufall) }; z = 24;
    }
    S.spruch = ''; this.setz('bonus', b.typ === 'bild' ? z : z * this.T);
  }
  bonusEingabe(i, m) {
    const S = this.S, b = S.bonus; if (b.zeig || m.t !== 'bonus' || m.runde !== b.runde || b.hat[i]) return; const A = this.P.abgabe, t = Math.max(0, +m.ms || 0);
    if (b.typ === 'blitz') { const k = +m.i; if (!(k >= 0 && k < 8) || A[i][k] !== undefined) return; A[i][k] = m.a ? 1 : 0; const n = Object.keys(A[i]).length; b.stand = b.stand || [0, 0]; b.stand[i] = n; if (n === 8) b.hat[i] = true; }
    else if (b.typ === 'schaetzen') { const w = +m.w; if (!isFinite(w)) return; A[i] = { w, t }; b.hat[i] = true; }
    else if (b.typ === 'karte') { if (!isFinite(m.lat) || !isFinite(m.lon)) return; A[i] = { p: [+m.lat, +m.lon], t }; b.hat[i] = true; }
    else if (b.typ === 'reihe') { if (!Array.isArray(m.l) || m.l.slice().sort().join() !== '0,1,2,3,4') return; A[i] = { l: m.l, t }; b.hat[i] = true; }
    else if (b.typ === 'finde') { if (!Array.isArray(m.l) || m.l.some(x => !(x >= 0 && x < 9))) return; A[i] = { l: [...new Set(m.l)], t }; b.hat[i] = true; }
    else if (b.typ === 'bild') { A[i] = { a: +m.a, t }; b.hat[i] = true; if (A[i].a === 0 && !b.hat[1 - i]) { b.bis = [null, null]; b.bis[1 - i] = this.jetzt() + 1500; } }
    if (b.hat[0] && b.hat[1]) this.bonusAuswerten(); this.geaendert();
  }
  bonusAuswerten() {
    const S = this.S, b = S.bonus, A = this.P.abgabe, e = [null, null]; let g = [0, 0], z = 8;
    if (b.typ === 'schaetzen') { const r = SCHAETZEN[b.aufgabe.i][1]; A.forEach((x, i) => { if (x) e[i] = { w: x.w, d: Math.abs(x.w - r) }; }); g = this.naeher(e); }
    if (b.typ === 'karte') { const o = ORTE[b.aufgabe.i]; A.forEach((x, i) => { if (x) e[i] = { p: x.p, d: Math.round(abstandKm(x.p, [o[2], o[3]])) }; }); g = this.naeher(e); }
    if (b.typ === 'reihe') { A.forEach((x, i) => { if (x) e[i] = { l: x.l, ok: x.l.filter((v, j) => v === j).length, t: x.t }; }); const w = i => e[i] ? e[i].ok * 1e7 - Math.min(e[i].t, 1e6) : -1; if (w(0) !== w(1)) g[w(0) > w(1) ? 0 : 1] = 1; z = 11; }
    if (b.typ === 'blitz') { A.forEach((x, i) => { e[i] = { l: x, ok: b.aufgabe.l.filter((w, j) => x[j] === BLITZ[w][1]).length }; }); if (e[0].ok !== e[1].ok) g[e[0].ok > e[1].ok ? 0 : 1] = 1; z = 13; }
    if (b.typ === 'finde') { const r = FINDE[b.aufgabe.i][1].length; A.forEach((x, i) => { if (x) e[i] = { l: x.l, ok: x.l.filter(v => v < r).length - x.l.filter(v => v >= r).length, t: x.t }; }); const w = i => e[i] ? e[i].ok * 1e7 - Math.min(e[i].t, 1e6) : -1e12; if (w(0) !== w(1)) g[w(0) > w(1) ? 0 : 1] = 1; z = 11; }
    if (b.typ === 'bild') { A.forEach((x, i) => { if (x) e[i] = { a: x.a, t: x.t }; }); const w = i => e[i] && e[i].a === 0 ? e[i].t : 1e12; if (w(0) !== w(1)) g[w(0) < w(1) ? 0 : 1] = 1; z = 7; }
    b.punkte = b.punkte.map((p, i) => p + g[i]); b.zeig = { e, g }; b.bis = null; if (g[0] !== g[1]) b.waehler = g[0] > g[1] ? 0 : 1; this.P.duellSieger = b.waehler; /* Gewinner sucht das nächste Spiel aus */ this.setz('bonus', z * Math.max(1, this.T));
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
