/* Stiegenjagd – Spielleitung. Läuft nur beim Host.
   Der ganze Spielstand steckt in this.S, der wird nach jeder Änderung an alle Geräte geschickt (2 bis 4 Spieler).
   Alles, was die Gegner nicht wissen soll, liegt in this.P. */
const GIPFEL_TOPF = [10, 20]; // die letzte Frage ist immer schwer
const TEMPO = { gemuetlich: 1.6, normal: 1, schnell: .7 };
// Stufen pro Stock. Eine normale Frage zählt im 1. Stock 1 Stufe, im 2. Stock 2, ... im 5. Stock 5
// Der letzte Stock ist in jeder Länge das Dopamin-Reich
const LAENGEN = { kurz: [4, 5, 14, 5, 5], tv: [7, 9, 22, 10, 10, 9], normal: [9, 12, 31, 14, 14, 14, 11] };
const LAENGEN3 = { kurz: [3, 3, 9, 4, 4], tv: [5, 6, 14, 7, 7, 6], normal: [6, 8, 20, 10, 9, 9, 8] }; // zu dritt kürzer, weil jeder seltener dran ist
const LAENGEN4 = { kurz: [3, 3, 7, 3, 4], tv: [4, 5, 11, 5, 5, 5], normal: [4, 6, 16, 8, 7, 7, 6] };
const LAENGEN5 = { kurz: [2, 3, 6, 3, 3], tv: [3, 4, 7, 4, 4, 3], normal: [3, 5, 11, 5, 5, 5, 4] };
const MAX_SPIELER = 5;
const HTL_WELT = 2; // im 3. Stock wählt man HTL-Fächer statt der normalen Themen, wenn HTL in der Lobby eingeschaltet ist
// Jede Welt hat ihre eigene Art, wie man zu einer Frage kommt. Die letzte Welt ist immer 'alle'
const MODI = ['thema', 'menge', 'antwort', 'gegner', 'anfang', 'countdown'];
const COUNTDOWN = { von: 8, bis: 3 }; // so viele Stufen zählt eine Frage im Weltall am Anfang und am Ende
const TECHNIK = ['Wie lautet das ohmsche Gesetz?', 'Welche Programmiersprache entstand 1995 in nur etwa zehn Tagen?', 'Wer entwickelte 2005 das Programm Git?', 'Wer entwickelte die Programmiersprache C?', 'Wie heißt das Gesetz, nach dem sich die Zahl der Transistoren etwa alle zwei Jahre verdoppelt?', 'Aus wie vielen Bit besteht ein Byte?']; // kommt ohne HTL nicht
const STOCK_TOPF = [[1, 1, 3], [3], [3, 5, 5], [3, 5], [5, 10], [5, 10, 10, 20], [5, 10, 10, 20]]; // Fragen werden nach oben hin schwerer
const STOCK_ZEIT = [24, 27, 30, 32, 35, 38, 38];
const WELTEN = ['Keller', 'Neon-Disco', 'HTL-Höllenlabor', 'Dschungel', 'Eispalast', 'Weltall', 'Dopamin-Reich'];
const HINDERNISSE = ['nebel', 'kopf', 'dreh', 'tipp', 'dunkel']; // machen die Frage schwieriger, bringen aber 2 Stufen extra
const SPEZIAL = ['aufzug', 'rutsche', 'geschenk', 'wackel'];
const SERIE_MAX = 3;
const SCHAETZ_ART = f => f[2] === 'Jahr' ? 'jahr' : 'bunt';
const BONUS_NAME = { schaetzen: 'Schätzduell', karte: 'Karten-Duell', blitz: 'Blitzrunde', bild: 'Bild-Puzzle', reihe: 'Reihenfolge', finde: 'Finde alle', schnapp: 'Schnapp-Duell', buzzer: 'Buzzer-Duell', ko: 'K.-o.-Runde', kette: 'Heiße Kette', greif: 'Greif zu!', ...Object.fromEntries(Object.entries(SPIELE).map(([k, x]) => [k, x.name])) };
const RUNDEN = { buzzer: 4, ko: 9, ...Object.fromEntries(Object.entries(SPIELE).map(([k, x]) => [k, x.runden])) };
const BLITZ_ZEIT = 6000; // wer schneller richtig antwortet, bekommt 1 Stufe extra
const AUTOMAT = ['🍒', '⭐', '💎', '7️⃣', '😈']; // Glücksautomat nach jedem gewonnenen Spiel
const MINIS = ['schaetzen', 'blitz', 'kette', 'reihe', 'bild', 'finde', 'emoji', 'bombe', 'ko', 'buzzer', 'greif', 'wette', 'sprint', 'knapp', 'luege', 'werbin', 'paare', 'tippen'];
const DUELLE = ['schnapp', 'ko', 'buzzer', 'greif', 'bombe', 'wette', 'sprint', 'werbin'], HTL_SPIELE = ['buzzer', 'greif', 'ko', 'kette', 'bombe', 'emoji', 'wette', 'sprint', 'werbin', 'paare'];
const STRAFEN = ['minus2', 'minus4', 'minus6', 'rad', 'druck', 'gegner']; // Strafrad nach einer falschen Übernahme
const ZEHNER_MAX = 3; // so oft darf jeder pro Partie die 10 nehmen
const DINGE = ['turbo', 'chance', 'nebel', 'druck', 'fifty']; // Extras für ein volles Rad
const RISIKO_ZEIT = { 1: 25, 3: 30, 5: 35, 10: 45 };

const SPRUCH = {
  intro: ['Willkommen in der Stiegenjagd! Ich bin Poldi, und heute wird’s bunt. {a} fängt an!', 'Licht an, Musik an! Eine Treppe, viele Welten, ein Sieger. {a} beginnt!'],
  thema: ['{a}, such dir ein Thema aus!', 'Drei Themen, {a}. Welches kannst du?', '{a} ist dran!', 'Weiter geht’s, {a}!', 'Auf geht’s, {a}!'],
  risiko: ['Neue Welt, neues Risiko! {a}, wie viele Stufen traust du dir zu?', '{a} darf ins Risiko. 1, 3, 5 oder 10?'],
  richtig: ['Richtig!', 'Stimmt genau!', 'Bravo!', 'So geht das!', 'Volltreffer!'],
  serie: ['{a} ist nicht zu stoppen!', '{a} brennt!', 'Eine Serie für {a}!'],
  richtig10: ['Eine 10er-Frage geknackt! Wahnsinn!'],
  falsch: ['Leider nein. {b}, übernimmst du?', 'Daneben! {b}, weißt du’s?', 'Falsch! {b} darf übernehmen!'],
  zeit: ['Zeit ist um! {b}, jetzt du.'],
  falsch3: ['Leider nein! Wer will übernehmen?', 'Daneben! Wer mag?', 'Falsch! Wer traut sich drüber?'],
  rechnen: ['Mehrere wollen? Dann entscheidet Kopfrechnen!', 'Zu viele Hände oben! Wer rechnet am schnellsten?'],
  darf: ['{a} bekommt die Frage!', '{a} darf übernehmen!'],
  chance: ['Halt! {a} hat eine Zweite Chance!', 'Glück gehabt, {a}! Noch ein Versuch.'],
  los: ['Keiner hat’s! Das Los sagt: {a}!'],
  zeit3: ['Zeit ist um! Wer übernimmt?'],
  richtung3: ['{a}, selber rauf oder jemanden hinunterschicken?'],
  mini3: ['Überraschung! Ein Minispiel für alle.', 'Achtung, Minispiel! Alle spielen mit.'],
  bonusGleich3: ['Gleichstand! Wer vorne liegt, steigt ein Stück.'],
  klauOk: ['Übernommen! {b} sagt danke.', '{b} schnappt sich die Stufen!'],
  klauFehler: ['Das gibt Strafe, {b}! Dreh das Strafrad.', 'Zu gierig, {b}! Ab zum Strafrad.'],
  klauNix: ['Kein Risiko, keine Stufen.', 'Dann eben nicht. Weiter!'],
  richtung: ['{a}, selber rauf oder {b} hinunterschicken?'],
  gipfelwahl: ['{a} steht vor der goldenen Tür! Eine Frage noch.'],
  gipfelfrage: ['Jetzt gilt’s, {a}!'], gipfelfalsch: ['Knapp daneben! Fünf Stufen zurück, {a}.'],
  ende: ['{a} gewinnt die Stiegenjagd!'],
  duell: ['Schnapp-Duell! Sechs Karten, jeder nimmt eine. Wer schneller ist, bekommt die beste.'],
  menge: ['{a}, viel oder wenig? Das Thema bleibt geheim!', 'Viel riskieren oder auf Nummer sicher, {a}?'],
  antwort: ['{a}, wie viele Antworten willst du sehen?', 'Mehr Antworten, mehr Stufen. Was traust du dir zu, {a}?'],
  gegner: ['{b} sucht das Thema für {a} aus. Oje!', '{a}, dein Schicksal liegt bei {b}!'],
  anfang: ['{a}, du siehst nur den Anfang. Welche Frage nimmst du?', 'Drei Fragen im Eis, {a}. Welche tauen wir auf?'],
  countdown: ['{a}, such dir ein Thema aus. Dann fallen die Stufen, also schnell!', 'Der Countdown läuft gleich, {a}!'],
  alle: ['Hier darfst du alles nehmen, {a}!', 'Fast ganz oben, {a}! Such dir dein bestes Thema.'],
  htl: ['{a}, welches Fach liegt dir?', 'Wir sind an der HTL, {a}. Such dir ein Fach aus!', '{a}, zeig, was du in der Schule gelernt hast!'],
  duellwahl: ['{a}, such das Thema aus!', '{a} hat gewonnen und wählt das nächste Thema.'],
  mini: ['Überraschung! Ein Minispiel für beide.', 'Achtung, Minispiel! Beide spielen mit.'],
  bonusSieg: ['{a} holt sich die Stufen!'], bonusGleich: ['Gleichstand! Beide steigen ein Stück.']
};

class Motor {
  constructor(o = {}) { this.zufall = o.zufall || Math.random; this.jetzt = o.jetzt || (() => Date.now()); this.melden = o.melden || (() => { }); this.S = null; this.P = { benutzt: [], kaputt: [], spiel: [] }; }
  neu(code, host) {
    this.S = { v: 13, epoche: Math.floor(this.jetzt()), rev: 0, code, phase: 'lobby', ende: 0, dauer: 0, pause: null, opt: { laenge: 'normal', tempo: 'normal', htl: true }, sp: [this.spieler(host)], dran: 0, zugNr: 0, spruch: '' };
    this.geaendert();
  }
  spieler(s) { return { level: s.level || 1, id: s.id, name: String(s.name || 'Gast').slice(0, 14), da: true, bereit: false, pos: 0, steine: [], joker: { fifty: 1, doppelt: 1 }, zurueck: 3, zehner: ZEHNER_MAX, serie: 0, rad: 0, welt: 0, risiko: false, geoprofi: !!s.geoprofi, figur: s.figur ?? null, siege: s.siege || 0, raus: false, dinge: [], gestossen: null, radDoppel: false, chance: 0, fluch: null, st: { ok: 0, nein: 0, klau: 0, bonus: 0, best: 0, kat: {} } }; }
  geaendert() { const S = this.S; if (S.wunsch && (S.phase === 'ende' || S.phase === 'lobby')) S.wunsch = false; if (S.wunsch && !S.pause && this.pausePasst()) { S.wunsch = false; S.pause = { wer: 0, hand: true, seit: this.jetzt() }; } this.S.rev++; this.melden(this.S); }
  // ---------- Wer spielt mit ----------
  get aktiv() { return this.S.sp.map((_, i) => i).filter(i => !this.S.sp[i].raus); }
  andere(i) { return this.aktiv.filter(x => x !== i); }
  nach(i) { const n = this.S.sp.length; for (let k = 1; k <= n; k++) if (!this.S.sp[(i + k) % n].raus) return (i + k) % n; return i; }
  jeder(v) { return this.S.sp.map(() => typeof v === 'function' ? v() : v); }
  fuehrt(l) { return l.slice().sort((a, b) => this.S.sp[b].pos - this.S.sp[a].pos)[0]; }
  alle(l) { return this.aktiv.every(i => l[i]); }
  sag(k, extra, b) {
    const S = this.S, a = extra ?? S.dran, geg = b ?? this.andere(a)[0] ?? a; if (this.aktiv.length > 2 && SPRUCH[k + '3']) k += '3'; const l = SPRUCH[k]; let t = Array.isArray(l) ? l[Math.floor(this.zufall() * l.length)] : l;
    if (Array.isArray(l) && l.length > 1 && t === this.P['spr' + k]) t = l[(l.indexOf(t) + 1) % l.length];
    this.P['spr' + k] = t; S.spruch = t.replaceAll('{a}', S.sp[a].name).replaceAll('{b}', S.sp[geg].name);
  }
  setz(phase, sek) { const S = this.S; S.phase = phase; S.dauer = sek * 1000; S.start = this.jetzt(); S.ende = sek ? S.start + S.dauer : 0; S.weiter = S.sp.map(s => !!s.raus); }
  get T() { return TEMPO[this.S.opt.tempo] || 1; }
  get L() { return Motor.laenge(this.S.sp.length, this.S.opt); }
  static laenge(n, opt) { // ohne HTL ist der 3. Stock nur halb so lang, die Stufen verteilen sich auf die anderen Welten
    const t = [LAENGEN, LAENGEN3, LAENGEN4, LAENGEN5][Math.max(0, n - 2)], l = (t[opt.laenge] || t.normal).slice(); if (opt.htl) return l;
    const neu = Math.round(l[HTL_WELT] * .5), o = l.map((_, i) => i).filter(i => i !== HTL_WELT).reverse(); let rest = l[HTL_WELT] - neu; l[HTL_WELT] = neu; for (let k = 0; rest > 0; k++, rest--) l[o[k % o.length]]++; return l;
  }
  istHtl(w) { return !!this.S.opt.htl && w === HTL_WELT; }
  modus(w) { return this.istHtl(w) ? 'fach' : w === this.S.tore.length ? 'alle' : MODI[w]; }
  wahlAus(a) { return a[Math.floor(this.zufall() * a.length)]; }

  // ---------- Lobby ----------
  beitreten(s) { // gibt 'ok', 'voll' oder 'laeuft' zurück
    const S = this.S, name = String(s.name || 'Gast').trim().slice(0, 14) || 'Gast'; let i = S.sp.findIndex((x, k) => k && x.id === s.id);
    if (i < 0 && S.phase === 'lobby') { i = S.sp.length < MAX_SPIELER ? S.sp.length : S.sp.findIndex((x, k) => k && !x.da); if (i < 0) return 'voll'; const n = S.sp.some((x, k) => k !== i && x.name === name) ? (name.slice(0, 12) + ' ' + (i + 1)) : name; S.sp[i] = this.spieler({ ...s, name: n }); }
    else if (i < 0) { // im laufenden Spiel nur auf einen leeren Platz, zum Beispiel mit einem anderen Handy
      const leer = S.sp.map((x, k) => k).filter(k => k && !S.sp[k].da); i = leer.find(k => S.sp[k].name.toLowerCase() === name.toLowerCase()) ?? (S.sp.length === 2 ? leer[0] : undefined); if (i === undefined) return S.sp.length < MAX_SPIELER || leer.length ? 'laeuft' : 'voll'; S.sp[i].id = s.id;
    }
    S.sp[i].da = true; S.sp[i].raus = false; (s.benutzt || []).forEach(id => this.merken(id)); this.pauseWeg(); this.geaendert(); return 'ok';
  }
  weg(i) { const S = this.S; if (!S.sp[i] || !S.sp[i].da) return; S.sp[i].da = false; if (S.phase === 'lobby') { S.sp[i].bereit = false; } else if (S.phase !== 'ende' && !S.sp[i].raus) { if (!S.pause) S.pause = { wer: i, seit: this.jetzt() }; else if (S.pause.hand && S.sp[S.pause.wer].da) S.pause.wer = i; } this.geaendert(); }
  wiederDa(i) { const S = this.S; if (!S.sp[i] || S.sp[i].da) return; S.sp[i].da = true; S.sp[i].raus = false; this.pauseWeg(); this.geaendert(); }
  pauseWeg() { const S = this.S; if (!S.pause) return; const fehlt = this.aktiv.find(i => !S.sp[i].da); if (fehlt !== undefined) { S.pause.wer = fehlt; return; } if (S.pause.hand) { S.pause.wer = 0; return; } this.schieben(this.jetzt() - S.pause.seit); S.pause = null; }
  // Pause vom Host. Mitten in einer Minispiel-Runde laufen Uhren auf den Handys, dann kommt sie gleich danach
  pausePasst() { const S = this.S; return !['lobby', 'ende', 'spannung', 'zug'].includes(S.phase) && !(S.phase === 'bonus' && !S.bonus.zeig); }
  handPause(an) {
    const S = this.S; if (!an) { S.wunsch = false; if (S.pause) { S.pause.hand = false; this.pauseWeg(); } return; } if (S.phase === 'lobby' || S.phase === 'ende') return;
    if (S.pause) S.pause.hand = true; else if (this.pausePasst()) S.pause = { wer: 0, hand: true, seit: this.jetzt() }; else S.wunsch = true;
  }
  ohne(i) { // ab drei Spielern: ohne den fehlenden Spieler weitermachen. Kommt er zurück, spielt er wieder mit
    const S = this.S; if (!S.pause || this.aktiv.length < 3 || !S.sp[i] || S.sp[i].da || S.sp[i].raus) return; S.sp[i].raus = true; this.pauseWeg(); if (S.pause) S.pause.seit = this.jetzt(); if (S.phase === 'ende' || S.phase === 'lobby') return; S.bonus = null; S.q = null; S.wahl = null; this.nachZug();
  }
  schieben(d) { const S = this.S; if (S.ende) { S.ende += d; S.start += d; } if (S.bonus && S.bonus.bis) S.bonus.bis = S.bonus.bis.map(x => x ? x + d : x); }
  merken(id) { const b = this.P.benutzt, i = b.indexOf(id); if (i >= 0) b.splice(i, 1); b.push(id); }

  // ---------- Spielstart ----------
  start() {
    const S = this.S; if (S.sp.filter(s => s.da).length < 2) return;
    S.sp = S.sp.filter(s => s.da).map(s => this.spieler(s)); // wer nicht da ist, spielt nicht mit
    const L = this.L; S.n = L.reduce((a, b) => a + b, 0); S.tore = []; L.slice(0, -1).reduce((a, b) => { S.tore.push(a + b); return a + b; }, 0);
    S.stock = S.tore.map(p => ({ p, weg: false })); S.event = S.tore.flatMap((p, i) => (this.istHtl(i + 1) ? (L[i + 1] > 14 ? [.2, .4, .6, .8] : [1 / 3, 2 / 3]) : L[i + 1] >= [15, 10, 8, 7][S.sp.length - 2] ? [1 / 3, 2 / 3] : [1 / 2]).map(q => ({ p: p + Math.ceil(L[i + 1] * q), weg: false }))); /* das HTL-Labor ist der längste Stock und hat die meisten Spiele */ S.zone = S.tore[1];
    // Spezialstufen zufällig verteilen, nie direkt vor oder auf einem Tor
    S.spezial = {}; const frei = mischen([...Array(S.n - 4).keys()].map(i => i + 3).filter(p => !S.tore.includes(p)), this.zufall), anzahl = Math.round(S.n * .24); let k = 0;
    for (const p of frei) { if (k >= anzahl) break; if (S.spezial[p - 1] || S.spezial[p + 1]) continue; const art = k % 9 === 7 ? 'automat' : SPEZIAL[k % 4]; /* das Automaten-Feld ist selten */ if (art === 'rutsche' && p < 5) continue; S.spezial[p] = art; k++; }
    S.dran = this.P.letzterStart === undefined ? Math.floor(this.zufall() * S.sp.length) : (this.P.letzterStart + 1) % S.sp.length; this.P.letzterStart = S.dran;
    S.zugNr = 0; S.q = null; S.wahl = null; S.zuege = null; S.bonus = null; S.sieger = null; S.von = this.jetzt();
    this.P.spiel = []; this.P.letzteArt = ''; this.P.zehnerThema = this.jeder(() => []); this.P.themen = this.jeder(() => []); this.P.genommen = this.jeder(() => []);
    this.sag('intro'); this.setz('intro', 14);
  }
  get geoprofi() { return this.aktiv.some(i => this.S.sp[i].geoprofi); }
  weltVon(pos) { return this.S.tore.filter(t => pos >= t).length; }
  topfFuer(i, kat, topf) { return kat === 'GEO' && this.S.sp[i].geoprofi ? [30] : topf; } // der GeoProfi bekommt eigene Fragen

  // ---------- Fragen auswählen ----------
  sucheFrage(kat, topf, auch = [], nurText) {
    const lager = l => l.flatMap(t => NACH_KAT[kat][t]).filter(id => !nurText || KATALOG[id].art === 'text'), vorrat = lager(topf).length ? lager(topf) : lager([5, 3, 10, 1]); /* Schulfächer haben zum Beispiel keine 10er */
    const kaputt = new Set(this.P.kaputt), spiel = new Set(this.P.spiel), ohne = new Set(this.S.opt.htl ? [] : TECHNIK), alle = vorrat.filter(id => !ohne.has(KATALOG[id].frage) && !kaputt.has(id) && !spiel.has(id) && !auch.includes(id));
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
    const S = this.S; if (S.zugNr || S.sp[S.dran].raus) S.dran = this.nach(S.dran); S.zugNr++; S.q = null; S.zuege = null; S.bonus = null; S.doppelt = false; S.turbo = false; S.geschenk = null;
    if (S.sp[S.dran].risiko === 'bald') { S.sp[S.dran].risiko = true; return this.themaPhase(); }
    if (S.sp[S.dran].risiko && !this.istHtl(this.weltVon(S.sp[S.dran].pos))) this.risikoPhase(); else this.themaPhase();
  }
  frei(i, l) { const g = this.P.genommen[i].slice(-2); return l.filter(k => !g.includes(k)); } // ein gewähltes Thema ist die nächsten zwei Züge nicht dabei
  themaPhase() { // normal: drei Themen zur Auswahl, der Stock bestimmt Wert und Schwierigkeit
    const S = this.S, i = S.dran, a = S.sp[i], w = this.weltVon(a.pos), alt = this.P.themen[i], rang = k => alt.lastIndexOf(k), schon = [], art = this.modus(w), htl = art === 'fach', wert = w + 1, topf0 = STOCK_TOPF[w];
    const ordne = l => mischen(l, this.zufall).sort((x, y) => rang(x) - rang(y)), fehlt = ordne(this.frei(i, KAT_FOLGE).filter(k => !a.steine.includes(k))), rest = ordne(this.frei(i, KAT_FOLGE).filter(k => a.steine.includes(k)));
    const drei = [...fehlt.slice(0, 2), ...rest.slice(0, 1), ...fehlt.slice(2), ...rest.slice(1)], hol = (kat, topf, text) => { const id = this.sucheFrage(kat, this.topfFuer(i, kat, topf), schon, text); schon.push(id); return id; };
    let felder, wer = null, chaos = w > 0 && this.zufall() < .3 ? this.wahlAus(HINDERNISSE) : null; const nimm = (l, n) => { const k = l.slice(0, n); k.forEach(x => alt.push(x)); return mischen(k, this.zufall); };
    if (art === 'menge') { const k = nimm(drei, 2); felder = [{ zahl: Math.max(1, w), topf: [1, 3] }, { zahl: w + 3, topf: [5] }].map((f, n) => ({ ...f, kat: k[n], id: hol(k[n], f.topf) })); }
    else if (art === 'antwort') { const kat = nimm(drei, 1)[0], id = hol(kat, topf0, true); felder = [2, 3, 4].map((anz, n) => ({ anz, zahl: [1, 3, 5][n], kat, id })); }
    else if (art === 'anfang') felder = nimm(drei, 3).map(kat => ({ kat, id: hol(kat, topf0, true) }));
    else if (art === 'alle') { const k = this.frei(i, KAT_FOLGE); felder = k.map(kat => ({ kat, id: hol(kat, topf0) })); }
    else felder = nimm(htl ? ordne(this.frei(i, HTL_FOLGE)) : drei, 3).map(kat => ({ kat, id: hol(kat, topf0) }));
    if (art === 'gegner') wer = this.wahlAus(this.andere(i)); if (art === 'countdown') chaos = null;
    S.wahl = { art, welt: w, wert, felder, wer, chaos }; this.sag(htl ? 'htl' : art, i, wer ?? undefined); this.setz('wahl', (art === 'alle' || art === 'anfang' ? 26 : 22) * this.T);
  }
  risikoPhase() { // beim Betreten einer neuen Welt: 1, 3, 5 oder 10
    const S = this.S, i = S.dran, a = S.sp[i], alt = this.P.zehnerThema[i], schon = []; a.risiko = false;
    const zehn = mischen(this.frei(i, KAT_FOLGE).filter(k => k !== 'GEO'), this.zufall).sort((x, y) => alt.lastIndexOf(x) - alt.lastIndexOf(y))[0]; alt.push(zehn); const andere = mischen(this.frei(i, KAT_FOLGE).filter(k => k !== zehn), this.zufall);
    const felder = PUNKTE.map((zahl, k) => { const kat = zahl === 10 ? zehn : andere[k], id = this.sucheFrage(kat, this.topfFuer(i, kat, TOPF[zahl]), schon); schon.push(id); return { zahl, kat, id }; });
    S.wahl = { art: 'zahl', welt: this.weltVon(a.pos), felder }; this.sag('risiko'); this.setz('wahl', 26 * this.T);
  }
  stelle(id, x) { // x: stufe, topf, zeit und alles, was an der Frage hängt
    const S = this.S, f = KATALOG[id], anz = (x.sechs || f.stufe === 30) && f.opt.length >= 6 ? 6 : 4; this.P.spiel.push(id); this.merken(id); this.P.letzteArt = f.art;
    S.q = { id, kat: f.kat, mix: x.anz ? mischen([0, ...mischen([1, 2, 3], this.zufall).slice(0, x.anz - 1)], this.zufall) : mischen([...Array(anz).keys()], this.zufall), weg: [], sel: null, tipp: null, klau: null, klauer: null, will: this.jeder(null), profi: f.stufe === 30, ...x }; S.wahl = null;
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
      if (m.t === 'level' && m.nr > 0 && m.nr < 100) { S.sp[i].level = Math.floor(m.nr); return this.geaendert(); }
      if (m.t === 'geoprofi' && S.sp[m.wer]) { S.sp[m.wer].geoprofi = !!m.an; return this.geaendert(); }
      if (m.t === 'opt' && i === 0) { if (LAENGEN[m.laenge]) S.opt.laenge = m.laenge; if (TEMPO[m.tempo]) S.opt.tempo = m.tempo; if (typeof m.htl === 'boolean') S.opt.htl = m.htl; S.sp.forEach(s => { s.bereit = false; }); return this.geaendert(); }
      if (m.t === 'start' && i === 0 && S.sp.length > 1 && S.sp.every((s, k) => !k || !s.da || s.bereit)) { this.start(); return this.geaendert(); }
      return;
    }
    if (m.t === 'ohne' && i === 0) { this.ohne(m.wer); return this.geaendert(); }
    if (m.t === 'pause' && i === 0) { this.handPause(!!m.an); return this.geaendert(); }
    if (S.pause || S.sp[i].raus) return;
    if (m.zug !== undefined && m.zug !== S.zugNr) return; // verspätete Nachricht aus altem Zug
    const dran = i === S.dran;
    switch (S.phase) {
      case 'intro': case 'aufloesung': case 'bonusende': case 'bonusintro':
        if (m.t === 'weiter' && m.phase === S.phase && !S.weiter[i]) { S.weiter[i] = true; if (this.alle(S.weiter)) this.ablauf(); this.geaendert(); } break;
      case 'wahl':
        if (m.t === 'feld' && i === (S.wahl.wer ?? S.dran) && S.wahl.felder[m.feld] && !(S.wahl.felder[m.feld].zahl === 10 && (S.doppelt || S.sp[i].zehner < 1))) { this.nimm(m.feld); return this.geaendert(); }
        if (!dran) break;
        if (m.t === 'doppelt' && S.sp[i].joker.doppelt && !S.sp[i].radDoppel) { S.doppelt = !S.doppelt; this.geaendert(); }
        if (m.t === 'ding') return this.dingNehmen(i, m.ding, m.wer); break;
      case 'frage':
        if (!dran) break;
        if (m.t === 'zeig' && this.offen(m.a)) { S.q.sel = m.a; this.geaendert(); }
        if (m.t === 'antwort' && this.offen(m.a)) { if (S.q.sink) { S.q.stufe = Motor.sinkWert(S, this.jetzt()); S.q.sink = false; S.q.gesunken = true; } S.q.schnell = !S.q.gesunken && !S.q.gipfel && !S.q.chance && this.jetzt() - S.start < BLITZ_ZEIT; S.q.sel = S.q.tipp = m.a; this.setz('spannung', 1.8); this.geaendert(); }
        if (m.t === 'fifty' && S.sp[i].joker.fifty && !S.q.weg.length && S.q.mix.length > 2) { S.sp[i].joker.fifty--; S.q.fifty = true; S.q.weg = mischen(S.q.mix.filter(x => x > 0), this.zufall).slice(0, S.q.mix.length - 2); if (S.q.weg.includes(S.q.sel)) S.q.sel = null; this.geaendert(); } break;
      case 'wollen': // ab drei Spielern: Wer mag die Frage übernehmen?
        if (dran || m.t !== 'will' || S.q.will[i] !== null) break;
        S.q.will[i] = !!m.an; if (this.andere(S.dran).every(k => S.q.will[k] !== null)) this.wollenFertig(); this.geaendert(); break;
      case 'rechnen': {
        const x = S.rechnung; if (m.t !== 'rechne' || !x.wer.includes(i) || x.fertig[i] !== null) break;
        x.fertig[i] = m.a === x.erg; this.P.rechnen[i] = Math.max(0, Math.min(+m.ms || 0, 60000)); if (x.fertig[i]) S.ende = Math.min(S.ende, this.jetzt() + 700); // kurz warten, falls ein anderer schneller war und seine Nachricht noch unterwegs ist
        if (x.wer.every(k => x.fertig[k] !== null)) this.rechnenFertig(); this.geaendert(); break;
      }
      case 'klau':
        if (dran || (S.q.klauer !== null && S.q.klauer !== i)) break; // klauer steht schon fest, wenn vorher mehrere wollten
        if (m.t === 'passen' && S.q.klauer === null) { S.q.sel = null; S.q.klau = -1; this.auswerten(); return this.geaendert(); }
        if (m.t === 'zeig' && this.offen(m.a)) { S.q.sel = m.a; this.geaendert(); }
        if (m.t === 'antwort' && this.offen(m.a)) { S.q.klauer = i; S.q.sel = S.q.klau = m.a; this.setz('spannung', 1.6); this.geaendert(); } break;
      case 'richtung':
        if (dran && m.t === 'richtung') { { const l = this.andere(i).filter(x => !Motor.sicher(S, x)); this.richtung(m.wohin === 'zurueck' && l.length ? (l.includes(m.wer) ? m.wer : this.fuehrt(l)) : null); } this.geaendert(); } break;
      case 'gipfelwahl':
        if (i === S.waehler && m.t === 'kat' && KATS[m.kat]) { this.gipfelfrage(m.kat); this.geaendert(); } break;
      case 'duellwahl': if (i === S.bonus.waehler && m.t === 'kat' && S.bonus.auswahl.includes(m.kat)) { this.duellRunde(m.kat); this.geaendert(); } break;
      case 'bonus': this.bonusEingabe(i, m); break;
      case 'ende': if (m.t === 'nochmal') { S.weiter[i] = true; const da = S.sp.map((_, k) => k).filter(k => S.sp[k].da); if (da.length > 1 && da.every(k => S.weiter[k])) this.start(); this.geaendert(); } if (m.t === 'lobby' && i === 0) { this.zurLobby(); this.geaendert(); }
    }
  }
  zurLobby() { const S = this.S; S.phase = 'lobby'; S.pause = null; S.ende = 0; S.q = S.wahl = S.bonus = S.zuege = null; S.sp[0].da = true; S.sp = S.sp.filter(s => s.da); S.sp.forEach(s => { s.bereit = false; s.raus = false; s.pos = 0; }); S.spruch = ''; }
  offen(a) { return Number.isInteger(a) && this.S.q.mix.includes(a) && !this.S.q.weg.includes(a); }
  nimm(nr) {
    const S = this.S, W = S.wahl, w = W.felder[nr], a = S.sp[S.dran], risiko = W.art === 'zahl', rad = a.radDoppel, d = S.doppelt && w.zahl !== 10 && !rad; a.radDoppel = false; if (d) a.joker.doppelt = 0;
    this.P.genommen[S.dran].push(w.kat); const sechs = w.zahl === 10 && Motor.sechser(a); if (w.zahl === 10) a.zehner--; const fluch = a.fluch; a.fluch = null;
    this.stelle(w.id, { stufe: W.art === 'countdown' ? COUNTDOWN.von : w.zahl || W.wert, sink: W.art === 'countdown', anz: w.anz, geheim: W.art === 'menge', von: W.wer, topf: risiko ? TOPF[w.zahl] : w.topf || STOCK_TOPF[W.welt], zeit: risiko ? RISIKO_ZEIT[w.zahl] : STOCK_ZEIT[W.welt], risiko, welt: W.welt, doppelt: d, rad, turbo: S.turbo, fluch, sechs, chaos: W.chaos || null, gold: !!W.gold }); S.spruch = '';
  }
  behalten(q) { const { stufe, topf, zeit, risiko, welt, doppelt, rad, gold, turbo, fluch, sechs, chaos, gipfel } = q; return { stufe, topf, zeit, risiko, welt, doppelt, rad, gold, turbo, fluch, sechs, chaos, gipfel }; }
  klauStart() { this.andere(this.S.dran).length > 1 ? this.setz('wollen', 14 * this.T) : this.setz('klau', 17 * this.T); }
  wollenFertig() {
    const S = this.S, l = this.andere(S.dran).filter(i => S.q.will[i]); if (!l.length) { S.q.sel = null; S.q.klau = -1; return this.auswerten(); }
    if (l.length === 1) return this.klauer(l[0], 'darf');
    S.rechnung = { zug: S.zugNr, ...this.rechenAufgabe(), wer: l, fertig: this.jeder(null) }; this.P.rechnen = this.jeder(0); this.sag('rechnen'); this.setz('rechnen', 15);
  }
  rechenAufgabe() { // eine Kopfrechnung mit vier Antworten, die falschen liegen knapp daneben
    const z = (a, b) => a + Math.floor(this.zufall() * (b - a + 1)), art = z(0, 3); let a, b, text, erg;
    if (art === 0) { a = z(6, 9); b = z(6, 14); text = `${a} × ${b}`; erg = a * b; }
    if (art === 1) { a = z(26, 78); b = z(17, 69); text = `${a} + ${b}`; erg = a + b; }
    if (art === 2) { a = z(61, 99); b = z(17, 48); text = `${a} − ${b}`; erg = a - b; }
    if (art === 3) { a = z(3, 9); b = z(4, 9); const c = z(3, 19); text = `${a} × ${b} + ${c}`; erg = a * b + c; }
    const falsch = mischen([erg + 10, erg - 10, erg + 1, erg - 1, erg + 2, erg - 2, ...(art === 0 ? [erg + a, erg - a] : [])].filter((x, i, l) => x > 0 && x !== erg && l.indexOf(x) === i), this.zufall).slice(0, 3); return { text, erg, opt: mischen([erg, ...falsch], this.zufall) };
  }
  rechnenFertig() { const x = this.S.rechnung, ok = x.wer.filter(i => x.fertig[i]).sort((a, b) => this.P.rechnen[a] - this.P.rechnen[b]); this.klauer(ok.length ? ok[0] : this.wahlAus(x.wer), ok.length ? 'darf' : 'los'); }
  klauer(i, spruch) { const q = this.S.q; q.klauer = i; q.sel = null; q.wie = spruch; this.sag(spruch, i); this.setz('klau', 15 * this.T); }
  topfKlau(q) { const l = this.andere(this.S.dran), p = l.filter(i => this.S.sp[i].geoprofi).length; return q.kat !== 'GEO' || !p ? q.topf : p === l.length ? [30] : [5, 10]; } // passt für alle, die übernehmen dürfen
  ersatz(q, i) { return this.sucheFrage(q.kat, this.topfFuer(i, q.kat, q.topf)); }
  bildfehler(id) {
    const S = this.S; if (!KATALOG[id] || KATALOG[id].art !== 'foto' || this.P.kaputt.includes(id)) return; this.P.kaputt.push(id);
    if (S.phase === 'wahl') { const x = S.wahl.felder.find(f => f.id === id); if (x) { x.id = this.sucheFrage(x.kat, this.topfFuer(S.dran, x.kat, S.wahl.art === 'zahl' ? TOPF[x.zahl] : x.topf || STOCK_TOPF[S.wahl.welt]), S.wahl.felder.map(f => f.id)); this.geaendert(); } }
    else if (S.phase === 'frage' && S.q.id === id) { this.stelle(this.ersatz(S.q, S.dran), this.behalten(S.q)); this.geaendert(); }
    else if (S.phase === 'bonus' && S.bonus.typ === 'bild' && S.bonus.aufgabe.id === id && !S.bonus.zeig) { this.bonusRunde(); this.geaendert(); }
  }

  // ---------- Zeit ----------
  tick() {
    const S = this.S, t = this.jetzt(); if (!S || S.pause || !S.ende) { this.P.tick = t; return; }
    const luecke = t - (this.P.tick ?? t); this.P.tick = t; if (luecke > 4000) { this.schieben(luecke); this.geaendert(); return; } // Gerät hat geschlafen
    if (S.phase === 'bonus' && !S.bonus.zeig && S.bonus.bis && S.bonus.typ !== 'greif') { const zu = S.sp.every((_, i) => S.bonus.hat[i] || (S.bonus.bis[i] && t > S.bonus.bis[i])); if (zu) { this.bonusAuswerten(); return this.geaendert(); } }
    const kulanz = ['frage', 'klau', 'wollen'].includes(S.phase) || (S.phase === 'bonus' && !S.bonus.zeig) ? 900 : 0; // Antwort könnte noch unterwegs sein
    if (t >= S.ende + kulanz) { this.ablauf(); this.geaendert(); }
  }
  ablauf() { // eine Phase ist zu Ende
    const S = this.S;
    switch (S.phase) {
      case 'intro': return this.naechsterZug();
      case 'wahl': return this.nimm(S.wahl.art === 'gegner' ? Math.floor(this.zufall() * S.wahl.felder.length) : 0);
      case 'frage': S.q.sel = null; S.q.tipp = -1; return this.auswerten();
      case 'spannung': return this.auswerten();
      case 'wollen': return this.wollenFertig();
      case 'rechnen': return this.rechnenFertig();
      case 'klau': S.q.sel = null; S.q.klau = S.q.klauer === null ? -1 : 9; return this.auswerten(); /* wer übernehmen wollte und nichts sagt, liegt falsch */
      case 'aufloesung': return this.nachAufloesung();
      case 'richtung': return this.richtung(null);
      case 'zug': return this.nachZug();
      case 'gipfelwahl': return this.gipfelfrage(this.wahlAus(KAT_FOLGE));
      case 'bonusintro': return S.bonus.modus === 'duell' ? this.duellWahl() : this.bonusRunde();
      case 'duellwahl': return this.duellRunde(this.wahlAus(S.bonus.auswahl));
      case 'bonus': { const b = S.bonus;
        if (b.zeig) { if (b.runde >= b.runden || (b.leben && b.leben.filter(x => x > 0).length < 2)) return this.bonusFertig(); if (b.modus === 'duell') return this.duellWahl(); b.runde++; return this.bonusRunde(); }
        if (b.typ === 'greif') { b.raus[b.dranp] = true; return this.greifWeiter(); } // zu lange überlegt
        return this.bonusAuswerten(); }
      case 'bonusende': return this.bonusZug();
    }
  }

  // ---------- Auswertung einer Frage ----------
  auswerten() {
    const S = this.S, q = S.q, a = S.sp[S.dran], n = q.stufe;
    if (q.klau === null) {
      if (q.tipp === 0) { // Antwort 0 ist immer die richtige, gemischt wird nur die Anzeige
        q.ok = 'a'; a.serie++; a.st.serie = Math.max(a.st.serie || 0, a.serie); a.st.ok++; a.st.best = Math.max(a.st.best, n); if (!q.gipfel) this.stein(S.dran, q.kat); a.st.kat[q.kat] = (a.st.kat[q.kat] || 0) + 1; if (!q.gipfel) q.serie = Math.max(0, Math.min(SERIE_MAX, a.serie - 1)); q.lauf = a.serie; q.blitz = !!q.schnell; this.sag(n === 10 ? 'richtig10' : q.serie ? 'serie' : 'richtig');
        return this.setz('aufloesung', 13 * Math.max(1, this.T));
      }
      if (q.tipp > 0 && a.chance > 0 && q.mix.length - q.weg.length > 2) { // Zweite Chance: falsche Antwort fällt weg, noch ein Versuch
        a.chance--; q.weg.push(q.tipp); q.sel = q.tipp = null; q.chance = true; this.sag('chance'); return this.setz('frage', 16 * this.T);
      }
      a.serie = 0; a.st.nein++;
      if (q.gipfel) { q.ok = '-'; this.sag('gipfelfalsch'); return this.setz('aufloesung', 13 * Math.max(1, this.T)); }
      if (q.fifty || q.mix.length < 4 || (q.kat === 'GEO' && this.andere(S.dran).some(i => S.sp[i].geoprofi !== a.geoprofi))) { // nach 50:50 wäre die Antwort schon klar, und der GeoProfi klaut nur Profi-Fragen: neue Frage
        const zeit = q.tipp < 0; const topf = this.topfKlau(q); this.stelle(this.sucheFrage(q.kat, topf), { ...this.behalten(q), topf, chaos: null, fluch: null, sechs: false, turbo: false, tipp: -2, neueFrage: true }); this.sag(zeit ? 'zeit' : 'falsch'); return this.klauStart();
      }
      if (q.tipp > 0 && !q.weg.includes(q.tipp)) q.weg.push(q.tipp); q.sel = null; this.sag(q.tipp < 0 ? 'zeit' : 'falsch'); return this.klauStart();
    }
    if (q.klau === 0) { q.ok = 'b'; S.sp[q.klauer].st.klau++; this.stein(q.klauer, q.kat); this.sag('klauOk', S.dran, q.klauer); } else { q.ok = '-'; this.sag(q.klau > 0 ? 'klauFehler' : 'klauNix', S.dran, q.klauer); }
    this.setz('aufloesung', 13 * Math.max(1, this.T));
  }
  stein(i, k) { const o = this.S.sp[i].steine; if (KATS[k].htl) k = this.wahlAus(KAT_FOLGE.filter(x => !o.includes(x))); // HTL-Fragen füllen irgendein freies Stück
    // neues Stück im Rad. Ein volles Rad bringt 6 Stufen, ein Extra und die nächste Frage zählt doppelt, dann beginnt ein neues
    const S = this.S, s = S.sp[i]; if (s.steine.includes(k)) return; s.steine.push(k); const alle = s.steine.slice(), voll = alle.length === KAT_FOLGE.length; let ding = null;
    if (voll) { s.rad++; s.steine = []; s.radDoppel = true; /* die nächste eigene Frage zählt doppelt */ ding = this.wahlAus(DINGE); if (ding === 'chance') s.chance++; else if (ding === 'fifty') s.joker.fifty++; else s.dinge.push(ding); }
    S.q.neu = { p: i, kat: k, ding, voll, n: alle.length, alle };
  }
  dingNehmen(i, d, wer) {
    const S = this.S, s = S.sp[i], moeglich = this.andere(i).filter(x => !S.sp[x].fluch), g = S.sp[moeglich.includes(wer) ? wer : moeglich.length ? this.fuehrt(moeglich) : this.andere(i)[0]], k = s.dinge.indexOf(d); if (k < 0) return;
    if (d === 'turbo') { if (S.turbo) return; S.turbo = true; } else { if (g.fluch) return; g.fluch = d; }
    s.dinge.splice(k, 1); this.geaendert();
  }
  static klauWert(n) { return n === 10 ? 5 : Math.ceil((n + 1) / 2); } // 1:1 2:2 3:2 4:3 5:3
  nachAufloesung() {
    const S = this.S, q = S.q, d = S.dran, a = S.sp[d];
    if (q.gipfel) { if (q.ok === 'a') return this.gewonnen(d); return this.ziehen([{ p: d, nach: S.n - 5, grund: 'gipfel' }]); }
    if (q.ok === 'a') { if (a.pos >= S.zone && a.zurueck > 0 && this.andere(d).some(i => !Motor.sicher(S, i))) { this.sag('richtung'); return this.setz('richtung', 20 * this.T); } return this.richtung(null); }
    const z = [], voll = q.neu && q.neu.voll ? q.neu.p : -1;
    if (q.doppelt) z.push({ p: d, nach: a.pos - q.stufe, grund: 'doppelt' });
    if (q.ok === 'b') z.push({ p: q.klauer, nach: S.sp[q.klauer].pos + Motor.klauWert(q.stufe), grund: 'klau' });
    if (q.klau > 0) this.strafe(q.klauer, z); // wer beim Übernehmen danebenliegt, muss ans Strafrad
    if (S.spezial[a.pos] === 'wackel') { delete S.spezial[a.pos]; z.push({ p: d, plus: -2, grund: 'bricht' }); } // Wackelstufe bricht bei einer falschen Antwort
    if (voll >= 0) z.push({ p: voll, plus: 6, grund: 'torte' });
    this.ziehen(z);
  }
  strafe(i, z) {
    const S = this.S, s = S.sp[i], art = this.wahlAus(STRAFEN.filter(x => x !== 'rad' || s.steine.length)); let plus = { minus2: -2, minus4: -4, minus6: -6 }[art] || -1; s.serie = 0;
    if (art === 'rad') s.steine.splice(Math.floor(this.zufall() * s.steine.length), 1); if (art === 'druck') s.fluch = 'druck';
    z.push({ p: i, plus, grund: 'strafe', was: art }); if (art === 'gegner') z.push({ p: S.dran, plus: 3, grund: 'geschenkt' });
  }
  richtung(opfer) { // null: selbst hinauf, sonst die Nummer von dem, der hinunter muss
    const S = this.S, q = S.q, d = S.dran, w = Motor.wert(q), z = [];
    if (opfer !== null) { S.sp[d].zurueck--; z.push({ p: opfer, nach: S.sp[opfer].pos - w, grund: 'zurueck' }); if (Motor.extra(q)) z.push({ p: d, plus: Motor.extra(q), grund: 'serie' }); }
    else z.push({ p: d, nach: S.sp[d].pos + w + Motor.extra(q), grund: q.serie ? 'serie' : 'weiter' });
    if (q.neu && q.neu.voll) z.push({ p: q.neu.p, plus: 6, grund: 'torte' });
    this.ziehen(z);
  }
  // Hinunterwerfen geht erst ab dem HTL-Höllenlabor (S.zone), nie unter dessen Anfang und pro Runde höchstens einmal. So bleibt der Start friedlich
  static sicher(S, i) { const s = S.sp[i]; return s.pos <= S.zone || (s.gestossen !== undefined && s.gestossen !== null && S.zugNr - s.gestossen < S.sp.filter(x => !x.raus).length); }
  ziehen(z, ohneFangen) {
    const S = this.S; S.zuege = []; S.spruch = '';
    const mach = (p, nach, grund, extra) => {
      const von = S.sp[p].pos; if (grund === 'zurueck' || grund === 'erwischt') { if (Motor.sicher(S, p)) return; S.sp[p].gestossen = S.zugNr; nach = Math.max(S.zone, nach); }
      nach = Math.max(0, Math.min(S.n, nach)); S.sp[p].pos = nach; if (von !== nach || extra) S.zuege.push({ p, von, nach, grund, ...extra });
    };
    z.forEach(x => mach(x.p, x.plus ? Math.min(x.grund === 'geschenkt' || x.grund === 'automat' ? S.n - 1 : S.n, S.sp[x.p].pos + x.plus) : x.nach, x.grund, x.rollen ? { rollen: x.rollen, plus: x.plus } : x.was ? { was: x.was } : undefined)); const l = S.zuege[S.zuege.length - 1];
    if (!ohneFangen && l && l.nach > l.von && l.nach < S.n) {
      const p = l.p, art = S.spezial[S.sp[p].pos], hier = S.sp[p].pos;
      this.andere(p).forEach(x => { if (hier > 0 && S.sp[x].pos === hier) mach(x, hier - 3, 'erwischt'); });
      if (art === 'rutsche') mach(p, hier - 3, 'rutsche');
      if (art === 'automat') { const a = this.automat(p); mach(p, Math.min(S.n - 1, hier + a.plus), 'automat', { rollen: a.rollen, plus: a.plus }); }
      if (art === 'aufzug') mach(p, Math.min(S.n - 1, hier + 4), 'aufzug');
      if (art === 'geschenk') {
        delete S.spezial[hier]; const was = this.wahlAus(['plus3', 'plus5', 'minus2', 'ding', 'chance', ...(Motor.sicher(S, this.fuehrt(this.andere(p))) ? [] : ['gegner'])]);
        if (was === 'ding') S.sp[p].dinge.push(this.wahlAus(['turbo', 'nebel', 'druck'])); if (was === 'chance') S.sp[p].chance++;
        const weit = { plus3: 3, plus5: 5, minus2: -2 }[was] || 0; mach(p, Math.min(S.n - 1, hier + weit), 'geschenk', { was }); if (was === 'gegner') { const x = this.fuehrt(this.andere(p)); S.zuege[S.zuege.length - 1].wen = x; mach(x, S.sp[x].pos - 3, 'zurueck'); }
      }
    }
    this.setz('zug', S.zuege.length ? .6 + S.zuege.reduce((s, x) => s + Motor.zugZeit(x), 0) : .3);
  }
  static sechser(s) { return (ZEHNER_MAX - s.zehner) % 2 === 1; } // jede zweite 10er-Frage hat sechs Antworten und zählt 12
  static sinkWert(S, t) { const d = COUNTDOWN.von - COUNTDOWN.bis; return Math.max(COUNTDOWN.bis, COUNTDOWN.von - Math.floor(Math.max(0, t - S.start - 2500) / (S.dauer * .65) * (d + 1))); } // im Weltall fällt der Wert der Frage mit der Zeit
  static wert(q) { return (q.stufe * (q.doppelt ? 2 : 1) + (q.turbo ? 3 : 0) + (q.sechs ? 2 : 0) + (q.chaos ? 2 : 0)) * (q.rad ? 2 : 1) * (q.gold ? 2 : 1); }
  static extra(q) { return (q.serie || 0) + (q.glueck || 0) + (q.blitz ? 1 : 0); } // was zum Wert der Frage noch dazukommt
  static zugZeit(x) { return Math.min(3.6, .3 * Math.abs(x.nach - x.von)) + ({ automat: 3.9, geschenk: 2.4, strafe: 4.6, aufzug: 1.5, rutsche: 1.4, bricht: 1.4, erwischt: 1.4, zurueck: 1.3, torte: 1.4 }[x.grund] || .8); }
  nachZug() {
    const S = this.S, oben = S.sp.findIndex(s => !s.raus && s.pos >= S.n), max = Math.max(...this.aktiv.map(i => S.sp[i].pos));
    S.sp.forEach(s => { const w = this.weltVon(s.pos); if (w > s.welt) { s.welt = w; s.risiko = w % 2 === 1 ? 'bald' : false; } }); // in jeder zweiten Welt gibt es die Risikofrage, aber erst beim zweiten Zug dort. Zuerst lernt man die Art der Welt kennen
    if (oben >= 0) { S.dran = oben; S.waehler = this.hinten(this.andere(oben)); /* immer der, der am weitesten unten ist */ this.sag('gipfelwahl'); return this.setz('gipfelwahl', 20 * this.T); }
    if (!(S.bonus && S.bonus.fertig)) {
      const st = S.stock.findIndex(x => !x.weg && max >= x.p); if (st >= 0) { S.stock[st].weg = true; const art = this.istHtl(st + 1) ? this.spielArt(HTL_SPIELE.concat('schnapp')) : this.spielArt(DUELLE); return art === 'schnapp' ? this.duellStart(st + 1) : this.miniStart(art, st + 1); }
      const ev = S.event.findIndex(x => !x.weg && max >= x.p); if (ev >= 0) { S.event[ev].weg = true; return this.istHtl(this.weltVon(max)) ? this.miniStart(this.spielArt(HTL_SPIELE), 0) : this.miniStart(this.spielArt(this.geoprofi || this.zufall() < .7 ? MINIS : MINIS.concat('karte')), 0); }
    }
    this.naechsterZug();
  }
  gipfelfrage(kat) { const S = this.S; this.stelle(this.sucheFrage(kat, this.topfFuer(S.dran, kat, GIPFEL_TOPF)), { stufe: 5, topf: GIPFEL_TOPF, zeit: 40, welt: this.S.tore.length, gipfel: true }); this.sag('gipfelfrage'); }
  gewonnen(i) { const S = this.S; S.sieger = i; S.sp[i].siege++; S.bis = this.jetzt(); this.sag('ende', i); this.setz('ende', 0); }

  // ---------- Bonusrunden ----------
  hinten(l = this.aktiv) { const S = this.S, n = S.sp.length, reihe = i => (i - S.dran - 1 + 2 * n) % n; return l.slice().sort((a, b) => S.sp[a].pos - S.sp[b].pos || reihe(a) - reihe(b))[0]; }
  zuschauer() { return this.S.sp.map(s => !!s.raus); }
  duellStart(welt) { // Schnapp-Duell am Tor zu einer neuen Welt: drei Runden, der Gewinner wählt das nächste Thema
    const S = this.S; S.q = null; S.bonus = { modus: 'duell', typ: 'schnapp', welt, runde: 0, runden: 3, punkte: this.jeder(0), hat: this.zuschauer(), waehler: this.hinten(), dran: [] };
    this.sag('duell'); this.setz('bonusintro', 10);
  }
  duellWahl() {
    const S = this.S, b = S.bonus, da = this.istHtl(b.welt) ? HTL_FOLGE.filter(k => !b.dran.includes(k)) : KAT_FOLGE.filter(k => !b.dran.includes(k) && (k !== 'GEO' || (!this.geoprofi && this.zufall() < .25)));
    b.zeig = null; b.runde++; b.aufgabe = null; b.auswahl = mischen(da, this.zufall).slice(0, 3); this.P.abgabe = this.jeder(null); this.sag('duellwahl', b.waehler); if (b.runde === 1) S.spruch = SPRUCH.duellwahl[0].replaceAll('{a}', S.sp[b.waehler].name); this.setz('duellwahl', 14 * this.T);
  }
  duellRunde(kat) {
    const S = this.S, b = S.bonus; b.dran.push(kat); b.kat = kat; b.hat = this.zuschauer(); b.karten = this.jeder(null); this.P.abgabe = this.jeder(null);
    b.aufgabe = { i: this.frisch([...SCHNAPP.keys()].filter(i => SCHNAPP[i][0] === kat), 'c'), mix: mischen([0, 1, 2, 3, 4, 5], this.zufall) }; S.spruch = ''; this.setz('bonus', 20 * this.T);
  }
  spielArt(l) { // eines der drei Spiele, die am längsten nicht dran waren, auch über mehrere Partien hinweg
    const alt = this.P.benutzt, x = this.wahlAus(mischen(l, this.zufall).sort((a, b) => alt.indexOf('T:' + a) - alt.indexOf('T:' + b)).slice(0, 3)); this.merken('T:' + x); return x;
  }
  miniStart(art, tor) { const S = this.S, w = this.weltVon(Math.max(...this.aktiv.map(i => S.sp[i].pos))); S.q = null; S.bonus = { modus: 'mini', typ: art, tor: tor || 0, htl: this.istHtl(w), welt: w, runde: 1, runden: RUNDEN[art] || 1, punkte: this.jeder(0), hat: this.zuschauer(), waehler: 0 }; this.sag('mini'); this.setz('bonusintro', 9); }
  ohneGeo(liste, text) { return liste.filter(i => !/Länd|Hauptst|Bundesl|Flüss|Fluss|Städte|Westen|Norden|Einwohner|Berg/.test(text(i))); } // Erdkunde kommt in Minispielen kaum vor
  static gespielt(b) { // Schlüssel der Aufgabe, damit sich auch die Gäste merken, was schon dran war
    const a = b.aufgabe, k = { schaetzen: 's', karte: 'o', reihe: 'r', finde: 'd', greif: 'g', schnapp: 'c' }[b.typ], p = x => x.id || 'k' + x.k; if (!a) return []; return ['T:' + b.typ].concat(b.typ === 'emoji' ? ['E' + a.i] : b.typ === 'werbin' ? ['N' + a.i] : b.typ === 'paare' ? ['A' + a.i] : b.typ === 'knapp' ? ['s' + a.i] : b.typ === 'sprint' ? a.l.map(x => x.id) : b.typ === 'luege' ? a.l.map(i => 'L' + i) : b.typ === 'blitz' ? a.l.map(i => 'w' + i) : b.typ === 'kette' ? a.l.map(p) : b.typ === 'ko' || b.typ === 'bombe' ? [p(a)] : k ? [k + a.i] : a.id ? [a.id] : []);
  }
  frisch(liste, key) { // eine Aufgabe, die am längsten nicht dran war
    const alt = this.P.benutzt, neu = liste.filter(i => !alt.includes(key + i)), l = neu.length ? neu : liste.slice().sort((a, b) => alt.indexOf(key + a) - alt.indexOf(key + b)).slice(0, Math.max(3, Math.ceil(liste.length / 4))), i = this.wahlAus(l); this.merken(key + i); return i;
  }
  bonusRunde() {
    const S = this.S, b = S.bonus, alle = l => [...l.keys()]; b.zeig = null; b.hat = this.zuschauer(); b.bis = null; b.stand = null; this.P.abgabe = this.jeder(null); let z;
    if (b.typ === 'schaetzen') { b.aufgabe = { i: this.frisch(alle(SCHAETZEN), 's') }; z = 32; }
    if (b.typ === 'karte') { b.aufgabe = { i: this.frisch(alle(ORTE), 'o') }; z = 25; }
    if (b.typ === 'reihe') { let m; do m = mischen([0, 1, 2, 3, 4], this.zufall); while (m.every((x, j) => x === j)); b.aufgabe = { i: this.frisch(this.ohneGeo(alle(REIHEN), i => REIHEN[i][0]), 'r'), mix: m }; z = 45; }
    if (b.typ === 'finde') { b.aufgabe = { i: this.frisch(this.ohneGeo(alle(FINDE), i => FINDE[i][0]), 'd'), mix: mischen([0, 1, 2, 3, 4, 5, 6, 7, 8], this.zufall) }; z = 30; }
    if (b.typ === 'blitz') { const l = []; for (let j = 0; j < 8; j++) l.push(this.frisch(alle(BLITZ).filter(i => !l.includes(i)), 'w')); b.aufgabe = { l }; this.P.abgabe = this.jeder(() => ({})); z = 40; }
    if (b.typ === 'buzzer') { const id = this.sucheFrage(b.htl ? this.wahlAus(HTL_FOLGE) : this.wahlAus(KAT_FOLGE.filter(k => k !== 'GEO')), b.htl ? [3, 5] : [3, 5], [], true); this.P.spiel.push(id); this.merken(id); b.aufgabe = { id, mix: mischen([0, 1, 2, 3], this.zufall) }; z = 18; }
    if (b.typ === 'ko') { b.leben = b.leben || S.sp.map(s => s.raus ? 0 : 2); b.hat = b.leben.map(x => x < 1); /* wer keine Leben mehr hat, schaut zu */ b.aufgabe = this.paar(b.runde > 6 ? 1 : b.runde > 3 ? 2 : 3); z = 11; }
    if (b.typ === 'kette') { const l = []; for (let j = 0; j < 10; j++) l.push(this.paar(j < 3 ? 4 : j < 6 ? 3 : j < 8 ? 2 : 1)); b.aufgabe = { l }; b.stand = this.jeder(0); b.raus = this.jeder(null); this.P.abgabe = this.jeder(() => ({})); z = 45; }
    if (b.typ === 'greif') { const l = [...GREIF.keys()].filter(i => !!GREIF[i][3] === b.htl); b.aufgabe = { i: this.frisch(l, 'g'), mix: mischen([...Array(15).keys()], this.zufall) }; b.feld = Array(15).fill(null); b.raus = this.zuschauer(); b.stand = this.jeder(0); b.dranp = this.hinten(); return this.setz('bonus', 11 * this.T); }
    if (b.typ === 'bombe') { // keiner weiß, wann sie hochgeht. S.ende ist der geheime Zeitpunkt
      b.leben = b.leben || S.sp.map(s => s.raus ? 0 : this.aktiv.length > 2 ? 1 : 2); if (b.leben.every((x, i) => x < 1 || S.sp[i].raus)) return this.bonusFertig(); b.nr = (b.nr || 0) + 1; b.dranp = b.dranp === undefined ? this.hinten() : this.mitLeben(b.dranp); b.aufgabe = this.paar(3); S.spruch = ''; return this.setz('bonus', 11 + this.zufall() * 15);
    }
    if (SPIELE[b.typ]) {
      const mix = () => mischen([0, 1, 2, 3], this.zufall), frage = (kat, topf) => { const id = this.sucheFrage(kat, topf, [], true); this.P.spiel.push(id); this.merken(id); return id; }, faecher = b.htl ? HTL_FOLGE : KAT_FOLGE, passend = (l, n) => alle(l).filter(i => (l[i][n] === 'htl') === b.htl);
      b.aufgabe = {
        emoji: () => ({ i: this.frisch(passend(EMOJI, 5), 'E'), mix: mix() }),
        wette: () => { b.themen = b.themen || []; const kat = this.wahlAus(faecher.filter(k => k !== 'GEO' && !b.themen.includes(k))); b.themen.push(kat); return { id: frage(kat, [[3], [5], [5, 10], [10]][b.runde - 1]), mix: mix() }; },
        sprint: () => ({ l: mischen(faecher.filter(k => k !== 'GEO'), this.zufall).slice(0, 7).map(k => ({ id: frage(k, [3, 5]), mix: mix() })) }),
        knapp: () => { const i = this.frisch(alle(SCHAETZEN), 's'), w = SCHAETZEN[i][1], jahr = !SCHAETZEN[i][2] || /jahr/i.test(SCHAETZEN[i][2]) && w > 1000, l = [w]; for (const f of mischen([.5, .66, .8, 1.22, 1.45, 1.8], this.zufall).slice(0, 5)) { let x = jahr ? w + Math.round((f - 1) * (w > 1700 ? 45 : 160)) : w < 30 ? Math.round(w * f) : Math.round(w * f * (.96 + this.zufall() * .08)); while (l.includes(x) || x < 0) x++; l.push(x); } return { i, l: mischen(l, this.zufall) }; },
        luege: () => { const l = []; for (let j = 0; j < 4; j++) l.push(this.frisch(alle(LUEGEN).filter(i => !l.includes(i) && LUEGEN[i][1] === (j ? 1 : 0)), 'L')); return { l: mischen(l, this.zufall) }; },
        tippen: () => ({ x: 1 }),
        werbin: () => ({ i: this.frisch(passend(WERBIN, 5), 'N'), mix: mix() }),
        paare: () => ({ i: this.frisch(passend(PAARE, 2), 'A'), a: mischen([0, 1, 2, 3, 4], this.zufall), b: mischen([0, 1, 2, 3, 4], this.zufall) })
      }[b.typ](); S.spruch = ''; return this.setz('bonus', SPIELE[b.typ].z);
    }
    if (b.typ === 'bild') {
      const kaputt = new Set(this.P.kaputt), alt = new Set(this.P.benutzt), da = new Set(this.P.spiel); let l = Object.keys(KATALOG).filter(id => KATALOG[id].art === 'foto' && KATALOG[id].kat !== 'GEO' && KATALOG[id].stufe <= 5 && !kaputt.has(id) && !da.has(id));
      if (!l.length) l = Object.keys(KATALOG).filter(id => KATALOG[id].art === 'umriss' && KATALOG[id].stufe <= 5); const neu = l.filter(id => !alt.has(id)); if (neu.length > 3) l = neu; const id = this.wahlAus(l); this.P.spiel.push(id); this.merken(id);
      b.aufgabe = { id, mix: mischen([0, 1, 2, 3], this.zufall) }; z = 24;
    }
    S.spruch = ''; this.setz('bonus', b.typ === 'bild' ? z : z * this.T);
  }
  paar(abstand) { // zwei Karten, eine stimmt. Entweder aus einer Frage (id, f = falsche Antwort) oder aus einem Schnapp-Satz (k ist der Satz, a die bessere, b die schlechtere)
    const htl = this.S.bonus.htl, um = this.zufall() < .5;
    if (this.zufall() < (htl ? .8 : .6)) {
      const topf = abstand > 2 ? [1, 3] : abstand > 1 ? [3, 5] : htl ? [5] : [5, 10], nie = new Set([...this.P.benutzt, ...this.P.spiel]);
      const l = (htl ? HTL_FOLGE : KAT_FOLGE.filter(k => k !== 'GEO')).flatMap(k => topf.flatMap(t => NACH_KAT[k][t])).filter(id => { const f = KATALOG[id]; return f.art === 'text' && !nie.has(id) && f.frage.length < 88 && f.opt.slice(0, 4).every(o => o.length < 27); });
      if (l.length) { const id = this.wahlAus(l); this.P.spiel.push(id); this.merken(id); return { id, f: 1 + Math.floor(this.zufall() * 3), um }; }
    }
    const k = this.frisch([...SCHNAPP.keys()].filter(i => htl ? KATS[SCHNAPP[i][0]].htl : SCHNAPP[i][0] !== 'GEO' && !KATS[SCHNAPP[i][0]].htl), 'k'), a = Math.floor(this.zufall() * (6 - abstand)); return { k, a, b: a + abstand, um };
  }
  mitLeben(i) { const b = this.S.bonus, n = this.S.sp.length; for (let k = 1; k <= n; k++) { const x = (i + k) % n; if (b.leben[x] > 0 && !this.S.sp[x].raus) return x; } return i; } // nächster Spieler, der noch dabei ist
  greifWeiter() { // nächster Spieler, wer draußen ist, wird übersprungen
    const S = this.S, b = S.bonus; if (b.raus.every(Boolean) || b.feld.filter((x, i) => i < 8 && x !== null).length === 8) return this.bonusAuswerten(); for (let k = 1; k <= S.sp.length; k++) { const x = (b.dranp + k) % S.sp.length; if (!b.raus[x]) { b.dranp = x; break; } } this.setz('bonus', 11 * this.T);
  }
  frist(i, ms) { const b = this.S.bonus; if (!b.bis) b.bis = this.S.sp.map((_, k) => k === i || b.hat[k] ? null : this.jetzt() + ms); } // der Erste ist fertig, die anderen haben nur noch kurz Zeit
  bonusEingabe(i, m) {
    const S = this.S, b = S.bonus; if (b.zeig || m.t !== 'bonus' || m.runde !== b.runde || b.hat[i]) return; const A = this.P.abgabe, t = Math.max(0, +m.ms || 0);
    if (b.typ === 'schnapp') { const a = +m.a; if (!(a >= 0 && a < 6) || b.karten.includes(a)) return this.geaendert(); b.karten[i] = a; A[i] = { a, t }; b.hat[i] = true; }
    else if (b.typ === 'buzzer') { const a = +m.a; if (!(a >= 0 && a < 4)) return; A[i] = { a, t }; b.hat[i] = true; this.frist(i, 5000); }
    else if (b.typ === 'ko') { A[i] = { a: m.a ? 1 : 0, t }; b.hat[i] = true; }
    else if (b.typ === 'greif') { const k = +m.a; if (i !== b.dranp || b.raus[i] || !(k >= 0 && k < 15) || b.feld[k] !== null) return; b.feld[k] = i; if (k < 8) b.stand[i]++; else b.raus[i] = true; this.greifWeiter(); return this.geaendert(); }
    else if (b.typ === 'kette') { const x = A[i]; if (m.s !== undefined) x.s = +m.s; else x[+m.i] = m.a ? 1 : 0; /* Nachrichten können verdreht ankommen, darum der Reihe nach abarbeiten */ while (!b.hat[i]) { const n = b.stand[i]; if (x[n] === 0) { b.raus[i] = 0; b.hat[i] = true; } else if (x[n] === 1) { if (++b.stand[i] === 10) { b.raus[i] = 10; b.hat[i] = true; } } else if (x.s === n) { b.raus[i] = n; b.hat[i] = true; } else break; } }
    else if (b.typ === 'blitz') { const k = +m.i; if (!(k >= 0 && k < 8) || A[i][k] !== undefined) return; A[i][k] = m.a ? 1 : 0; const n = Object.keys(A[i]).length; b.stand = b.stand || this.jeder(0); b.stand[i] = n; if (n === 8) b.hat[i] = true; }
    else if (b.typ === 'schaetzen') { const w = +m.w; if (!isFinite(w)) return; A[i] = { w, t }; b.hat[i] = true; }
    else if (b.typ === 'karte') { if (!isFinite(m.lat) || !isFinite(m.lon)) return; A[i] = { p: [+m.lat, +m.lon], t }; b.hat[i] = true; }
    else if (b.typ === 'reihe') { if (!Array.isArray(m.l) || m.l.slice().sort().join() !== '0,1,2,3,4') return; A[i] = { l: m.l, t }; b.hat[i] = true; }
    else if (b.typ === 'finde') { if (!Array.isArray(m.l) || m.l.some(x => !(x >= 0 && x < 9))) return; A[i] = { l: [...new Set(m.l)], t }; b.hat[i] = true; }
    else if (b.typ === 'bild') { A[i] = { a: +m.a, t }; b.hat[i] = true; if (A[i].a === 0) this.frist(i, 1500); }
    else if (b.typ === 'bombe') { if (i !== b.dranp || +m.nr !== b.nr) return; if (m.a) b.dranp = this.mitLeben(i); b.aufgabe = this.paar(b.nr > 7 ? 2 : 3); b.nr++; return this.geaendert(); }
    else if (b.typ === 'emoji') { const a = +m.a; if (!(a >= 0 && a < 4)) return; A[i] = { a, t }; b.hat[i] = true; if (a === 0) this.frist(i, SPIELE.emoji.frist); }
    else if (SPIELE[b.typ]) { A[i] = { p: m.p === null || !isFinite(m.p) ? null : +m.p }; b.hat[i] = true; if (SPIELE[b.typ].frist && A[i].p !== null) this.frist(i, SPIELE[b.typ].frist); }
    if (b.hat.every(Boolean)) this.bonusAuswerten(); this.geaendert();
  }
  bonusAuswerten() { // e: was jeder geschafft hat, g: Punkte dieser Runde
    const S = this.S, b = S.bonus, A = this.P.abgabe, e = this.jeder(null), l = this.aktiv; let g = this.jeder(0), z = 8;
    if (b.typ === 'schnapp') { A.forEach((x, i) => { if (x) { e[i] = { a: x.a }; g[i] = 6 - x.a; } }); z = 9; }
    if (b.typ === 'buzzer') { A.forEach((x, i) => { if (x) { e[i] = { a: x.a, t: x.t }; g[i] = x.a === 0 ? 2 : -1; } }); const ok = l.filter(i => A[i] && A[i].a === 0).sort((x, y) => A[x].t - A[y].t); if (ok.length) g[ok[0]]++; z = 7; }
    if (b.typ === 'ko') { const vor = b.leben.slice(); l.forEach(i => { if (vor[i] < 1) { e[i] = { zu: 1 }; return; } e[i] = A[i] || null; if (!A[i] || !A[i].a) b.leben[i]--; }); if (!b.leben.some(x => x > 0)) b.leben = vor.map(x => x > 0 ? 1 : 0); /* alle auf einmal draußen: noch eine Chance */ z = 4.5; }
    if (b.typ === 'kette') { l.forEach(i => { const v = b.raus[i] ?? 0; e[i] = { n: b.stand[i], ok: v }; g[i] = v; }); z = 9; }
    if (b.typ === 'greif') { g = b.stand.slice(); l.forEach(i => { e[i] = { ok: b.stand[i] }; }); z = 10; }
    if (b.typ === 'schaetzen') { const r = SCHAETZEN[b.aufgabe.i][1]; A.forEach((x, i) => { if (x) e[i] = { w: x.w, d: Math.abs(x.w - r) }; }); g = this.beste(i => e[i] ? -e[i].d : null); }
    if (b.typ === 'karte') { const o = ORTE[b.aufgabe.i]; A.forEach((x, i) => { if (x) e[i] = { p: x.p, d: Math.round(abstandKm(x.p, [o[2], o[3]])) }; }); g = this.beste(i => e[i] ? -e[i].d : null); }
    if (b.typ === 'reihe') { A.forEach((x, i) => { if (x) e[i] = { l: x.l, ok: x.l.filter((v, j) => v === j).length, t: x.t }; }); g = this.beste(i => e[i] ? e[i].ok * 1e7 - Math.min(e[i].t, 1e6) : null); z = 11; }
    if (b.typ === 'blitz') { l.forEach(i => { e[i] = { l: A[i], ok: b.aufgabe.l.filter((w, j) => A[i][j] === BLITZ[w][1]).length }; }); g = this.beste(i => e[i] && e[i].ok ? e[i].ok : null); z = 13; }
    if (b.typ === 'finde') { const r = FINDE[b.aufgabe.i][1].length; A.forEach((x, i) => { if (x) e[i] = { l: x.l, ok: x.l.filter(v => v < r).length - x.l.filter(v => v >= r).length, t: x.t }; }); g = this.beste(i => e[i] ? e[i].ok * 1e7 - Math.min(e[i].t, 1e6) : null); z = 11; }
    if (b.typ === 'bild') { A.forEach((x, i) => { if (x) e[i] = { a: x.a, t: x.t }; }); g = this.beste(i => e[i] && e[i].a === 0 ? -e[i].t : null); z = 7; }
    if (b.typ === 'bombe') { b.leben[b.dranp]--; l.forEach(i => { e[i] = { opfer: i === b.dranp }; }); z = 4.2; }
    else if (b.typ === 'emoji') { A.forEach((x, i) => { if (x) e[i] = { a: x.a, t: x.t }; }); g = this.beste(i => e[i] && e[i].a === 0 ? -e[i].t : null); z = 5; }
    else if (SPIELE[b.typ]) { const s = SPIELE[b.typ]; A.forEach((x, i) => { if (x) e[i] = { p: x.p }; }); if (s.art === 'mehr') l.forEach(i => { g[i] = e[i] && e[i].p !== null ? Math.max(-3, Math.min(5, e[i].p)) : 0; }); else if (s.art === 'best') g = this.beste(i => e[i] && e[i].p > (b.typ === 'sprint' ? 99 : 0) ? e[i].p : null); else g = this.beste(i => e[i] && e[i].p !== null ? -e[i].p : null); z = b.typ === 'sprint' ? 11 : b.typ === 'paare' ? 8 : 7; }
    b.punkte = b.typ === 'ko' || b.typ === 'bombe' ? b.leben.slice() : b.punkte.map((p, i) => p + g[i]); b.zeig = { e, g }; b.bis = null; const top = Math.max(...l.map(i => g[i])), vorn = l.filter(i => g[i] === top); if (vorn.length === 1) b.waehler = vorn[0]; /* Gewinner sucht das nächste Thema aus */ this.setz('bonus', z * Math.max(1, this.T));
  }
  beste(wert) { // zu zweit bekommt der Bessere 1 Punkt, sonst der Erste am meisten und der Letzte 0. Gleich gut heißt gleich viele Punkte
    const l = this.aktiv.filter(i => wert(i) !== null), viel = this.aktiv.length - 1, g = this.jeder(0); l.forEach(i => { g[i] = Math.max(0, viel - l.filter(k => wert(k) > wert(i)).length); }); return g;
  }
  bonusFertig() { // sieger: Nummer oder -1 bei Gleichstand, plus: Stufen für jeden
    const S = this.S, b = S.bonus, l = this.aktiv, top = Math.max(...l.map(i => b.punkte[i])), vorn = l.filter(i => b.punkte[i] === top); b.fertig = true; b.plus = this.jeder(0);
    if (vorn.length > 1) { b.sieger = -1; b.vorn = vorn; vorn.forEach(i => { b.plus[i] = 2; }); this.sag('bonusGleich'); }
    else { b.sieger = vorn[0]; b.vorn = vorn; b.plus[vorn[0]] = 4; S.sp[vorn[0]].st.bonus++; if (l.length > 2) { const rest = l.filter(i => i !== vorn[0]), zwei = Math.max(...rest.map(i => b.punkte[i])), z = rest.filter(i => b.punkte[i] === zwei); if (z.length === 1) b.plus[z[0]] = 2; } /* ab drei Spielern steigt auch der Zweite */ this.sag('bonusSieg', b.sieger); }
    this.setz('bonusende', 9);
  }
  bonusZug() { const S = this.S; this.ziehen(this.aktiv.filter(p => S.bonus.plus[p]).sort((a, b) => S.bonus.plus[b] - S.bonus.plus[a]).map(p => ({ p, nach: Math.max(S.sp[p].pos, Math.min(S.n - 1, S.sp[p].pos + S.bonus.plus[p])), grund: 'bonus' })), true); }
  automat(p) { // drei gleiche bringen 5 (Siebener 7), zwei gleiche 2, sonst 1 zum Trost
    const z = this.zufall(), a = this.wahlAus(AUTOMAT), b = this.wahlAus(AUTOMAT.filter(x => x !== a)), c = this.wahlAus(AUTOMAT.filter(x => x !== a && x !== b)), rollen = z < .12 ? [a, a, a] : z < .55 ? mischen([a, a, b], this.zufall) : [a, b, c];
    return { p, plus: z < .12 ? (a === '7️⃣' ? 7 : 5) : z < .55 ? 2 : 1, grund: 'automat', rollen };
  }

  sichern() { return JSON.stringify({ S: this.S, P: this.P }); }
  laden(t) { const o = JSON.parse(t); this.S = o.S; this.P = o.P; const S = this.S, l = this.jetzt() - (this.P.tick || this.jetzt()); if (l > 0) { if (S.pause) S.pause.seit = Math.min(S.pause.seit, this.jetzt()); else this.schieben(l); } this.P.tick = this.jetzt(); this.geaendert(); }
}
if (typeof module !== 'undefined') module.exports = { Motor, LAENGEN, LAENGEN3, LAENGEN4, LAENGEN5, BONUS_NAME };
