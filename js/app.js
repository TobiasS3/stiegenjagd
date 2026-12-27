/* Stiegenjagd – Oberfläche: zeigt immer genau den Spielstand an, den der Host verschickt */
import Buehne from './buehne.js?v=20261228e';

const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
const esc = t => String(t).replace(/[&<>"']/g, z => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[z]));
const zahl = n => Number(n).toLocaleString('de-AT');
const speicher = { hol(k) { try { return JSON.parse(localStorage.getItem('sj_' + k)); } catch (e) { return null; } }, setz(k, v) { try { localStorage.setItem('sj_' + k, JSON.stringify(v)); } catch (e) { } }, weg(k) { try { localStorage.removeItem('sj_' + k); } catch (e) { } } };
const SF = ['var(--p0)', 'var(--p1)'], hud = $('#hud'), app = $('#app'), tafel = $('#tafel'), blase = $('#blase'), decke = $('#decke'), fenster = $('#fenster');
const G = { rolle: null, ich: 0, S: null, motor: null, versatz: 0, hostDa: 0, id: speicher.hol('id') || Netz.zufallsId(), offen: new Map(), k: 0, key: '', panel: null, puffer: {}, kaputt: new Set(), pos: [0, 0], sprach: '' };
speicher.setz('id', G.id); if (Netz.local) G.id = sessionStorage.sjid || (sessionStorage.sjid = Netz.zufallsId());
const jetzt = () => Date.now() + G.versatz;
const vib = m => { try { Ton.an.effekte && navigator.vibrate && navigator.vibrate(m); } catch (e) { } };

/* ---------- Verbindung ---------- */
function hostStarten(name, alt) {
  G.rolle = 'host'; G.ich = 0; G.versatz = 0; G.key = ''; const code = alt ? alt.code : Netz.codeMachen();
  G.motor = new Motor({ melden: S => { const t = JSON.stringify(S); empfangen(JSON.parse(t)); Netz.raus({ t: 'S', S }); sichern(); } });
  Netz.beiNachricht = hostNachricht; Netz.beiStatus = () => statusZeigen(); Netz.start(code, true, G.id);
  if (alt) { G.motor.laden(alt.stand); if (G.motor.S.sp[1]) { G.motor.S.sp[1].da = true; G.gastDa = Date.now(); } }
  else { G.motor.P.benutzt = speicher.hol('benutzt') || []; G.motor.neu(code, { id: G.id, name }); }
  taktStarten(); wachBleiben();
}
let sicherT = 0;
function sichern(sofort) { clearTimeout(sicherT); const mach = () => { if (!G.motor || !G.motor.S) return; speicher.setz('host', { code: G.motor.S.code, wann: Date.now(), stand: G.motor.sichern() }); speicher.setz('benutzt', G.motor.P.benutzt.slice(-1500)); }; sofort ? mach() : sicherT = setTimeout(mach, 250); }
function hostNachricht(m) {
  const M = G.motor, S = M.S, istGast = S.sp[1] && S.sp[1].id === m.von;
  if (m.t === 'hallo') { const r = M.beitreten({ id: m.von, name: m.name, benutzt: m.benutzt }); if (r === 'voll') return Netz.raus({ t: 'voll', fuer: m.von }); G.gastDa = Date.now(); if (m.k) Ton.spiel('waehlen'); return; }
  if (!istGast) return; G.gastDa = Date.now();
  if (m.t === 'ping') { if (!S.sp[1].da) M.wiederDa(1); Netz.raus({ t: 'pong', z: m.z, jetzt: Date.now(), rev: S.rev }); if (m.rev !== S.rev || m.ep !== S.epoche) Netz.raus({ t: 'S', S: M.S }); }
  if (m.t === 'a') { Netz.raus({ t: 'ack', k: m.k }); const s = 'g' + m.k; if (G.offen.has(s)) return; G.offen.set(s, 1); if (G.offen.size > 300) G.offen.delete(G.offen.keys().next().value); M.aktion(1, m.a); }
  if (m.t === 'gruss') grussZeigen(1, m.e);
  if (m.t === 'tschuess') { G.gastDa = 0; M.weg(1); }
}
function gastStarten(code, name) {
  G.rolle = 'gast'; G.ich = 1; G.S = null; G.key = ''; G.hostDa = Date.now(); G.suche = Date.now(); G.abgelehnt = false; speicher.setz('gast', { code, wann: Date.now() });
  const hallo = () => Netz.raus({ t: 'hallo', name, benutzt: (speicher.hol('benutzt') || []).slice(-900), k: 1 });
  Netz.beiNachricht = m => {
    if (m.t === 'voll' && m.fuer === G.id) { G.abgelehnt = true; Netz.stop(); return startSeite('Diese Lobby ist schon voll. Lass dir einen neuen Link schicken.'); }
    if (m.t === 'S') { G.hostDa = Date.now(); if (!m.S.sp[1] || m.S.sp[1].id !== G.id) return; if (G.S && m.S.epoche === G.S.epoche && m.S.rev < G.S.rev) return; if (m.S.v !== 3) { if (!sessionStorage.sjneu3) { sessionStorage.sjneu3 = 1; location.reload(); } return; } empfangen(m.S); }
    if (m.t === 'pong') { G.hostDa = Date.now(); const l = Date.now() - m.z; if (l < 4000) { const v = m.jetzt + l / 2 - Date.now(); if (G.lauf === undefined || l <= G.lauf + 40) { G.versatz = v; G.lauf = l; } else G.lauf += 8; } }
    if (m.t === 'ack') G.offen.delete(m.k);
    if (m.t === 'gruss') { G.hostDa = Date.now(); grussZeigen(0, m.e); }
  };
  Netz.beiStatus = an => { if (an) hallo(); statusZeigen(); }; Netz.start(code, false, G.id); if (Netz.local) hallo(); taktStarten(); wachBleiben();
  app.innerHTML = `<div class="start"><div class="schild stapel"><h2>Suche Lobby ${esc(code)}</h2><p>Einen Moment, ich klopfe bei deinem Freund an.</p><button class="link" data-zurueck>Abbrechen</button></div></div>`; $('[data-zurueck]').onclick = () => verlassen(); G.hallo = hallo;
}
function tun(a) { // Eingabe an die Spielleitung schicken
  if (G.S && G.S.phase !== 'lobby') a = { ...a, zug: G.S.zugNr };
  if (G.rolle === 'host') { setTimeout(() => G.motor && G.motor.aktion(0, a), 0); return; } /* erst den Klick fertig verarbeiten, dann neu zeichnen */ const k = ++G.k + '-' + G.id.slice(0, 4) + (G.start || (G.start = Date.now() % 1e6)); G.offen.set(k, { a, t: Date.now(), n: 0 }); Netz.raus({ t: 'a', k, a });
}
let takter = null;
function taktStarten() {
  if (takter) return; let letzte = 0; const takt = () => {
    const t = Date.now();
    if (G.rolle === 'host' && G.motor) { G.motor.tick(); if (G.motor.S.sp[1] && G.motor.S.sp[1].da && t - G.gastDa > 11000) G.motor.weg(1); }
    if (G.rolle === 'gast' && t - letzte > 2200) { letzte = t; if (G.S && G.S.sp[1] && G.S.sp[1].id === G.id) Netz.raus({ t: 'ping', z: t, rev: G.S.rev, ep: G.S.epoche }); else if (G.hallo) G.hallo(); for (const [k, o] of G.offen) { if (++o.n > 6) G.offen.delete(k); else Netz.raus({ t: 'a', k, a: o.a }); } }
    uhrStellen(); statusZeigen();
  };
  try { const w = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),200)'], { type: 'text/javascript' }))); w.onmessage = takt; takter = w; } catch (e) { takter = setInterval(takt, 200); }
}
let wach = null; async function wachBleiben() { try { wach = await navigator.wakeLock.request('screen'); } catch (e) { } }
document.addEventListener('visibilitychange', () => { if (!document.hidden) { if (G.rolle) wachBleiben(); Netz.aufwecken(); if (Ton.ctx) Ton.wecken(); } else Ton.still(); });
addEventListener('pagehide', () => { if (G.rolle === 'gast') Netz.raus({ t: 'tschuess' }); if (G.rolle === 'host') sichern(true); });
addEventListener('pointerdown', () => Ton.wecken(), { capture: true }); addEventListener('click', () => Ton.wecken(), { capture: true });
function verlassen() { if (G.rolle === 'gast') Netz.raus({ t: 'tschuess' }); setTimeout(() => { Netz.stop(); location.href = location.pathname + (Netz.local ? '?local' : ''); }, 150); speicher.weg(G.rolle === 'host' ? 'host' : 'gast'); G.rolle = null; }

function statusZeigen() {
  const t = Date.now(), S = G.S; let h = '';
  if (G.rolle === 'gast' && !S && !G.abgelehnt && t - G.suche > 16000) h = `<h2>Keine Lobby gefunden</h2><p>${Netz.online() ? 'Schau, ob der Code stimmt und dein Freund das Spiel offen hat. Ich suche weiter.' : 'Du bist gerade nicht verbunden. Prüf dein Internet, ich versuche es weiter.'}</p><button class="knopf" data-raus>Zurück zum Start</button>`;
  else if (S && G.rolle === 'gast' && t - G.hostDa > 9000) h = `<h2>${esc(S.sp[0].name)} ist gerade weg</h2><p>Das Spiel geht genau hier weiter, sobald die Verbindung wieder da ist.</p><button class="link" data-raus>Spiel verlassen</button>`;
  else if (S && S.pause) h = `<h2>Warten auf ${esc(S.sp[S.pause.wer].name)}</h2><p>Die Zeit steht. Wenn ${esc(S.sp[S.pause.wer].name)} den Link noch einmal öffnet, geht es genau hier weiter.</p>${G.rolle === 'host' ? '<button class="knopf hell" data-teilen>Link noch einmal schicken</button><button class="link" data-lobby>Spiel beenden</button>' : ''}`;
  else if (S && !Netz.online()) h = '<h2>Keine Verbindung</h2><p>Prüf dein Internet. Ich verbinde mich automatisch wieder.</p>';
  if (decke.dataset.h === h) return; decke.dataset.h = h; decke.hidden = !h; decke.innerHTML = h ? `<div>${h}</div>` : ''; const k = (q, f) => { const e = $(q, decke); if (e) e.onclick = f; }; k('[data-raus]', verlassen); k('[data-teilen]', teilen); k('[data-lobby]', () => { G.motor.zurLobby(); G.motor.geaendert(); });
}

/* ---------- Effekte ---------- */
const GRUESSE = [['😂', 'lachen'], ['👏', 'jubel'], ['😱', 'bang'], ['🤔', 'denken'], ['😎', 'winken']];
let grussT = 0;
function grussZeigen(i, e) { const g = GRUESSE[e]; if (!g || !G.S) return; Buehne.gefuehl(i, g[1], 2); Ton.spiel('klick'); const d = document.createElement('div'); d.className = 'gruss p' + i; d.textContent = g[0]; d.style.setProperty('--x', (Math.random() * 60 - 30) + 'px'); document.body.append(d); setTimeout(() => d.remove(), 1900); }
const grussLeiste = () => `<div class="gruesse" role="group" aria-label="Reaktion schicken">${GRUESSE.map((g, i) => `<button data-g="${i}" aria-label="${['Lachen', 'Klatschen', 'Schreck', 'Grübeln', 'Winken'][i]}">${g[0]}</button>`).join('')}</div>`;
tafel.addEventListener('click', ev => { const b = ev.target.closest('[data-g]'); if (!b || Date.now() - grussT < 700) return; grussT = Date.now(); const e = +b.dataset.g; Netz.raus({ t: 'gruss', e }); grussZeigen(G.ich, e); });
const knallBox = $('#knall'); let knallT = 0;
function knall(text, art = '', klein = '') { clearTimeout(knallT); knallBox.className = art; knallBox.innerHTML = `<div><b>${[...text].map((z, i) => `<i style="--n:${i}">${z === ' ' ? '&nbsp;' : esc(z)}</i>`).join('')}</b>${klein ? `<span>${esc(klein)}</span>` : ''}</div>`; knallBox.hidden = false; knallT = setTimeout(() => { knallBox.hidden = true; }, 1650); }
// Torte wie bei Trivial Pursuit: sechs Stücke in den Farben der Themen
function torte(steine, neu) { const p = k => { const a = (k * 60 - 90) * Math.PI / 180, b = ((k + 1) * 60 - 90) * Math.PI / 180, r = 44; return `M50 50L${(50 + r * Math.cos(a)).toFixed(1)} ${(50 + r * Math.sin(a)).toFixed(1)}A${r} ${r} 0 0 1 ${(50 + r * Math.cos(b)).toFixed(1)} ${(50 + r * Math.sin(b)).toFixed(1)}Z`; }; return `<svg class="torte" viewBox="0 0 100 100" role="img" aria-label="${steine.length} von 6 Tortenstücken"><circle cx="50" cy="50" r="49" fill="#f6f8f7"/>${KAT_FOLGE.map((k, i) => `<path d="${p(i)}" class="${steine.includes(k) ? 'da' : ''}${neu === k ? ' neu' : ''}" style="--k:${KATS[k].farbe}"/>`).join('')}</svg>`; }
const DING_TEXT = { turbo: ['Turbo', 'Vor deiner Frage einsetzen: 3 Stufen extra, wenn du richtig liegst.'], schild: ['Schild', 'Schützt dich einmal, wenn dich der andere hinunterschickt oder erwischt.'], nebel: ['Nebel', 'Bei der nächsten Frage vom Gegner sind die Antworten zuerst verschwommen.'], druck: ['Zeitdruck', 'Der Gegner hat bei seiner nächsten Frage nur die halbe Zeit.'], fifty: ['50:50', 'Du bekommst einen 50:50-Joker dazu.'] };
const DING_BILD = { turbo: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', schild: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/>', nebel: '<path d="M7 18a4 4 0 0 1 0-8 5 5 0 0 1 10-1 4.5 4.5 0 0 1 0 9z"/>', druck: '<path d="M6 2h12v4l-4 6 4 6v4H6v-4l4-6-4-6z"/>', fifty: '<path d="M4 4h7v16H4zM13 4h7v16h-7z" fill-opacity=".45"/><path d="M4 4h7v16H4z"/>' };
const dingBild = d => `<svg class="ding" viewBox="0 0 24 24" aria-hidden="true">${DING_BILD[d]}</svg>`;

/* ---------- Startseite ---------- */
const POLDI = `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M8 100c2-20 18-27 42-27s40 7 42 27z" fill="#51645d"/><path d="M38 74h24l-12 18z" fill="#f6f8f7"/><path d="M47 77h6l3 17-6 6-6-6z" fill="#c9302c"/><rect x="40" y="62" width="20" height="16" rx="8" fill="#eeb98e"/><ellipse cx="50" cy="50" rx="24" ry="25" fill="#ffcfa3"/><circle cx="26" cy="51" r="5" fill="#ffcfa3"/><circle cx="74" cy="51" r="5" fill="#ffcfa3"/><path d="M23 38c0-19 12-26 27-26s27 7 27 26z" fill="#1d4fa3"/><path d="M20 38c18-8 42-8 60 0 3 2 2 6-2 5-18-5-38-5-56 0-4 1-5-3-2-5z" fill="#12336c"/><circle cx="50" cy="25" r="6" fill="#d9a441"/><g class="auge"><circle cx="41" cy="49" r="3" fill="#14201e"/><circle cx="59" cy="49" r="3" fill="#14201e"/></g><path d="M36 43q5-4 9-1M55 42q5-3 9 1" stroke="#6b4a2c" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse class="mund" cx="50" cy="71" rx="6" ry="4" fill="#7d1a17"/><path d="M50 58c-4-4-9 0-13 2-4 2-7 1-9-1 1 7 8 10 14 9 4-1 6-3 8-3s4 2 8 3c6 1 13-2 14-9-2 2-5 3-9 1-4-2-9-6-13-2z" fill="#6b4a2c"/><ellipse cx="50" cy="56" rx="5" ry="4" fill="#f0a883"/></svg>`;
function startSeite(fehler) {
  G.rolle = null; G.S = null; G.key = ''; hud.hidden = tafel.hidden = blase.hidden = true; Buehne.pausiert = false; Buehne.langsam = false; Buehne.blick('lobby'); Buehne.rand(0, 0, 0, 0); [0, 1].forEach(i => Buehne.spieler(i, null)); Ton.musik('lobby');
  const code = (ADRESSE.get('raum') || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4), name = speicher.hol('name') || '', alt = speicher.hol('host'), weiter = !code && alt && Date.now() - alt.wann < 3 * 3600e3 && /"v":3,/.test(alt.stand) && !/"phase":"(lobby|ende)"/.test(alt.stand);
  const g = speicher.hol('gast'), zurueck = code && g && g.code === code && Date.now() - g.wann < 3 * 3600e3;
  app.innerHTML = `<div class="start"><h1 class="titel"><span>Stiegen</span><span>jagd</span></h1><p class="unter">${code ? 'Du bist eingeladen. Name rein und mitspielen!' : 'Das Quizduell für zwei. Wer zuerst am Dachboden steht, gewinnt.'}</p>
  <div class="schild stapel">${fehler ? `<p class="fehler">${esc(fehler)}</p>` : ''}<label class="feld">Dein Name<input id="name" maxlength="14" autocomplete="off" autocapitalize="words" enterkeyhint="done" value="${esc(name)}" placeholder="zum Beispiel Tobi"></label>
  ${code ? `<button class="knopf" id="mit">${zurueck ? 'Wieder einsteigen' : 'Mitspielen'}</button><button class="link" id="eigen">Lieber selbst ein Spiel eröffnen</button>` : `${weiter ? '<button class="knopf blau" id="weiter">Letztes Spiel fortsetzen</button>' : ''}<button class="knopf" id="neu">Spiel eröffnen</button><button class="link" id="code">Ich habe einen Code</button>`}</div>
  <p class="fuss"><button class="link" id="regeln">So geht’s</button><button class="link" id="bilder">Bilder und Quellen</button></p></div>`;
  const nimm = () => { const n = $('#name').value.trim(); if (!n) { $('#name').focus(); $('#name').placeholder = 'Bitte zuerst deinen Namen eingeben'; return null; } speicher.setz('name', n); $('#name').blur(); return n; };
  const k = (q, f) => { const e = $(q); if (e) e.onclick = f; };
  k('#neu', () => { const n = nimm(); if (n) hostStarten(n); }); k('#weiter', () => hostStarten(name, alt)); k('#mit', () => { const n = nimm(); if (n) gastStarten(code, n); }); k('#eigen', () => { location.href = location.pathname + (Netz.local ? '?local' : ''); });
  k('#code', () => { $('#code').outerHTML = '<div class="stapel"><label class="feld">Code vom Freund<input id="codefeld" maxlength="4" autocomplete="off" autocapitalize="characters" enterkeyhint="go"></label><button class="knopf blau" id="los">Beitreten</button></div>'; $('#codefeld').focus(); const los = () => { const c = $('#codefeld').value.toUpperCase().replace(/[^A-Z]/g, ''); if (c.length !== 4) return $('#codefeld').focus(); const n = nimm(); if (n) gastStarten(c, n); }; $('#los').onclick = los; $('#codefeld').onkeydown = e => { if (e.key === 'Enter') los(); }; });
  k('#regeln', regeln); k('#bilder', quellen);
}
function regeln() {
  fenster.innerHTML = `<h2>So geht’s</h2><ul><li>Du bist dran? Wähl <b>1, 3, 5 oder 10</b> Stufen. Je mehr, desto schwerer die Frage. Die Farbe der Stufe bestimmt das Thema.</li><li><b>Richtig:</b> Du steigst so viele Stufen hinauf.</li><li><b>Die 10</b> ist richtig schwer und geht nur dreimal pro Partie. Erdkunde kommt dort nie. Deine zweite 10er-Frage hat sechs Antworten und bringt dafür 12 Stufen.</li><li><b>Falsch:</b> Dein Gegner darf klauen. Richtig bringt ihm 1, 2, 3 oder 5 Stufen, falsch kostet ihn gleich viele. Er darf auch passen.</li><li><b>Zurückschicken:</b> Ab der roten Tafel darfst du dreimal statt selber zu steigen den Gegner hinunterschicken.</li><li><b>Erwischt:</b> Landest du genau auf der Stufe vom Gegner, fällt er 3 Stufen zurück.</li><li><b>Drei richtige in Folge</b> bringen 2 Extrastufen.</li><li><b>In jedem Stock</b> kommt die Spieltafel: Einer tippt ein Minispiel an, ihr spielt es, und der Gewinner sucht das nächste aus. Nach drei Spielen steigt der Sieger 4 Stufen.</li></ul><h3>Torte und Extras</h3><p>Für jedes Thema, in dem du richtig liegst, bekommst du ein Tortenstück. Die volle Torte mit sechs Stücken bringt 5 Stufen und eines dieser Extras:</p><ul>${Object.values(DING_TEXT).map(d => `<li><b>${d[0]}:</b> ${d[1]}</li>`).join('')}</ul><h3>Joker, jeder einmal</h3><ul><li><b>50:50</b> nimmt zwei falsche Antworten weg. Liegst du trotzdem daneben, bekommt der Klauer eine neue Frage.</li><li><b>Tauschen</b> gibt dir eine andere Frage.</li><li><b>Doppelt</b> zählt zweimal, bei falscher Antwort gehst du aber zurück. Geht nicht mit der 10.</li></ul><h3>Der Dachboden</h3><p>Ganz oben wartet die letzte Frage. Dein Gegner sucht das Thema aus. Hast du aber die ganze Torte beisammen, darfst du selbst wählen. Falsch heißt fünf Stufen zurück.</p><p style="margin-top:16px"><button class="knopf" data-zu>Alles klar</button></p>`; fenster.showModal(); $('[data-zu]').onclick = () => fenster.close(); fenster.scrollTop = 0;
}
function quellen() {
  fenster.innerHTML = `<h2>Bilder und Quellen</h2><p>Achtung, hier siehst du alle Fotos aus dem Spiel. Fotos: Wikimedia Commons. Karten: Natural Earth. Bundesländer: @svg-maps/austria (CC BY 4.0). Flaggen: flag-icons (MIT). 3D: three.js (MIT). Schriften: Anybody und Instrument Sans (OFL).</p><p style="margin:14px 0"><button class="knopf hell" id="zeigs">Fotos anzeigen</button></p><div class="galerie"></div><p style="margin-top:16px"><button class="knopf" data-zu>Schließen</button></p>`; fenster.showModal(); $('[data-zu]').onclick = () => fenster.close();
  $('#zeigs').onclick = e => { e.target.parentNode.remove(); $('.galerie').innerHTML = Object.values(KATALOG).filter(f => f.art === 'foto').map(f => `<figure><img loading="lazy" referrerpolicy="no-referrer" alt="" data-id="${f.id}" src="${esc(fotoAdresse(f.bild))}"><figcaption><b>${esc(f.opt[0])}</b><br>${quelle(f.bild)}</figcaption></figure>`).join(''); $$('.galerie img').forEach(b => b.onerror = () => { b.onerror = null; b.src = fotoAdresse(KATALOG[b.dataset.id].bild, true); }); };
}
const quelle = b => `<a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(b.pfad.slice(5))}">${esc(b.von)}, ${esc(b.lizenz)}</a>`;
const link = () => location.origin + location.pathname + '?raum=' + G.S.code + (Netz.local ? '&local' : '');
async function teilen() { const u = link(), d = { title: 'Stiegenjagd', text: `${G.S.sp[0].name} fordert dich zur Stiegenjagd heraus!`, url: u }; if (navigator.share) { try { await navigator.share(d); return; } catch (e) { if (e.name === 'AbortError') return; } } try { await navigator.clipboard.writeText(u); meldung('Link kopiert. Jetzt nur noch einfügen und schicken.'); } catch (e) { prompt('Diesen Link schicken:', u); } }
function meldung(t) { fenster.innerHTML = `<p style="font-weight:650;margin-bottom:14px">${esc(t)}</p><button class="knopf" data-zu>Okay</button>`; fenster.showModal(); $('[data-zu]').onclick = () => fenster.close(); }
$('#mehr').onclick = () => {
  const s = (k, t) => `<button class="schalter" role="switch" aria-checked="${Ton.an[k]}" data-k="${k}">${t}</button>`; fenster.innerHTML = `<h2>Menü</h2>${s('musik', 'Musik')}${s('effekte', 'Geräusche')}${s('stimme', 'Hausmeister liest vor')}<div class="stapel" style="margin-top:16px"><button class="knopf hell" id="r2">So geht’s</button>${G.rolle ? '<button class="link" id="raus">Spiel verlassen</button>' : ''}<button class="knopf" data-zu>Weiter</button></div>`;
  if (!fenster.open) fenster.showModal(); $$('.schalter', fenster).forEach(b => b.onclick = () => { const an = !Ton.an[b.dataset.k]; Ton.setze(b.dataset.k, an); b.setAttribute('aria-checked', an); Ton.spiel('klick'); }); $('[data-zu]').onclick = () => fenster.close(); $('#r2').onclick = () => { fenster.close(); regeln(); }; const r = $('#raus'); if (r) r.onclick = () => { if (r.dataset.s) { fenster.close(); verlassen(); } else { r.dataset.s = 1; r.textContent = 'Wirklich verlassen? Noch einmal tippen'; } };
};

/* ---------- Spielstand anzeigen ---------- */
function empfangen(S) {
  const alt = G.S; G.S = S; if (alt && alt.phase !== S.phase && G.rolle === 'gast') speicher.setz('gast', { code: S.code, wann: Date.now() });
  const b = S.bonus, key = [S.epoche, S.phase, S.zugNr, S.q ? S.q.id + S.q.klau : '', b ? b.runde + (b.zeig ? 'z' : '') : '', S.phase === 'ende' ? S.siege.join() : ''].join('|');
  if (S.q && !G.puffer['m' + S.q.id]) { G.puffer['m' + S.q.id] = 1; const l = speicher.hol('benutzt') || []; if (G.rolle === 'gast' && !l.includes(S.q.id)) { l.push(S.q.id); speicher.setz('benutzt', l.slice(-1500)); } }
  if (S.wahl) PUNKTE.forEach(p => vorladen(S.wahl[p].id)); if (b && b.aufgabe && b.aufgabe.id) vorladen(b.aufgabe.id);
  if (key !== G.key) { G.key = key; phaseZeigen(S, alt); } else if (G.panel) G.panel(S);
  hudZeigen(S); statusZeigen();
}
function vorladen(id) {
  const f = KATALOG[id]; if (!f || G.puffer[id] || !f.bild || (!f.bild.pfad && !f.bild.datei)) return; const i = new Image(); G.puffer[id] = i; i.referrerPolicy = 'no-referrer'; i.decoding = 'async';
  let versuch = 0; const uhr = setTimeout(() => i.onerror && i.onerror(), 12000); i.onload = () => { clearTimeout(uhr); i.onerror = null; }; i.onerror = () => { versuch++; if (versuch === 1 && f.bild.pfad) i.src = fotoAdresse(f.bild, true); else { i.onerror = null; delete G.puffer[id]; if (f.art === 'foto') tun({ t: 'bildfehler', id }); } }; i.src = f.bild.pfad ? fotoAdresse(f.bild) : f.bild.datei;
}
function hudZeigen(S) {
  if (S.phase === 'lobby' || S.phase === 'ende') { hud.hidden = true; return; }
  if (hud.hidden || hud.dataset.e !== String(S.von)) { hud.hidden = false; hud.dataset.e = S.von; hud.innerHTML = `<div class="duell">${[0, 1].map(i => `<div class="wer" style="--f:${SF[i]}"><b><em>${esc(S.sp[i].name)}${i === G.ich ? ' (du)' : ''}</em><span class="zahl">0</span></b><div class="stueck"></div></div>`).join('')}</div><div class="bahn">${S.stock.map(x => `<u style="left:${x.p / S.n * 100}%"></u>`).join('')}<u class="zone" style="left:${S.zone / S.n * 100}%"></u><i style="background:${SF[0]}"></i><i style="background:${SF[1]}"></i></div>`; }
  const aktiv = ['klau'].includes(S.phase) ? 1 - S.dran : S.dran; $$('.wer', hud).forEach((w, i) => { w.classList.toggle('dran', i === aktiv && !(S.bonus && !S.bonus.fertig)); $('.zahl', w).textContent = G.pos[i]; w.setAttribute('aria-label', `${S.sp[i].name}, Stufe ${G.pos[i]} von ${S.n}`); const k = S.sp[i].steine.join() + S.sp[i].schild + S.sp[i].dinge.join(); if (w.dataset.k !== k) { w.dataset.k = k; $('.stueck', w).innerHTML = torte(S.sp[i].steine) + `<span>${S.sp[i].schild ? dingBild('schild') : ''}${S.sp[i].dinge.map(dingBild).join('')}</span>`; } });
  $$('.bahn i', hud).forEach((e, i) => { e.style.left = G.pos[i] / S.n * 100 + '%'; }); S.stock.forEach((x, i) => $$('.bahn u', hud)[i].classList.toggle('weg', x.weg));
}
function reden(S, dazu) {
  const t = S.spruch; blase.hidden = !t; if (t) blase.innerHTML = POLDI + `<p>${esc(t)}</p>`; const alles = [t, dazu].filter(Boolean).join(' '), k = G.key + alles; if (alles && G.sprach !== k) { G.sprach = k; Ton.sprich(alles); if (t) { blase.classList.add('redet'); clearTimeout(G.redeT); G.redeT = setTimeout(() => blase.classList.remove('redet'), Math.min(6000, 500 + alles.length * 55)); } }
}
function platz() { const h = tafel.hidden ? 0 : tafel.offsetHeight; document.body.style.setProperty('--tafel', h + 'px'); Buehne.rand(hud.hidden ? 0 : hud.offsetHeight, h, 0, 0); }
new ResizeObserver(platz).observe(tafel);
function panel(html, o = {}) { tafel.hidden = false; tafel.className = (o.voll ? 'voll ' : '') + 'neu'; tafel.innerHTML = html; tafel.scrollTop = 0; tafel.style.setProperty('--kat', o.kat ? KATS[o.kat].farbe : '#1d4fa3'); Buehne.langsam = true; Buehne.pausiert = !!o.voll; platz(); }
function ohnePanel() { tafel.hidden = true; tafel.innerHTML = ''; G.panel = null; Buehne.langsam = false; Buehne.pausiert = false; platz(); }

function uhrStellen() {
  const S = G.S; if (!S || !S.ende || S.pause || tafel.hidden) return; const rest = Math.max(0, S.ende - jetzt()), s = Math.ceil(rest / 1000), aktiv = ['frage', 'klau'].includes(S.phase) || (S.phase === 'bonus' && !S.bonus.zeig), knapp = aktiv && s <= 5;
  const u = $('.uhr', tafel); if (u) { u.textContent = s; u.classList.toggle('knapp', knapp); } const z = $('.zeit', tafel); if (z) { z.classList.toggle('knapp', knapp); z.firstChild.style.transform = `scaleX(${Math.min(1, rest / S.dauer)})`; }
  if (knapp && s > 0 && G.tick !== G.key + s) { G.tick = G.key + s; Ton.spiel('tick', s % 2); }
}
const kopf = (kat, n, mehr = '') => `<div class="kopf"><span class="nr">${n}</span><span class="kat ${kat}">${KATS[kat].name}</span>${mehr}<span class="uhr"></span></div><div class="zeit"><i></i></div>`;

/* Bild zu einer Frage */
function bildHtml(f) {
  const b = f.bild; if (!b) return '';
  if (b.pfad || b.datei) return `<div class="bild ${f.art}"><span class="laedt">${b.pfad ? 'Bild kommt …' : ''}</span></div>`;
  if (b.umriss) return `<div class="bild"><svg viewBox="0 0 300 220" role="img" aria-label="Umriss eines Landes"><path class="umriss" d="${UMRISSE[b.umriss].d}"/></svg></div>`;
  if (b.bundesland) return `<div class="bild"><svg viewBox="${BUNDESLAENDER.vb}" role="img" aria-label="Österreich mit einem markierten Bundesland">${Object.entries(BUNDESLAENDER.l).map(([k, d]) => `<path class="land${k === b.bundesland ? ' hier' : ''}" d="${d}"/>`).join('')}</svg></div>`;
  const K = KARTEN[b.karte], z = K.l[b.land].match(/-?[\d.]+,-?[\d.]+/g).map(p => p.split(',').map(Number)); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; z.forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); });
  let w = Math.min(K.b, Math.max(K.b * .42, (x1 - x0) * 2.4, (y1 - y0) * 3.4)), h = w * .62; if (h > K.h) { h = K.h; w = h / .62; } const x = Math.max(0, Math.min(K.b - w, (x0 + x1) / 2 - w / 2)), y = Math.max(0, Math.min(K.h - h, (y0 + y1) / 2 - h / 2));
  return `<div class="bild karte2"><svg viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Karte mit einem markierten Land">${Object.entries(K.l).map(([k, d]) => k === b.land ? '' : `<path class="land" d="${d}"/>`).join('')}<path class="land hier" d="${K.l[b.land]}"/></svg></div>`;
}
function bildSetzen(f) { const b = $('.bild', tafel); if (!b || !f.bild || !(f.bild.pfad || f.bild.datei)) return; vorladen(f.id); const i = G.puffer[f.id]; if (!i) return; const rein = () => { if (!b.isConnected) return; const c = i.cloneNode(); c.alt = 'Bild zur Frage'; b.innerHTML = ''; b.append(c); b.classList.toggle('hoch', f.art === 'foto' && i.naturalHeight > i.naturalWidth * 1.1); platz(); }; if (i.complete && i.naturalWidth) rein(); else i.addEventListener('load', rein, { once: true }); }
const kurz = f => f.opt.every(o => o.length <= 15);

function frageHtml(S, o) {
  const f = KATALOG[S.q.id], B = 'ABCDEF';
  return `<p class="frage">${esc(f.frage)}</p>${bildHtml(f)}<div class="antworten ${kurz(f) || S.q.mix.length > 4 ? 'paar' : ''} ${S.q.mix.length > 4 ? 'sechs' : ''}">${S.q.mix.map((a, i) => `<button class="a" data-a="${a}" data-b="${B[i]}">${esc(f.opt[a])}</button>`).join('')}</div>${o || ''}`;
}

function phaseZeigen(S, alt) {
  const ich = G.ich, dran = S.dran === ich, wer = S.sp[S.dran] && S.sp[S.dran].name, geg = S.sp[1 - S.dran] && S.sp[1 - S.dran].name; G.panel = null; const ph = S.phase;
  if (ph === 'lobby') return lobbyZeigen(S);
  if (ph === 'ende') return endeZeigen(S);
  if (!alt || alt.phase === 'lobby' || alt.phase === 'ende' || alt.von !== S.von) { app.innerHTML = ''; fenster.open && fenster.close(); Buehne.jubelWeg(); Buehne.tuerAuf(false); Buehne.aufbauen(S.n, S.zone, S.stock.map(x => x.p)); [0, 1].forEach(i => { G.pos[i] = S.sp[i].pos; Buehne.spieler(i, S.sp[i].name); Buehne.setze(i, G.pos[i]); }); S.stock.forEach((x, i) => Buehne.stockAn(i, !x.weg)); }
  if (ph !== 'zug') [0, 1].forEach(i => { if (G.pos[i] !== S.sp[i].pos) { G.pos[i] = S.sp[i].pos; Buehne.setze(i, G.pos[i]); } }); hudZeigen(S);
  if (ph !== 'wahl') Buehne.ziele(null, S.n); const z = zeiger[ph]; if (z) z(S, { ich, dran, wer, geg }); uhrStellen();
}
const weiterKnopf = (S, t) => `<div class="leiste"><button class="knopf" data-weiter>${t}</button></div>`;
function weiterBinden(S) { const b = $('[data-weiter]', tafel); if (!b) return; const ph = S.phase; b.onclick = () => { Ton.spiel('klick'); b.disabled = true; b.textContent = `Warte auf ${G.S.sp[1 - G.ich].name}`; tun({ t: 'weiter', phase: ph }); }; G.panel = N => { if (N.weiter && N.weiter[G.ich] && !b.disabled) { b.disabled = true; b.textContent = `Warte auf ${N.sp[1 - G.ich].name}`; } }; G.panel(S); }

const zeiger = {
  intro(S) { Ton.musik('wahl'); Ton.spiel('start'); Buehne.zoom(1); Buehne.blick('flug', S.dran); [0, 1].forEach(i => Buehne.gefuehl(i, 'winken', 7)); reden(S); panel(`<p class="ueber">${S.n} Stufen bis zum Dachboden</p><p>Wähl jede Runde 1, 3, 5 oder 10 Stufen. Je mehr, desto schwerer. Die 10 gibt es nur dreimal. In jedem Stock warten drei Minispiele.</p>${weiterKnopf(S, 'Los geht’s')}`); weiterBinden(S); },

  wahl(S, { dran, wer, ich }) {
    Ton.musik('wahl'); Buehne.disko = false; Buehne.zoom(1); [0, 1].forEach(i => Buehne.gefuehl(i, 'ruhe')); Buehne.blick('wahl', S.dran); reden(S); const p = S.sp[S.dran], g = S.sp[1 - S.dran];
    const karten = N => PUNKTE.map(n => { const w = N.wahl[n], ziel = Math.min(N.n, p.pos + n * (N.doppelt ? 2 : 1)); const sechs = n === 10 && p.zehner > 0 && Motor.sechser(p), tag = sechs ? '6 Antworten' : ziel === N.n ? 'Dachboden' : ziel === g.pos && ziel ? 'Erwischt!' : ''; return `<button class="nummer" style="--k:${KATS[w.kat].farbe}" data-n="${n}" ${!dran || (n === 10 && (N.doppelt || p.zehner < 1)) ? 'disabled' : ''}>${tag ? `<small>${tag}</small>` : ''}<b>${n}</b><span>${n === 10 && p.zehner < 1 ? 'Aufgebraucht' : KATS[w.kat].name}</span>${n === 10 && p.zehner > 0 ? `<em>${sechs ? 'zählt 12, ' : ''}noch ${p.zehner}-mal</em>` : ''}</button>`; }).join('');
    panel(`<div class="kopf"><h2 class="ueber" style="margin:0">${dran ? 'Wie viele Stufen?' : esc(wer) + ' wählt gerade'}</h2><span class="uhr"></span></div><div class="nummern ${dran ? '' : 'zu'}"></div>${dran ? `<div class="leiste extras"></div>` : grussLeiste()}`);
    const ziele = N => Buehne.ziele(p.pos, N.n, N.doppelt || p.zehner < 1 ? [10] : []);
    const extras = N => { const e = $('.extras', tafel); if (!e) return; const s = N.sp[N.dran], g = N.sp[1 - N.dran], h = `<button class="joker" aria-pressed="${!!N.doppelt}" data-d ${s.joker.doppelt ? '' : 'disabled'}>Doppelt oder zurück</button>` + (N.turbo ? `<button class="joker an" disabled>${dingBild('turbo')}Turbo läuft</button>` : '') + [...new Set(s.dinge)].map(d => `<button class="joker neuding" data-x="${d}" ${(d === 'turbo' ? N.turbo : g.fluch) ? 'disabled' : ''}>${dingBild(d)}${DING_TEXT[d][0]}</button>`).join('') + (g.fluch ? `<p>${esc(g.name)} bekommt ${g.fluch === 'nebel' ? 'Nebel' : 'Zeitdruck'} ab!</p>` : ''); if (e.dataset.h === h) return; e.dataset.h = h; e.innerHTML = h; $('[data-d]', e).onclick = () => { Ton.spiel('klick'); tun({ t: 'doppelt' }); }; $$('[data-x]', e).forEach(b => b.onclick = () => { Ton.spiel('klau'); vib(30); b.disabled = true; tun({ t: 'ding', ding: b.dataset.x }); }); };
    G.panel = N => { if (!N.wahl) return; $('.nummern', tafel).innerHTML = karten(N); ziele(N); $$('.nummer', tafel).forEach(b => b.onclick = () => { Ton.spiel('waehlen', +b.dataset.n); vib(15); $$('.nummer', tafel).forEach(x => x.disabled = true); tun({ t: 'zahl', zahl: +b.dataset.n }); }); extras(N); }; G.panel(S); $('.nummern', tafel).classList.add('auf'); setTimeout(() => { const x = $('.nummern', tafel); x && x.classList.remove('auf'); }, 700); if (dran) vib(30);
  },

  frage(S, { dran, wer, geg, ich }) {
    const f = KATALOG[S.q.id]; Ton.musik(S.q.gipfel ? 'finale' : 'frage'); Buehne.zoom(1); Buehne.blick(S.q.gipfel ? 'oben' : 'spieler', S.dran); Buehne.gefuehl(S.dran, S.q.fluch ? 'bang' : 'denken'); if (S.q.stufe === 10) { knall(S.q.sechs ? '12!' : '10!', 'zehn', S.q.sechs ? 'Sechs Antworten, 12 Stufen' : 'Jetzt wird’s schwer'); Buehne.wackeln(.12); } else if (S.q.fluch) knall(S.q.fluch === 'nebel' ? 'Nebel!' : 'Zeitdruck!', 'schlecht', `Schöne Grüße von ${geg}`); reden({ ...S, spruch: S.q.gipfel ? S.spruch : '' }, f.frage); blase.hidden = true; const j = S.sp[S.dran].joker;
    panel(kopf(S.q.kat, S.q.gipfel ? '★' : S.q.stufe) + frageHtml(S, dran ? `<div class="leiste"><button class="joker" data-j="fifty">50:50</button><button class="joker" data-j="tausch">Tauschen</button><button class="knopf" data-ok disabled>Einloggen</button></div>` : `<p class="warte">${esc(wer)} überlegt. Denk mit, vielleicht kannst du klauen!</p>${grussLeiste()}`), { kat: S.q.kat }); if (S.q.fluch === 'nebel' && dran) $('.antworten', tafel).classList.add('nebel'); bildSetzen(f); antwortenBinden(S, dran);
  },
  klau(S, { dran, geg, ich }) {
    const f = KATALOG[S.q.id]; const zeit = S.q.tipp === -1; Ton.spiel(zeit ? 'zeitaus' : 'falsch'); if (dran) vib([60, 40, 60]); Buehne.zoom(1); Buehne.wackeln(.25); Buehne.gefuehl(S.dran, 'traurig'); Buehne.gefuehl(1 - S.dran, 'lachen', 2.2); knall(zeit ? 'Zeit aus!' : 'Falsch!', 'schlecht', dran ? `${geg} darf klauen` : 'Willst du klauen?'); Buehne.blick('spieler', 1 - S.dran); reden(S); blase.hidden = true; const w = { 1: 1, 3: 2, 5: 3, 10: 5 }[S.q.stufe];
    panel(kopf(S.q.kat, S.q.stufe) + `<div class="stand">${S.q.neueFrage ? 'Neue Frage' : dran ? 'Falsch!' : 'Klauen?'}<small>${dran ? esc(geg) + ' kann klauen' : `Richtig: ${w} rauf<br>Falsch: ${w} hinunter`}</small></div>` + frageHtml(S, dran ? `<p class="warte">${esc(geg)} überlegt, ob sich das Risiko auszahlt</p>${grussLeiste()}` : `<div class="leiste"><button class="joker" data-passen>Passen</button><button class="knopf" data-ok disabled>Klauen</button></div>`), { kat: S.q.kat }); bildSetzen(f); antwortenBinden(S, !dran); const pa = $('[data-passen]', tafel); if (pa) pa.onclick = () => { Ton.spiel('klick'); pa.disabled = true; $('[data-ok]', tafel).disabled = true; tun({ t: 'passen' }); };
  },
  spannung(S) { // Tafel bleibt stehen, gewählte Antwort leuchtet
    Ton.spiel('einloggen'); Ton.spiel('wirbel'); Ton.still(); Buehne.zoom(.72); Buehne.gefuehl(S.q.klau === null ? S.dran : 1 - S.dran, 'bang'); tafel.classList.add('spannt'); const a = S.q.sel; if (!$('.antworten', tafel)) { panel(kopf(S.q.kat, S.q.gipfel ? '★' : S.q.stufe) + frageHtml(S), { kat: S.q.kat }); bildSetzen(KATALOG[S.q.id]); } $$('.a', tafel).forEach(b => { b.disabled = true; b.classList.remove('wahl'); b.classList.toggle('fix', +b.dataset.a === a); b.classList.toggle('weg', S.q.weg.includes(+b.dataset.a)); }); $$('.leiste, .warte, .gruesse', tafel).forEach(e => e.remove()); const nb = $('.nebel', tafel); if (nb) nb.classList.remove('nebel'); const u = $('.uhr', tafel); if (u) u.remove(); const z = $('.zeit', tafel); if (z) z.style.visibility = 'hidden';
  },
  aufloesung(S, { dran, wer, geg }) { // zuerst die Reaktion auf der Stiege, dann die Erklärung
    const q = S.q, f = KATALOG[q.id], n = Motor.wert(q) + (q.serie ? 2 : 0), w = Motor.klauWert(q.stufe), key = G.key, st = x => `${x} ${x === 1 ? 'Stufe' : 'Stufen'}`, held = q.ok === 'b' || q.klau !== null ? 1 - S.dran : S.dran, gut = q.ok !== '-', passt = q.klau === -1;
    Buehne.zoom(1); Buehne.blick('nah', held); Ton.spiel(q.ok === 'a' ? 'richtig' : q.ok === 'b' ? 'klau' : passt ? 'klick' : 'falsch'); if ((q.ok === 'a' && dran) || (q.ok === 'b' && !dran)) vib([30, 30, 80]);
    if (gut) { Buehne.gefuehl(held, 'jubel', 3.2); Buehne.gefuehl(1 - held, 'traurig', 3); Buehne.funken(held, { n: 30 + q.stufe * 6, kraft: q.stufe === 10 ? 1.3 : .95 }); knall(q.ok === 'a' ? (q.stufe === 10 ? 'Wahnsinn!' : 'Richtig!') : 'Geklaut!', 'gut', q.gipfel ? '' : `${S.sp[held].name}: ${st(q.ok === 'a' ? n : w)}`); }
    else if (passt) { knall('Gepasst', '', 'Keiner steigt'); } else { Buehne.gefuehl(held, 'traurig', 3); Buehne.gefuehl(1 - held, 'lachen', 2.5); Buehne.wackeln(.22); knall(q.klau > 0 ? 'Verklaut!' : 'Falsch!', 'schlecht', q.klau > 0 ? `${S.sp[held].name}: ${st(w)} hinunter` : q.gipfel ? '5 Stufen zurück' : ''); }
    const t = q.ok === 'a' ? ['Richtig!', q.gipfel ? `${esc(wer)} hat gewonnen` : `${esc(wer)}: ${st(n)}${q.turbo ? '<br>mit Turbo' : ''}${q.serie ? '<br>Serie, 2 extra' : ''}`] : q.ok === 'b' ? ['Geklaut!', `${esc(geg)}: ${st(w)}`] : [passt ? 'Gepasst' : 'Leider falsch', q.gipfel ? `${esc(wer)}: 5 Stufen zurück` : [q.klau > 0 ? `${esc(geg)}: ${st(w)} hinunter` : '', q.doppelt ? `${esc(wer)}: ${st(q.stufe)} hinunter` : ''].filter(Boolean).join('<br>') || 'Keiner steigt'];
    const zeigen = () => {
      if (G.key !== key) return; const u = q.neu, S2 = G.S;
      panel(`<div class="stand ${gut ? 'gut' : passt ? 'egal' : ''}">${t[0]}<small>${t[1]}</small></div>` + (u ? `<div class="gewinn">${torte(S.sp[u.p].steine, u.kat)}<p><b>${u.voll ? 'Torte voll! 5 Stufen und ein Extra' : `Tortenstück für ${esc(S.sp[u.p].name)}`}</b><span>${u.voll ? `${dingBild(u.ding)}${DING_TEXT[u.ding][0]}: ${DING_TEXT[u.ding][1]}` : `${u.n} von 6 Stücken`}</span></p></div>` : '') + frageHtml(S) + `<p class="info">${esc(f.info)}</p>${f.bild && f.bild.pfad ? `<p class="quelle">Foto: ${quelle(f.bild)}</p>` : ''}` + weiterKnopf(S, 'Weiter'), { kat: q.kat }); if (u) Ton.spiel(u.voll ? 'bonus' : 'punkt'); bildSetzen(f);
      $$('.a', tafel).forEach(b => { const a = +b.dataset.a; b.disabled = true; b.classList.add('nur'); if (a === 0) b.classList.add('richtig'); else if (a === q.tipp || a === q.klau) b.classList.add('falsch'); else if (u) b.remove(); else b.style.opacity = .5; }); weiterBinden(S2); reden(S2); blase.hidden = true;
    };
    if (S.start && jetzt() - S.start > 3000) zeigen(); else { ohnePanel(); blase.hidden = true; G.panel = () => { }; setTimeout(zeigen, 1750); }
  },
  richtung(S, { dran, wer, geg }) {
    Buehne.blick('spieler', S.dran); reden(S); Buehne.gefuehl(S.dran, 'denken'); const w = Motor.wert(S.q), a = S.sp[S.dran], b = S.sp[1 - S.dran];
    panel(`<div class="kopf"><h2 class="ueber" style="margin:0">${dran ? 'Was machst du?' : esc(wer) + ' entscheidet'}</h2><span class="uhr"></span></div>${dran ? `<div class="stapel"><button class="knopf blau" data-w="vor">Ich steige hinauf auf ${Math.min(S.n, a.pos + w)}</button><button class="knopf" data-w="zurueck">${esc(geg)} hinunter auf ${Math.max(0, b.pos - w)}</button><p class="hinweis" style="text-align:center">Zurückschicken geht noch ${a.zurueck}-mal</p></div>` : `<p class="warte">Hoffentlich schickt ${esc(wer)} dich nicht hinunter …</p>`}`); $$('[data-w]', tafel).forEach(k => k.onclick = () => { Ton.spiel('klick'); $$('[data-w]', tafel).forEach(x => x.disabled = true); tun({ t: 'richtung', wohin: k.dataset.w }); });
  },
  async zug(S) {
    ohnePanel(); reden(S); Ton.musik('wahl'); Buehne.disko = false; Buehne.zoom(1); const e = S.epoche + '|' + S.zugNr + '|' + S.start, nr = G.lauf2 = (G.lauf2 || 0) + 1; for (const z of S.zuege) { if (G.lauf2 !== nr) return; Buehne.blick('spieler', z.p); if (z.grund === 'schild') { Ton.spiel('punkt'); knall('Abgewehrt!', 'gut', `Der Schild von ${S.sp[z.p].name} hält`); Buehne.schildAn(z.p); await new Promise(r => setTimeout(r, 800)); continue; } if (z.grund === 'erwischt') { Ton.spiel('erwischt'); vib([80, 40, 80]); knall('Erwischt!', 'schlecht', `${S.sp[z.p].name}: 3 Stufen hinunter`); Buehne.gefuehl(1 - z.p, 'lachen', 2.5); } if (z.grund === 'zurueck') { knall('Runter mit dir!', 'schlecht'); Buehne.gefuehl(1 - z.p, 'lachen', 3); } if (z.grund === 'torte') { knall('Volle Torte!', 'gut', '5 Stufen extra'); Ton.spiel('bonus'); Buehne.funken(z.p, { n: 90, kraft: 1.3 }); } await new Promise(r => setTimeout(r, 380)); if (G.lauf2 !== nr || G.S.phase !== 'zug') return; const rauf = z.nach > z.von; await Buehne.bewege(z.p, z.von, z.nach, (i, p) => { if (G.lauf2 !== nr) return; G.pos[z.p] = p; hudZeigen(G.S); Ton.spiel(rauf ? 'schritt' : 'runter', i); }); if (G.lauf2 !== nr) return; if (rauf) Buehne.funken(z.p, { n: 14, kraft: .5, hoch: .1, dauer: .8, gross: .07, farben: ['#ffffff', '#ffe9b8'] }); else { Buehne.wackeln(.2); Buehne.gefuehl(z.p, 'traurig', 2); } }
  },
  gipfelwahl(S, { wer }) {
    Ton.musik('finale'); Ton.spiel('bonus'); knall('Dachboden!', 'zehn', 'Eine Frage noch'); Buehne.blick('oben'); Buehne.gefuehl(S.dran, 'bang'); reden(S); const ich = S.waehler === G.ich, alle = S.waehler === S.dran;
    panel(`<div class="kopf"><h2 class="ueber" style="margin:0">${ich ? (alle ? 'Volle Torte! Such dir das Thema aus' : `Welches Thema mag ${esc(wer)} gar nicht?`) : `${esc(S.sp[S.waehler].name)} sucht das Thema aus`}</h2><span class="uhr"></span></div><div class="kats">${KAT_FOLGE.map(k => `<button class="${k}" style="--k:${KATS[k].farbe}" data-k="${k}" ${ich ? '' : 'disabled'}>${KATS[k].name}</button>`).join('')}</div>`); $$('[data-k]', tafel).forEach(b => b.onclick = () => { Ton.spiel('waehlen'); $$('[data-k]', tafel).forEach(x => x.disabled = true); tun({ t: 'kat', kat: b.dataset.k }); });
  },
  bonusintro(S) { const b = S.bonus; Ton.musik('bonus'); Ton.spiel('bonus'); vib([40, 40, 40]); knall('Duellzeit!', 'bonus', `${b.stock}. Stock`); Buehne.disko = true; [0, 1].forEach(i => Buehne.gefuehl(i, 'jubel', 2)); Buehne.stockAn(b.stock - 1, false); Buehne.blick('spieler', S.sp[0].pos >= S.sp[1].pos ? 0 : 1); reden(S); panel(`<p class="ueber">${b.stock}. Stock: Drei Minispiele</p><p>Einer tippt auf der Tafel ein Spiel an. Wer es gewinnt, sucht das nächste aus. Am Ende steigt der Sieger 4 Stufen.</p>${weiterKnopf(S, 'Bereit')}`); weiterBinden(S); },
  spielwahl(S) { // Spieltafel: jedes Feld gibt es nur einmal
    const b = S.bonus, ich = b.waehler === G.ich; Ton.musik('bonus'); Buehne.gefuehl(b.waehler, 'denken'); reden(S); blase.hidden = true; if (ich) vib(30);
    panel(`<div class="bonuskopf"><h2>${ich ? 'Such ein Spiel aus' : `${esc(S.sp[b.waehler].name)} sucht aus`}</h2><span class="p">${[0, 1].map(i => `<b style="--f:${SF[i]}">${b.punkte[i]}</b>`).join('')}</span><span class="uhr"></span></div><div class="brett">${TAFEL.map((f, i) => `<button class="f-${f[0]}" data-f="${i}" ${S.brett[i] ? 'disabled aria-label="schon gespielt"' : ich ? '' : 'disabled'} ${S.brett[i] ? 'data-weg' : ''}>${S.brett[i] ? '' : `<svg viewBox="0 0 24 24" aria-hidden="true">${SPIEL_BILD[f[0]]}</svg>${f[2]}`}</button>`).join('')}</div>${ich ? '' : grussLeiste()}`);
    $$('[data-f]', tafel).forEach(k => k.onclick = () => { Ton.spiel('waehlen', 4); vib(20); $$('[data-f]', tafel).forEach(x => x.disabled = true); k.classList.add('gewaehlt'); tun({ t: 'feld', feld: +k.dataset.f }); });
  },
  bonus(S) { blase.hidden = true; Ton.musik('bonus'); (S.bonus.zeig ? bonusErgebnis : bonusSpiel)[S.bonus.typ](S); },
  bonusende(S) { const b = S.bonus; Ton.spiel(b.sieger === G.ich || b.sieger < 0 ? 'richtig' : 'klau'); Buehne.blick('nah', Math.max(0, b.sieger)); [0, 1].forEach(i => Buehne.gefuehl(i, b.sieger < 0 || b.sieger === i ? 'jubel' : 'traurig', 4)); Buehne.funken(Math.max(0, b.sieger), { n: 70 }); knall(b.sieger < 0 ? 'Gleichstand!' : b.sieger === G.ich ? 'Gewonnen!' : `${S.sp[b.sieger].name}!`, b.sieger === 1 - G.ich ? 'schlecht' : 'gut'); reden(S); panel(`<p class="ueber">${b.sieger < 0 ? 'Unentschieden!' : esc(S.sp[b.sieger].name) + ' gewinnt die Bonusrunde'}</p><div class="erg">${[0, 1].map(i => `<div style="--f:${SF[i]}" class="${b.sieger === i ? 'sieg' : ''}">${esc(S.sp[i].name)}<span>${b.punkte[i]} ${b.punkte[i] === 1 ? 'Punkt' : 'Punkte'}</span></div>`).join('')}</div>${weiterKnopf(S, 'Weiter')}`); weiterBinden(S); }
};
function antwortenBinden(S, darf) {
  const ok = $('[data-ok]', tafel), alle = $$('.a', tafel); let sel = null, zu = false;
  alle.forEach(b => { b.disabled = !darf; b.classList.toggle('nur', !darf); b.onclick = () => { if (zu) return; const a = +b.dataset.a; if (sel === a) return; sel = a; Ton.spiel('klick'); alle.forEach(x => x.classList.toggle('wahl', x === b)); ok.disabled = false; tun({ t: 'zeig', a }); }; });
  if (ok) ok.onclick = () => { if (sel === null || zu) return; zu = true; ok.disabled = true; ok.textContent = 'Eingeloggt'; const ps = $('[data-passen]', tafel); if (ps) ps.disabled = true; alle.forEach(b => { b.disabled = true; b.classList.toggle('fix', +b.dataset.a === sel); }); tun({ t: 'antwort', a: sel }); };
  $$('[data-j]', tafel).forEach(k => k.onclick = () => { Ton.spiel('waehlen'); k.disabled = true; tun({ t: k.dataset.j }); });
  G.panel = N => { if (!N.q || N.q.id !== S.q.id) return; alle.forEach(b => { const a = +b.dataset.a, w = N.q.weg.includes(a); b.classList.toggle('weg', w); if (w) { b.disabled = true; b.classList.remove('wahl'); if (sel === a) { sel = null; if (ok) ok.disabled = true; } } if (!darf) b.classList.toggle('wahl', N.q.sel === a); }); const j = N.sp[N.dran].joker; $$('[data-j]', tafel).forEach(k => { k.disabled = !j[k.dataset.j] || (k.dataset.j === 'fifty' && N.q.weg.length > 0) || zu; }); }; G.panel(S);
}

/* ---------- Bonusrunden ---------- */
const SPIEL_BILD = { schaetzen: '<path d="M3 15h18v4H3zM12 4l4 7H8z"/>', karte: '<path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/>', bild: '<path d="M3 5h18v14H3zm2 11h14l-5-6-3 4-2-2z" fill-rule="evenodd"/>', blitz: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', reihe: '<path d="M3 16h5v5H3zM10 10h5v11h-5zM17 4h5v17h-5z"/>', finde: '<path d="M10 3a7 7 0 1 0 4.3 12.5L20 21l1.5-1.5-5.7-5.7A7 7 0 0 0 10 3zm0 2.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9z"/>' };
const bKopf = S => { const b = S.bonus; return `<div class="bonuskopf"><h2>${BONUS_NAME[b.typ]}${b.runden > 1 ? ` ${b.runde}/${b.runden}` : ''}</h2>${b.runden > 1 ? `<span class="p">${[0, 1].map(i => `<b style="--f:${SF[i]}">${b.punkte[i]}</b>`).join('')}</span>` : '<span class="p"></span>'}<span class="uhr"></span></div><div class="zeit"><i></i></div>`; };
const bSenden = (S, m) => tun({ t: 'bonus', runde: S.bonus.runde, ms: Math.round(performance.now() - G.bStart), ...m });
const fertigText = S => `<p class="warte">Eingeloggt. Warte auf ${esc(S.sp[1 - G.ich].name)} …</p>`;
const ergZeilen = (S, text) => { const z = S.bonus.zeig; return `<div class="erg">${[0, 1].map(i => `<div style="--f:${SF[i]}" class="${z.g[i] ? 'sieg' : ''}">${esc(S.sp[i].name)}<span>${text(z.e[i], i)}</span></div>`).join('')}</div>`; };
function bTon(S) { const g = S.bonus.zeig.g; Ton.spiel(g[G.ich] ? 'punkt' : g[1 - G.ich] ? 'falsch' : 'klick'); }
const bonusSpiel = {
  schaetzen(S) {
    const f = SCHAETZEN[S.bonus.aufgabe.i]; G.bStart = performance.now(); panel(bKopf(S) + `<div class="stapel"><p class="frage" style="margin:4px 0 0">${esc(f[0])}</p><input class="eingabe" inputmode="numeric" pattern="[0-9]*" maxlength="9" autocomplete="off" aria-label="Deine Schätzung" enterkeyhint="done"><p class="einheit">${esc(f[2] === 'Jahr' ? 'Jahreszahl' : f[2])}</p><button class="knopf" data-ok disabled>Einloggen</button></div>`); Ton.sprich(f[0]);
    const e = $('.eingabe', tafel), ok = $('[data-ok]', tafel); const wert = () => parseInt(e.value.replace(/\D/g, ''), 10); e.oninput = () => { const w = wert(); e.value = isNaN(w) ? '' : f[2] === 'Jahr' ? String(w) : zahl(w); ok.disabled = isNaN(w); }; const los = () => { const w = wert(); if (isNaN(w) || ok.dataset.z) return; ok.dataset.z = 1; e.blur(); e.disabled = true; ok.outerHTML = fertigText(S); Ton.spiel('einloggen'); bSenden(S, { w }); }; ok.onclick = los; e.onkeydown = x => { if (x.key === 'Enter') los(); }; setTimeout(() => e.isConnected && e.focus(), 60);
  },
  karte(S) {
    const o = ORTE[S.bonus.aufgabe.i]; G.bStart = performance.now(); panel(bKopf(S) + `<p class="frage">Wo liegt ${esc(o[0])}?</p><div class="karte"></div><div class="leiste"><button class="knopf" data-ok disabled>Hier!</button></div>`, { voll: true }); Ton.sprich('Wo liegt ' + o[0] + '?');
    const k = karteBauen($('.karte', tafel), o[1], () => { ok.disabled = false; Ton.spiel('klick'); }), ok = $('[data-ok]', tafel); ok.onclick = () => { if (!k.punkt) return; k.fest = true; ok.parentNode.outerHTML = fertigText(S); Ton.spiel('einloggen'); bSenden(S, { lat: k.punkt[0], lon: k.punkt[1] }); };
  },
  blitz(S) {
    const l = S.bonus.aufgabe.l; let i = 0, sperre = false; G.bStart = performance.now(); panel(bKopf(S) + `<div class="stapel"><div class="punkte">${l.map(() => '<i></i>').join('')}</div><div class="behauptung"></div><div class="jn"><button class="knopf ja" data-v="1">Stimmt</button><button class="knopf" data-v="0">Stimmt nicht</button></div></div>`);
    const f = $('.behauptung', tafel), zeig = () => { if (i >= l.length) { f.textContent = 'Fertig!'; $('.jn', tafel).outerHTML = fertigText(S); return; } f.className = 'behauptung'; f.textContent = BLITZ[l[i]][0]; }; zeig();
    $$('[data-v]', tafel).forEach(b => b.onclick = () => { if (sperre || i >= l.length) return; sperre = true; const v = +b.dataset.v, gut = v === BLITZ[l[i]][1]; bSenden(S, { i, a: v }); $$('.punkte i', tafel)[i].className = gut ? 'j' : 'n'; f.classList.add(gut ? 'gut' : 'schlecht'); Ton.spiel(gut ? 'punkt' : 'runter', 3); vib(gut ? 15 : [40, 30, 40]); i++; setTimeout(() => { sperre = false; if (f.isConnected) zeig(); }, 420); });
  },
  bild(S) {
    const a = S.bonus.aufgabe, f = KATALOG[a.id]; panel(bKopf(S) + `<p class="frage">${esc(f.art === 'flagge' ? 'Welche Flagge ist das?' : f.art === 'umriss' ? 'Welches Land ist das?' : f.frage)}</p><div class="bild"><canvas width="480" height="320"></canvas></div><div class="antworten ${kurz(f) ? 'paar' : ''}">${a.mix.map((x, i) => `<button class="a" data-a="${x}" data-b="${'ABCD'[i]}">${esc(f.opt[x])}</button>`).join('')}</div>`);
    const c = $('canvas', tafel), g = c.getContext('2d'), kl = document.createElement('canvas'), kg = kl.getContext('2d'), ST = [5, 8, 12, 17, 24, 36, 56, 96, 480]; let t0 = null, letzte = -1; G.bStart = performance.now();
    const malen = n => { const w = n, h = Math.max(3, Math.round(n * 2 / 3)); kl.width = w; kl.height = h; kg.imageSmoothingEnabled = true; kg.fillStyle = f.art === 'foto' ? '#0f1f1c' : '#dfe7e3'; kg.fillRect(0, 0, w, h); if (f.art === 'umriss') { kg.save(); kg.scale(w / 300, h / 220); kg.fillStyle = '#1f6b5c'; kg.fill(new Path2D(UMRISSE[f.land].d)); kg.restore(); } else { const i = G.puffer[f.id], iw = i.naturalWidth || 640, ih = i.naturalHeight || 480, s = f.art === 'flagge' ? Math.min(w / iw, h / ih) : Math.max(w / iw, h / ih); kg.drawImage(i, (w - iw * s) / 2, (h - ih * s) * (f.art === 'flagge' ? .5 : .35), iw * s, ih * s); } g.imageSmoothingEnabled = false; g.drawImage(kl, 0, 0, w, h, 0, 0, 480, 320); };
    const bereit = () => { if (f.art === 'umriss') return true; const i = G.puffer[f.id]; return i && i.complete && i.naturalWidth; }; const lauf = () => { if (!c.isConnected) return; if (bereit()) { if (t0 === null) { t0 = G.bStart = performance.now(); } const s = Math.min(ST.length - 1, Math.floor((performance.now() - t0) / 2300)); if (s !== letzte) { letzte = s; try { malen(ST[s]); } catch (e) { } } } setTimeout(lauf, 120); }; vorladen(f.id); lauf();
    $$('.a', tafel).forEach(b => b.onclick = () => { const x = +b.dataset.a; $$('.a', tafel).forEach(y => y.disabled = true); b.classList.add('fix'); Ton.spiel('einloggen'); bSenden(S, { a: x }); });
  },
  finde(S) {
    const a = S.bonus.aufgabe, f = FINDE[a.i], alle = [...f[1], ...f[2]], l = new Set(); G.bStart = performance.now(); panel(bKopf(S) + `<p class="frage">${esc(f[0])}</p><div class="kacheln">${a.mix.map(x => `<button data-x="${x}" aria-pressed="false">${esc(alle[x])}</button>`).join('')}</div><p class="hinweis" style="text-align:center;margin-top:8px">${f[1].length} sind richtig, falsche kosten einen Punkt</p><div class="leiste"><button class="knopf" data-ok disabled>Fertig</button></div>`); Ton.sprich(f[0]);
    $$('.kacheln button', tafel).forEach(b => b.onclick = () => { const x = +b.dataset.x; l.has(x) ? l.delete(x) : l.add(x); b.setAttribute('aria-pressed', l.has(x)); Ton.spiel('klick'); $('[data-ok]', tafel).disabled = !l.size; }); $('[data-ok]', tafel).onclick = () => { $$('.kacheln button', tafel).forEach(b => b.disabled = true); $('.leiste', tafel).outerHTML = fertigText(S); Ton.spiel('einloggen'); bSenden(S, { l: [...l] }); };
  },
  reihe(S) {
    const a = S.bonus.aufgabe, r = REIHEN[a.i]; let l = []; G.bStart = performance.now(); panel(bKopf(S) + `<p class="frage">${esc(r[0])}</p><div class="liste">${a.mix.map(x => `<button data-x="${x}"><span class="nr"></span><span>${esc(r[1][x][0])}</span></button>`).join('')}</div><div class="leiste"><button class="joker" data-neu>Von vorne</button><button class="knopf" data-ok disabled>Einloggen</button></div>`); Ton.sprich(r[0]);
    const mal = () => { $$('.liste button', tafel).forEach(b => { const i = l.indexOf(+b.dataset.x); b.classList.toggle('drin', i >= 0); $('.nr', b).textContent = i >= 0 ? i + 1 : ''; }); $('[data-ok]', tafel).disabled = l.length < 5; }; $$('.liste button', tafel).forEach(b => b.onclick = () => { const x = +b.dataset.x; l = l.includes(x) ? l.filter(y => y !== x) : [...l, x]; Ton.spiel('waehlen', l.length); mal(); }); $('[data-neu]', tafel).onclick = () => { l = []; Ton.spiel('klick'); mal(); }; $('[data-ok]', tafel).onclick = () => { if (l.length < 5) return; $$('.liste button', tafel).forEach(b => b.disabled = true); $('.leiste', tafel).outerHTML = fertigText(S); Ton.spiel('einloggen'); bSenden(S, { l }); };
  }
};
const bonusErgebnis = {
  schaetzen(S) { const f = SCHAETZEN[S.bonus.aufgabe.i], j = f[2] === 'Jahr', z = n => j ? n : zahl(n); panel(bKopf(S) + `<div class="stapel"><p class="frage" style="margin:0">${esc(f[0])}</p><div class="stand gut">${z(f[1])}${j ? '' : ' ' + esc(f[2])}</div>${ergZeilen(S, e => e ? `${z(e.w)}<br><small>${e.d === 0 ? 'Punktgenau!' : zahl(e.d) + ' daneben'}</small>` : 'Keine Antwort')}<p class="info" style="margin:0">${esc(f[3])}</p></div>`); bTon(S); },
  karte(S) { const o = ORTE[S.bonus.aufgabe.i]; panel(bKopf(S) + `<p class="frage">${esc(o[0])} liegt hier</p><div class="karte"></div><div style="margin-top:10px">${ergZeilen(S, e => e ? `${zahl(e.d)} km daneben` : 'Keine Antwort')}</div>`, { voll: true }); const k = karteBauen($('.karte', tafel), o[1]); k.fest = true; S.bonus.zeig.e.forEach((e, i) => e && k.nadel(e.p, ['#d8322c', '#0f8fa0'][i], esc(S.sp[i].name))); k.nadel([o[2], o[3]], '#1f8a4c', '★'); k.zeige([[o[2], o[3]], ...S.bonus.zeig.e.filter(Boolean).map(e => e.p)]); bTon(S); },
  blitz(S) { const b = S.bonus, l = b.aufgabe.l, z = b.zeig; panel(bKopf(S) + ergZeilen(S, e => `${e.ok} von 8 richtig`) + `<div class="liste" style="margin-top:10px">${l.map((w, i) => { const a = z.e[G.ich].l[i]; return `<div class="${a === BLITZ[w][1] ? 'ok' : 'nein'}"><span>${esc(BLITZ[w][0])}</span><span>${BLITZ[w][1] ? 'Stimmt' : 'Stimmt nicht'}</span></div>`; }).join('')}</div>`); bTon(S); },
  bild(S) { const f = KATALOG[S.bonus.aufgabe.id]; panel(bKopf(S) + bildHtml(f) + `<div class="stand gut">${esc(f.opt[0])}</div>${ergZeilen(S, e => e ? (e.a === 0 ? `Richtig nach ${(e.t / 1000).toFixed(1).replace('.', ',')} s` : esc(f.opt[e.a] || 'Falsch')) : 'Keine Antwort')}<p class="info">${esc(f.info)}</p>${f.bild.pfad ? `<p class="quelle">Foto: ${quelle(f.bild)}</p>` : ''}`); bildSetzen(f); bTon(S); },
  finde(S) { const a = S.bonus.aufgabe, f = FINDE[a.i], alle = [...f[1], ...f[2]], e = S.bonus.zeig.e[G.ich]; panel(bKopf(S) + `<p class="frage">${esc(f[0])}</p><div class="kacheln">${a.mix.map(x => `<button disabled class="${x < f[1].length ? 'ok' : e && e.l.includes(x) ? 'nein' : 'egal'}" aria-pressed="${!!(e && e.l.includes(x))}">${esc(alle[x])}</button>`).join('')}</div><div style="margin-top:10px">${ergZeilen(S, x => x ? `${x.ok} ${x.ok === 1 ? 'Punkt' : 'Punkte'}` : 'Keine Antwort')}</div>`); bTon(S); },
  reihe(S) { const r = REIHEN[S.bonus.aufgabe.i], e = S.bonus.zeig.e[G.ich]; panel(bKopf(S) + `<p class="frage">${esc(r[0])}</p><div class="liste">${r[1].map((x, i) => `<div class="${e && e.l[i] === i ? 'ok' : 'nein'}"><span class="nr">${i + 1}</span><span>${esc(x[0])}</span></div>`).join('')}</div><div style="margin-top:10px">${ergZeilen(S, x => x ? `${x.ok} von 5 am richtigen Platz` : 'Keine Antwort')}</div>`); bTon(S); }
};
/* Karte zum Verschieben, Zoomen und Antippen */
function karteBauen(e, name, beiTipp) {
  const K = KARTEN[name], ns = 'http://www.w3.org/2000/svg', w0 = e.clientWidth || 340, h0 = e.clientHeight || 300; e.innerHTML = `<svg viewBox="0 0 ${w0} ${h0}"><g class="alles">${Object.entries(K.l).map(([k, d]) => `<path d="${d}"${name === 'oesterreich' ? ` class="${k === 'at' ? 'heim' : 'fremd'}"` : ''}/>`).join('')}</g><g class="nadeln"></g></svg><div class="zoom"><button aria-label="Hinein">+</button><button aria-label="Hinaus">−</button></div>`;
  const g = $('.alles', e), ng = $('.nadeln', e), min = Math.min(w0 / K.b, h0 / K.h), start = name === 'oesterreich' ? min : Math.max(min, Math.min(h0 / K.h, min * 1.9)); let s = start, x = (w0 - K.b * s) / 2, y = (h0 - K.h * s) / 2; const nad = [], O = { punkt: null, fest: false };
  const xy = p => { let lon = p[1]; if (name === 'welt' && lon < K.w) lon += 360; return [(lon - K.w) * K.c * K.k, (K.no - p[0]) * K.k]; }, geo = (px, py) => { let lon = px / (K.c * K.k) + K.w; if (lon > 180) lon -= 360; return [K.no - py / K.k, lon]; };
  const mal = () => { const bx = K.b * s, by = K.h * s; x = bx <= w0 ? (w0 - bx) / 2 : Math.min(0, Math.max(w0 - bx, x)); y = by <= h0 ? (h0 - by) / 2 : Math.min(0, Math.max(h0 - by, y)); g.setAttribute('transform', `translate(${x} ${y}) scale(${s})`); nad.forEach(n => { const [a, b] = xy(n.p); n.el.setAttribute('transform', `translate(${a * s + x} ${b * s + y})`); }); };
  const zoom = (f, mx = w0 / 2, my = h0 / 2) => { const n = Math.max(min, Math.min(min * 9, s * f)); x = mx - (mx - x) * n / s; y = my - (my - y) * n / s; s = n; mal(); };
  O.nadel = (p, farbe, text) => { const el = document.createElementNS(ns, 'g'); el.innerHTML = `<path d="M0 0C-4-10-11-14-11-22a11 11 0 1 1 22 0C11-14 4-10 0 0z" style="fill:${farbe};stroke:#fff;stroke-width:2"/><circle cy="-22" r="4" fill="#fff"/>${text ? `<text y="-38" text-anchor="middle" style="font:800 14px Anybody;fill:#14201e;stroke:#fff;stroke-width:4;paint-order:stroke">${text}</text>` : ''}`; ng.append(el); const n = { p, el }; nad.push(n); mal(); return n; };
  O.zeige = ps => { const q = ps.map(xy), a = Math.min(...q.map(t => t[0])), b = Math.max(...q.map(t => t[0])), c = Math.min(...q.map(t => t[1])), d = Math.max(...q.map(t => t[1])); s = Math.max(min, Math.min(min * 5, (w0 - 90) / Math.max(1, b - a), (h0 - 110) / Math.max(1, d - c))); x = w0 / 2 - (a + b) / 2 * s; y = h0 / 2 + 15 - (c + d) / 2 * s; mal(); };
  let meine = null; const F = new Map(); let weit = 0, ab = 0; const pos = ev => { const r = e.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; };
  e.onpointerdown = ev => { if (ev.target.closest('.zoom')) return; try { e.setPointerCapture(ev.pointerId); } catch (q) { } F.set(ev.pointerId, pos(ev)); if (F.size === 1) weit = 0; else { weit = 99; const [a, b] = [...F.values()]; ab = Math.hypot(a[0] - b[0], a[1] - b[1]); } };
  e.onpointermove = ev => { if (!F.has(ev.pointerId)) return; const n = pos(ev), v = F.get(ev.pointerId); if (F.size === 1) { weit += Math.hypot(n[0] - v[0], n[1] - v[1]); if (weit > 7) { x += n[0] - v[0]; y += n[1] - v[1]; mal(); } } F.set(ev.pointerId, n); if (F.size === 2) { const [a, b] = [...F.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (ab) zoom(d / ab, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); ab = d; } };
  const los = ev => { const p = F.get(ev.pointerId); F.delete(ev.pointerId); if (ev.type === 'pointerup' && p && weit <= 7 && !O.fest) { const gx = (p[0] - x) / s, gy = (p[1] - y) / s; if (gx < 0 || gy < 0 || gx > K.b || gy > K.h) return; O.punkt = geo(gx, gy); if (meine) { meine.p = O.punkt; mal(); } else meine = O.nadel(O.punkt, ['#d8322c', '#0f8fa0'][G.ich]); beiTipp && beiTipp(); } }; e.onpointerup = e.onpointercancel = los; const [p, m] = $$('.zoom button', e); p.onclick = () => { if (meine) { const [a, b] = xy(meine.p); zoom(1.6, a * s + x, b * s + y); } else zoom(1.6); }; m.onclick = () => zoom(1 / 1.6); mal(); return O;
}

/* ---------- Lobby und Ende ---------- */
const LAENGE_TEXT = { kurz: ['Kurz', 'ca. 20 min'], tv: ['Mittel', 'ca. 30 min'], normal: ['Voll', 'ca. 40 min'] }, TEMPO_TEXT = { gemuetlich: 'Gemütlich', normal: 'Normal', schnell: 'Schnell' };
function lobbyZeigen(S) {
  ohnePanel(); blase.hidden = true; hud.hidden = true; Buehne.jubelWeg(); Buehne.disko = false; Buehne.zoom(1); Buehne.tuerAuf(false); Buehne.ziele(null, 0); [0, 1].forEach(i => { G.pos[i] = 0; Buehne.setze(i, 0); }); Buehne.blick('lobby'); Buehne.rand(0, 0, 0, 0); Ton.musik('lobby'); Ton.still(); const host = G.rolle === 'host';
  app.innerHTML = `<div class="lobby"><div class="schild stapel"><div><h2 style="text-align:center;font-size:25px">${host ? 'Schick deinem Freund den Link' : 'Du bist in der Lobby'}</h2><div class="code" aria-label="Code ${esc(S.code.split('').join(' '))}">${S.code.split('').map(c => `<b>${c}</b>`).join('')}</div>${host ? '<button class="knopf blau" id="teil">Link schicken</button>' : ''}</div><div class="leute"></div>
  <fieldset class="wahlreihe" data-o="laenge"><legend>Länge</legend><div>${Object.entries(LAENGE_TEXT).map(([k, t]) => `<button data-v="${k}" ${host ? '' : 'disabled'}>${t[0]}<small>${LAENGEN[k].n} Stufen, ${t[1]}</small></button>`).join('')}</div></fieldset><fieldset class="wahlreihe" data-o="tempo"><legend>Zeit zum Nachdenken</legend><div>${Object.entries(TEMPO_TEXT).map(([k, t]) => `<button data-v="${k}" ${host ? '' : 'disabled'}>${t}</button>`).join('')}</div></fieldset><button class="knopf" id="los"></button></div></div>`;
  if (host) { $('#teil').onclick = teilen; $$('.wahlreihe button').forEach(b => b.onclick = () => { Ton.spiel('klick'); tun({ t: 'opt', [b.closest('fieldset').dataset.o]: b.dataset.v }); }); $('#los').onclick = () => tun({ t: 'start' }); } else $('#los').onclick = () => { Ton.spiel('waehlen'); tun({ t: 'bereit', an: !G.S.sp[1].bereit }); };
  G.panel = N => {
    $('.leute').innerHTML = [0, 1].map(i => { const s = N.sp[i]; return `<div class="mensch"><i style="background:${SF[i]}"></i>${s ? esc(s.name) : 'Noch niemand da'}<span>${!s ? 'Wartet auf den Link' : !s.da ? 'Nicht verbunden' : i === 0 ? 'Eröffnet das Spiel' : s.bereit ? 'Bereit' : 'Noch nicht bereit'}</span></div>`; }).join('');
    $$('.wahlreihe').forEach(f => $$('button', f).forEach(b => b.setAttribute('aria-pressed', N.opt[f.dataset.o] === b.dataset.v))); const l = $('#los'), g = N.sp[1]; if (host) { l.disabled = !(g && g.da && g.bereit); l.textContent = !g || !g.da ? 'Warte auf deinen Freund' : g.bereit ? 'Spiel starten' : `Warte, bis ${g.name} bereit ist`; } else { l.textContent = g.bereit ? 'Doch noch nicht bereit' : 'Ich bin bereit'; l.classList.toggle('hell', g.bereit); }
    [0, 1].forEach(i => Buehne.spieler(i, N.sp[i] && N.sp[i].da ? N.sp[i].name : null));
  }; G.panel(S); app.scrollTop = 0;
}
function endeZeigen(S) {
  ohnePanel(); Buehne.aufbauen(S.n, S.zone, S.stock.map(x => x.p)); [0, 1].forEach(i => { Buehne.spieler(i, S.sp[i].name); G.pos[i] = S.sp[i].pos; Buehne.setze(i, S.sp[i].pos); }); Buehne.ziele(null, 0); Buehne.zoom(1); Buehne.disko = false; Buehne.blick('oben'); Buehne.tuerAuf(true); knall(S.sieger === G.ich ? 'Gewonnen!' : 'Verloren!', S.sieger === G.ich ? 'gut' : 'schlecht', `${S.sp[S.sieger].name} ist am Dachboden`); Buehne.jubel(S.sieger); Ton.musik('lobby'); Ton.spiel('sieg'); vib([80, 60, 80, 60, 200]); hud.hidden = true; reden(S); blase.hidden = true; const min = Math.max(1, Math.round((S.bis - S.von) / 60000)), z = (t, f) => `<tr><td>${t}</td><td>${f(S.sp[0])}</td><td>${f(S.sp[1])}</td></tr>`, best = s => { const e = Object.entries(s.st.kat).sort((a, b) => b[1] - a[1])[0]; return e ? KATS[e[0]].name.split(' ')[0] : '–'; };
  app.innerHTML = `<div class="ende"><div class="schild stapel"><h1>${S.sieger === G.ich ? 'Du hast gewonnen!' : esc(S.sp[S.sieger].name) + ' gewinnt!'}</h1><p>Nach ${min} ${min === 1 ? 'Minute' : 'Minuten'}. Gesamtstand: ${esc(S.sp[0].name)} ${S.siege[0]}, ${esc(S.sp[1].name)} ${S.siege[1]}.</p><table class="werte"><tr><th></th>${[0, 1].map(i => `<th><i style="background:${SF[i]}"></i>${esc(S.sp[i].name)}</th>`).join('')}</tr>${z('Richtig', s => s.st.ok)}${z('Falsch', s => s.st.nein)}${z('Geklaut', s => s.st.klau)}${z('Bonus', s => s.st.bonus)}${z('Top-Thema', best)}</table><button class="knopf" id="noch">Revanche</button>${G.rolle === 'host' ? '<button class="link" id="lob">Zurück zur Lobby</button>' : ''}</div></div>`;
  const b = $('#noch'); b.onclick = () => { b.disabled = true; tun({ t: 'nochmal' }); }; const l = $('#lob'); if (l) l.onclick = () => tun({ t: 'lobby' }); G.panel = N => { const w = N.weiter || []; b.disabled = !!w[G.ich]; b.textContent = w[G.ich] ? `Warte auf ${N.sp[1 - G.ich].name}` : w[1 - G.ich] ? `${N.sp[1 - G.ich].name} will Revanche!` : 'Revanche'; }; G.panel(S); const h = $('.ende').offsetHeight; Buehne.rand(0, Math.min(h, innerHeight * .75), 0, 0);
}

/* ---------- Los geht's ---------- */
window.SJ = G; // zum Testen
(async () => { try { await Promise.race([Promise.all([document.fonts.load('800 50px Anybody', '0123 Stiegenjagd'), document.fonts.load('600 16px Instrument', 'abc')]), new Promise(r => setTimeout(r, 2500))]); } catch (e) { } if (!Buehne.init($('#buehne'))) document.body.classList.add('ohne3d'); startSeite(); })();
