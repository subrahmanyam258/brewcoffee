/**
 * AIS Points Loyalty demo page: a live Web SDK chat with the project's agents, scripts with
 * autoplay, and a pipeline voice call. The pickers in the header become session metadata
 * (call_direction, call_language, voice_multilingual), which the concierge reads before the
 * project's config variables, so every new chat or call uses what is picked.
 */
(() => {
  const cfg = window.DEMO_CONFIG || {};
  const SCEN = window.SCENARIOS || [];
  const $ = (id) => document.getElementById(id);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const st = { dir: 'inbound', lang: 'en', multi: 'false', scene: SCEN[0] };
  let sdk = null, chat = null, token = 0, seen = new Set(), lastBotAt = 0, botCount = 0, call = null, sdkReady = null, autoOn = false;

  const AGENTS = {
    AIS_Points_Concierge: 'Concierge · supervisor',
    Campaign_Finder: 'Campaign Finder · fan-out',
    Privileges_Agent: 'Privileges',
    Rewards_Catalog_Agent: 'Rewards Catalog',
    Points_Services_Agent: 'Points Services',
    Package_Redemption_Agent: 'Package Redemption',
    Owner_Verification_Agent: 'Owner Verification · OTP',
    Knowledge_Agent: 'Knowledge · FAQ delegate',
  };
  const label = (a) => AGENTS[a] || String(a || '').replace(/_/g, ' ');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ── header pickers ─────────────────────────────────────────────────────
  document.querySelectorAll('.seg button').forEach((b) => {
    b.onclick = (e) => {
      e.preventDefault();
      setPick(b.dataset.k, b.dataset.v);
      renderScene();
      startChat();
    };
  });
  function setPick(k, v) {
    st[k] = v;
    document.querySelectorAll(`.seg button[data-k="${k}"]`).forEach((x) => x.classList.toggle('on', x.dataset.v === v));
  }
  function attrs() {
    const a = { call_direction: st.dir, call_language: st.lang, voice_multilingual: st.multi };
    // A scene can switch the campaign finder on for its own session (off by default).
    if (st.scene && st.scene.finder) a.use_campaign_finder = 'true';
    return a;
  }

  // ── scripts ────────────────────────────────────────────────────────────
  SCEN.forEach((s, i) => { const o = document.createElement('option'); o.value = i; o.textContent = `${i + 1}. ${s.title.en}`; $('scene').appendChild(o); });
  $('scene').onchange = () => {
    const was = !!(st.scene && st.scene.finder); st.scene = SCEN[+$('scene').value]; renderScene();
    if (!call && was !== !!st.scene.finder) startChat(); // the finder setting belongs to the session
  };
  function renderScene() {
    const s = st.scene; if (!s) return;
    const th = st.lang === 'th';
    $('sceneNote').textContent = s.note[th ? 'th' : 'en'];
    $('sceneTags').innerHTML = s.tags.map((t) => `<span>${esc(t)}</span>`).join('');
    const lines = s.lines[th ? 'th' : 'en'];
    $('sceneDir').textContent = (s.dir === 'outbound' ? '📤 Outbound: Ploy opens with the PLAY PREMIUM offer' : '📥 Inbound: Ploy greets and asks how she can help')
      + (s.finder ? ' · 🔎 campaign finder on for this scene' : '');
    const beats = s.beats && s.beats[th ? 'th' : 'en'];
    $('sceneLines').innerHTML = lines.map((l, i) => `<li data-i="${i}">${esc(l)}${beats && beats[i] ? `<small class="beat">${esc(beats[i])}</small>` : ''}</li>`).join('');
    $('sceneLines').querySelectorAll('li[data-i]').forEach((li) => {
      li.onclick = () => {
        if (autoOn) return;
        const i = +li.dataset.i; li.classList.add('done');
        if (call && call.voice) speakLine(s, i); else send(lines[i]);
      };
    });
  }

  // ── messages ───────────────────────────────────────────────────────────
  function addRow(who, text, sub, extra) {
    const row = document.createElement('div');
    row.className = `row ${who}${extra ? ' ' + extra : ''}`;
    row.innerHTML = `<div class="bubble"></div>${sub ? `<small>${esc(sub)}</small>` : ''}`;
    row.querySelector('.bubble').textContent = text;
    $('msgs').appendChild(row); scrollDown(); return row;
  }
  function sys(text, err) {
    const el = document.createElement('div'); el.className = 'sys' + (err ? ' err' : ''); el.textContent = text;
    $('msgs').appendChild(el); scrollDown();
  }
  const scrollDown = () => { const m = $('msgs'); m.scrollTop = m.scrollHeight; };
  function typing(on) {
    let t = $('typing');
    if (on && !t) { t = document.createElement('div'); t.id = 'typing'; t.className = 'typing'; t.textContent = 'Ploy is typing…'; $('msgs').appendChild(t); scrollDown(); }
    if (!on && t) t.remove();
  }
  function setConn(cls, text) { const c = $('conn'); c.className = cls; c.textContent = text; }
  function markAgent(a) {
    if (!a) return;
    $('agentTag').hidden = false; $('agentTag').textContent = label(a);
    const trail = $('trail');
    trail.querySelectorAll('span').forEach((s) => s.classList.toggle('cur', s.dataset.a === a));
    if (!trail.querySelector(`span[data-a="${a}"]`)) {
      const s = document.createElement('span'); s.dataset.a = a; s.className = 'cur'; s.textContent = label(a); trail.appendChild(s);
    }
  }

  // Streaming: the platform sends each reply in pieces (messageChunk) while it is generated,
  // then the finished message. Pieces grow one live bubble; the finished message replaces its
  // text with the final wording and adds the agent name.
  let live = null; // { id, row, text }
  function onChunk(e, tk) {
    if (tk !== token || !e || typeof e.chunk !== 'string' || !e.chunk) return;
    if (e.messageId && seen.has(e.messageId)) return;
    if (!live || (e.messageId && live.id && live.id !== e.messageId)) {
      typing(false);
      live = { id: e.messageId || null, text: '', row: addRow('bot', '', '', 'streaming') };
    }
    live.text += e.chunk;
    live.row.querySelector('.bubble').textContent = live.text.replace(/^\s+/, '');
    lastBotAt = Date.now(); scrollDown();
  }
  function onMessage(m, tk, voice) {
    if (tk !== token || !m || m.role === 'user' || m.role === 'system') return;
    const meta = m.metadata || {};
    if (meta.activityKind === 'handoff') return;
    const text = String(m.content || '').trim();
    const streamed = live && (!live.id || !m.id || live.id === m.id) ? live : null;
    if (!text || /^[\s.…,]*$/.test(text) || /^please provide a message/i.test(text)) {
      if (streamed && !streamed.text.trim()) { streamed.row.remove(); live = null; }
      return;
    }
    if (m.id && seen.has(m.id)) return; if (m.id) seen.add(m.id);
    typing(false);
    if (meta.agentName) markAgent(meta.agentName);
    const sub = meta.agentName ? label(meta.agentName) : '';
    const parts = text.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
    if (streamed) {
      // Final wording into the streamed bubble; extra paragraphs become their own bubbles.
      streamed.row.classList.remove('streaming');
      streamed.row.querySelector('.bubble').textContent = parts[0];
      if (sub) streamed.row.insertAdjacentHTML('beforeend', `<small>${esc(sub)}</small>`);
      parts.slice(1).forEach((part) => addRow('bot', part, sub, voice ? 'voice' : ''));
      live = null;
    } else {
      parts.forEach((part) => addRow('bot', part, sub, voice ? 'voice' : ''));
    }
    lastBotAt = Date.now(); botCount++;
  }

  // ── session ────────────────────────────────────────────────────────────
  function loadSdk() {
    if (sdkReady) return sdkReady;
    sdkReady = new Promise((resolve, reject) => {
      const s = document.createElement('script'); s.src = `${cfg.endpoint}/api/sdk/embed/script`;
      s.onload = () => { const g = window.AgentSDK; const C = g && (g.AgentSDK || (typeof g === 'function' ? g : null)); C ? resolve(C) : reject(new Error('AgentSDK global missing')); };
      s.onerror = () => reject(new Error(`Could not load the SDK from ${cfg.endpoint}`));
      document.head.appendChild(s);
    });
    return sdkReady;
  }
  function makeSdk(AgentSDK, kind) {
    // sessionMetadata becomes _metadata in the agents (the concierge reads _metadata.call_direction,
    // _metadata.call_language and _metadata.voice_multilingual before the config variables).
    const opts = { endpoint: cfg.endpoint, projectId: cfg.projectId, apiKey: cfg.apiKey, sessionMetadata: attrs(), userContext: { userId: `ais-points-${kind}-${Date.now()}`, customAttributes: attrs() } };
    if (cfg.channelId) opts.channelId = cfg.channelId;
    return new AgentSDK(opts);
  }
  async function teardown() {
    const old = sdk; sdk = null; chat = null; if (!old) return;
    try { await old.endSession?.(); } catch { /* ignore */ }
    try { old.disconnect?.(); } catch { /* ignore */ }
  }
  const errText = (e) => (e && (e.message || e.error?.message)) || String(e);

  async function startChat() {
    const tk = ++token;
    if (call) await endCall(true);
    seen = new Set(); lastBotAt = 0; botCount = 0; live = null;
    await teardown();
    $('msgs').innerHTML = ''; $('trail').innerHTML = ''; $('agentTag').hidden = true; $('sessId').textContent = '—';
    $('input').disabled = false;
    sys(`${st.dir === 'outbound' ? 'Outbound' : 'Inbound'} · starts in ${st.lang === 'th' ? 'Thai' : 'English'} · voice multilingual ${st.multi === 'true' ? 'on' : 'off'}`);
    setConn('', 'Connecting…'); typing(true);
    let AgentSDK; try { AgentSDK = await loadSdk(); } catch (e) { return fail(e, tk); }
    if (tk !== token) return;
    try {
      sdk = makeSdk(AgentSDK, 'chat'); chat = sdk.chat();
      chat.on('messageChunk', (e) => onChunk(e, tk));
      chat.on('message', (m) => onMessage(m, tk));
      chat.on('error', (e) => fail(e, tk)); sdk.on('error', (e) => fail(e, tk));
      sdk.on('sessionStart', (e) => { if (tk === token) $('sessId').textContent = e.sessionId || '—'; });
      sdk.on('sessionEnd', () => { if (tk === token) { sys('Conversation ended'); setConn('', 'Ended'); } });
      await sdk.connect();
      if (tk !== token) return;
      setConn('on', 'Live session');
      // Ploy opens the conversation herself (inbound greeting or outbound offer). If the
      // platform waits for a first message instead, say hello in the start language.
      await sleep(5000);
      if (tk === token && !botCount) await chat.send(st.lang === 'th' ? 'สวัสดีค่ะ' : 'Hi');
    } catch (e) { fail(e, tk); }
  }
  function fail(e, tk) {
    if (tk !== undefined && tk !== token) return;
    typing(false); console.error(e); sys('⚠️ ' + errText(e), true); setConn('err', 'Error');
  }
  async function send(text) {
    text = String(text || '').trim(); if (!text) return;
    if (call && call.voice) { sys('A call is live: speak to Ploy, or hang up to chat.'); return; }
    if (!chat) { await startChat(); await waitForReply(20000); }
    addRow('me', text); typing(true);
    try { await chat.send(text); } catch (e) { fail(e); }
  }
  $('composer').onsubmit = (e) => { e.preventDefault(); const v = $('input').value; $('input').value = ''; send(v); };
  $('btnStart').onclick = () => { autoOn = false; startChat(); };

  // Resolves once Ploy has replied and gone quiet for a moment.
  async function waitForReply(max = 45000, since = botCount) {
    const t0 = Date.now();
    while (Date.now() - t0 < max) {
      if (botCount > since && Date.now() - lastBotAt > 2200) return true;
      await sleep(250);
    }
    return false;
  }

  // ── autoplay ───────────────────────────────────────────────────────────
  $('btnAuto').onclick = async () => {
    if (autoOn) { autoOn = false; $('btnAuto').textContent = '▶ Autoplay'; return; }
    const s = st.scene; if (!s) return;
    if (call && call.voice) return voiceAutoplay(s);
    autoOn = true; $('btnAuto').textContent = '■ Stop';
    setPick('dir', s.dir); renderScene();
    await startChat();
    const tk = token;
    await waitForReply(25000, 0);
    const items = [...$('sceneLines').querySelectorAll('li[data-i]')];
    const lines = s.lines[st.lang === 'th' ? 'th' : 'en'];
    for (const li of items) {
      if (!autoOn || tk !== token) break;
      const text = lines[+li.dataset.i];
      li.classList.add('now'); await sleep(900);
      const before = botCount;
      addRow('me', text); typing(true);
      try { await chat.send(text); } catch (e) { fail(e); break; }
      li.classList.remove('now'); li.classList.add('done');
      await waitForReply(45000, before);
    }
    autoOn = false; $('btnAuto').textContent = '▶ Autoplay';
  };

  // ── calls ──────────────────────────────────────────────────────────────
  const modes = ['browser', cfg.phoneShareUrl ? 'phone' : null].filter(Boolean);
  $('callMenu').querySelectorAll('button').forEach((b) => {
    b.hidden = !modes.includes(b.dataset.mode);
    b.onclick = () => { $('callMenu').hidden = true; b.dataset.mode === 'phone' ? openPhoneLine() : startCall(); };
  });
  $('btnCall').onclick = (e) => {
    e.stopPropagation();
    if (call) return endCall();
    if (modes.length === 1) return startCall();
    $('callMenu').hidden = !$('callMenu').hidden;
  };
  document.addEventListener('click', (e) => { if (!e.target.closest('.call-wrap')) $('callMenu').hidden = true; });

  function openPhoneLine() {
    const w = window.open(cfg.phoneShareUrl, 'ais_phone_line', 'popup=yes,width=440,height=760');
    if (!w) return sys('⚠️ The browser blocked the call window. Allow pop-ups for this site and try again.', true);
    sys('☎️ Phone line opened in a call window (AIS Points Voice, pipeline). Press call there and allow the microphone. It follows CALL_DIRECTION, CALL_LANGUAGE and VOICE_MULTILINGUAL in Studio.');
  }

  const CALL_STATE = { idle: 'Idle', connecting: 'Connecting…', ready: '🎙 Listening', listening: '🎙 Listening', processing: '… Thinking', speaking: '🔊 Ploy is speaking', error: 'Error' };
  // Live browser call on the realtime voice model (GPT Realtime 2, set on the SDK channel).
  // The page plays Ploy's audio with its own player (created inside the click so the browser
  // lets it play) and streams the microphone as 24 kHz PCM16; the caller can cut in at any time.
  async function startCall() {
    if (call) return;
    let outCtx = null;
    try { outCtx = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 24000 }); outCtx.resume(); } catch { outCtx = null; }
    autoOn = false; const tk = ++token;
    await teardown();
    seen = new Set(); botCount = 0;
    $('msgs').innerHTML = ''; $('trail').innerHTML = ''; $('agentTag').hidden = true;
    sys(`📞 Live call (realtime voice) · ${st.dir} · starts in ${st.lang === 'th' ? 'Thai' : 'English'} · multilingual ${st.multi === 'true' ? 'on' : 'off'}`);
    $('callBar').hidden = false; $('callState').textContent = 'Connecting…'; $('input').disabled = true;
    $('btnCall').classList.add('on'); $('btnCall').textContent = '📵 Hang up';
    const c = (call = { muted: false, partial: null, finder: !!(st.scene && st.scene.finder), out: outCtx ? { ac: outCtx, next: 0, srcs: [] } : null });
    try {
      const AgentSDK = await loadSdk();
      c.sdk = makeSdk(AgentSDK, 'call');
      c.sdk.on('sessionStart', (e) => { $('sessId').textContent = e.sessionId || '—'; });
      c.sdk.on('error', (e) => { if (call === c) sys('⚠️ ' + errText(e), true); });
      c.sdk.on('sessionEnd', () => { if (call === c) endCall(true); });
      await c.sdk.connect();
      if (call !== c) return;
      const v = (c.voice = c.sdk.voice());
      v.on('stateChange', (e) => { if (call === c) { $('callState').textContent = CALL_STATE[e.state] || e.state; setConn(e.state === 'error' ? 'err' : 'on', 'Live call'); } });
      v.on('bargeIn', () => { if (call === c) { flushOut(c); sys('🎙 Barge-in'); } });
      v.on('micPermissionDenied', () => { if (call === c) { sys('Microphone permission was denied. Allow the mic and try again.', true); endCall(true); } });
      v.on('error', (e) => { if (call === c) sys('⚠️ ' + errText(e && e.error ? e.error : e), true); });
      v.on('realtimeTranscript', (e) => {
        if (call !== c || !e || !e.isFinal || !e.text) return;
        const key = e.role + '|' + e.text.trim(), now = Date.now();
        if (c.lastLine === key && now - (c.lastLineAt || 0) < 6000) return;
        c.lastLine = key; c.lastLineAt = now;
        if (e.role === 'user' && c.skipOpener) { c.skipOpener = false; return; }
        if (e.role === 'user' && c.skipUser > 0) { c.skipUser--; return; } // a recorded caller line, already shown
        if (e.role === 'user') addRow('me', e.text, '🎙 voice', 'voice');
        else { c.heardPloy = true; c.ployFinals = (c.ployFinals || 0) + 1; c.lastVoiceAt = Date.now(); addRow('bot', e.text, '🔊 Ploy', 'voice'); botCount++; lastBotAt = Date.now(); }
      });
      // Agent name and any text-only replies arrive on the chat stream of the same session.
      const ch = c.sdk.chat();
      ch.on('message', (m) => {
        if (call !== c || !m || m.role === 'user') return;
        const a = m.metadata && m.metadata.agentName; if (a) markAgent(a);
        if (!c.heardPloy) onMessage(m, tk, true);
      });
      await v.start();
      if (call !== c) return;
      if (c.out) {
        try { const pl = v.realtimePlayer; v.realtimePlayer = null; if (pl && pl.destroy) pl.destroy(); } catch { /* ignore */ }
        c.offMsg = c.sdk.getSessionManager().on('message', (msg) => {
          if (call !== c || !msg) return;
          if (msg.type === 'voice_realtime_audio' && msg.audio) { c.lastVoiceAt = Date.now(); playChunk(c, msg.audio); }
          else if (msg.type === 'voice_realtime_transcript') c.lastVoiceAt = Date.now();
        });
      }
      await startMic(c);
      setConn('on', 'Live call');
      sys(st.lang === 'th' ? '🎙 ไมโครโฟนเปิดแล้ว พูดได้เลย พูดแทรกได้ตลอด' : '🎙 Microphone on. Say hello; you can cut in while Ploy talks.');
      // Ploy opens the call. The realtime model only speaks in answer to caller audio, so a short
      // recorded "Hello" / "สวัสดีค่ะ" goes in as the caller's first words (the mic pauses meanwhile)
      // and Ploy answers aloud with the opening line (the offer on an outbound call).
      const clip = window.GREET_AUDIO && window.GREET_AUDIO[st.lang === 'th' ? 'th' : 'en'];
      if (clip) await sendOpener(c, clip); else await ch.send(st.lang === 'th' ? 'สวัสดีค่ะ' : 'Hello');
    } catch (e) {
      if (call === c) { sys('⚠️ ' + errText(e), true); setConn('err', 'Call failed'); console.error(e); endCall(true); }
    }
  }
  // ── autoplay on a live call ───────────────────────────────────────────
  // Each script line has a recorded caller clip (/voice/<scene>-<lang>-<n>.pcm, 24 kHz PCM16).
  // The page plays it on the speakers, so the room hears the caller, and streams it to Ploy as
  // the caller's voice, then 0.8 s of silence so the model hears the sentence end. The room
  // microphone sends nothing during autoplay, so no stray audio cancels Ploy's answer.
  const clipCache = new Map();
  async function fetchClip(id, lang, i) {
    const k = `${id}-${lang}-${i}`;
    if (!clipCache.has(k)) clipCache.set(k, fetch(`/voice/${k}.pcm`).then((r) => (r.ok ? r.arrayBuffer() : null)).catch(() => null));
    return clipCache.get(k);
  }
  function playLocal(c, bytes) {
    const o = c.out; if (!o) return;
    const n = bytes.length >> 1, dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength), f = new Float32Array(n);
    for (let i = 0; i < n; i++) f[i] = dv.getInt16(2 * i, true) / 32768;
    const buf = o.ac.createBuffer(1, n, 24000); buf.getChannelData(0).set(f);
    const src = o.ac.createBufferSource(); src.buffer = buf; src.connect(o.ac.destination); src.start();
  }
  async function speakAsCaller(c, ab) {
    const sm = c.sdk.getSessionManager(), sid = c.sdk.getSessionId(), bytes = new Uint8Array(ab);
    const toB64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
    flushOut(c); playLocal(c, bytes);
    c.injecting = true;
    for (let i = 0; i < bytes.length && call === c; i += 4800) { sm.send({ type: 'voice_audio', sessionId: sid, audio: toB64(bytes.subarray(i, i + 4800)) }); await sleep(100); }
    const silence = toB64(new Uint8Array(4800));
    for (let k = 0; k < 9 && call === c; k++) { sm.send({ type: 'voice_audio', sessionId: sid, audio: silence }); await sleep(100); }
    c.injecting = false;
  }
  async function waitVoiceReply(c, before, max = 50000) {
    const t0 = Date.now();
    while (call === c && Date.now() - t0 < max) {
      const playing = c.out && c.out.srcs.length;
      if ((c.ployFinals || 0) > before && !playing && Date.now() - (c.lastVoiceAt || 0) > 2500) return true;
      await sleep(250);
    }
    return false;
  }
  async function speakLine(s, i) {
    const c = call, lang = st.lang === 'th' ? 'th' : 'en', text = s.lines[lang][i];
    const ab = await fetchClip(s.id, lang, i);
    if (!ab) return sys('⚠️ No recorded clip for this line; say it yourself.', true);
    addRow('me', text, '🎙 caller · recorded', 'voice'); c.skipUser = (c.skipUser || 0) + 1;
    await speakAsCaller(c, ab);
  }
  async function voiceAutoplay(s) {
    const lang = st.lang === 'th' ? 'th' : 'en';
    if (s.dir !== st.dir || !!s.finder !== !!call.finder) {
      // The scene needs another direction (or the finder): start a fresh call for it.
      setPick('dir', s.dir); renderScene();
      await endCall(true); await startCall();
      if (!call || !call.voice) return;
    }
    const c = call; autoOn = true; c.autoplay = true; $('btnAuto').textContent = '■ Stop';
    s.lines[lang].forEach((_, i) => fetchClip(s.id, lang, i)); // warm the cache
    await waitVoiceReply(c, 0, 30000); // let Ploy finish her opening line
    const items = [...$('sceneLines').querySelectorAll('li[data-i]')];
    for (const li of items) {
      if (!autoOn || call !== c) break;
      li.classList.add('now'); await sleep(700);
      const before = c.ployFinals || 0;
      await speakLine(s, +li.dataset.i);
      li.classList.remove('now'); li.classList.add('done');
      await waitVoiceReply(c, before);
    }
    autoOn = false; if (call === c) c.autoplay = false; $('btnAuto').textContent = '▶ Autoplay';
  }

  async function sendOpener(c, b64) {
    const sm = c.sdk.getSessionManager(), sid = c.sdk.getSessionId();
    const bin = atob(b64), bytes = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const toB64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
    const step = 4800; // 100 ms of 24 kHz PCM16
    c.injecting = true; c.skipOpener = true;
    for (let i = 0; i < bytes.length && call === c; i += step) { sm.send({ type: 'voice_audio', sessionId: sid, audio: toB64(bytes.subarray(i, i + step)) }); await sleep(100); }
    const silence = toB64(new Uint8Array(step));
    for (let k = 0; k < 9 && call === c; k++) { sm.send({ type: 'voice_audio', sessionId: sid, audio: silence }); await sleep(100); }
    c.injecting = false;
  }
  function playChunk(c, b64) {
    const o = c.out; if (!o) return;
    try {
      if (o.ac.state !== 'running') o.ac.resume();
      const bin = atob(b64), n = bin.length >> 1, f = new Float32Array(n);
      for (let i = 0; i < n; i++) { let x = bin.charCodeAt(2 * i) | (bin.charCodeAt(2 * i + 1) << 8); if (x >= 0x8000) x -= 0x10000; f[i] = x / 32768; }
      const buf = o.ac.createBuffer(1, n, 24000); buf.getChannelData(0).set(f);
      const src = o.ac.createBufferSource(); src.buffer = buf; src.connect(o.ac.destination);
      const at = Math.max(o.ac.currentTime + 0.02, o.next); src.start(at); o.next = at + buf.duration;
      o.srcs.push(src);
      src.onended = () => { o.srcs = o.srcs.filter((x) => x !== src); if (!o.srcs.length && call === c) $('callState').textContent = CALL_STATE.listening; };
      $('callState').textContent = CALL_STATE.speaking;
    } catch (e) { console.warn('play chunk failed', e); }
  }
  function flushOut(c) {
    const o = c.out; if (!o || !o.srcs.length) return;
    o.srcs.forEach((x) => { try { x.stop(); } catch { /* ignore */ } }); o.srcs = []; o.next = 0;
  }
  async function startMic(c) {
    const sm = c.sdk.getSessionManager(), sid = c.sdk.getSessionId();
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 } });
    if (call !== c) { stream.getTracks().forEach((t) => t.stop()); return; }
    let ctx; try { ctx = new AudioContext({ sampleRate: 24000 }); } catch { ctx = new AudioContext(); }
    const src = ctx.createMediaStreamSource(stream);
    const proc = ctx.createScriptProcessor(2048, 1, 1);
    const ratio = ctx.sampleRate / 24000;
    // Noise gate. The runtime treats any caller audio that arrives after it has the caller's
    // sentence as the start of a new turn, and drops the answer still being prepared. So the mic
    // streams only while the caller speaks: a short pre-roll, the speech, then 0.8 s of tail (the
    // model needs that silence to hear the sentence end), and nothing while the room is quiet.
    // The gate follows the room: the noise floor is the quietest frame of the last ~3 s (speech
    // always has pauses), and speech must be well above it, so a fan or the browser's gain
    // control lifting the background never holds the gate open.
    const TAIL_MS = 800, MAX_OPEN_MS = 15000, preroll = [], recent = [];
    let openUntil = 0, openedAt = 0, loudRun = 0;
    const sendFrame = (f) => sm.send({ type: 'voice_audio', sessionId: sid, audio: f });
    const setHearing = (on) => {
      if (c.hearing === on) return; c.hearing = on;
      if (!(c.out && c.out.srcs.length)) $('callState').textContent = on ? '🗣 Hearing you…' : CALL_STATE.listening;
    };
    // Mute while talking = "done, send it": finish the tail with silence so the model takes the
    // sentence now, then send nothing until unmuted.
    c.flushTail = () => {
      if (Date.now() >= openUntil) return;
      const z = btoa(String.fromCharCode.apply(null, new Uint8Array(4800)));
      for (let k = 0; k < 9; k++) setTimeout(() => sendFrame(z), k * 100);
      openUntil = 0; setHearing(false);
    };
    proc.onaudioprocess = (e) => {
      if (call !== c || c.muted || c.injecting || c.autoplay || !sm.isConnected()) { preroll.length = 0; openUntil = 0; loudRun = 0; return; }
      const inp = e.inputBuffer.getChannelData(0);
      let sum = 0; for (let i = 0; i < inp.length; i++) sum += inp[i] * inp[i];
      const rms = Math.sqrt(sum / inp.length), now = Date.now();
      recent.push(rms); if (recent.length > 36) recent.shift();
      const floor = Math.min(...recent);
      const openAt = Math.max(0.02, floor * 3), keepAt = Math.max(0.012, floor * 1.8);
      // Barge-in: about 1/6 s of speech while Ploy talks stops her audio at once.
      if (c.out && c.out.srcs.length) {
        c.loud = rms > Math.max(0.04, floor * 5) ? (c.loud || 0) + 1 : 0;
        if (c.loud >= 2) { c.loud = 0; flushOut(c); }
      } else c.loud = 0;
      const n = Math.floor(inp.length / ratio), out = new Int16Array(n);
      for (let i = 0; i < n; i++) { const x = inp[Math.min(inp.length - 1, Math.floor(i * ratio))]; out[i] = Math.max(-1, Math.min(1, x)) * 0x7fff; }
      const bytes = new Uint8Array(out.buffer); let bin = '';
      for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
      const frame = btoa(bin), open = now < openUntil;
      if (open) {
        // Speech frames go as they are; quiet frames in the tail go as true silence, so the
        // model's end-of-speech detector is never kept waiting by room noise.
        if (rms > keepAt && now - openedAt < MAX_OPEN_MS) { openUntil = now + TAIL_MS; sendFrame(frame); }
        else sendFrame(btoa(String.fromCharCode.apply(null, new Uint8Array(bytes.length))));
        return;
      }
      setHearing(false);
      loudRun = rms > openAt ? loudRun + 1 : 0;
      if (loudRun >= 2) { // two loud frames in a row: speech, not a click
        preroll.forEach(sendFrame); preroll.length = 0; sendFrame(frame);
        openedAt = now; openUntil = now + TAIL_MS; loudRun = 0; setHearing(true);
      } else { preroll.push(frame); if (preroll.length > 6) preroll.shift(); }
    };
    src.connect(proc); proc.connect(ctx.destination);
    c.mic = { stream, ctx, proc, src };
  }
  function stopMic(c) {
    const m = c && c.mic; if (!m) return; c.mic = null;
    try { m.proc.disconnect(); m.src.disconnect(); } catch { /* ignore */ }
    try { m.stream.getTracks().forEach((t) => t.stop()); } catch { /* ignore */ }
    try { m.ctx.close(); } catch { /* ignore */ }
  }
  async function endCall(quiet) {
    const c = call; call = null; if (!c) return;
    stopMic(c);
    try { c.offMsg && c.offMsg(); } catch { /* ignore */ }
    if (c.out) { flushOut(c); try { c.out.ac.close(); } catch { /* ignore */ } }
    try { await c.voice?.stop(); } catch { /* ignore */ }
    try { await c.sdk?.endSession?.(); } catch { /* ignore */ }
    try { c.sdk?.disconnect?.(); } catch { /* ignore */ }
    $('callBar').hidden = true; $('input').disabled = false;
    $('btnCall').classList.remove('on'); $('btnCall').textContent = '📞 Call Ploy';
    if (!quiet) sys('Call ended');
    setConn('', 'Call ended');
  }
  $('callEnd').onclick = () => endCall();
  $('callMute').onclick = () => {
    if (!call || !call.voice) return;
    call.muted = !call.muted;
    if (call.muted && call.flushTail) call.flushTail(); // muting mid-sentence sends it now
    try { call.muted ? call.voice.mute() : call.voice.unmute(); } catch { /* ignore */ }
    $('callMute').textContent = call.muted ? 'Unmute' : 'Mute';
  };

  // ── boot: ?dir=outbound&lang=th&multi=true preselects the pickers ─────────
  const q = new URLSearchParams(location.search);
  if (/^(inbound|outbound)$/.test(q.get('dir') || '')) setPick('dir', q.get('dir'));
  if (/^(en|th)$/.test(q.get('lang') || '')) setPick('lang', q.get('lang'));
  if (/^(true|false)$/.test(q.get('multi') || '')) setPick('multi', q.get('multi'));
  renderScene();
  if (!cfg.apiKey) sys('This page is not configured yet (deploy-config.json).', true);
  else startChat();
})();
