/* Stiegenjagd – die Wandbilder der Welten, live auf ein Canvas gemalt (keine Bilddateien nötig).
   Jedes Bild ist 1024×1024 groß und lässt sich nahtlos aneinanderreihen. */
export const WELT = [
  { name: 'Keller', a: '#ff8a1f', b: '#ffd23f', dunst: '#190a12', stein: '#3a1626', teil: '#ffb347' },
  { name: 'Neon-Disco', a: '#ff2fd0', b: '#21e6ff', dunst: '#17052e', stein: '#35105a', teil: '#ff8df0' },
  { name: 'HTL-Höllenlabor', a: '#ff4a1c', b: '#ffd23f', dunst: '#1d0503', stein: '#5e1509', teil: '#ffb06b' },
  { name: 'Dschungel', a: '#2bff88', b: '#c8ff3d', dunst: '#03200f', stein: '#0c4128', teil: '#d7ff70' },
  { name: 'Eispalast', a: '#4fd8ff', b: '#e6fbff', dunst: '#062445', stein: '#13508a', teil: '#ffffff' },
  { name: 'Weltall', a: '#a66bff', b: '#ffcf3d', dunst: '#08051f', stein: '#2a1a6b', teil: '#ffffff' },
  { name: 'Dopamin-Reich', a: '#ffd23f', b: '#ff2fd0', dunst: '#2b0a2a', stein: '#8a5200', teil: '#fff3b0' }
];
const ALLE = WELT.slice();
// Das Dopamin-Reich ist immer der letzte Stock, egal wie viele Welten die Partie hat
export function weltenOrdnen(k) { WELT.length = 0; WELT.push(...ALLE.slice(0, k), ALLE[ALLE.length - 1]); }
const G = 1024;
let z = 1; const zu = () => (z = (z * 16807) % 2147483647) / 2147483647, zw = (a, b) => a + zu() * (b - a);

function rund(g, x, y, r, mal) { // am Rand auch auf der Gegenseite malen, damit keine Naht entsteht
  for (const dx of [-G, 0, G]) for (const dy of [-G, 0, G]) if (x + dx > -r && x + dx < G + r && y + dy > -r && y + dy < G + r) { g.save(); g.translate(x + dx, y + dy); mal(g); g.restore(); }
}
function neon(g, farbe, dick, pfad) { // Leuchtröhre: weicher Schein, Farbe, heller Kern
  g.lineCap = g.lineJoin = 'round'; g.beginPath(); pfad(g); g.strokeStyle = farbe;
  g.globalAlpha = .13; g.lineWidth = dick * 6; g.stroke(); g.lineWidth = dick * 3.6; g.stroke(); g.globalAlpha = .3; g.lineWidth = dick * 2; g.stroke();
  g.globalAlpha = 1; g.lineWidth = dick; g.stroke(); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = dick * .35; g.stroke();
}
function schein(g, x, y, r, farbe, staerke = .5) { rund(g, x, y, r, g => { const v = g.createRadialGradient(0, 0, 0, 0, 0, r); v.addColorStop(0, farbe); v.addColorStop(1, 'rgba(0,0,0,0)'); g.globalCompositeOperation = 'lighter'; g.globalAlpha = staerke; g.fillStyle = v; g.fillRect(-r, -r, r * 2, r * 2); }); }
const stern = (g, r, n = 5, q = .45) => { for (let i = 0; i <= n * 2; i++) { const w = i * Math.PI / n - Math.PI / 2, s = i % 2 ? r * q : r; g[i ? 'lineTo' : 'moveTo'](Math.cos(w) * s, Math.sin(w) * s); } };

const MALE = [
  g => { // Keller: Ziegel, Rohre und Leuchtschilder
    for (let y = 0; y < 32; y++) for (let x = -1; x < 16; x++) { const v = zu(); g.fillStyle = `hsl(${338 + v * 26},${38 + v * 16}%,${10 + v * 8}%)`; g.fillRect(x * 64 + (y % 2) * 32 + 2, y * 32 + 2, 60, 28); }
    schein(g, 220, 300, 330, '#ff7a1a', .55); schein(g, 760, 760, 360, '#ff3d6e', .45); schein(g, 800, 200, 260, '#ffb347', .4);
    [[118, '#5b2f3c'], [900, '#4b2a45']].forEach(([x, f]) => { const v = g.createLinearGradient(x - 26, 0, x + 26, 0); v.addColorStop(0, '#1a0a12'); v.addColorStop(.35, f); v.addColorStop(.5, '#b9788a'); v.addColorStop(1, '#14070d'); g.fillStyle = v; g.fillRect(x - 26, 0, 52, G); for (let y = 90; y < G; y += 256) { g.fillStyle = '#2b1019'; g.fillRect(x - 34, y, 68, 26); g.fillStyle = '#ffb347'; g.fillRect(x - 34, y + 11, 68, 4); } });
    rund(g, 330, 330, 200, g => neon(g, '#ff8a1f', 9, g => { g.moveTo(-90, 60); g.lineTo(0, -70); g.lineTo(90, 60); g.moveTo(-90, 120); g.lineTo(0, -10); g.lineTo(90, 120); }));
    rund(g, 700, 250, 200, g => { neon(g, '#ffd23f', 8, g => { g.moveTo(30, -110); g.lineTo(-45, 15); g.lineTo(5, 15); g.lineTo(-25, 110); g.lineTo(60, -25); g.lineTo(8, -25); g.closePath(); }); });
    rund(g, 560, 760, 240, g => { neon(g, '#ff3d6e', 9, g => { g.arc(0, 0, 105, 0, 7); }); neon(g, '#ffd23f', 7, g => { g.moveTo(-38, -32); g.arc(0, -32, 38, Math.PI, .6); g.lineTo(2, 22); g.moveTo(2, 58); g.lineTo(2, 60); }); });
    rund(g, 250, 830, 160, g => neon(g, '#21e6ff', 7, g => { g.rect(-70, -46, 140, 92); g.moveTo(-40, 0); g.lineTo(-10, 0); g.moveTo(-25, -15); g.lineTo(-25, 15); g.moveTo(28, 8); g.arc(24, 8, 5, 0, 7); g.moveTo(52, -8); g.arc(47, -8, 5, 0, 7); }));
  },
  g => { // Neon-Disco: Equalizer, Platten, Noten, Lichtstreifen
    const v = g.createLinearGradient(0, 0, 0, G); v.addColorStop(0, '#2a0850'); v.addColorStop(.5, '#4a0d6e'); v.addColorStop(1, '#2a0850'); g.fillStyle = v; g.fillRect(0, 0, G, G);
    for (let i = 0; i < 8; i++) { g.globalAlpha = .12; g.fillStyle = i % 2 ? '#21e6ff' : '#ff2fd0'; g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128 + 60, 0); g.lineTo(i * 128 + 60, G); g.lineTo(i * 128, G); g.fill(); } g.globalAlpha = 1;
    [0, 512].forEach(o => { for (let i = 0; i < 32; i++) { const h = 3 + Math.floor(Math.abs(Math.sin(i * .7 + o)) * 7 + zu() * 3); for (let k = 0; k < h; k++) { g.fillStyle = `hsl(${310 - k * 13},100%,${62 - k}%)`; g.globalAlpha = .9; g.fillRect(i * 32 + 4, o + 500 - k * 16, 24, 11); } } }); g.globalAlpha = 1;
    schein(g, 250, 200, 300, '#ff2fd0', .5); schein(g, 760, 700, 340, '#21e6ff', .45); schein(g, 780, 130, 240, '#7a3dff', .6);
    [[230, 170, '#ff2fd0'], [770, 690, '#21e6ff']].forEach(([x, y, f]) => rund(g, x, y, 200, g => { g.fillStyle = '#0c0318'; g.beginPath(); g.arc(0, 0, 118, 0, 7); g.fill(); for (let r = 50; r < 112; r += 12) { g.strokeStyle = 'rgba(255,255,255,.13)'; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); } neon(g, f, 8, g => g.arc(0, 0, 120, 0, 7)); g.fillStyle = f; g.beginPath(); g.arc(0, 0, 36, 0, 7); g.fill(); g.fillStyle = '#0c0318'; g.beginPath(); g.arc(0, 0, 7, 0, 7); g.fill(); }));
    rund(g, 740, 170, 170, g => neon(g, '#ffe23f', 9, g => { g.moveTo(-40, 70); g.lineTo(-40, -70); g.lineTo(60, -95); g.lineTo(60, 45); g.moveTo(-40, 70); g.ellipse(-64, 72, 24, 17, -.3, 0, 7); g.moveTo(60, 45); g.ellipse(36, 47, 24, 17, -.3, 0, 7); }));
    rund(g, 270, 690, 170, g => { neon(g, '#ff2fd0', 9, g => { g.moveTo(0, 80); g.bezierCurveTo(-130, -10, -80, -105, 0, -42); g.bezierCurveTo(80, -105, 130, -10, 0, 80); }); });
    for (let i = 0; i < 16; i++) rund(g, zu() * G, zu() * G, 40, g => { g.fillStyle = zu() < .5 ? '#fff' : '#ffe23f'; g.beginPath(); stern(g, zw(6, 17), 4, .25); g.fill(); });
  },
  g => { // HTL-Höllenlabor: glühende Platine, Chips, Terminal, Serverschrank und Flammen
    const v = g.createLinearGradient(0, 0, 0, G); v.addColorStop(0, '#250603'); v.addColorStop(.5, '#5a1408'); v.addColorStop(1, '#250603'); g.fillStyle = v; g.fillRect(0, 0, G, G);
    schein(g, 260, 260, 330, '#ff5a1f', .4); schein(g, 780, 720, 340, '#ff2a3a', .45); schein(g, 780, 160, 230, '#ff9d2e', .4);
    g.lineJoin = g.lineCap = 'round'; for (let i = 0; i < 74; i++) { const x = Math.floor(zu() * 32) * 32, y = Math.floor(zu() * 32) * 32, l = zw(60, 260), d = zu() < .5 ? 1 : -1, f = ['#d8431c', '#9c2a12', '#ff7a2a', '#ffb52e'][i % 4]; rund(g, x, y, 380, g => { g.strokeStyle = g.fillStyle = f; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 0); g.lineTo(l, 0); g.lineTo(l + 40, 40 * d); g.lineTo(l + 40, 100 * d); g.stroke(); [[0, 0], [l + 40, 100 * d]].forEach(p => { g.beginPath(); g.arc(p[0], p[1], 9, 0, 7); g.fill(); g.fillStyle = '#250603'; g.beginPath(); g.arc(p[0], p[1], 4, 0, 7); g.fill(); g.fillStyle = f; }); }); }
    const chip = (x, y, w, t, f) => rund(g, x, y, w, g => { g.fillStyle = '#b8c8cc'; for (let k = -3; k <= 3; k++) { const q = k * w * .13; g.fillRect(q - 5, -w * .62, 10, w * 1.24); g.fillRect(-w * .62, q - 5, w * 1.24, 10); } g.fillStyle = '#1a0704'; g.fillRect(-w / 2, -w / 2, w, w); neon(g, f, 6, g => g.rect(-w * .4, -w * .4, w * .8, w * .8)); g.fillStyle = '#fff'; g.font = `800 ${w * .26}px Anybody, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 0, 4); });
    chip(240, 240, 190, 'CPU', '#ff5a1f'); chip(820, 830, 170, 'HTL', '#ff9d2e');
    rund(g, 690, 270, 260, g => { g.fillStyle = '#120302'; g.beginPath(); g.roundRect(-200, -130, 400, 260, 18); g.fill(); neon(g, '#ff5a1f', 6, g => g.roundRect(-200, -130, 400, 260, 18)); ['#ff5f57', '#febc2e', '#28c840'].forEach((f, i) => { g.fillStyle = f; g.beginPath(); g.arc(-172 + i * 28, -104, 8, 0, 7); g.fill(); }); g.font = '700 27px monospace'; g.textAlign = 'left'; [['$ ping hoelle.local', '#ffb06b'], ['666 bytes: 0,1 ms', '#ffe6d6'], ['$ chmod 755 stiege', '#ffb06b'], ['$ ./hinauf.sh _', '#ffd23f']].forEach(([t, f], i) => { g.fillStyle = f; g.fillText(t, -175, -52 + i * 42); }); });
    rund(g, 250, 740, 230, g => { g.fillStyle = '#1a0605'; g.fillRect(-120, -180, 240, 360); neon(g, '#ff2a3a', 6, g => g.rect(-120, -180, 240, 360)); for (let k = 0; k < 7; k++) { g.fillStyle = '#3d100a'; g.fillRect(-104, -164 + k * 48, 208, 38); for (let q = 0; q < 6; q++) { g.fillStyle = ['#ff5a1f', '#ff5a1f', '#ff9d2e', '#ffd23f'][(k * 3 + q * 5) % 4]; g.fillRect(-92 + q * 20, -150 + k * 48, 11, 11); } g.fillStyle = '#2a0a06'; g.fillRect(38, -154 + k * 48, 56, 18); } });
    rund(g, 560, 700, 170, g => { neon(g, '#ff9d2e', 11, g => { g.moveTo(-60, -60); g.lineTo(-115, 0); g.lineTo(-60, 60); g.moveTo(60, -60); g.lineTo(115, 0); g.lineTo(60, 60); g.moveTo(28, -85); g.lineTo(-28, 85); }); });
    rund(g, 520, 960, 130, g => neon(g, '#ffd23f', 9, g => { for (const q of [34, 68, 102]) { g.moveTo(-q * .72, -q * .69); g.arc(0, 0, q, -2.38, -.76); } g.moveTo(5, 0); g.arc(0, 0, 5, 0, 7); }));
    // Flammen züngeln von unten herauf, dazu ein kleiner Teufel
    [['#7a1206', 330, 150], ['#e0340f', 250, 118], ['#ff8a1f', 170, 90], ['#ffd23f', 95, 58]].forEach(([f, h, b], e) => { for (let x = 0; x < G; x += b * .8) rund(g, x + e * 23, G, h + 40, g => { const q = h * zw(.6, 1), s = zw(-.35, .35) * b; g.fillStyle = f; g.globalAlpha = .9; g.beginPath(); g.moveTo(-b * .6, 8); g.quadraticCurveTo(-b * .7, -q * .45, s, -q); g.quadraticCurveTo(b * .25, -q * .5, b * .6, 8); g.fill(); }); });
    [0, G].forEach(y => { g.fillStyle = '#2a0a06'; g.fillRect(0, y - 26, G, 52); g.fillStyle = '#5a1a10'; for (let x = 0; x < G; x += 128) g.fillRect(x, y - 34, 22, 68); neon(g, '#ff5a1f', 7, g => { g.moveTo(0, y - 24); g.lineTo(G, y - 24); g.moveTo(0, y + 24); g.lineTo(G, y + 24); }); }); /* Brennerrohr, aus dem die Flammen kommen */
    rund(g, 480, 480, 150, g => { neon(g, '#ff2a3a', 10, g => { g.arc(0, 0, 70, 0, 7); g.moveTo(-58, -40); g.quadraticCurveTo(-92, -70, -80, -116); g.quadraticCurveTo(-52, -96, -26, -66); g.moveTo(58, -40); g.quadraticCurveTo(92, -70, 80, -116); g.quadraticCurveTo(52, -96, 26, -66); }); neon(g, '#ffd23f', 8, g => { g.moveTo(-40, -22); g.lineTo(-14, -8); g.moveTo(40, -22); g.lineTo(14, -8); g.moveTo(-34, 18); g.quadraticCurveTo(0, 58, 34, 18); }); });
  },
  g => { // Dschungel: Blätter in Schichten, Lianen, Leuchtpilze, Augen
    const v = g.createLinearGradient(0, 0, 0, G); v.addColorStop(0, '#04301c'); v.addColorStop(.5, '#0a5a34'); v.addColorStop(1, '#04301c'); g.fillStyle = v; g.fillRect(0, 0, G, G);
    schein(g, 300, 260, 340, '#2bff88', .4); schein(g, 800, 700, 340, '#c8ff3d', .32); schein(g, 720, 160, 220, '#21e6ff', .3);
    const blatt = (g, l, b, f, rand) => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(b, l * .4, 0, l); g.quadraticCurveTo(-b, l * .4, 0, 0); g.fillStyle = f; g.fill(); if (rand) { g.strokeStyle = rand; g.lineWidth = 3; g.stroke(); g.beginPath(); g.moveTo(0, 8); g.lineTo(0, l * .9); g.lineWidth = 2; g.stroke(); } };
    [['#063d22', null, 46, 190], ['#0b6638', null, 34, 160], ['#0f8a48', '#2bff88', 17, 150]].forEach(([f, r, n, l]) => { for (let i = 0; i < n; i++) { const x = zu() * G, y = zu() * G, w = zu() * 6.3; rund(g, x, y, l + 20, g => { for (let k = -2; k <= 2; k++) { g.save(); g.rotate(w + k * .42); blatt(g, l * (1 - Math.abs(k) * .14), l * .28, f, r); g.restore(); } }); } });
    [90, 420, 690, 930].forEach((x, i) => { g.strokeStyle = i % 2 ? '#7dff9f' : '#0a7a3f'; g.lineWidth = 7; g.beginPath(); for (let y = -20; y <= G + 20; y += 16) g.lineTo(x + Math.sin(y / G * Math.PI * 4 + i) * 26, y); g.stroke(); });
    [[210, 560, '#ff5ec4'], [600, 880, '#21e6ff'], [860, 380, '#ffd23f'], [500, 330, '#ff5ec4']].forEach(([x, y, f]) => { schein(g, x, y, 130, f, .7); rund(g, x, y, 90, g => { g.fillStyle = '#eafff0'; g.beginPath(); g.roundRect(-13, 0, 26, 56, 10); g.fill(); g.fillStyle = f; g.beginPath(); g.arc(0, 6, 52, Math.PI, 0); g.fill(); g.fillStyle = '#fff'; [[-26, -12, 7], [4, -26, 9], [28, -8, 6]].forEach(p => { g.beginPath(); g.arc(p[0], p[1], p[2], 0, 7); g.fill(); }); }); });
    [[330, 120], [780, 560], [120, 860]].forEach(([x, y]) => rund(g, x, y, 60, g => { g.fillStyle = '#021a0d'; g.beginPath(); g.ellipse(0, 0, 52, 30, 0, 0, 7); g.fill(); [-22, 22].forEach(s => { g.fillStyle = '#ffe23f'; g.beginPath(); g.ellipse(s, 0, 15, 17, 0, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.ellipse(s, 0, 4, 13, 0, 0, 7); g.fill(); }); }));
  },
  g => { // Eispalast: Kristalle, Schneeflocken, Eiszapfen
    const v = g.createLinearGradient(0, 0, 0, G); v.addColorStop(0, '#0a3a74'); v.addColorStop(.5, '#1a78c2'); v.addColorStop(1, '#0a3a74'); g.fillStyle = v; g.fillRect(0, 0, G, G);
    for (let i = 0; i < 70; i++) { const x = zu() * G, y = zu() * G, r = zw(60, 190), w = zu() * 6.3; rund(g, x, y, r, g => { g.rotate(w); g.globalAlpha = .16; g.fillStyle = ['#ffffff', '#7fe3ff', '#0b4a92'][i % 3]; g.beginPath(); g.moveTo(-r, 0); g.lineTo(-r * .2, -r * .5); g.lineTo(r, -r * .1); g.lineTo(r * .1, r * .55); g.fill(); }); }
    schein(g, 280, 300, 330, '#9beaff', .5); schein(g, 780, 760, 330, '#b48cff', .4);
    [0, 512].forEach(o => { for (let i = 0; i < 22; i++) { const x = i * 46.5, l = zw(50, 170); g.fillStyle = 'rgba(225,250,255,.75)'; g.beginPath(); g.moveTo(x, o); g.lineTo(x + 34, o); g.lineTo(x + 17, o + l); g.fill(); g.fillStyle = 'rgba(120,215,255,.8)'; g.beginPath(); g.moveTo(x + 17, o); g.lineTo(x + 34, o); g.lineTo(x + 17, o + l); g.fill(); } g.fillStyle = '#f4fdff'; g.fillRect(0, o - 9, G, 18); });
    const flocke = (x, y, r, f, d) => rund(g, x, y, r * 1.5, g => neon(g, f, d, g => { for (let i = 0; i < 6; i++) { const w = i * Math.PI / 3, c = Math.cos(w), s = Math.sin(w); g.moveTo(0, 0); g.lineTo(c * r, s * r); for (const t of [.45, .72]) for (const q of [-.6, .6]) { g.moveTo(c * r * t, s * r * t); g.lineTo(c * r * t + Math.cos(w + q) * r * .26, s * r * t + Math.sin(w + q) * r * .26); } } }));
    flocke(250, 330, 105, '#e6fbff', 8); flocke(770, 360, 80, '#4fd8ff', 7); flocke(500, 800, 115, '#b48cff', 8); flocke(900, 860, 66, '#e6fbff', 6); flocke(80, 760, 60, '#4fd8ff', 6);
    for (let i = 0; i < 110; i++) { g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc(zu() * G, zu() * G, zw(1.5, 5), 0, 7); g.fill(); }
  },
  g => { // Weltall: Nebel, Sterne, Planeten, Rakete
    g.fillStyle = '#0a0628'; g.fillRect(0, 0, G, G);
    [['#5a1fd1', 250, 300, 420, .8], ['#d1208f', 700, 620, 400, .6], ['#1f6bd1', 820, 150, 360, .7], ['#1fb8c9', 180, 850, 320, .5]].forEach(([f, x, y, r, s]) => schein(g, x, y, r, f, s));
    for (let i = 0; i < 420; i++) { g.globalAlpha = zw(.35, 1); g.fillStyle = ['#fff', '#fff', '#ffe9a8', '#a9d8ff'][i % 4]; const r = zw(.8, 2.8); g.beginPath(); g.arc(zu() * G, zu() * G, r, 0, 7); g.fill(); } g.globalAlpha = 1;
    for (let i = 0; i < 12; i++) rund(g, zu() * G, zu() * G, 40, g => { g.fillStyle = '#fff'; g.beginPath(); stern(g, zw(12, 28), 4, .13); g.fill(); });
    const planet = (x, y, r, a, b, ring) => { schein(g, x, y, r * 2, a, .4); rund(g, x, y, r * 2, g => { const v = g.createRadialGradient(-r * .4, -r * .4, r * .1, 0, 0, r * 1.1); v.addColorStop(0, '#fff'); v.addColorStop(.25, a); v.addColorStop(1, b); const rg = o => { g.save(); g.rotate(-.35); g.scale(1, .28); g.lineWidth = r * .26; g.strokeStyle = ring; g.beginPath(); g.arc(0, 0, r * 1.55, o ? 0 : Math.PI, o ? Math.PI : Math.PI * 2); g.stroke(); g.restore(); }; if (ring) rg(0); g.fillStyle = v; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.save(); g.clip(); g.globalAlpha = .25; g.fillStyle = b; for (let k = -2; k < 3; k++) { g.beginPath(); g.ellipse(0, k * r * .42, r * 1.1, r * .09, .2, 0, 7); g.fill(); } g.restore(); if (ring) rg(1); }); };
    planet(260, 260, 95, '#ffb347', '#b3341f', 'rgba(255,226,160,.85)'); planet(790, 720, 120, '#7a5cff', '#1c0c66', null); planet(700, 200, 48, '#2bffb0', '#064a5a', null); planet(150, 760, 62, '#ff5ec4', '#5a0a4a', 'rgba(255,190,240,.7)');
    rund(g, 500, 520, 160, g => { g.rotate(.6); g.fillStyle = '#ff8a1f'; g.beginPath(); g.moveTo(-22, 78); g.lineTo(0, 150); g.lineTo(22, 78); g.fill(); g.fillStyle = '#ffe23f'; g.beginPath(); g.moveTo(-11, 78); g.lineTo(0, 118); g.lineTo(11, 78); g.fill(); g.fillStyle = '#ff3d6e'; g.beginPath(); g.moveTo(-34, 20); g.lineTo(-68, 82); g.lineTo(-24, 76); g.moveTo(34, 20); g.lineTo(68, 82); g.lineTo(24, 76); g.fill(); g.fillStyle = '#f1f0ff'; g.beginPath(); g.moveTo(0, -110); g.quadraticCurveTo(52, -30, 32, 80); g.lineTo(-32, 80); g.quadraticCurveTo(-52, -30, 0, -110); g.fill(); g.fillStyle = '#21c4ff'; g.beginPath(); g.arc(0, -14, 19, 0, 7); g.fill(); g.strokeStyle = '#6b5cff'; g.lineWidth = 6; g.stroke(); });
  },
  g => { // Dopamin-Reich: goldener Palast mit Strahlen, Siebenern, Kronen, Edelsteinen und Lampenketten
    const v = g.createLinearGradient(0, 0, 0, G); v.addColorStop(0, '#4a0a4e'); v.addColorStop(.5, '#a01a6a'); v.addColorStop(1, '#4a0a4e'); g.fillStyle = v; g.fillRect(0, 0, G, G);
    [[256, 256, 560], [768, 768, 560]].forEach(([x, y, r]) => rund(g, x, y, r, g => { for (let i = 0; i < 20; i++) { const w = i * Math.PI / 10; g.globalAlpha = i % 2 ? .06 : .3; g.fillStyle = i % 4 ? '#ffb70f' : '#ffe78a'; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, r, w, w + Math.PI / 10); g.fill(); } }));
    schein(g, 256, 256, 330, '#ffd23f', .6); schein(g, 768, 768, 330, '#ffd23f', .55); schein(g, 790, 230, 280, '#ff2fd0', .6); schein(g, 230, 790, 280, '#21e6ff', .4);
    [0, 512].forEach(x => { const q = g.createLinearGradient(x - 34, 0, x + 34, 0); q.addColorStop(0, '#6b3a00'); q.addColorStop(.3, '#fff0a0'); q.addColorStop(.55, '#e09a12'); q.addColorStop(1, '#5a2e00'); for (const d of [0, G]) { if (x && d) continue; g.fillStyle = q; g.save(); g.translate(d, 0); g.fillRect(x - 34, 0, 68, G); g.fillStyle = 'rgba(90,46,0,.5)'; for (const k of [-17, 0, 17]) g.fillRect(x + k - 2, 0, 4, G); g.restore(); } });
    rund(g, 256, 256, 260, g => { g.fillStyle = '#c40f3e'; g.strokeStyle = '#ffd23f'; g.lineWidth = 18; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-95, -125); g.lineTo(105, -125); g.lineTo(105, -75); g.lineTo(20, 135); g.lineTo(-55, 135); g.lineTo(30, -60); g.lineTo(-95, -60); g.closePath(); g.stroke(); g.fill(); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 5; g.beginPath(); g.moveTo(-82, -110); g.lineTo(88, -110); g.stroke(); });
    rund(g, 768, 768, 260, g => { const q = g.createLinearGradient(0, -110, 0, 110); q.addColorStop(0, '#fff6c2'); q.addColorStop(.5, '#ffc928'); q.addColorStop(1, '#c07400'); g.fillStyle = q; g.beginPath(); g.moveTo(-130, 95); g.lineTo(-150, -70); g.lineTo(-70, 10); g.lineTo(0, -125); g.lineTo(70, 10); g.lineTo(150, -70); g.lineTo(130, 95); g.closePath(); g.fill(); g.strokeStyle = '#fff6c2'; g.lineWidth = 6; g.stroke(); [['#ff2fd0', -75], ['#21e6ff', 0], ['#ff2fd0', 75]].forEach(([f, x]) => { g.fillStyle = f; g.beginPath(); g.arc(x, 62, 19, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.arc(x - 6, 56, 6, 0, 7); g.fill(); }); });
    const juwel = (x, y, r, f, h) => rund(g, x, y, r * 1.5, g => { g.fillStyle = f; g.beginPath(); g.moveTo(-r, -r * .3); g.lineTo(-r * .55, -r * .8); g.lineTo(r * .55, -r * .8); g.lineTo(r, -r * .3); g.lineTo(0, r); g.closePath(); g.fill(); g.fillStyle = h; g.beginPath(); g.moveTo(-r * .4, -r * .3); g.lineTo(0, -r * .8); g.lineTo(r * .4, -r * .3); g.lineTo(0, r); g.closePath(); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 5; g.beginPath(); g.moveTo(-r, -r * .3); g.lineTo(r, -r * .3); g.stroke(); });
    juwel(770, 250, 118, '#17b8ff', '#a8efff'); juwel(250, 790, 118, '#ff2fd0', '#ffb3ef'); juwel(640, 90, 40, '#1fe07a', '#b6ffd6'); juwel(910, 440, 44, '#ff3d5e', '#ffc0ca'); juwel(110, 590, 40, '#ffd23f', '#fff6c2');
    [500, 1012].forEach(y => { g.fillStyle = '#c07400'; g.fillRect(0, y - 14, G, 40); g.fillStyle = '#ffd23f'; g.fillRect(0, y - 14, G, 5); for (let x = 16; x < G; x += 32) { const an = (x / 32 | 0) % 2; g.fillStyle = an ? '#fffbe0' : '#ff7ae0'; g.beginPath(); g.arc(x, y + 7, 9, 0, 7); g.fill(); } });
    for (let i = 0; i < 34; i++) rund(g, zu() * G, zu() * G, 34, g => { g.fillStyle = zu() < .6 ? '#fff' : '#ffe78a'; g.beginPath(); stern(g, zw(9, 24), 4, .16); g.fill(); });
  }
];
export function wandbild(i) { const c = document.createElement('canvas'); c.width = c.height = G; const g = c.getContext('2d'); z = 77 + i * 1013; MALE[i === WELT.length - 1 ? MALE.length - 1 : i](g); return c; }
export { neon };
