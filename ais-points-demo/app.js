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
    return { call_direction: st.dir, call_language: st.lang, voice_multilingual: st.multi };
  }

  // ── scripts ────────────────────────────────────────────────────────────
  SCEN.forEach((s, i) => { const o = document.createElement('option'); o.value = i; o.textContent = `${i + 1}. ${s.title.en}`; $('scene').appendChild(o); });
  $('scene').onchange = () => { st.scene = SCEN[+$('scene').value]; renderScene(); };
  function renderScene() {
    const s = st.scene; if (!s) return;
    const th = st.lang === 'th';
    $('sceneNote').textContent = s.note[th ? 'th' : 'en'];
    $('sceneTags').innerHTML = s.tags.map((t) => `<span>${esc(t)}</span>`).join('');
    const lines = s.lines[th ? 'th' : 'en'];
    $('sceneLines').innerHTML = `<li class="dir">${s.dir === 'outbound' ? '📤 Outbound: Ploy opens with the PLAY PREMIUM offer' : '📥 Inbound: Ploy greets and asks how she can help'}</li>`
      + lines.map((l, i) => `<li data-i="${i}">${esc(l)}</li>`).join('');
    $('sceneLines').querySelectorAll('li[data-i]').forEach((li) => { li.onclick = () => { if (!autoOn) { li.classList.add('done'); send(li.textContent); } }; });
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

  function onMessage(m, tk, voice) {
    if (tk !== token || !m || m.role === 'user' || m.role === 'system') return;
    const meta = m.metadata || {};
    if (meta.activityKind === 'handoff') return;
    const text = String(m.content || '').trim();
    if (!text || /^[\s.…,]*$/.test(text) || /^please provide a message/i.test(text)) return;
    if (m.id && seen.has(m.id)) return; if (m.id) seen.add(m.id);
    typing(false);
    if (meta.agentName) markAgent(meta.agentName);
    text.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean)
      .forEach((part) => addRow('bot', part, meta.agentName ? label(meta.agentName) : '', voice ? 'voice' : ''));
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
    seen = new Set(); lastBotAt = 0; botCount = 0;
    await teardown();
    $('msgs').innerHTML = ''; $('trail').innerHTML = ''; $('agentTag').hidden = true; $('sessId').textContent = '—';
    $('input').disabled = false;
    sys(`${st.dir === 'outbound' ? 'Outbound' : 'Inbound'} · starts in ${st.lang === 'th' ? 'Thai' : 'English'} · voice multilingual ${st.multi === 'true' ? 'on' : 'off'}`);
    setConn('', 'Connecting…'); typing(true);
    let AgentSDK; try { AgentSDK = await loadSdk(); } catch (e) { return fail(e, tk); }
    if (tk !== token) return;
    try {
      sdk = makeSdk(AgentSDK, 'chat'); chat = sdk.chat();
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
    autoOn = true; $('btnAuto').textContent = '■ Stop';
    setPick('dir', s.dir); renderScene();
    await startChat();
    const tk = token;
    await waitForReply(25000, 0);
    const items = [...$('sceneLines').querySelectorAll('li[data-i]')];
    for (const li of items) {
      if (!autoOn || tk !== token) break;
      li.classList.add('now'); await sleep(900);
      const before = botCount;
      addRow('me', li.textContent); typing(true);
      try { await chat.send(li.textContent); } catch (e) { fail(e); break; }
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
  async function startCall() {
    autoOn = false; const tk = ++token;
    await teardown();
    seen = new Set(); botCount = 0;
    $('msgs').innerHTML = ''; $('trail').innerHTML = ''; $('agentTag').hidden = true;
    sys(`📞 Browser call (pipeline) · ${st.dir} · starts in ${st.lang === 'th' ? 'Thai' : 'English'} · multilingual ${st.multi === 'true' ? 'on' : 'off'}`);
    $('callBar').hidden = false; $('callState').textContent = 'Connecting…'; $('input').disabled = true;
    $('btnCall').classList.add('on'); $('btnCall').textContent = '📵 Hang up';
    const c = (call = { muted: false, partial: null });
    try {
      const AgentSDK = await loadSdk();
      c.sdk = makeSdk(AgentSDK, 'call');
      c.sdk.on('sessionStart', (e) => { $('sessId').textContent = e.sessionId || '—'; });
      c.sdk.on('error', (e) => { if (call === c) sys('⚠️ ' + errText(e), true); });
      c.sdk.on('sessionEnd', () => { if (call === c) endCall(true); });
      const ch = c.sdk.chat();
      ch.on('message', (m) => { if (call === c) onMessage(m, tk, true); });
      await c.sdk.connect();
      if (call !== c) return;
      const v = (c.voice = c.sdk.voice());
      v.on('stateChange', (e) => { if (call === c) { $('callState').textContent = CALL_STATE[e.state] || e.state; setConn(e.state === 'error' ? 'err' : 'on', 'Live call'); } });
      v.on('transcription', (e) => {
        if (call !== c || !e || !e.text) return;
        if (!c.partial) c.partial = addRow('me', e.text, '🎙 hearing…', 'voice');
        else c.partial.querySelector('.bubble').textContent = e.text;
      });
      v.on('transcriptionFinal', (e) => {
        if (call !== c || !e || !e.text) return;
        if (c.partial) { c.partial.remove(); c.partial = null; }
        addRow('me', e.text, '🎙 voice', 'voice');
      });
      v.on('bargeIn', () => { if (call === c) sys('🎙 Barge-in'); });
      v.on('micPermissionDenied', () => { if (call === c) { sys('Microphone permission was denied. Allow the mic and try again.', true); endCall(true); } });
      v.on('error', (e) => { if (call === c) sys('⚠️ ' + errText(e && e.error ? e.error : e), true); });
      await v.start();
      if (call !== c) return;
      setConn('on', 'Live call');
      sys('🎙 Microphone on. Ploy speaks first; you can cut in while she talks.');
      await sleep(4000);
      if (call === c && !botCount) await ch.send(st.lang === 'th' ? 'สวัสดีค่ะ' : 'Hi');
    } catch (e) {
      if (call === c) { sys('⚠️ ' + errText(e), true); setConn('err', 'Call failed'); console.error(e); endCall(true); }
    }
  }
  async function endCall(quiet) {
    const c = call; call = null; if (!c) return;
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
