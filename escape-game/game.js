/* Keyhole — party engine: transport, lobby, referee, stage views, tracker. */
(() => {
  const E = window.EG, I = window.I18N, { tr, L } = I, $ = s => document.querySelector(s);
  const TXT = { text: 1, placeholder: 1, title: 1, 'aria-label': 1 };
  const el = (tag, a, ...kids) => {
    const e = document.createElement(tag);
    if (a) for (const k in a) { let v = a[k]; if (v == null || v === false) continue; if (TXT[k] && typeof v === 'string') v = tr(v); if (k === 'class') e.className = v; else if (k === 'text') e.textContent = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'style') e.style.cssText = v; else if (k in e) e[k] = v; else e.setAttribute(k, v); }
    for (const c of kids.flat()) if (c != null && c !== false) e.append(typeof c === 'string' ? tr(c) : c);
    return e;
  };
  const merge = (a, b) => { const o = { ...(a || {}) }; for (const k in b) { const v = b[k]; o[k] = v && typeof v === 'object' && !Array.isArray(v) ? merge(a && typeof a[k] === 'object' && !Array.isArray(a[k]) ? a[k] : {}, v) : v; } return o; };
  const fmt = s => { s = Math.max(0, Math.round(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  const sign = v => (v > 0 ? '+' : '−') + (Math.abs(v) >= 60 ? fmt(Math.abs(v)).replace(/^0/, '') : Math.abs(v) + 's');
  const store = { get() { try { return JSON.parse(sessionStorage.getItem('keyhole') || '{}'); } catch { return {}; } }, set(v) { try { sessionStorage.setItem('keyhole', JSON.stringify(v)); } catch {} } };

  const saved = store.get();
  const S = {
    pid: saved.pid || Math.random().toString(36).slice(2, 12), code: null, game: null, players: {}, T: null,
    profile: { name: saved.name || '', avatar: saved.avatar || '', level: saved.level ?? 1 },
    view: '', refresh: null, tab: 'team', seenAdj: new Set(), adjInit: false, lastRead: Date.now(), cond: {}, lastAdv: -1, muted: false, gotGame: false, gotPlayers: false,
  };
  const persist = () => store.set({ pid: S.pid, code: S.code, ...S.profile });

  // ---------- sound ----------
  let AC; const sfx = name => {
    if (S.muted) return; try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      const notes = { tick: [[880, .04]], ok: [[660, .09], [990, .16]], bad: [[180, .2]], win: [[523, .12], [659, .12], [784, .12], [1047, .3]], spin: [[1200, .02]], pop: [[440, .06], [660, .08]] }[name] || [];
      let t = AC.currentTime; notes.forEach(([f, d]) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = name === 'bad' ? 'sawtooth' : 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d); t += d * .8; });
    } catch {}
  };

  // ---------- transport: the same three calls over the artifact store, the Node server, or memory ----------
  const gp = () => 'games/' + S.code, pp = pid => gp() + '/players/' + (pid || S.pid);
  function cloud(db) {
    return { mode: 'cloud',
      get: async p => { const s = await db.doc(p).get(); return s.exists ? s.data() : null; },
      set: (p, d) => db.doc(p).set(d), update: (p, d) => db.doc(p).update(d),
      watch(code, cb) {
        const fail = e => console.warn('store', e);
        const a = db.doc('games/' + code).onSnapshot(s => cb('game', s.exists ? JSON.parse(JSON.stringify(s.data())) : null), fail);
        const b = db.collection('games/' + code + '/players').onSnapshot(q => { const o = {}; q.docs.forEach(d => { o[d.id] = JSON.parse(JSON.stringify(d.data())); }); cb('players', o); }, fail);
        return () => { a(); b(); };
      } };
  }
  function server() {
    const post = (op, path, data) => fetch('api/' + op, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ path, data }) }).then(r => { if (!r.ok) throw new Error(op + ' ' + r.status); });
    return { mode: 'server',
      get: p => fetch('api/doc?path=' + encodeURIComponent(p)).then(r => r.json()).then(j => j.data),
      set: (p, d) => post('set', p, d), update: (p, d) => post('update', p, d),
      watch(code, cb) {
        const es = new EventSource('api/watch?code=' + code), pl = {};
        es.onmessage = m => { const { path, data, init } = JSON.parse(m.data); if (init) { Object.assign(pl, init.players); cb('game', init.game); cb('players', { ...pl }); } else if (path.includes('/players/')) { pl[path.split('/').pop()] = data; cb('players', { ...pl }); } else cb('game', data); };
        return () => es.close();
      } };
  }
  function local() {
    const docs = {}, subs = [];
    const fire = code => subs.forEach(s => { if (s.code !== code) return; const pl = {}; for (const k in docs) if (k.startsWith('games/' + code + '/players/')) pl[k.split('/').pop()] = docs[k]; s.cb('game', docs['games/' + code] || null); s.cb('players', pl); });
    const put = (p, d) => { docs[p] = d; setTimeout(() => fire(p.split('/')[1])); return Promise.resolve(); };
    return { mode: 'local', get: async p => docs[p] || null, set: (p, d) => put(p, d), update: (p, d) => put(p, merge(docs[p], d)), watch(code, cb) { const s = { code, cb }; subs.push(s); setTimeout(() => fire(code)); return () => subs.splice(subs.indexOf(s), 1); } };
  }
  async function initTransport() {
    if (window.claude && window.claude.use) { try { const db = await window.claude.use('db'); if (db) return cloud(db); } catch {} }
    if (/^https?:/.test(location.protocol)) { try { const r = await fetch('api/ping'); if (r.ok && (await r.json()).ok) return server(); } catch {} }
    return local();
  }

  // One write at a time per document; bursts are merged into a single patch.
  const Q = {};
  function write(path, data, replace) {
    if (path === gp()) S.game = replace ? data : merge(S.game, data); else { const id = path.split('/').pop(); S.players = { ...S.players, [id]: replace ? data : merge(S.players[id], data) }; }
    const q = Q[path] || (Q[path] = { busy: false, next: null });
    q.next = q.next ? { replace: q.next.replace || replace, data: replace ? data : merge(q.next.data, data) } : { replace, data };
    pump(path); render();
  }
  async function pump(path) {
    const q = Q[path]; if (q.busy || !q.next) return; const job = q.next; q.next = null; q.busy = true;
    for (let i = 0; i < 3; i++) { try { await (job.replace ? S.T.set(path, job.data) : S.T.update(path, job.data)); break; } catch (e) { console.warn('write failed', e); await new Promise(r => setTimeout(r, 600 + Math.random() * 600)); } }
    q.busy = false; pump(path);
  }
  const pendingMine = () => { const q = Q[pp()]; return q && (q.busy || q.next); };

  function watch() {
    S.unwatch && S.unwatch(); S.gotGame = S.gotPlayers = false;
    S.unwatch = S.T.watch(S.code, (kind, data) => {
      if (kind === 'game') {
        S.gotGame = true;
        if (data && S.game && data.run === S.game.run && (data.step || 0) < (S.game.step || 0)) { if (S.game.hostId === S.pid) { const g = S.game; write(gp(), { step: g.step, stage: g.stage, act: g.act, stageAt: g.stageAt, spinAt: g.spinAt, status: g.status }); } return; }
        S.game = data;
      } else {
        S.gotPlayers = true;
        if (pendingMine() && S.players[S.pid]) data[S.pid] = S.players[S.pid];
        S.players = data;
      }
      afterSnapshot(); render();
    });
  }

  // ---------- derived state ----------
  const G = () => S.game;
  const active = () => G().order.filter(p => !(G().out || {})[p]);
  const prog = pid => ((S.players[pid] || {}).g || {})[G().run] || {};
  const myProg = patch => write(pp(), { g: { [G().run]: patch } });
  const nameOf = pid => (S.players[pid] || {}).name || 'Agent';
  const roleOf = pid => E.ROLES.find(r => r.id === (G().roles || {})[pid]) || E.ROLES[0];
  const levelOf = pid => (G().levels || {})[pid] ?? 1;
  const plan = (pid, act) => E.planAct(G(), pid, act);
  const doneIn = (pid, act) => plan(pid, act).filter(t => (prog(pid).done || {})[t.key]).length;
  const actDone = (pid, act) => doneIn(pid, act) >= E.ACTS[act].rounds;
  const curTask = (pid, act) => plan(pid, act).find(t => !(prog(pid).done || {})[t.key]);
  const khFor = act => { const a = active(), sh = E.shuffle(E.makeRng(`${G().seed}|${G().run}|kh`), G().order).filter(p => a.includes(p)); return sh[act % sh.length]; };
  const allAdj = () => { const out = []; G().order.forEach(p => Object.entries(prog(p).adj || {}).forEach(([k, v]) => out.push({ id: p + k, pid: p, ...v }))); Object.entries(G().adj || {}).forEach(([k, v]) => out.push({ id: 'g' + k, ...v })); return out; };
  const remaining = () => G().duration - ((G().endedAt || Date.now()) - G().startedAt) / 1000 + allAdj().reduce((s, a) => s + (a.v || 0), 0);
  const allReady = key => active().every(p => (prog(p).ready || {})[key]);
  const TOTAL = E.ACTS.reduce((s, a) => s + a.rounds, 0);
  const pctOf = pid => Math.round(100 * E.ACTS.reduce((s, _, a) => s + doneIn(pid, a), 0) / TOTAL);
  const ADJ_LABEL = { w: 'wrong answer', h: 'used a hint', s: 'skipped a task', b: 'speed bonus', v: 'wrong vault code', ev: 'plot twist', mvp: 'fastest agent' };

  // ---------- referee: the host moves the story on; anyone else steps in if the host goes quiet ----------
  function referee() {
    const g = G(); if (!g || g.status !== 'playing' || !g.order.includes(S.pid)) return;
    const now = Date.now(), act = g.act, since = now - g.stageAt, a = active();
    const go = (cond, fields) => {
      const key = g.run + ':' + g.step; if (!cond) { delete S.cond[key]; return; }
      const first = S.cond[key] || (S.cond[key] = now), delay = g.hostId === S.pid ? 0 : 6000 + a.indexOf(S.pid) * 1500;
      if (now - first >= delay && S.lastAdv !== key) { S.lastAdv = key; write(gp(), { ...fields(), step: g.step + 1, stageAt: Date.now() }); }
    };
    if (remaining() <= 0) return go(true, () => ({ status: 'lost', endedAt: now }));
    if (g.stage === 'open') go(allReady('open') || since > 150000, () => ({ stage: 'brief' }));
    else if (g.stage === 'brief') go(allReady('b' + act) || since > 90000, () => ({ stage: 'tasks' }));
    else if (g.stage === 'tasks') go(a.every(p => actDone(p, act)), () => ({ stage: 'wheel', spinAt: 0 }));
    else if (g.stage === 'wheel') { if (!g.spinAt) go(a.some(p => (prog(p).spin || {})[act]), () => ({ spinAt: Date.now() })); else go(now > g.spinAt + 7200, () => ({ stage: 'vault' })); }
    else if (g.stage === 'vault') go((prog(khFor(act)).vault || {})[act], () => {
      if (act >= E.ACTS.length - 1) return { status: 'won', endedAt: Date.now() };
      const ev = E.eventFor(g, act, a), f = { stage: 'event', adj: {} }, t = Date.now();
      if (ev.kind === 'promo') f.senior = { [ev.a]: true };
      if (ev.kind === 'swap') f.roles = { [ev.a]: g.roles[ev.b], [ev.b]: g.roles[ev.a] };
      if (ev.delta) f.adj['ev' + act] = { v: ev.delta, t, k: 'ev' };
      if (a.length > 1) { const time = p => plan(p, act).reduce((s, x) => s + (((prog(p).done || {})[x.key] || {}).d || 999), 0), mvp = a.slice().sort((x, y) => time(x) - time(y))[0]; f.adj['mvp' + act] = { v: 30, t, k: 'mvp', p: mvp }; }
      return f;
    });
    else if (g.stage === 'event') go(allReady('e' + act) || since > 45000, () => ({ stage: 'brief', act: act + 1 }));
  }

  function afterSnapshot() {
    const g = G(); if (!g || !g.order) return;
    if (S.runSeen !== g.run) { S.runSeen = g.run; S.seenAdj = new Set(); S.adjInit = false; S.myRole = null; }
    if (g.status === 'lobby') return;
    allAdj().forEach(a => { if (S.seenAdj.has(a.id)) return; S.seenAdj.add(a.id); if (S.adjInit && a.v) toast((a.pid ? nameOf(a.pid) + ' · ' : a.p ? nameOf(a.p) + ' · ' : '') + tr(a.l || ADJ_LABEL[a.k] || 'time change'), a.v); });
    S.adjInit = true;
    if (g.order.includes(S.pid)) { // role updates addressed to me
      const sig = g.roles[S.pid] + ((g.senior || {})[S.pid] ? '+' : '');
      if (S.myRole && S.myRole !== sig) { const r = roleOf(S.pid), senior = sig.endsWith('+') && !S.myRole.endsWith('+'); modal(el('div', { class: 'card event role' }, el('div', { class: 'emo', text: senior ? '🎖️' : r.icon }), el('p', { class: 'eyebrow', text: 'Role update' }), el('h2', { text: senior ? L`You are now Senior ${r.name}` : L`You are now the ${r.name}` }), el('p', { class: 'mute', text: senior ? 'Your hints are free for the rest of the night.' : E.PERKS[r.perk] }), el('button', { class: 'btn gold', text: 'Got it', onclick: closeModal }))); sfx('pop'); }
      S.myRole = sig;
    }
    const msgs = allMsgs(); const fresh = msgs.filter(m => m.pid !== S.pid && m.t > S.lastRead);
    if (fresh.length && fresh.at(-1).t > (S.lastPing || 0)) { S.lastPing = fresh.at(-1).t; if (!($('#tracker').classList.contains('open') && S.tab === 'radio')) { toast(`${nameOf(fresh.at(-1).pid)}: ${fresh.at(-1).x}`); sfx('pop'); } }
  }
  const allMsgs = () => Object.entries(S.players).flatMap(([pid, p]) => (p.msgs || []).map(m => ({ ...m, pid }))).sort((a, b) => a.t - b.t);

  // ---------- small UI helpers ----------
  function av(pid, cls) {
    const p = S.players[pid] || (pid === S.pid ? S.profile : {}), g = G(), role = g && g.roles && g.status !== 'lobby' && g.roles[pid] ? roleOf(pid) : null;
    const e = el('span', { class: 'av ' + (cls || ''), style: role ? `--c:${role.color}` : '' });
    if (typeof p.avatar === 'string' && p.avatar.startsWith('data:image/jpeg;base64,') && p.avatar.length < 30000) e.append(el('img', { src: p.avatar, alt: '' })); else e.append((p.name || '?').slice(0, 1).toUpperCase());
    if (role) e.append(el('span', { class: 'tag', text: role.icon }));
    return e;
  }
  function toast(text, v) { const t = el('div', { class: 'toast' + (v > 0 ? ' plus' : v < 0 ? ' minus' : '') }, el('span', { text }), v ? el('b', { text: sign(v) }) : null); $('#toasts').append(t); while ($('#toasts').children.length > 2) $('#toasts').firstChild.remove(); setTimeout(() => t.remove(), 3400); if (v) sfx(v > 0 ? 'ok' : 'bad'); }
  function modal(node) { const m = $('#modal'); m.replaceChildren(node); m.hidden = false; }
  function closeModal() { const m = $('#modal'); m.hidden = true; m.replaceChildren(); S.stopCam && S.stopCam(); }
  function confetti(n = 140) {
    const cv = $('#confetti'), g = cv.getContext('2d'); cv.width = innerWidth; cv.height = innerHeight;
    const P = Array.from({ length: n }, () => ({ x: innerWidth / 2, y: innerHeight * .4, vx: (Math.random() - .5) * 16, vy: -Math.random() * 14 - 3, s: 5 + Math.random() * 7, c: ['#f2b84b', '#4d8dff', '#5fe0b0', '#ff6b7d', '#eef1ff'][Math.floor(Math.random() * 5)], r: Math.random() * 6 }));
    let f = 0; const step = () => { g.clearRect(0, 0, cv.width, cv.height); P.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .35; p.r += .2; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * .6); g.restore(); }); if (++f < 130) requestAnimationFrame(step); else g.clearRect(0, 0, cv.width, cv.height); };
    step();
  }

  // Camera: live preview where the browser allows it, otherwise the phone's own camera through a file input.
  function capture(facing, cb, liveOnly) {
    const toCanvas = (src, w, h) => { const k = Math.min(1, 640 / Math.max(w, h)), c = el('canvas', { width: Math.round(w * k), height: Math.round(h * k) }); c.getContext('2d').drawImage(src, 0, 0, c.width, c.height); return c; };
    const file = el('input', { type: 'file', accept: 'image/*', id: 'camFile', hidden: true, onchange: () => { const f = file.files[0]; if (!f) return; const img = new Image(); img.onload = () => { const c = toCanvas(img, img.naturalWidth, img.naturalHeight); URL.revokeObjectURL(img.src); closeModal(); cb(c); }; img.src = URL.createObjectURL(f); } });
    file.setAttribute('capture', facing);
    const video = el('video', { autoplay: true, playsInline: true, muted: true, hidden: true });
    const snap = el('button', { class: 'btn gold wide', text: '📸 Take photo', hidden: true, onclick: () => { const c = toCanvas(video, video.videoWidth, video.videoHeight); closeModal(); cb(c); } });
    const pickBtn = el('button', { class: 'btn wide', text: '📷 Open camera or choose a photo', hidden: !!liveOnly, onclick: () => file.click() });
    const note = el('p', { class: 'note', text: liveOnly ? 'Starting your camera…' : '', hidden: !liveOnly });
    // Live-only (profile photos): no gallery. If the live preview is blocked, a phone can still open its camera directly; a computer cannot.
    const noLive = () => { if (!liveOnly) return; const phone = matchMedia('(pointer: coarse)').matches; if (phone) { pickBtn.hidden = false; pickBtn.textContent = tr('📷 Open my camera'); note.textContent = tr('Your phone camera will open. Take the photo now.'); } else { note.textContent = tr('No live camera is available here. Allow camera access, or join from your phone to add your face.'); liveOnly(); } };
    modal(el('div', { class: 'card' }, el('h3', { text: facing === 'user' ? 'Your agent photo' : 'Scanner' }), video, snap, note, pickBtn, file, el('button', { class: 'btn ghost wide', text: 'Cancel', onclick: closeModal })));
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) navigator.mediaDevices.getUserMedia({ video: { facingMode: facing }, audio: false }).then(st => {
      if ($('#modal').hidden) return st.getTracks().forEach(t => t.stop());
      S.stopCam = () => { st.getTracks().forEach(t => t.stop()); S.stopCam = null; };
      video.srcObject = st; video.hidden = false; snap.hidden = false; note.hidden = true; pickBtn.className = 'btn ghost wide'; pickBtn.textContent = tr('Choose a photo instead'); pickBtn.hidden = !!liveOnly;
    }).catch(noLive); else noLive();
  }
  const toAvatar = cv => { const s = Math.min(cv.width, cv.height), c = el('canvas', { width: 112, height: 112 }); c.getContext('2d').drawImage(cv, (cv.width - s) / 2, (cv.height - s) / 2, s, s, 0, 0, 112, 112); return c.toDataURL('image/jpeg', .72); };

  // Language: every player picks their own; puzzles stay identical, only the words change.
  function langPicker() {
    const s = el('select', { class: 'lang', 'aria-label': 'Language', onchange: () => { I.set(s.value); staticText(); S.view = ''; S.lobbySig = ''; S.barSig = ''; render(); } }, I.LANGS.map(([v, n]) => el('option', { value: v, text: n, selected: v === I.lang })));
    return el('label', { class: 'langwrap' }, '🌐', s);
  }
  function staticText() { document.querySelectorAll('[data-t]').forEach(e => { e.textContent = tr(e.dataset.t); }); document.querySelectorAll('[data-ta]').forEach(e => { e.setAttribute('aria-label', tr(e.dataset.ta)); e.title = tr(e.dataset.ta); }); }

  // ---------- render loop ----------
  let raf = 0; function render() { if (!raf) raf = requestAnimationFrame(() => { raf = 0; draw(); }); }
  function setView(key, build) { if (S.view === key) { S.refresh && S.refresh(); return; } S.view = key; S.refresh = null; S.hintCtx = null; $('#hintBody').dataset.sig = ''; const st = $('#stage'); st.replaceChildren(); st.scrollTop = 0; S.refresh = build(st) || null; }
  function draw() {
    const g = G(), inGame = g && g.status !== 'lobby' && g.order && g.order.includes(S.pid);
    $('#bar').hidden = $('#acts').hidden = !(inGame && g.status === 'playing'); $('#fab').hidden = !inGame;
    if (!S.code) return setView('home', viewHome);
    if (!g) return;
    if (g.status === 'lobby') return S.players[S.pid] ? setView('lobby', viewLobby) : null;
    if (!inGame) return setView('late', st => { st.append(el('div', { class: 'col rise hero' }, el('h2', { text: 'This party has already started' }), el('p', { class: 'mute', text: 'Ask the host for the code to their next game.' }), el('button', { class: 'btn', text: 'Back to start', onclick: leave }))); });
    referee(); chrome();
    if (g.status !== 'playing') return setView('end:' + g.status + g.run, viewEnd);
    if ((g.out || {})[S.pid]) return setView('out', st => { st.append(el('div', { class: 'col rise hero' }, el('h2', { text: 'You are watching from the van' }), el('p', { class: 'mute', text: 'The host took you off the active team. You can still follow the tracker and the radio.' }))); });
    const a = g.act, k = g.run + ':' + a;
    if (g.stage === 'open') return setView('open:' + g.run, viewOpen);
    if (g.stage === 'brief') return setView('brief:' + k, viewBrief);
    if (g.stage === 'tasks') { const t = curTask(S.pid, a); return t ? setView('task:' + k + t.key, st => viewTask(st, t)) : setView('wait:' + k, viewWait); }
    if (g.stage === 'vault' || (g.stage === 'wheel' && g.spinAt && Date.now() > g.spinAt + 6800)) return setView('vault:' + k + khFor(a), viewVault);
    if (g.stage === 'wheel') return setView('wheel:' + k, viewWheel);
    if (g.stage === 'event') return setView('event:' + k, viewEvent);
  }
  function chrome() {
    const g = G(), r = roleOf(S.pid), rem = remaining();
    const sig = S.pid + g.roles[S.pid] + ((g.senior || {})[S.pid] ? 's' : '') + g.act;
    if (S.barSig !== sig) { S.barSig = sig; $('#barMe').replaceChildren(av(S.pid, 'sm'), el('div', { class: 'grow' }, el('b', { text: nameOf(S.pid) }), el('small', { text: (g.senior || {})[S.pid] ? L`Senior ${r.name}` : r.name }))); $('#acts').replaceChildren(...E.ACTS.map((_, i) => el('i', { class: i < g.act ? 'done' : i === g.act ? 'on' : '' }))); }
    const t = $('#timer'); t.textContent = fmt(rem); t.classList.toggle('low', rem < 300); $('#trTimer').textContent = fmt(rem);
    const team = Math.round(active().reduce((s, p) => s + pctOf(p), 0) / Math.max(1, active().length)); $('#fabPct').textContent = team + '%'; $('#fab').style.setProperty('--p', team);
    const unread = allMsgs().filter(m => m.pid !== S.pid && m.t > S.lastRead).length; $('#fabN').hidden = !unread; $('#fabN').textContent = unread;
    const mans = myManuals(); const mb = $('#btnManual'); mb.querySelector('.n')?.remove(); if (mans.length) mb.append(el('span', { class: 'n', text: mans.length }));
    if ($('#tracker').classList.contains('open')) drawTracker();
    if ($('#manual').classList.contains('open')) drawManual();
    if ($('#hints').classList.contains('open')) drawHints();
  }

  // ---------- home, profile, lobby ----------
  function viewHome(st) {
    const err = el('p', { class: 'err' }), code = el('input', { class: 'txt code', id: 'joinCode', maxLength: 5, placeholder: 'CODE', autocomplete: 'off', 'aria-label': 'Party code' });
    const status = el('span', { class: 'chip', text: 'Connecting…' });
    const create = el('button', { class: 'btn gold wide', text: 'Create a party', disabled: true, onclick: () => profile(null) });
    const join = el('button', { class: 'btn', text: 'Join', disabled: true, onclick: async () => {
      const c = code.value.trim().toUpperCase(); err.textContent = ''; if (c.length < 4) return (err.textContent = tr('Type the code your host shared.'));
      join.disabled = true; let g = null; try { g = await S.T.get('games/' + c); } catch {} join.disabled = false;
      if (!g) return (err.textContent = tr('No party with that code. Check it with your host.'));
      if (g.status !== 'lobby' && !(g.order || []).includes(S.pid)) return (err.textContent = tr('That party has already started.'));
      profile(c);
    } });
    code.addEventListener('keydown', e => { if (e.key === 'Enter') join.click(); });
    st.append(el('div', { class: 'col rise hero' },
      el('div', { class: 'row' }, el('div', { class: 'keyhole' }), el('span', { class: 'grow' }), langPicker()),
      el('div', {}, el('p', { class: 'eyebrow', text: 'Online escape game · 2 to 10 players' }), el('h1', {}, 'Keyhole', el('span', { text: 'Escape Party' }))),
      el('p', { class: 'mute', text: 'One story, one clock, and a different job for every player. Search the web, grab your camera, take notes and talk fast. Nobody can open the locks alone.' }),
      el('div', { class: 'card' }, create, el('p', { class: 'note', text: 'or join a friend\'s party' }), el('div', { class: 'answer' }, code, join), err, status),
      el('div', { class: 'steps' },
        el('div', {}, el('b', { text: 'Pick your face' }), 'Take a selfie. It becomes your agent badge.'),
        el('div', {}, el('b', { text: 'Get a role' }), 'Detective, Hacker, Navigator… each with its own tasks and perk.'),
        el('div', {}, el('b', { text: 'Spin the wheel' }), 'After every few tasks the wheel picks a Key Holder who must enter what the others found.'),
        el('div', {}, el('b', { text: 'Beat midnight' }), 'Bonuses, penalties and plot twists move the clock.'))));
    const ready = () => { if (!S.T) return; create.disabled = join.disabled = false; status.textContent = tr(S.T.mode === 'local' ? 'Practice mode on this device — online play needs the hosted version' : 'Online multiplayer ready'); status.className = 'chip ' + (S.T.mode === 'local' ? 'gold' : 'ok'); };
    ready(); return ready;
  }

  function profile(code) {
    S.view = 'profile'; S.refresh = null; const st = $('#stage'); st.replaceChildren();
    const pic = el('span', { class: 'av lg' }), err = el('p', { class: 'err' });
    const name = el('input', { class: 'txt', id: 'agentName', maxLength: 16, placeholder: 'Your name', value: S.profile.name, autocomplete: 'off', 'aria-label': 'Your name' });
    const go = el('button', { class: 'btn gold wide' });
    const selfie = () => capture('user', cv => { S.profile.avatar = toAvatar(cv); show(); sfx('pop'); }, () => { S.camFailed = true; show(); });
    const show = () => { pic.replaceChildren(S.profile.avatar ? el('img', { src: S.profile.avatar, alt: 'Your photo' }) : '🙂'); go.textContent = tr(S.profile.avatar ? (code ? 'Join the party' : 'Create the party') : S.camFailed ? 'Continue without a photo' : 'Take your photo to continue'); go.className = 'btn wide ' + (S.profile.avatar ? 'gold' : 'ghost'); };
    go.onclick = async () => {
      if (!S.profile.avatar && !S.camFailed) return selfie();
      const n = name.value.trim(); if (!n) return (err.textContent = tr('Agents need a name.'));
      S.profile.name = n; go.disabled = true;
      if (!code) { // new party
        const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let c; do { c = Array.from({ length: 5 }, () => A[Math.floor(Math.random() * A.length)]).join(''); } while (await S.T.get('games/' + c).catch(() => null));
        S.code = c; S.game = null; S.players = {};
        write(gp(), { code: c, hostId: S.pid, createdAt: Date.now(), status: 'lobby', story: E.STORY.id, run: 0 }, true);
      } else { S.code = code; }
      persist(); watch(); S.joining = true; render();
    };
    st.append(el('div', { class: 'col rise hero' },
      el('p', { class: 'eyebrow', text: code ? L`Joining party ${code}` : 'New party' }), el('h2', { text: 'Who is on the night shift?' }),
      el('div', { class: 'card', style: 'align-items:center' }, pic, el('button', { class: 'btn', text: '📸 Take my photo', onclick: () => selfie() }), el('p', { class: 'note', text: 'Live photo only: it is taken with your camera now, uploads are not accepted. Your face goes on your badge, the wheel and the wanted poster, and is only shared with your party.' })),
      name, err, go, el('button', { class: 'btn ghost sm', text: '← Back', onclick: () => { S.view = ''; render(); } })));
    show();
  }
  // After the first snapshots arrive: put myself in the party (or bounce if it is full or started).
  function maybeJoin() {
    if (!S.joining || !S.gotGame || !S.gotPlayers || !G()) return;
    S.joining = false; const g = G(), mine = S.players[S.pid];
    if (!mine && g.status !== 'lobby') return;
    if (!mine && Object.keys(S.players).length >= 10) { toast('That party is full (10 players).'); return leave(); }
    write(pp(), { ...(mine || { joinedAt: Date.now() }), id: S.pid, name: S.profile.name, avatar: S.profile.avatar, level: S.profile.level }, true);
  }
  function leave() { S.unwatch && S.unwatch(); S.code = null; S.game = null; S.players = {}; S.view = ''; persist(); render(); }

  function viewLobby(st) {
    const list = el('div', { class: 'plist' }), foot = el('div', { class: 'col' }), count = el('h3');
    const copy = el('button', { class: 'btn ghost sm', text: 'Copy code', onclick: () => { (navigator.clipboard ? navigator.clipboard.writeText(S.code) : Promise.reject()).then(() => { copy.textContent = tr('Copied'); }).catch(() => { copy.textContent = tr('Read it out loud'); }); } });
    st.append(el('div', { class: 'col rise' },
      el('div', { class: 'row' }, el('p', { class: 'eyebrow grow', text: 'Party code — share it with your players' }), langPicker()), el('div', { class: 'bigcode', text: S.code }), el('div', { class: 'row', style: 'justify-content:center' }, copy),
      el('div', { class: 'row' }, count), list,
      el('div', { class: 'card' }, el('h3', { text: 'Your level' }), el('p', { class: 'note', text: 'Everyone picks their own. It changes how hard your tasks are, so beginners and experts can play together.' }), el('div', { class: 'seg', id: 'lvl' }, E.LEVELS.map(l => el('button', { text: l.name, 'data-l': l.id, onclick: () => { S.profile.level = l.id; persist(); write(pp(), { level: l.id }); } })))),
      el('div', {}, el('h3', { text: 'Story', style: 'margin-bottom:10px' }), el('div', { class: 'stories' },
        el('div', { class: 'story on' }, el('div', { class: 'gem' }), el('span', { class: 'chip gold', text: 'Selected' }), el('h3', { text: E.STORY.title }), el('p', { class: 'note', text: E.STORY.blurb }), el('p', { class: 'note mono', text: E.STORY.tag })),
        el('div', { class: 'story lock' }, el('span', { class: 'chip', text: '🔒 Coming soon' }), el('h3', { text: 'Signal Lost' }), el('p', { class: 'note', text: 'An arctic research station stops answering.' })),
        el('div', { class: 'story lock' }, el('span', { class: 'chip', text: '🔒 Coming soon' }), el('h3', { text: 'The Clockmaker\'s Will' }), el('p', { class: 'note', text: 'Twelve clocks, one inheritance, no key.' })))),
      foot));
    const refresh = () => {
      const g = G(), ids = Object.keys(S.players).sort((a, b) => (S.players[a].joinedAt || 0) - (S.players[b].joinedAt || 0)), host = g.hostId === S.pid, min = S.T.mode === 'local' ? 1 : 2;
      const sig = JSON.stringify(ids.map(i => [i, S.players[i].name, S.players[i].level, (S.players[i].avatar || '').length])) + host;
      if (S.lobbySig === sig && foot.firstChild) return; S.lobbySig = sig;
      count.textContent = L`${ids.length} of 10 agents in the room`;
      list.replaceChildren(...ids.map(i => el('div', { class: 'pcard' }, av(i, 'md'), el('b', { text: S.players[i].name + (i === S.pid ? ' ' + tr('(you)') : '') }), el('div', { class: 'row', style: 'justify-content:center' }, el('span', { class: 'chip', text: E.LEVELS[S.players[i].level ?? 1].name }), i === g.hostId ? el('span', { class: 'chip gold', text: 'Host' }) : null))));
      document.querySelectorAll('#lvl button').forEach(b => b.classList.toggle('on', +b.dataset.l === (S.players[S.pid].level ?? 1)));
      foot.replaceChildren(host ? el('button', { class: 'btn gold wide', text: ids.length < min ? 'Waiting for at least 2 players…' : L`Start the night shift (${ids.length} players)`, disabled: ids.length < min, onclick: () => start(ids) }) : el('p', { class: 'mute', style: 'text-align:center', text: 'Waiting for the host to start…' }),
        el('p', { class: 'note', style: 'text-align:center', text: 'Best on a voice call or in the same room. There is also a team radio inside the game.' }));
    };
    S.lobbySig = ''; refresh(); return refresh;
  }
  function start(ids) {
    const g = G(), seed = Math.random().toString(36).slice(2, 10), r = E.makeRng(seed), order = E.shuffle(r, ids), roles = {}, levels = {};
    const rs = E.shuffle(r, E.ROLES); order.forEach((p, i) => { roles[p] = rs[i % rs.length].id; levels[p] = S.players[p].level ?? 1; });
    const mins = order.reduce((s, p) => s + E.LEVELS[levels[p]].minutes, 0) / order.length, now = Date.now();
    write(gp(), { code: g.code, hostId: g.hostId, createdAt: g.createdAt, story: g.story, status: 'playing', seed, run: (g.run || 0) + 1, order, roles, levels, duration: Math.round(mins * 60), startedAt: now, stage: 'open', act: 0, step: 1, stageAt: now, spinAt: 0, adj: {}, out: {}, senior: {} }, true);
    sfx('win');
  }

  // ---------- story screens ----------
  function readyBar(key, label) {
    const box = el('div', { class: 'col' });
    const refresh = () => {
      const mine = (prog(S.pid).ready || {})[key], wait = active().filter(p => !(prog(p).ready || {})[key]), sig = mine + wait.join();
      if (box.dataset.sig === sig) return; box.dataset.sig = sig;
      box.replaceChildren(mine ? el('div', { class: 'card' }, el('p', { class: 'mute', text: wait.length ? 'Waiting for the rest of the team…' : 'Everyone is ready.' }), el('div', { class: 'row' }, wait.map(p => el('span', { class: 'chip' }, av(p, 'sm'), nameOf(p)))))
        : el('button', { class: 'btn gold wide', text: label, onclick: () => { myProg({ ready: { [key]: true } }); sfx('pop'); } }));
    };
    refresh(); return [box, refresh];
  }
  function viewOpen(st) {
    const g = G(), r = roleOf(S.pid), cine = el('div', { class: 'cine' }, E.STORY.opening.map(t => el('p', { text: t })));
    const [bar, refresh] = readyBar('open', 'I wrote down my badge — ready');
    const rest = el('div', { class: 'col', hidden: true },
      el('div', { class: 'rolecard' }, el('div', { class: 'in', style: `--c:${r.color}` }, el('p', { class: 'eyebrow', text: 'Your role tonight' }), av(S.pid, 'lg'), el('h2', { text: L`${nameOf(S.pid)}, the ${r.name}` }), el('p', { class: 'mute', text: r.line }), el('span', { class: 'chip gold', text: E.PERKS[r.perk] }), el('p', { class: 'note', text: L`Your tasks are set to ${E.LEVELS[levelOf(S.pid)].name}. Tasks in your specialty pay double speed bonuses.` }))),
      el('div', { class: 'card' }, el('h3', { text: 'Your badge ID' }), el('div', { class: 'badge', text: E.badgeFor(g.seed + g.run, S.pid) }), el('p', { class: 'note', text: 'Write it down or photograph it now. You will need it much later, and it will not be shown again.' })), bar);
    const skip = el('button', { class: 'btn ghost sm', text: 'Skip intro ›', style: 'align-self:flex-start' });
    st.append(el('div', { class: 'col' }, el('p', { class: 'eyebrow', text: E.STORY.title }), cine, skip, rest));
    const lines = [...cine.children]; let i = 0, timer;
    const next = () => { if (!cine.isConnected) return; if (i >= lines.length) { rest.hidden = false; rest.classList.add('rise'); skip.hidden = true; sfx('pop'); return; } lines.forEach(l => l.classList.add('old')); lines[i].classList.remove('old'); lines[i++].classList.add('in'); sfx('tick'); timer = setTimeout(next, 2600); };
    skip.onclick = () => { clearTimeout(timer); lines.forEach(l => l.classList.add('in', 'old')); i = lines.length; next(); };
    setTimeout(next, 400); return refresh;
  }
  function viewBrief(st) {
    const a = G().act, A = E.ACTS[a], [bar, refresh] = readyBar('b' + a, 'Ready — start the tasks');
    st.append(el('div', { class: 'col rise' }, el('p', { class: 'eyebrow', text: L`Act ${a + 1} of ${E.ACTS.length} · ${A.place}` }), el('h1', { text: A.name }), el('p', { text: A.brief }),
      el('div', { class: 'card' }, el('h3', { text: 'Your jobs this act' }), plan(S.pid, a).map(t => el('div', { class: 'row' }, el('span', { class: 'thead' }, el('span', { class: 'ico', style: 'width:40px;height:40px;font-size:20px', text: E.TASKS[t.type].icon })), el('b', { class: 'grow', text: E.TASKS[t.type].title }), t.special ? el('span', { class: 'chip gold', text: 'Specialty ×2' }) : null)), el('p', { class: 'note', text: 'Everyone has different jobs. When all are done, the wheel picks a Key Holder for the lock.' })), bar));
    return refresh;
  }

  function viewTask(st, task) {
    const g = G(), T = E.TASKS[task.type], spec = E.specFor(g, S.pid, task), lv = levelOf(S.pid), role = roleOf(S.pid), senior = (g.senior || {})[S.pid];
    const t0 = Date.now(); let wrongs = 0, hinted = false, costs = 0, solved = false;
    const err = el('p', { class: 'err' }), body = el('div', { class: 'col' }), hintBox = el('div', { class: 'hintbox', hidden: true });
    const adj = (suffix, v, k, l) => myProg({ adj: { [task.key + suffix]: { v, t: Date.now(), k, ...(l ? { l } : {}) } } });
    const finish = skipped => {
      if (solved) return; solved = true; const d = Math.round((Date.now() - t0) / 1000), patch = { done: { [task.key]: { t: Date.now(), d: skipped ? 999 : d, w: wrongs, h: hinted ? 1 : 0, s: skipped ? 1 : 0 } } };
      if (!skipped && !hinted && !wrongs && d <= T.par) patch.adj = { [task.key + 'b']: { v: 20 * (task.special ? 2 : 1) * (role.perk === 'speed' ? 2 : 1), t: Date.now(), k: 'b' } };
      if (!skipped) { sfx('ok'); confetti(50); toast(L`Solved: ${T.title}`); }
      myProg(patch);
    };
    const api = { sfx, capture, solve: () => finish(false),
      wrong: msg => { wrongs++; const free = role.perk === 'shield' && wrongs === 1, pen = E.LEVELS[lv].wrong; err.textContent = tr(msg || 'Not quite.') + ' ' + (free ? tr('Your perk covered that one.') : `−${pen}s`); if (free) sfx('bad'); else adj('w' + wrongs, -pen, 'w'); card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake'); },
      cost: (v, l) => adj('c' + (++costs), v, 'c', l) };
    const skipCost = role.perk === 'skip' ? 60 : 120;
    const perkFree = role.perk === 'hint' && !(prog(S.pid).fh || {})[task.act];
    S.hintCtx = { title: T.title, used: false, cost: senior || perkFree ? 0 : 1, why: senior ? 'Senior agents get free hints.' : perkFree ? 'Your perk: first hint of each act is free.' : '',
      reveal: () => { hinted = true; hintBox.hidden = false; hintBox.textContent = '💡 ' + tr(spec.hint); if (perkFree && !senior) myProg({ fh: { [task.act]: 1 } }); return tr(spec.hint); } };
    const hintBtn = el('button', { class: 'btn ghost sm', text: 'ⓘ Need a hint?', onclick: () => sheet('hints', true) });
    let armed = false; const skipBtn = el('button', { class: 'btn ghost sm', text: L`Skip (−${fmt(skipCost).replace(/^0/, '')})`, onclick: () => { if (!armed) { armed = true; skipBtn.textContent = L`Tap again to skip (−${fmt(skipCost).replace(/^0/, '')})`; return; } adj('s', -skipCost, 's'); finish(true); } });
    const a = active(), partner = a[(a.indexOf(S.pid) + 1) % a.length];
    const card = el('div', { class: 'card' }, el('p', { class: 'ask', text: spec.ask }), body);
    T.mount(body, spec, api);
    if (spec.input) { const inp = el('input', { class: 'txt', id: 'answer', placeholder: spec.input.ph, autocomplete: 'off', inputMode: spec.input.num ? 'numeric' : 'text', 'aria-label': 'Your answer' }), sub = () => { if (!inp.value.trim()) return; spec.check(inp.value) ? api.solve() : api.wrong(); }; inp.addEventListener('keydown', e => { if (e.key === 'Enter') sub(); }); card.append(el('div', { class: 'answer' }, inp, el('button', { class: 'btn', text: 'Enter', onclick: sub }))); }
    card.append(err);
    st.append(el('div', { class: 'col rise' },
      el('div', { class: 'row' }, el('p', { class: 'eyebrow grow', text: L`Act ${task.act + 1} · Task ${task.round + 1} of ${E.ACTS[task.act].rounds}` }), task.special ? el('span', { class: 'chip gold', text: role.icon + ' ' + tr('Specialty ×2') }) : null, el('span', { class: 'chip', text: E.LEVELS[lv].name })),
      el('div', { class: 'thead' }, el('span', { class: 'ico', text: T.icon }), el('h2', { text: T.title })),
      E.FLAVOUR[task.type][task.act] ? el('p', { class: 'story-line', text: E.FLAVOUR[task.type][task.act] }) : null,
      T.paired ? el('div', { class: 'card', style: 'flex-direction:row;align-items:center' }, av(partner, 'md'), el('p', { class: 'grow' }, el('b', { text: partner === S.pid ? 'You hold your own manual. ' : L`${nameOf(partner)} holds the manual. ` }), partner === S.pid ? 'Open the 📖 at the top.' : 'Call them: they open their 📖 Field manual and talk you through it.')) : null,
      card, hintBox, el('div', { class: 'tools' }, hintBtn, skipBtn)));
  }

  function myManuals() {
    const g = G(); if (!g || g.status !== 'playing' || g.stage !== 'tasks') return [];
    const a = active(), i = a.indexOf(S.pid); if (i < 0) return []; const owner = a[(i - 1 + a.length) % a.length];
    return plan(owner, g.act).filter(t => E.TASKS[t.type].paired && !(prog(owner).done || {})[t.key]).map(t => ({ owner, task: t }));
  }
  function drawManual() {
    const mans = myManuals(), sig = mans.map(m => m.owner + m.task.key).join(); const b = $('#manBody'); if (b.dataset.sig === sig) return; b.dataset.sig = sig;
    b.replaceChildren(...(mans.length ? mans.map(m => { const c = el('div', { class: 'card' }, el('div', { class: 'row' }, av(m.owner, 'sm'), el('h3', { class: 'grow', text: m.owner === S.pid ? L`For your own task: ${E.TASKS[m.task.type].title}` : L`For ${nameOf(m.owner)}'s task: ${E.TASKS[m.task.type].title}` }))); E.TASKS[m.task.type].manual(c, E.specFor(G(), m.owner, m.task)); return c; })
      : [el('p', { class: 'mute', text: 'No manual pages right now. When a teammate gets a task that needs you, the pages appear here and the 📖 button shows a red number.' })]));
  }

  function viewWait(st) {
    const list = el('div', { class: 'wait-list' });
    st.append(el('div', { class: 'col rise' }, el('p', { class: 'eyebrow', text: 'Your jobs are done' }), el('h2', { text: 'Now help the others' }), el('p', { class: 'mute', text: 'The wheel spins when everyone is through. Check your 📖 manual, answer the radio, or talk a teammate through their task.' }), list));
    const refresh = () => { const a = G().act, rest = active().filter(p => !actDone(p, a)), sig = rest.map(p => p + doneIn(p, a)).join(); if (list.dataset.sig === sig) return; list.dataset.sig = sig; list.replaceChildren(...rest.map(p => { const t = curTask(p, a); return el('div', { class: 'row' }, av(p, 'sm'), el('div', { class: 'grow' }, el('b', { text: nameOf(p) }), el('div', { class: 'note', text: E.TASKS[t.type].icon + ' ' + tr(E.TASKS[t.type].title) })), el('span', { class: 'pct', text: `${doneIn(p, a)}/${E.ACTS[a].rounds}` })); })); };
    refresh(); return refresh;
  }

  function viewWheel(st) {
    const g = G(), act = g.act, a = active(), kh = khFor(act), n = a.length, seg = 6.2832 / n;
    const cv = el('canvas', { width: 600, height: 600 }), c = cv.getContext('2d'), out = el('div', { class: 'col' });
    const imgs = a.map(p => { const src = (S.players[p] || {}).avatar; if (!src || !src.startsWith('data:image/jpeg')) return null; const i = new Image(); i.src = src; return i; });
    const spinBtn = el('button', { class: 'btn gold wide', text: '🎡 Spin the wheel', onclick: () => { myProg({ spin: { [act]: Date.now() } }); spinBtn.disabled = true; } });
    out.append(spinBtn);
    st.append(el('div', { class: 'col rise' }, el('p', { class: 'eyebrow', text: L`Act ${act + 1} · ${E.ACTS[act].vault}` }), el('h2', { text: 'Who holds the key?' }), el('p', { class: 'mute', text: 'The wheel picks one Key Holder. They face the lock alone, and everyone else reads out what they found.' }), el('div', { class: 'wheelwrap' }, cv), out));
    let lastSeg = -1, shown = false;
    const final = -1.5708 - (a.indexOf(kh) + .5) * seg + 6.2832 * 6;
    const frame = () => {
      if (!cv.isConnected) return; const sp = G().spinAt, t = sp ? Math.min(1, (Date.now() - sp) / 5200) : 0;
      const ang = sp ? final * (1 - Math.pow(1 - t, 4)) : Date.now() / 5000;
      c.clearRect(0, 0, 600, 600); c.save(); c.translate(300, 300); c.rotate(ang);
      a.forEach((p, i) => {
        const col = roleOf(p).color; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 296, i * seg, (i + 1) * seg); c.closePath(); c.fillStyle = i % 2 ? '#151d42' : '#1c2654'; c.fill(); c.strokeStyle = col; c.lineWidth = 5; c.stroke();
        c.save(); c.rotate((i + .5) * seg); c.translate(n > 6 ? 215 : 190, 0); c.rotate(1.5708); const R = n > 6 ? 38 : 56;
        c.beginPath(); c.arc(0, 0, R + 5, 0, 7); c.fillStyle = col; c.fill(); c.save(); c.beginPath(); c.arc(0, 0, R, 0, 7); c.clip();
        if (imgs[i] && imgs[i].complete) c.drawImage(imgs[i], -R, -R, R * 2, R * 2); else { c.fillStyle = '#0e1533'; c.fillRect(-R, -R, R * 2, R * 2); c.fillStyle = '#eef1ff'; c.font = `700 ${R}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(nameOf(p)[0].toUpperCase(), 0, 3); }
        c.restore(); c.fillStyle = '#eef1ff'; c.font = '700 20px sans-serif'; c.textAlign = 'center'; c.fillText(nameOf(p).slice(0, 10), 0, R + 30); c.restore();
      });
      c.restore(); c.beginPath(); c.arc(300, 300, 34, 0, 7); c.fillStyle = '#f2b84b'; c.fill(); c.fillStyle = '#070b1d'; c.font = '30px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('🗝️', 300, 302);
      if (sp) { spinBtn.hidden = true; const s = Math.floor(ang / seg); if (s !== lastSeg && t < 1) { lastSeg = s; sfx('spin'); }
        if (t >= 1 && !shown) { shown = true; sfx('win'); confetti(); out.replaceChildren(el('div', { class: 'winner' }, av(kh, 'lg'), el('p', { class: 'eyebrow', text: 'Key Holder' }), el('h2', { text: kh === S.pid ? 'It is you!' : nameOf(kh) }), el('p', { class: 'mute', text: 'Heading to the lock…' }))); } }
      requestAnimationFrame(frame);
    };
    frame(); return () => { if ((prog(S.pid).spin || {})[act]) spinBtn.disabled = true; };
  }

  function viewVault(st) {
    const g = G(), act = g.act, A = E.ACTS[act], a = active(), kh = khFor(act), V = E.vaultFor(g, act, a, kh), me = S.pid === kh;
    const mine = V.frags.filter(f => f.pid === S.pid);
    const fragCard = f => el('div', { class: 'frag', style: f.color ? `--sc:${f.color}` : '' }, f.color ? el('span', { class: 'dot' }) : null, el('b', { text: f.label }), el('span', { class: 'v' + (f.eq ? ' eq' : ''), text: f.value }));
    const head = [el('p', { class: 'eyebrow', text: L`Act ${act + 1} · the lock` }), el('h2', { text: A.vault }), el('p', { class: 'story-line', text: A.vaultLine })];
    if (!me) {
      st.append(el('div', { class: 'col rise' }, ...head, el('div', { class: 'card', style: 'flex-direction:row;align-items:center' }, av(kh, 'md'), el('p', { class: 'grow' }, el('b', { text: L`${nameOf(kh)} is the Key Holder. ` }), 'They cannot see any of this. Tell them exactly what you hold.')), ...mine.map(fragCard), act === 2 ? el('p', { class: 'note', text: 'Work out your sum first, then give them the result for that dial.' }) : null));
      return;
    }
    let buf = ''; let tries = 0; const err = el('p', { class: 'err' }), slots = el('div', { class: 'slots' });
    const paint = () => slots.replaceChildren(...V.slots.map((s, i) => el('div', { class: 'slot' + (i === buf.length ? ' cur' : ''), style: s.color ? `--sc:${s.color}` : '' }, el('small', { class: s.color ? '' : 'plain', text: s.label }), buf[i] || '')));
    const press = ch => { if (S.view.indexOf('vault') || (prog(kh).vault || {})[act]) return; if (ch === '⌫') buf = buf.slice(0, -1); else if (buf.length < V.L) { buf += ch; sfx('tick'); } paint(); open.disabled = buf.length < V.L; };
    const open = el('button', { class: 'btn gold wide', text: '🔓 Open the lock', disabled: true, onclick: () => {
      if (buf === V.code) { sfx('win'); confetti(); myProg({ vault: { [act]: true } }); err.textContent = ''; open.textContent = tr('Open!'); open.disabled = true; return; }
      tries++; myProg({ adj: { ['v' + act + 'w' + tries]: { v: -30, t: Date.now(), k: 'v' } } }); err.textContent = tr('The lock rattles and stays shut.') + ' −30s'; slots.classList.remove('shake'); void slots.offsetWidth; slots.classList.add('shake'); buf = ''; paint(); open.disabled = true;
    } });
    const keys = el('div', { class: 'keys' + (V.letters ? ' alpha26' : '') }, [...(V.letters ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' : '123456789'), ...(V.letters ? [] : ['0']), '⌫'].map(ch => el('button', { text: ch, 'aria-label': ch === '⌫' ? 'Delete' : ch, onclick: () => press(ch) })));
    const holders = [...new Set(V.frags.map(f => f.pid))].filter(p => p !== S.pid);
    S.vaultKey && document.removeEventListener('keydown', S.vaultKey);
    S.vaultKey = e => { if (!slots.isConnected) return document.removeEventListener('keydown', S.vaultKey); const k = e.key.toUpperCase(); if (e.key === 'Backspace') press('⌫'); else if (e.key === 'Enter') open.click(); else if (k.length === 1 && (V.letters ? /[A-Z]/ : /[0-9]/).test(k)) press(k); };
    document.addEventListener('keydown', S.vaultKey);
    st.append(el('div', { class: 'col rise' }, ...head, el('div', { class: 'card' }, el('p', {}, el('b', { text: 'You are the Key Holder. ' }), holders.length ? 'Your team holds the pieces. Ask each of them what they have.' : 'Practice mode: your own pieces are below.'), el('div', { class: 'row' }, holders.map(p => el('span', { class: 'chip' }, av(p, 'sm'), nameOf(p))))), slots, err, open, keys, ...mine.map(fragCard)));
    paint();
    S.hintCtx = { title: A.vault, used: false, cost: 2, why: '', reveal: () => L`The code starts with ${V.code[0]} and ends with ${V.code.at(-1)}.` };
  }

  function viewEvent(st) {
    const g = G(), act = g.act, ev = E.eventFor(g, act, active()), [bar, refresh] = readyBar('e' + act, 'Onwards');
    const mvp = (g.adj || {})['mvp' + act];
    const C = {
      promo: () => ['role', '🎖️', 'Promotion', L`${nameOf(ev.a)} cracked the last lock so cleanly that headquarters made it official: Senior ${roleOf(ev.a).name}. Their hints are free from now on.`, av(ev.a, 'md')],
      swap: () => ['role', '🔀', 'Role swap', L`Change of plan. ${nameOf(ev.a)} is now the ${roleOf(ev.a).name} and ${nameOf(ev.b)} is now the ${roleOf(ev.b).name}. New jobs, new perks.`, el('div', { class: 'row', style: 'justify-content:center' }, av(ev.a, 'md'), av(ev.b, 'md'))],
      bonus: () => ['good', '🚕', 'Lucky break', 'A night-bus driver recognises the feather and knows a shortcut.', el('div', { class: 'delta plus', text: sign(ev.delta) })],
      malus: () => ['bad', '🚨', 'Roadblock', 'A patrol car stops you for questions you do not have time to answer.', el('div', { class: 'delta minus', text: sign(ev.delta) })],
    }[ev.kind]();
    sfx(ev.kind === 'malus' ? 'bad' : 'win');
    st.append(el('div', { class: 'col rise' }, el('p', { class: 'eyebrow', text: L`Act ${act + 1} complete · plot twist` }), el('div', { class: 'card event ' + C[0] }, el('div', { class: 'emo', text: C[1] }), el('h2', { text: C[2] }), el('p', { text: C[3] }), C[4]),
      mvp ? el('div', { class: 'card', style: 'flex-direction:row;align-items:center' }, av(mvp.p, 'md'), el('p', { class: 'grow' }, el('b', { text: L`Fastest agent: ${nameOf(mvp.p)}. ` }), 'The whole team gets the time.'), el('span', { class: 'delta plus', text: '+30s' })) : null, bar));
    return refresh;
  }

  function viewEnd(st) {
    const g = G(), won = g.status === 'won', rem = remaining(), a = g.order, host = g.hostId === S.pid;
    const stat = p => { const d = Object.values(prog(p).done || {}); return { time: d.reduce((s, x) => s + (x.d || 0), 0), wrong: d.reduce((s, x) => s + (x.w || 0), 0), hints: d.reduce((s, x) => s + (x.h || 0), 0), bonus: Object.values(prog(p).adj || {}).filter(x => x.k === 'b').length }; };
    const best = (f, dir = 1) => a.slice().sort((x, y) => dir * (f(stat(x)) - f(stat(y))))[0];
    const stars = won ? (rem > g.duration * .25 ? 3 : rem > g.duration * .1 ? 2 : 1) : 0;
    const suspect = E.pick(E.makeRng(g.seed + 'mask'), a), word = E.vaultFor(g, 3, active(), khFor(3)).code;
    if (won) { sfx('win'); confetti(220); }
    st.append(el('div', { class: 'col rise' },
      el('p', { class: 'eyebrow', text: won ? 'Case closed' : 'Midnight' }), el('h1', { text: won ? 'The stone is safe' : 'The train has left' }),
      el('div', { class: 'cine', style: 'min-height:0' }, (won ? E.STORY.win : E.STORY.lose).map(t => el('p', { class: 'in', text: t }))),
      won ? el('div', { class: 'card', style: 'align-items:center' }, el('div', { class: 'stars', text: '★'.repeat(stars) + '☆'.repeat(3 - stars) }), el('p', {}, 'Hidden in the ', el('b', { class: 'mono', text: word }), ' all along. Time to spare: ', el('b', { class: 'mono', text: fmt(rem) }))) : el('div', { class: 'card' }, el('p', { text: L`You reached Act ${g.act + 1} of ${E.ACTS.length}. The Magpie always comes back for a second try.` })),
      won ? el('div', { class: 'wanted' }, el('p', { class: 'eyebrow', text: 'Under the Magpie\'s mask' }), av(suspect, 'lg'), el('h3', { text: L`…a perfect copy of ${nameOf(suspect)}'s face.` }), el('p', { class: 'note', text: L`${nameOf(suspect)}, you have some explaining to do.` })) : null,
      a.length > 1 ? el('div', { class: 'awards' }, [['⚡ Fastest hands', best(s => s.time)], ['🎯 Fewest mistakes', best(s => s.wrong)], ['🚀 Most speed bonuses', best(s => s.bonus, -1)], ['🛟 Asked for most hints', best(s => s.hints, -1)]].map(([t, p]) => el('div', { class: 'award' }, av(p, 'md'), el('b', { text: nameOf(p) }), el('span', { class: 'note', text: t })))) : null,
      host ? el('button', { class: 'btn gold wide', text: 'Play again with the same party', onclick: () => write(gp(), { code: g.code, hostId: g.hostId, createdAt: g.createdAt, story: g.story, status: 'lobby', run: g.run }, true) }) : el('p', { class: 'mute', style: 'text-align:center', text: 'The host can start another round. Puzzles change every time.' })));
  }

  // ---------- tracker ----------
  function drawTracker() {
    const g = G(), b = $('#trBody'); if (!g || !g.order) return;
    document.querySelectorAll('#tracker .tabs button').forEach(x => x.classList.toggle('on', x.dataset.tab === S.tab));
    if (S.tab === 'team') {
      const act = g.act, kh = g.stage === 'vault' || (g.stage === 'wheel' && g.spinAt && Date.now() > g.spinAt + 5200) ? khFor(act) : null;
      const rows = g.order.map(p => {
        const out = (g.out || {})[p], t = curTask(p, act), pl = plan(p, act), dn = prog(p).done || {};
        const status = out ? 'Off the team' : g.status !== 'playing' ? 'Night over' : g.stage === 'tasks' ? (t ? L`Working on: ${E.TASKS[t.type].title}` : 'Done — helping the others') : g.stage === 'wheel' ? 'At the wheel' : g.stage === 'vault' ? (p === kh ? 'Key Holder — at the lock' : 'Reading out their pieces') : (prog(p).ready || {})[{ open: 'open', brief: 'b' + act, event: 'e' + act }[g.stage]] ? 'Ready' : 'Reading the briefing';
        return [p, out, status, pl.map(x => dn[x.key] ? 'd' : t && x.key === t.key && g.stage === 'tasks' ? 'a' : ''), pctOf(p), p === kh];
      });
      const sig = 'team' + JSON.stringify(rows) + g.act + S.armOut; if (b.dataset.sig === sig) return; b.dataset.sig = sig;
      b.replaceChildren(el('p', { class: 'eyebrow', text: g.status === 'playing' ? L`Act ${g.act + 1} of ${E.ACTS.length} · ${E.ACTS[g.act].name}` : 'Final report' }), ...rows.map(([p, out, status, pips, pct, isKh]) => el('div', { class: 'trow' + (out ? ' out' : '') }, av(p),
        el('div', { style: 'min-width:0' }, el('div', { class: 'nm' }, nameOf(p), p === S.pid ? el('span', { class: 'chip', text: 'you' }) : null, isKh ? el('span', { class: 'chip gold', text: '🗝️ Key Holder' }) : null),
          el('div', { class: 'st', text: ((g.senior || {})[p] ? L`Senior ${roleOf(p).name}` : tr(roleOf(p).name)) + ' · ' + tr(E.LEVELS[levelOf(p)].name) }), el('div', { class: 'st', text: status }), el('div', { class: 'pips' }, pips.map(c => el('i', { class: c })))),
        el('div', { style: 'text-align:right' }, el('div', { class: 'pct', text: pct + '%' }), g.hostId === S.pid && p !== S.pid && !out && g.status === 'playing' ? el('button', { class: 'btn ghost sm', style: 'margin-top:6px;min-height:30px;padding:0 8px;font-size:11px', text: S.armOut === p ? 'Confirm' : 'Remove', title: 'Take a player who left off the team', onclick: () => { if (S.armOut !== p) { S.armOut = p; return drawTracker(); } S.armOut = null; write(gp(), { out: { [p]: true } }); } }) : null))),
        el('p', { class: 'note', text: 'Bars are this act\'s tasks. The percentage is the whole night.' }));
    } else if (S.tab === 'radio') {
      S.lastRead = Date.now(); const msgs = allMsgs().slice(-40), sig = 'radio' + msgs.length + (msgs.at(-1) || {}).t; if (b.dataset.sig === sig) return; b.dataset.sig = sig;
      const inp = el('input', { class: 'txt', id: 'radioMsg', maxLength: 140, placeholder: 'Message the team', autocomplete: 'off', 'aria-label': 'Message' });
      const send = () => { const x = inp.value.trim(); if (!x) return; write(pp(), { msgs: [...((S.players[S.pid] || {}).msgs || []).slice(-14), { t: Date.now(), x }] }); };
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });
      const list = el('div', { class: 'chat' }, msgs.length ? msgs.map(m => el('div', { class: 'msg' }, av(m.pid, 'sm'), el('div', {}, el('small', { text: nameOf(m.pid) }), m.x))) : el('p', { class: 'mute', text: 'Radio is quiet. Say what you see.' }));
      b.replaceChildren(list, el('div', { class: 'answer' }, inp, el('button', { class: 'btn sm', text: 'Send', onclick: send }))); b.scrollTop = b.scrollHeight; inp.focus();
    } else {
      const rows = allAdj().filter(a => a.v).sort((x, y) => y.t - x.t), total = rows.reduce((s, a) => s + a.v, 0), sig = 'log' + rows.length + total; if (b.dataset.sig === sig) return; b.dataset.sig = sig;
      b.replaceChildren(el('div', { class: 'row' }, el('h3', { class: 'grow', text: 'Bonuses and penalties' }), el('span', { class: 'delta ' + (total < 0 ? 'minus' : 'plus'), style: 'font-size:18px', text: total ? sign(total) : '±0' })),
        ...(rows.length ? rows.map(a => el('div', { class: 'logrow' }, a.pid || a.p ? av(a.pid || a.p, 'sm') : el('span', { text: '🎲' }), el('span', { text: (a.pid ? nameOf(a.pid) + ' · ' : a.p ? nameOf(a.p) + ' · ' : '') + tr(a.l || ADJ_LABEL[a.k] || '') }), el('b', { style: `color:var(--${a.v > 0 ? 'mint' : 'rose'})`, text: sign(a.v) }))) : [el('p', { class: 'mute', text: 'Nothing yet. Fast, clean solves add time. Wrong answers, hints and skips take it away.' })]));
    }
  }

  // ---------- hints, credits and the store ----------
  const wallet = { get() { try { const v = JSON.parse(localStorage.getItem('keyhole_wallet')); if (v && typeof v.c === 'number') return v.c; } catch {} return S.credits ?? 3; }, set(c) { S.credits = c; try { localStorage.setItem('keyhole_wallet', JSON.stringify({ c })); } catch {} } };
  const PACKS = [{ n: 5, price: '€0.99', name: 'Pocket pack' }, { n: 15, price: '€1.99', name: 'Night-shift pack', tag: 'Most popular' }, { n: 40, price: '€3.99', name: 'Mastermind pack', tag: 'Best value' }];
  function drawHints(force) {
    const b = $('#hintBody'), h = S.hintCtx, c = wallet.get(), sig = 'h' + S.view + c + (h ? h.used + '' + h.cost : '') + S.store; if (!force && b.dataset.sig === sig) return; b.dataset.sig = sig;
    $('#credits').textContent = `◈ ${c}`;
    const use = () => { if (h.cost > wallet.get()) { S.store = true; return drawHints(); } wallet.set(wallet.get() - h.cost); h.text = h.reveal(); h.used = true; sfx('pop'); drawHints(); };
    const hintCard = !h ? el('div', { class: 'card' }, el('p', { class: 'mute', text: 'No hint needed right now. Hints unlock during tasks and at the lock.' }))
      : h.used ? el('div', { class: 'card' }, el('h3', { text: h.title }), el('div', { class: 'hintbox', text: '💡 ' + h.text }))
      : el('div', { class: 'card' }, el('h3', { text: L`Stuck on: ${h.title}` }), el('p', { class: 'note', text: h.why || 'A hint points you in the right direction without giving the whole answer. Using one cancels the speed bonus for this task.' }), el('button', { class: 'btn gold wide', text: h.cost ? L`Reveal the hint · ◈ ${h.cost}` : 'Reveal the hint · free', onclick: use }), h.cost > c ? el('p', { class: 'err', text: 'Not enough credits. Top up in the store below.' }) : null);
    const store = el('div', { class: 'col' }, el('div', { class: 'row' }, el('h3', { class: 'grow', text: 'Credit store' }), el('span', { class: 'chip', text: 'Test mode · no payment taken' })),
      ...PACKS.map(p => el('div', { class: 'pack' }, el('div', { class: 'gemico', text: '◈' }), el('div', { class: 'grow' }, el('b', { text: L`${p.n} credits` }), el('div', { class: 'note', text: tr(p.name) + (p.tag ? ' · ' + tr(p.tag) : '') })), el('button', { class: 'btn sm', text: p.price, onclick: () => { wallet.set(wallet.get() + p.n); toast(L`+${p.n} hint credits added`); sfx('win'); drawHints(); } }))),
      el('p', { class: 'note', text: 'Every player starts with 3 free credits. One credit buys a task hint, two buy a lock hint. Checkout is simulated for now: tapping a price adds the credits without charging.' }));
    b.replaceChildren(hintCard, store);
  }

  // ---------- wiring ----------
  const sheet = (id, open) => { document.querySelectorAll('.sheet').forEach(s => s.classList.toggle('open', s.id === id && open)); if (open) { $('#' + id + ' .body').dataset.sig = ''; id === 'tracker' ? drawTracker() : id === 'manual' ? drawManual() : drawHints(true); } };
  $('#fab').onclick = () => sheet('tracker', !$('#tracker').classList.contains('open'));
  $('#info').onclick = () => sheet('hints', !$('#hints').classList.contains('open'));
  $('#btnManual').onclick = () => sheet('manual', !$('#manual').classList.contains('open'));
  document.querySelectorAll('[data-close]').forEach(b => b.onclick = () => sheet('', false));
  document.querySelectorAll('#tracker .tabs button').forEach(b => b.onclick = () => { S.tab = b.dataset.tab; $('#trBody').dataset.sig = ''; drawTracker(); chrome(); });
  $('#btnMute').onclick = () => { S.muted = !S.muted; $('#btnMute').textContent = S.muted ? '🔇' : '🔊'; };
  setInterval(() => { maybeJoin(); if (G() && G().status === 'playing') render(); }, 500);

  // night sky: stars, skyline and two slow searchlights
  (function sky() {
    const cv = $('#sky'), g = cv.getContext('2d'); let W, H, stars, blds; const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; const r = E.makeRng('sky'); stars = Array.from({ length: 90 }, () => [r() * W, r() * H * .7, r() * 1.6 + .3, r() * 6]); blds = []; for (let x = 0; x < W;) { const w = 30 + r() * 60; blds.push([x, w, 40 + r() * 130, r]); x += w + 2; } blds = blds.map(([x, w, h]) => ({ x, w, h, win: Array.from({ length: 14 }, () => [r(), r(), r() < .35]) })); };
    const draw = t => {
      const grd = g.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, '#070b1d'); grd.addColorStop(1, '#131c4a'); g.fillStyle = grd; g.fillRect(0, 0, W, H);
      stars.forEach(([x, y, s, p]) => { g.globalAlpha = .35 + .35 * Math.sin(t / 900 + p); g.fillStyle = '#cfd9ff'; g.fillRect(x, y, s, s); }); g.globalAlpha = 1;
      [[.25, 1], [.78, -1.3]].forEach(([px, sp]) => { const a = -1.5708 + Math.sin(t / 4200 * sp) * .5; g.save(); g.translate(W * px, H); g.rotate(a); const bg = g.createLinearGradient(0, 0, H * 1.1, 0); bg.addColorStop(0, 'rgba(120,160,255,.16)'); bg.addColorStop(1, 'rgba(120,160,255,0)'); g.fillStyle = bg; g.beginPath(); g.moveTo(0, 0); g.lineTo(H * 1.1, -70); g.lineTo(H * 1.1, 70); g.fill(); g.restore(); });
      blds.forEach(b => { g.fillStyle = '#060918'; g.fillRect(b.x, H - b.h, b.w, b.h); b.win.forEach(([wx, wy, on]) => { if (!on) return; g.fillStyle = 'rgba(242,184,75,.5)'; g.fillRect(b.x + 5 + wx * (b.w - 12), H - b.h + 8 + wy * (b.h - 16), 3, 4); }); });
    };
    size(); addEventListener('resize', size); let last = 0;
    const loop = t => { if (!document.hidden && t - last > 50) { last = t; draw(t); } if (!still) requestAnimationFrame(loop); };
    draw(0); if (!still) requestAnimationFrame(loop);
  })();

  if (location.hash === '#debug') window.KH = { S, write, gp };
  // boot
  staticText(); render();
  initTransport().then(async T => {
    S.T = T; S.refresh && S.refresh();
    if (saved.code && T.mode !== 'local') { const g = await T.get('games/' + saved.code).catch(() => null); if (g) { S.code = saved.code; S.joining = !!S.profile.name; watch(); } }
    render();
  });
})();
