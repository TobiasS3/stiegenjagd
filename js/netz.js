/* Stiegenjagd – Verbindung zwischen den zwei Geräten
   Beide verbinden sich gleichzeitig mit mehreren öffentlichen MQTT-Servern. Fällt einer aus, läuft es über die anderen weiter.
   ?local  -> Testmodus im selben Browser (zwei Tabs), ohne Internet */
const ADRESSE = new URLSearchParams(location.search);
const Netz = {
  SERVER: ADRESSE.has('server') && /^wss?:\/\/(localhost|127\.0\.0\.1)/.test(ADRESSE.get('server')) ? ADRESSE.get('server').split(',').map(u => ({ u })) : [{ u: 'wss://broker.emqx.io:8084/mqtt' }, { u: 'wss://broker.hivemq.com:8884/mqtt' }, { u: 'wss://public.cloud.shiftr.io', user: 'public', pass: 'public' }, { u: 'wss://test.mosquitto.org:8081/mqtt' }],
  THEMA: 'stiegenjagd-tobiass3/v1/', local: ADRESSE.has('local'), code: '', host: false, ich: '', verb: [], bc: null, gesehen: new Set(), nr: 0, lauf: Math.random().toString(36).slice(2, 9), /* bei jedem Neuladen neu, sonst gelten neue Nachrichten als schon gesehen */ beiNachricht: null, beiStatus: null,
  codeMachen() { const L = 'ABCDEFGHJKLMNPRSTUVWXYZ'; let c = ''; for (let i = 0; i < 4; i++) c += L[Math.floor(Math.random() * L.length)]; return c; },
  zufallsId() { return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-3); },
  online() { return this.local ? !!this.bc : this.verb.filter(c => c.connected).length; },
  start(code, host, ich) {
    this.stop(); this.letzte = 0; this.code = code; this.host = host; this.ich = ich; this.gesehen.clear();
    if (this.local) { this.bc = new BroadcastChannel('sj-' + code); this.bc.onmessage = e => this.rein(e.data); setTimeout(() => this.beiStatus && this.beiStatus(), 0); return; }
    if (typeof mqtt === 'undefined') { this.beiStatus && this.beiStatus(); return; }
    const hoeren = this.THEMA + code + (host ? '/h' : '/g');
    this.verb = this.SERVER.map(s => {
      const c = mqtt.connect(s.u, { clientId: 'sj_' + this.zufallsId(), keepalive: 20, reconnectPeriod: 2500, connectTimeout: 8000, clean: true, username: s.user, password: s.pass, queueQoSZero: false, resubscribe: true });
      c.on('connect', () => { c.subscribe(hoeren, () => { this.beiStatus && this.beiStatus(true); }); });
      c.on('close', () => this.beiStatus && this.beiStatus()); c.on('error', () => { });
      c.on('message', (t, p) => { let m; try { m = JSON.parse(p.toString()); } catch (e) { return; } this.rein(m); });
      return c;
    });
  },
  rein(m) {
    if (!m || typeof m !== 'object' || !m.x || m.von === this.ich) return; this.letzte = Date.now(); if (this.local && m.an !== (this.host ? 'h' : 'g')) return;
    if (this.gesehen.has(m.x)) return; this.gesehen.add(m.x); if (this.gesehen.size > 600) this.gesehen = new Set([...this.gesehen].slice(-250));
    this.beiNachricht && this.beiNachricht(m);
  },
  raus(m) {
    m = { ...m, von: this.ich, x: this.lauf + '-' + (++this.nr) };
    if (this.local) { this.bc && this.bc.postMessage({ ...m, an: this.host ? 'g' : 'h' }); return; }
    const t = JSON.stringify(m); this.verb.forEach(c => { if (c.connected) try { c.publish(this.THEMA + this.code + (this.host ? '/g' : '/h'), t, { qos: 0 }); } catch (e) { } });
  },
  // Nach dem Aufwecken sehen Verbindungen am Handy oft noch offen aus, sind aber tot. Darum hart neu verbinden.
  neuVerbinden(c) { if (!c || c.neu > Date.now() - 6000) return; if (!c.connected) { if (!c.reconnecting) try { c.reconnect(); } catch (e) { } return; } c.neu = Date.now(); try { c.end(true, {}, () => { try { c.reconnect(); } catch (e) { } }); } catch (e) { } },
  aufwecken(lange) { this.verb.forEach((c, i) => { if (lange) setTimeout(() => this.neuVerbinden(c), i * 350); else if (!c.connected && !c.reconnecting) try { c.reconnect(); } catch (e) { } }); },
  wache() { // kommt länger nichts an, obwohl jemand da sein sollte: Verbindungen der Reihe nach erneuern
    const t = Date.now(); if (this.local || !this.letzte || t - this.letzte < 7000 || t - (this.wachT || 0) < 3500 || !this.verb.length) return; this.wachT = t; this.wachI = ((this.wachI || 0) + 1) % this.verb.length; this.neuVerbinden(this.verb[this.wachI]);
  },
  stop() { this.verb.forEach(c => { try { c.end(true); } catch (e) { } }); this.verb = []; if (this.bc) { this.bc.close(); this.bc = null; } }
};
