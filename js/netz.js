/* Stiegenjagd – Verbindung zwischen den zwei Geräten
   1. Beide finden sich über öffentliche MQTT-Server. Fällt einer aus, läuft es über den anderen weiter.
   2. Danach bauen sie eine Direktverbindung von Handy zu Handy auf (WebRTC). Die ist viel schneller, die Server sind dann nur noch Reserve.
   ?local  -> Testmodus im selben Browser (zwei Tabs), ohne Internet */
const ADRESSE = new URLSearchParams(location.search);
const Netz = {
  SERVER: ADRESSE.has('server') && /^wss?:\/\/(localhost|127\.0\.0\.1)/.test(ADRESSE.get('server')) ? ADRESSE.get('server').split(',').map(u => ({ u })) : [{ u: 'wss://broker.emqx.io:8084/mqtt' }, { u: 'wss://broker.hivemq.com:8884/mqtt' }, { u: 'wss://public.cloud.shiftr.io', user: 'public', pass: 'public', langsam: true } /* langsam, aber der einzige über den normalen Port 443 */],
  THEMA: 'stiegenjagd-tobiass3/v1/', local: ADRESSE.has('local'), code: '', host: false, ich: '', verb: [], bc: null, gesehen: new Set(), nr: 0, lauf: Math.random().toString(36).slice(2, 9), /* bei jedem Neuladen neu, sonst gelten neue Nachrichten als schon gesehen */ beiNachricht: null, beiStatus: null,
  codeMachen() { const L = 'ABCDEFGHJKLMNPRSTUVWXYZ'; let c = ''; for (let i = 0; i < 4; i++) c += L[Math.floor(Math.random() * L.length)]; return c; },
  zufallsId() { return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-3); },
  direkt() { return !!(this.rtc && this.rtc.k && this.rtc.k.readyState === 'open' && Date.now() - this.rtc.letzte < 3500); },
  online() { return this.local ? !!this.bc : this.direkt() ? 1 : this.verb.filter(c => c.connected).length; },
  start(code, host, ich) {
    this.stop(); this.letzte = 0; this.code = code; this.host = host; this.ich = ich; this.gesehen.clear();
    if (this.local) { this.bc = new BroadcastChannel('sj-' + code); this.bc.onmessage = e => this.rein(e.data); setTimeout(() => this.beiStatus && this.beiStatus(), 0); return; }
    if (typeof mqtt === 'undefined') { this.beiStatus && this.beiStatus(); return; }
    const hoeren = this.THEMA + code + (host ? '/h' : '/g');
    this.verb = this.SERVER.map(s => {
      const c = mqtt.connect(s.u, { clientId: 'sj_' + this.zufallsId(), keepalive: 20, reconnectPeriod: 2500, connectTimeout: 8000, clean: true, username: s.user, password: s.pass, queueQoSZero: false, resubscribe: true });
      c.langsam = s.langsam; c.gehoert = 0; c.on('connect', () => { c.subscribe(hoeren, () => { this.beiStatus && this.beiStatus(true); }); });
      c.on('close', () => this.beiStatus && this.beiStatus()); c.on('error', () => { });
      c.on('message', (t, p) => { let m; try { m = JSON.parse(p.toString()); } catch (e) { return; } if (m && m.von !== this.ich) c.gehoert = Date.now(); this.rein(m); });
      return c;
    });
  },
  rein(m) {
    if (!m || typeof m !== 'object' || !m.x || m.von === this.ich) return; this.letzte = Date.now(); if (this.local && m.an !== (this.host ? 'h' : 'g')) return;
    if (this.gesehen.has(m.x)) return; this.gesehen.add(m.x); if (this.gesehen.size > 600) this.gesehen = new Set([...this.gesehen].slice(-250));
    if (m.t === 'r0' || m.t === 'r1' || m.t === 'r2') { this.rtcRein(m).catch(() => { }); return; }
    this.beiNachricht && this.beiNachricht(m);
  },
  raus(m) {
    m = { ...m, von: this.ich, x: this.lauf + '-' + (++this.nr) };
    if (this.local) { this.bc && this.bc.postMessage({ ...m, an: this.host ? 'g' : 'h' }); return; }
    const t = JSON.stringify(m), k = this.rtc && this.rtc.k; if (k && k.readyState === 'open') { try { k.send(t); if (this.direkt()) return; } catch (e) { } } /* direkt reicht, solange dort auch etwas ankommt */
    const schnell = this.verb.some(c => c.connected && !c.langsam && Date.now() - c.gehoert < 6000); /* kommt über einen schnellen Server etwas an, bleibt der langsame frei */
    this.verb.forEach(c => { if (c.connected && !(schnell && c.langsam)) try { c.publish(this.THEMA + this.code + (this.host ? '/g' : '/h'), t, { qos: 0 }); } catch (e) { } });
  },
  // Nach dem Aufwecken sehen Verbindungen am Handy oft noch offen aus, sind aber tot. Darum hart neu verbinden.
  neuVerbinden(c) { if (!c || c.neu > Date.now() - 6000) return; if (!c.connected) { if (!c.reconnecting) try { c.reconnect(); } catch (e) { } return; } c.neu = Date.now(); try { c.end(true, {}, () => { try { c.reconnect(); } catch (e) { } }); } catch (e) { } },
  // ---------- Direktverbindung ----------
  // Der Gast fragt an (r0), der Host macht ein Angebot (r1), der Gast antwortet (r2). Die Adressen gehen verschlüsselt über die Server, damit dort niemand mitliest.
  rtc: null, rtcNr: 0, rtcWann: 0, rtcFehl: 0, darf: null,
  async schluessel() { return crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveKey']); },
  async gemeinsam(eigen, fremd) { const f = await crypto.subtle.importKey('jwk', fremd, { name: 'ECDH', namedCurve: 'P-256' }, false, []); return crypto.subtle.deriveKey({ name: 'ECDH', public: f }, eigen.privateKey, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']); },
  async zu(k, t) { const iv = crypto.getRandomValues(new Uint8Array(12)), d = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, new TextEncoder().encode(t))); let s = ''; [...iv, ...d].forEach(b => { s += String.fromCharCode(b); }); return btoa(s); },
  async auf(k, t) { const b = Uint8Array.from(atob(t), z => z.charCodeAt(0)); return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, k, b.slice(12))); },
  rtcWeg() { const x = this.rtc; this.rtc = null; if (x) { try { x.k && x.k.close(); } catch (e) { } try { x.p && x.p.close(); } catch (e) { } } this.beiStatus && this.beiStatus(); },
  rtcNeu(n) {
    this.rtcWeg(); const p = new RTCPeerConnection({ iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }] }), x = this.rtc = { n, p, k: null, letzte: 0 };
    p.onconnectionstatechange = () => { if (this.rtc === x && ['failed', 'closed'].includes(p.connectionState)) this.rtcWeg(); }; return x;
  },
  rtcKanal(x, k) { x.k = k; k.onopen = () => { x.letzte = Date.now(); this.rtcFehl = 0; this.beiStatus && this.beiStatus(); }; k.onclose = () => { if (this.rtc === x) this.rtcWeg(); }; k.onmessage = e => { x.letzte = Date.now(); let m; try { m = JSON.parse(e.data); } catch (q) { return; } this.rein(m); }; },
  gesammelt(p) { return new Promise(ok => { if (p.iceGatheringState === 'complete') return ok(); const t = setTimeout(ok, 1500); p.addEventListener('icegatheringstatechange', () => { if (p.iceGatheringState === 'complete') { clearTimeout(t); ok(); } }); }); },
  async rtcFragen() { // nur beim Gast, wird regelmäßig aufgerufen
    if (this.local || this.host || !window.RTCPeerConnection || !window.crypto || !crypto.subtle || this.direkt()) return; const t = Date.now(), pause = Math.min(30000, 7000 + this.rtcFehl * 5000); if (t - this.rtcWann < pause) return;
    this.rtcWann = t; this.rtcFehl++; const n = this.lauf + (++this.rtcNr); this.eigen = await this.schluessel(); this.frage = n; this.raus({ t: 'r0', n, p: await crypto.subtle.exportKey('jwk', this.eigen.publicKey) });
  },
  async rtcRein(m) {
    if (!window.RTCPeerConnection || !window.crypto || !crypto.subtle) return;
    if (m.t === 'r0' && this.host && (!this.darf || this.darf(m.von))) { const e = await this.schluessel(), k = await this.gemeinsam(e, m.p), x = this.rtcNeu(m.n); x.s = k; this.rtcKanal(x, x.p.createDataChannel('spiel')); await x.p.setLocalDescription(await x.p.createOffer()); await this.gesammelt(x.p); if (this.rtc === x) this.raus({ t: 'r1', n: m.n, p: await crypto.subtle.exportKey('jwk', e.publicKey), d: await this.zu(k, x.p.localDescription.sdp) }); }
    if (m.t === 'r1' && !this.host && m.n === this.frage) { this.frage = null; const k = await this.gemeinsam(this.eigen, m.p), sdp = await this.auf(k, m.d), x = this.rtcNeu(m.n); x.p.ondatachannel = e => this.rtcKanal(x, e.channel); await x.p.setRemoteDescription({ type: 'offer', sdp }); await x.p.setLocalDescription(await x.p.createAnswer()); await this.gesammelt(x.p); if (this.rtc === x) this.raus({ t: 'r2', n: m.n, d: await this.zu(k, x.p.localDescription.sdp) }); }
    if (m.t === 'r2' && this.host && this.rtc && this.rtc.n === m.n && !this.rtc.fertig) { this.rtc.fertig = true; await this.rtc.p.setRemoteDescription({ type: 'answer', sdp: await this.auf(this.rtc.s, m.d) }); }
  },
  aufwecken(lange) { if (lange) { this.rtcWann = 0; this.rtcFehl = 0; } this.verb.forEach((c, i) => { if (lange) setTimeout(() => this.neuVerbinden(c), i * 350); else if (!c.connected && !c.reconnecting) try { c.reconnect(); } catch (e) { } }); },
  wache() { // kommt länger nichts an, obwohl jemand da sein sollte: Verbindungen der Reihe nach erneuern
    const t = Date.now(); if (this.local || !this.letzte || t - this.letzte < 7000 || t - (this.wachT || 0) < 3500 || !this.verb.length) return; this.wachT = t; this.wachI = ((this.wachI || 0) + 1) % this.verb.length; this.neuVerbinden(this.verb[this.wachI]);
  },
  stop() { this.rtcWeg(); this.rtcWann = 0; this.rtcFehl = 0; this.verb.forEach(c => { try { c.end(true); } catch (e) { } }); this.verb = []; if (this.bc) { this.bc.close(); this.bc = null; } }
};
