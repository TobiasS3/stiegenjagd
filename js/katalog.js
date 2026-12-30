/* Stiegenjagd – baut aus allen Quellen einen Fragenkatalog
   KATALOG[id] = {id, kat, stufe, art, frage, opt:[richtig, falsch, falsch, falsch], info, bild} */
const KATS = {
  GEO: { name: 'Erdkunde', farbe: '#2f7de1' },
  UNT: { name: 'Filme und Serien', farbe: '#e2509a' },
  HIS: { name: 'Geschichte', farbe: '#efb71f' },
  KUL: { name: 'Musik und Kultur', farbe: '#8a5bd6' },
  NAT: { name: 'Wissen und Technik', farbe: '#35a853' },
  SPO: { name: 'Sport und Gaming', farbe: '#f07a26' },
  NET: { name: 'Internet und Marken', farbe: '#0fb5b0' },
  ESS: { name: 'Essen und Trinken', farbe: '#d6453d' },
  // Fächer im HTL-Stockwerk
  NWT: { name: 'Netzwerktechnik', farbe: '#1fa8d8', htl: true },
  SYTB: { name: 'SYTB Betriebssysteme', farbe: '#e0792b', htl: true },
  SYTE: { name: 'SYTE Elektronik', farbe: '#c79a0a', htl: true },
  ITSI: { name: 'IT-Sicherheit', farbe: '#d83a56', htl: true },
  SEW: { name: 'Programmieren', farbe: '#7b5cf0', htl: true },
  MEDT: { name: 'Medientechnik', farbe: '#1fae7a', htl: true }
};
const HTL_FOLGE = ['NWT', 'SYTB', 'SYTE', 'ITSI', 'SEW', 'MEDT'];
const KAT_FOLGE = ['GEO', 'UNT', 'HIS', 'KUL', 'NAT', 'SPO', 'NET', 'ESS'];
const PUNKTE = [1, 3, 5, 10];

// Welche Fragen hinter welcher Zahl stecken: 5 mischt knifflig und schwer, 10 ist die Stufe 20 aus fragen.js
const TOPF = { 1: [1], 3: [3], 5: [5, 10], 10: [20] };
const KATALOG = {}, NACH_KAT = {};
[...KAT_FOLGE, ...HTL_FOLGE].forEach(k => { NACH_KAT[k] = { 1: [], 3: [], 5: [], 10: [], 20: [], 30: [] }; });

function hash(t) { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
// Zufall mit Startwert, damit beide Geräte dieselben falschen Antworten bekommen
function zufallAus(t) { let s = parseInt(hash(t), 36) || 1; return () => { s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909); s >>>= 0; return s / 4294967296; }; }
function mischen(a, z) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(z() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function dazu(f) {
  if (KATALOG[f.id]) { console.warn('Doppelte Frage:', f.frage); return; }
  KATALOG[f.id] = f; NACH_KAT[f.kat][f.stufe].push(f.id);
}

// Neues immer hinten anhängen: Die Geräte merken sich an der Nummer, was schon gespielt wurde
SCHNAPP.push(...HTL_SCHNAPP, ...SCHNAPP_MEHR, ...HTL_SCHNAPP2, ...SCHNAPP_MARKEN, ...SCHNAPP_ESSEN); GREIF.push(...GREIF_MEHR, ...GREIF_HTL2); SCHAETZEN.push(...SCHAETZEN_MEHR); BLITZ.push(...BLITZ_MEHR); REIHEN.push(...REIHEN_MEHR); FINDE.push(...FINDE_MEHR);
// Diese Fragen standen früher bei anderen Themen, jetzt gehören sie zu Essen und Trinken
const UMZUG = ['Womit gibt man die Schärfe von Chilis an?', 'Mit welcher Marmelade ist die Sachertorte gefüllt?', 'Was ist die Hauptzutat von Guacamole?', 'Aus welchem Fleisch ist ein echtes Wiener Schnitzel?', 'Aus welchem Land kommt Sushi?', 'Woraus macht man Falafel?', 'Welches Gewürz ist das teuerste der Welt?', 'Was gehört NICHT in originale Spaghetti Carbonara?', 'Aus welcher Sprache stammt „Schokolade“ ursprünglich?', 'Aus welchem Land kommt Poutine, also Pommes mit Käse und Bratensauce?', 'Welches Gewürz stammt von einer Orchidee?', 'Welche überraschende Zutat steckt in Worcestersauce?'];
(function bauen() {
  // 1. Textfragen
  let kat, stufe;
  (FRAGEN_TEXT + '\n' + HTL_TEXT + '\n' + HTL_TEXT2 + '\n' + FILM_TEXT + '\n' + MARKEN_TEXT + '\n' + ESSEN_TEXT + '\n' + ALLGEMEIN_TEXT).split('\n').forEach(z => {
    z = z.trim(); if (!z) return;
    if (z[0] === '#') { const t = z.slice(1).trim().split(' '); kat = t[0]; stufe = +t[1]; return; }
    const t = z.split('|').map(x => x.trim());
    if (t.length !== 6 && t.length !== 8) { console.warn('Zeile passt nicht:', z); return; }
    dazu({ id: 't' + hash(t[0]), kat: UMZUG.includes(t[0]) ? 'ESS' : kat, stufe, art: 'text', frage: t[0], opt: t.slice(1, -1), info: t[t.length - 1] });
  });
  // 2. Fotos
  BILDER.forEach(b => {
    const [pfad, klein, von, lizenz, k, s, frage, r, a, c, d, info] = b;
    dazu({ id: 'p' + hash(pfad), kat: k, stufe: s, art: 'foto', frage, opt: [r, a, c, d], info, bild: { pfad, klein, von, lizenz } });
  });
  // 3. Flaggen, Umrisse, markierte Länder
  const aehnlich = { nl: 'lu', lu: 'nl', ro: 'md', md: 'ro', ie: 'it', pl: 'id', id: 'pl', no: 'is', is: 'no', dk: 'no', si: 'sk', sk: 'si', rs: 'hr', hr: 'rs', au: 'nz', nz: 'au', ve: 'co', co: 'ec', ec: 've', sn: 'gh', gh: 'sn', jo: 'ae', ae: 'jo', bg: 'hu', hu: 'bg', bd: 'jp' };
  const name = {}; LAENDER.forEach(l => { name[l[0]] = l[1]; });
  const andere = (l, wozu) => {
    const z = zufallAus(wozu + l[0]);
    let p = mischen(LAENDER.filter(x => x[2] === l[2] && x[0] !== l[0]), z);
    if (wozu === 'm') p = p.filter(x => x[5]);
    if (p.length < 3) p = p.concat(mischen(LAENDER.filter(x => x[2] !== l[2]), z));
    let n = p.map(x => x[1]);
    if (wozu === 'f' && aehnlich[l[0]]) n = [name[aehnlich[l[0]]]].concat(n.filter(x => x !== name[aehnlich[l[0]]]));
    return n.slice(0, 3);
  };
  const region = { eu: 'europa', we: 'welt', sa: 'suedamerika', as: 'asien', af: 'afrika' };
  LAENDER.forEach(l => {
/* Länderflaggen gibt es nur noch für den GeoProfi */
    if (l[4] && UMRISSE[l[0]]) dazu({ id: 'u' + l[0], kat: 'GEO', stufe: l[4], art: 'umriss', land: l[0], frage: 'Welches Land hat diesen Umriss?', opt: [l[1], ...andere(l, 'u')], info: 'Gesucht war ' + l[1] + '.', bild: { umriss: l[0] } });
    if (l[5] && region[l[2]]) {
      const karte = l[0] === 'ca' || l[0] === 'au' || l[0] === 'nz' || l[0] === 'mx' || l[0] === 'cu' ? 'welt' : region[l[2]];
      if (KARTEN[karte].l[l[0]]) dazu({ id: 'm' + l[0], kat: 'GEO', stufe: l[5], art: 'karte', land: l[0], frage: 'Welches Land ist hier markiert?', opt: [l[1], ...andere(l, 'm')], info: 'Markiert war ' + l[1] + '.', bild: { karte, land: l[0] } });
    }
  });
  // GeoProfi: Tabellen, Flaggen und Einzelfragen (Stufe 30)
  PROFI_TABELLEN.forEach(([frage, info, text]) => {
    const l = text.split('|').map(z => { const i = z.includes('=') ? z.indexOf('=') : z.indexOf(' '); return [z.slice(0, i), z.slice(i + 1)]; });
    l.forEach(([x, y]) => { const q = frage.replace('{x}', x); dazu({ id: 'x' + hash(q), kat: 'GEO', stufe: 30, art: 'text', frage: q, opt: [y, ...mischen(l.map(e => e[1]).filter(e => e !== y), zufallAus(q)).slice(0, 5)], info: info.replaceAll('{x}', x).replaceAll('{y}', y) }); });
  });
  PROFI_FLAGGEN.forEach(([c, n]) => dazu({ id: 'y' + c, kat: 'GEO', stufe: 30, art: 'flagge', land: c, frage: 'Welches Land hat diese Flagge?', opt: [n, ...mischen(PROFI_FLAGGEN.map(e => e[1]).filter(e => e !== n), zufallAus('y' + c)).slice(0, 5)], info: 'Das ist die Flagge von ' + n + '.', bild: { datei: 'flaggen/' + c + '.svg' } }));
  PROFI_REGIONEN.forEach(([frage, info, text]) => { // Bundesländer, Regionen und Gebiete
    const l = text.split('|').map(z => { const i = z.indexOf(' '); return [z.slice(0, i), z.slice(i + 1)]; });
    l.forEach(([c, n]) => { const fern = c.includes('/'); dazu({ id: 'r' + hash(c), kat: 'GEO', stufe: 30, art: fern ? 'foto' : 'flagge', land: c, frage, opt: [n, ...mischen(l.map(e => e[1]).filter(e => e !== n), zufallAus('r' + c)).slice(0, 5)], info: 'Das ist ' + info.replace('{n}', n) + '.', bild: fern ? { pfad: c, klein: 1, von: 'Wikimedia Commons', lizenz: 'gemeinfrei' } : { datei: 'flaggen/' + c + '.svg' } }); });
  });
  PROFI_TEXT.trim().split('\n').forEach(z => { const t = z.split('|').map(x => x.trim()); if (t.length !== 8) { console.warn('GeoProfi-Zeile passt nicht:', z); return; } dazu({ id: 'z' + hash(t[0]), kat: 'GEO', stufe: 30, art: 'text', frage: t[0], opt: t.slice(1, 7), info: t[7] }); });
  // 4. Bundesländer
  const bl = { Burgenland: ['Burgenland', 1], Carinthia: ['Kärnten', 3], 'Lower Austria': ['Niederösterreich', 3], Salzburg: ['Salzburg', 1], Styria: ['Steiermark', 3], Tyrol: ['Tirol', 1], 'Upper Austria': ['Oberösterreich', 1], Vienna: ['Wien', 1], Vorarlberg: ['Vorarlberg', 1] };
  Object.keys(bl).forEach(k => {
    const alle = Object.values(bl).map(x => x[0]).filter(n => n !== bl[k][0]);
    dazu({ id: 'b' + hash(k), kat: 'GEO', stufe: bl[k][1], art: 'karte', land: 'at-' + k, frage: 'Welches Bundesland ist hier markiert?', opt: [bl[k][0], ...mischen(alle, zufallAus(k)).slice(0, 3)], info: 'Markiert war ' + bl[k][0] + '.', bild: { bundesland: k } });
  });
})();

function fotoAdresse(b, notfall) {
  if (notfall) return 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(b.pfad.slice(5)) + '?width=960';
  const [a, c, ...rest] = b.pfad.split('/'); const n = encodeURIComponent(rest.join('/'));
  return b.klein ? `https://upload.wikimedia.org/wikipedia/commons/${a}/${c}/${n}` : `https://thumb.wikimedia.org/wikipedia/commons/thumb/${a}/${c}/${n}/960px-${n}`;
}
// Entfernung zweier Punkte auf der Erde in Kilometern
function abstandKm(a, b) { const r = Math.PI / 180, x = Math.sin((b[0] - a[0]) * r / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin((b[1] - a[1]) * r / 2) ** 2; return 12742 * Math.asin(Math.min(1, Math.sqrt(x))); }

if (typeof module !== 'undefined') module.exports = { KATS, KAT_FOLGE, PUNKTE, KATALOG, NACH_KAT, hash, mischen, abstandKm, SCHAETZEN, ORTE, BLITZ, REIHEN, FINDE };
