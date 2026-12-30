/* Stiegenjagd – Verbindung zwischen zwei bis fünf Geräten
   1. Alle finden sich über öffentliche MQTT-Server. Fällt einer aus, läuft es über den anderen weiter.
   2. Danach baut jeder Gast eine Direktverbindung zum Handy vom Host auf (WebRTC). Die ist viel schneller, die Server sind dann nur noch Reserve.
   ?local  -> Testmodus im selben Browser (zwei Tabs), ohne Internet */
const ADRESSE = new URLSearchParams(location.search);
const Netz = {
  SERVER: ADRESSE.has('server') && /^wss?:\/\/(localhost|127\.0\.0\.1)/.test(ADRESSE.get('server')) ? ADRESSE.get('server').split(',').map(u => ({ u, langsam: /langsam/.test(u) })) : [{ u: 'wss://broker.emqx.io:8084/mqtt' }, { u: 'wss://broker.hivemq.com:8884/mqtt' }, { u: 'wss://public.cloud.shiftr.io', user: 'public', pass: 'public', langsam: true }, { u: 'wss://mqtt.eclipseprojects.io:443/mqtt', langsam: true }, { u: 'wss://test.mosquitto.org:8081/mqtt', langsam: true }] /* die langsamen sind Reserve, zwei davon laufen über den normalen Port 443, den kein WLAN sperrt */,
  // mehrere Tabs im selben Browser als verschiedene Spieler: ?tab
  tab: ADRESSE.has('tab'),
  THEMA: 'stiegenjagd-tobiass3/v1/', local: ADRESSE.has('local'), code: '', host: false, ich: '', verb: [], bc: null, gesehen: new Set(), nr: 0, lauf: Math.random().toString(36).slice(2, 9), /* bei jedem Neuladen neu, sonst gelten neue Nachrichten als schon gesehen */ beiNachricht: null, beiStatus: null,
  codeMachen() { const L = 'ABCDEFGHJKLMNPRSTUVWXYZ'; let c = ''; for (let i = 0; i < 4; i++) c += L[Math.floor(Math.random() * L.length)]; return c; },
  zufallsId() { return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-3); },
  // Der Host hat eine Direktverbindung pro Gast (Schlüssel: Kennung vom Gast), ein Gast nur die eine zum Host (Schlüssel: 'host')
  rtcs: new Map(), gaeste: () => [], // gaeste: Liste der Kennungen, setzt der Host
  direkt(id = 'host') { const x = this.rtcs.get(id); return !!(x && x.k && x.k.readyState === 'open' && Date.now() - x.letzte < 3500); },
  alleDirekt() { const g = this.host ? this.gaeste() : ['host']; return g.length > 0 && g.every(id => this.direkt(id)); },
  online() { return this.local ? !!this.bc : this.alleDirekt() ? 1 : this.verb.filter(c => c.connected).length; },
  start(code, host, ich) {
    this.stop(); this.letzte = 0; this.wann = {}; this.code = code; this.host = host; this.ich = ich; this.gesehen.clear();
    if (this.local) { this.bc = new BroadcastChannel('sj-' + code); this.bc.onmessage = e => this.rein(e.data); setTimeout(() => this.beiStatus && this.beiStatus(), 0); return; }
    if (typeof mqtt === 'undefined') { this.beiStatus && this.beiStatus(); return; }
    const hoeren = this.THEMA + code + (host ? '/h' : '/g');
    this.verb = this.SERVER.map(s => {
      const c = mqtt.connect(s.u, { clientId: 'sj_' + this.zufallsId(), keepalive: 20, reconnectPeriod: 2500, connectTimeout: 8000, clean: true, username: s.user, password: s.pass, queueQoSZero: false, resubscribe: true });
      c.langsam = s.langsam; c.von = {}; c.on('connect', () => { c.subscribe(hoeren, () => { this.beiStatus && this.beiStatus(true); }); });
      c.on('close', () => this.beiStatus && this.beiStatus()); c.on('error', () => { });
      c.on('message', (t, p) => { let m; try { m = JSON.parse(p.toString()); } catch (e) { return; } if (m && m.von && m.von !== this.ich) c.von[this.host ? m.von : 'host'] = Date.now(); /* merken, wen man über welchen Server erreicht */ this.rein(m); });
      return c;
    });
  },
  rein(m) {
    if (!m || typeof m !== 'object' || !m.x || m.von === this.ich) return; if (this.local && m.an !== (this.host ? 'h' : 'g')) return; this.letzte = this.wann[m.von] = Date.now(); if (m.fuer && m.fuer !== this.ich) return; /* gehört einem anderen Gast */
    if (this.gesehen.has(m.x)) return; this.gesehen.add(m.x); if (this.gesehen.size > 600) this.gesehen = new Set([...this.gesehen].slice(-250));
    if (m.t === 'r0' || m.t === 'r1' || m.t === 'r2') { this.rtcRein(m).catch(() => { }); return; }
    this.beiNachricht && this.beiNachricht(m);
  },
  raus(m) {
    m = { ...m, von: this.ich, x: this.lauf + '-' + (++this.nr) };
    if (this.local) { this.bc && this.bc.postMessage({ ...m, an: this.host ? 'g' : 'h' }); return; }
    const t = JSON.stringify(m), ziele = this.host ? (m.fuer ? [m.fuer] : this.gaeste()) : ['host']; const offen = ziele.length ? [] : ['?']; /* m.fuer: nur für diesen Gast */
    ziele.forEach(id => { const x = this.rtcs.get(id); let ok = false; if (x && x.k && x.k.readyState === 'open') try { x.k.send(t); ok = this.direkt(id); } catch (e) { } if (!ok) offen.push(id); }); if (!offen.length) return; /* direkt reicht, solange dort auch etwas ankommt */
    // Jeder Mitspieler kann über einen anderen Server hereinkommen. Der langsame bleibt nur frei, wenn man alle über einen schnellen hört
    const schnell = offen.every(id => this.verb.some(c => c.connected && !c.langsam && Date.now() - (c.von[id] || 0) < 6000));
    this.verb.forEach(c => { if (c.connected && !(schnell && c.langsam)) try { c.publish(this.THEMA + this.code + (this.host ? '/g' : '/h'), t, { qos: 0 }); } catch (e) { } });
  },
  // Nach dem Aufwecken sehen Verbindungen am Handy oft noch offen aus, sind aber tot. Darum hart neu verbinden.
  neuVerbinden(c) { if (!c || c.neu > Date.now() - 6000) return; if (!c.connected) { if (!c.reconnecting) try { c.reconnect(); } catch (e) { } return; } c.neu = Date.now(); try { c.end(true, {}, () => { try { c.reconnect(); } catch (e) { } }); } catch (e) { } },
  // ---------- Direktverbindung ----------
  // Der Gast fragt an (r0), der Host macht ein Angebot (r1), der Gast antwortet (r2). Die Adressen gehen verschlüsselt über die Server, damit dort niemand mitliest.
  rtcNr: 0, rtcWann: 0, rtcFehl: 0, darf: null,
  async schluessel() { return crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveKey']); },
  async gemeinsam(eigen, fremd) { const f = await crypto.subtle.importKey('jwk', fremd, { name: 'ECDH', namedCurve: 'P-256' }, false, []); return crypto.subtle.deriveKey({ name: 'ECDH', public: f }, eigen.privateKey, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']); },
  async zu(k, t) { const iv = crypto.getRandomValues(new Uint8Array(12)), d = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, new TextEncoder().encode(t))); let s = ''; [...iv, ...d].forEach(b => { s += String.fromCharCode(b); }); return btoa(s); },
  async auf(k, t) { const b = Uint8Array.from(atob(t), z => z.charCodeAt(0)); return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, k, b.slice(12))); },
  rtcWeg(id) { if (id === undefined) { [...this.rtcs.keys()].forEach(k => this.rtcWeg(k)); return; } const x = this.rtcs.get(id); this.rtcs.delete(id); if (x) { try { x.k && x.k.close(); } catch (e) { } try { x.p && x.p.close(); } catch (e) { } } this.beiStatus && this.beiStatus(); },
  rtcNeu(id, n) {
    this.rtcWeg(id); const p = new RTCPeerConnection({ iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }] }), x = { id, n, p, k: null, letzte: 0 }; this.rtcs.set(id, x);
    p.onconnectionstatechange = () => { if (this.rtcs.get(id) === x && ['failed', 'closed'].includes(p.connectionState)) this.rtcWeg(id); }; return x;
  },
  rtcKanal(x, k) { x.k = k; k.onopen = () => { x.letzte = Date.now(); this.rtcFehl = 0; this.beiStatus && this.beiStatus(); }; k.onclose = () => { if (this.rtcs.get(x.id) === x) this.rtcWeg(x.id); }; k.onmessage = e => { x.letzte = Date.now(); let m; try { m = JSON.parse(e.data); } catch (q) { return; } this.rein(m); }; },
  gesammelt(p) { return new Promise(ok => { if (p.iceGatheringState === 'complete') return ok(); const t = setTimeout(ok, 1500); p.addEventListener('icegatheringstatechange', () => { if (p.iceGatheringState === 'complete') { clearTimeout(t); ok(); } }); }); },
  async rtcFragen() { // nur beim Gast, wird regelmäßig aufgerufen
    if (this.local || this.host || !window.RTCPeerConnection || !window.crypto || !crypto.subtle || this.direkt()) return; const t = Date.now(), pause = Math.min(30000, 7000 + this.rtcFehl * 5000); if (t - this.rtcWann < pause) return;
    this.rtcWann = t; this.rtcFehl++; const n = this.lauf + (++this.rtcNr); this.eigen = await this.schluessel(); this.frage = n; this.raus({ t: 'r0', n, p: await crypto.subtle.exportKey('jwk', this.eigen.publicKey) });
  },
  async rtcRein(m) {
    if (!window.RTCPeerConnection || !window.crypto || !crypto.subtle) return;
    if (m.t === 'r0' && this.host && (!this.darf || this.darf(m.von))) { const e = await this.schluessel(), k = await this.gemeinsam(e, m.p), x = this.rtcNeu(m.von, m.n); x.s = k; this.rtcKanal(x, x.p.createDataChannel('spiel')); await x.p.setLocalDescription(await x.p.createOffer()); await this.gesammelt(x.p); if (this.rtcs.get(m.von) === x) this.raus({ t: 'r1', fuer: m.von, n: m.n, p: await crypto.subtle.exportKey('jwk', e.publicKey), d: await this.zu(k, x.p.localDescription.sdp) }); }
    if (m.t === 'r1' && !this.host && m.n === this.frage) { this.frage = null; const k = await this.gemeinsam(this.eigen, m.p), sdp = await this.auf(k, m.d), x = this.rtcNeu('host', m.n); x.p.ondatachannel = e => this.rtcKanal(x, e.channel); await x.p.setRemoteDescription({ type: 'offer', sdp }); await x.p.setLocalDescription(await x.p.createAnswer()); await this.gesammelt(x.p); if (this.rtcs.get('host') === x) this.raus({ t: 'r2', n: m.n, d: await this.zu(k, x.p.localDescription.sdp) }); }
    if (m.t === 'r2' && this.host) { const x = this.rtcs.get(m.von); if (!x || x.n !== m.n || x.fertig) return; x.fertig = true; await x.p.setRemoteDescription({ type: 'answer', sdp: await this.auf(x.s, m.d) }); }
  },
  aufwecken(lange) { if (lange) { this.rtcWann = 0; this.rtcFehl = 0; } this.verb.forEach((c, i) => { if (lange) setTimeout(() => this.neuVerbinden(c), i * 350); else if (!c.connected && !c.reconnecting) try { c.reconnect(); } catch (e) { } }); },
  wache() { // kommt länger nichts an, obwohl jemand da sein sollte: Verbindungen der Reihe nach erneuern
    const t = Date.now(), alt = this.host ? Math.min(...this.gaeste().filter(id => !this.direkt(id)).map(id => this.wann[id] || t), t) : this.letzte, still = t - alt;
    if (this.local || !alt || still < 7000 || t - (this.wachT || 0) < (still > 30000 && this.gaeste().length > 1 ? 20000 : 3500) || !this.verb.length) return; this.wachT = t; this.wachI = ((this.wachI || 0) + 1) % this.verb.length; this.neuVerbinden(this.verb[this.wachI]);
  },
  stop() { this.rtcWeg(); this.rtcWann = 0; this.rtcFehl = 0; this.verb.forEach(c => { try { c.end(true); } catch (e) { } }); this.verb = []; if (this.bc) { this.bc.close(); this.bc = null; } }
};
