/* ════════════════════════════════════════════════════════════
   PROSPER SOUND — AI OFFICE · MOTOR PRINCIPAL v3.0
   Integração real com OpenClaw Gateway via backend intermediário
   ════════════════════════════════════════════════════════════ */

/* ── URL do backend intermediário
   Em produção: https://prospersound-api-production.up.railway.app
   Em dev local: http://localhost:4567
   ─────────────────────────────────────────────────────────── */
const API_BASE = window.PROSPERSOUND_API_URL ||
  'https://prospersound-api-production.up.railway.app';

const state = {
  selected: null,
  standupRunning: false,
  standupTimer: null,
  chatHistories: {},
  apiOnline: null,
};

const AGENTS = window.AGENTS || [];
const ROOMS  = window.ROOMS  || [];

/* ════════════════════════════════════════════════════════════
   RELÓGIO
   ════════════════════════════════════════════════════════════ */
function tickClock() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  document.getElementById('clock').textContent = hh + ':' + mm;
}
setInterval(tickClock, 1000); tickClock();

/* ════════════════════════════════════════════════════════════
   STATUS DA API
   ════════════════════════════════════════════════════════════ */
async function checkApiStatus() {
  try {
    const res = await fetch(API_BASE + '/health', { signal: AbortSignal.timeout(5000) });
    state.apiOnline = res.ok;
  } catch {
    state.apiOnline = false;
  }
  updateApiStatusBadge();
}

function updateApiStatusBadge() {
  const badge = document.getElementById('api-status-badge');
  if (!badge) return;
  if (state.apiOnline === true) {
    badge.textContent = '● API Online';
    badge.style.color = '#4ade80';
  } else if (state.apiOnline === false) {
    badge.textContent = '● API Offline';
    badge.style.color = '#f87171';
  } else {
    badge.textContent = '● Verificando...';
    badge.style.color = '#fbbf24';
  }
}

/* ════════════════════════════════════════════════════════════
   AVATAR SVG
   ════════════════════════════════════════════════════════════ */
function buildAgentSvg(agent) {
  const c = agent.color;
  const skin = '#f3c89a';
  const skinDark = '#c89a6a';
  const hair = '#2a1a0c';
  const dark = '#0c0c14';
  return [
    '<svg class="agent-svg" width="48" height="64" viewBox="0 0 48 64" xmlns="http://www.w3.org/2000/svg">',
    '<ellipse cx="24" cy="60" rx="11" ry="2.5" fill="rgba(0,0,0,0.45)"/>',
    '<rect x="17" y="42" width="6" height="14" fill="' + dark + '"/>',
    '<rect x="25" y="42" width="6" height="14" fill="' + dark + '"/>',
    '<rect x="16" y="55" width="8" height="3" fill="#1a1a20"/>',
    '<rect x="24" y="55" width="8" height="3" fill="#1a1a20"/>',
    '<rect x="14" y="28" width="20" height="16" fill="' + c + '"/>',
    '<rect x="10" y="28" width="4" height="14" fill="' + c + '"/>',
    '<rect x="34" y="28" width="4" height="14" fill="' + c + '"/>',
    '<rect x="10" y="40" width="4" height="3" fill="' + skin + '"/>',
    '<rect x="34" y="40" width="4" height="3" fill="' + skin + '"/>',
    '<rect x="20" y="24" width="8" height="6" fill="' + skinDark + '"/>',
    '<rect x="16" y="10" width="16" height="16" fill="' + skin + '"/>',
    '<rect x="14" y="6" width="20" height="6" fill="' + hair + '"/>',
    '<rect x="16" y="4" width="16" height="3" fill="' + hair + '"/>',
    '<rect x="19" y="16" width="3" height="3" fill="white"/>',
    '<rect x="26" y="16" width="3" height="3" fill="white"/>',
    '<rect x="20" y="17" width="2" height="2" fill="' + dark + '"/>',
    '<rect x="27" y="17" width="2" height="2" fill="' + dark + '"/>',
    '<rect x="20" y="21" width="8" height="1" fill="' + dark + '"/>',
    '</svg>'
  ].join('');
}

/* ════════════════════════════════════════════════════════════
   RENDERIZAR AGENTES
   ════════════════════════════════════════════════════════════ */
function renderAgents() {
  const layer = document.getElementById('agents-layer');
  if (!layer) return;
  layer.innerHTML = '';
  AGENTS.forEach(function(agent) {
    const el = document.createElement('div');
    el.className = 'agent';
    el.dataset.agentId = agent.id;
    el.style.left = agent.pos.x + '%';
    el.style.top  = agent.pos.y + '%';
    el.style.setProperty('--agent-color', agent.color);
    el.innerHTML = '<div class="agent-label">' + agent.name + '</div>' +
      buildAgentSvg(agent) +
      '<div class="agent-status-dot ' + (agent.statusType === 'warn' ? 'warn' : '') + '"></div>';
    el.addEventListener('mouseenter', function() { showHoverTip(agent, el); });
    el.addEventListener('mouseleave', hideHoverTip);
    el.addEventListener('click', function() { openAgentModal(agent.id); });
    layer.appendChild(el);
  });
}

/* ════════════════════════════════════════════════════════════
   HOVER TIP
   ════════════════════════════════════════════════════════════ */
function showHoverTip(agent) {
  const tip = document.getElementById('hover-tip');
  if (!tip) return;
  tip.innerHTML = '<div class="tip-name">' + agent.fullName + '</div>' +
    '<div class="tip-role">' + agent.role + '</div>' +
    '<div class="tip-task">' + agent.currentTask + '</div>';
  tip.style.borderColor = agent.color + '88';
  tip.classList.add('show');
}
function hideHoverTip() {
  const tip = document.getElementById('hover-tip');
  if (tip) tip.classList.remove('show');
}

/* ════════════════════════════════════════════════════════════
   SIDEBAR
   ════════════════════════════════════════════════════════════ */
function renderAgentsList() {
  const list = document.getElementById('agents-list');
  if (!list) return;
  list.innerHTML = '';
  AGENTS.forEach(function(agent) {
    const card = document.createElement('div');
    card.className = 'agent-card';
    card.dataset.agentId = agent.id;
    card.style.setProperty('--agent-color', agent.color);
    card.style.setProperty('--agent-bg',    agent.bgColor);
    card.style.setProperty('--agent-glow',  agent.glowColor);
    card.innerHTML =
      '<div class="agent-card-row">' +
        '<div class="agent-avatar">' + agent.emoji + '</div>' +
        '<div class="agent-card-info">' +
          '<div class="agent-card-name">' + agent.name + '</div>' +
          '<div class="agent-card-role">' + agent.role + '</div>' +
        '</div>' +
        '<div class="agent-card-status">' +
          '<div class="status-dot ' + (agent.statusType === 'warn' ? 'warn' : '') + '"></div>' +
        '</div>' +
      '</div>' +
      '<div class="agent-card-task">' + agent.currentTask + '</div>';
    card.addEventListener('click', function() { openAgentModal(agent.id); });
    list.appendChild(card);
  });
}

/* ════════════════════════════════════════════════════════════
   MODAL DO AGENTE — com chat real
   ════════════════════════════════════════════════════════════ */
function openAgentModal(id) {
  const agent = AGENTS.find(function(a) { return a.id === id; });
  if (!agent) return;
  state.selected = id;

  document.querySelectorAll('.agent-card').forEach(function(c) {
    c.classList.toggle('selected', c.dataset.agentId === id);
  });

  const modal   = document.getElementById('agent-modal');
  const content = document.getElementById('modal-content');
  if (!modal || !content) return;

  const blockerHasContent = agent.blockers && agent.blockers.trim() &&
    agent.blockers !== '\u2014' && agent.blockers !== '-' &&
    !agent.blockers.toLowerCase().includes('nenhum');

  const history = state.chatHistories[id] || [];
  const chatHtml = history.map(buildChatBubble).join('');

  const tagsHtml = agent.tags.map(function(t) {
    return '<span class="modal-tag">' + t + '</span>';
  }).join('');

  content.innerHTML =
    '<button class="modal-close" onclick="closeAgentModal()">×</button>' +
    '<div class="modal-head">' +
      '<div class="modal-avatar">' + agent.emoji + '</div>' +
      '<div class="modal-head-info">' +
        '<div class="modal-name">' + agent.fullName + '</div>' +
        '<div class="modal-role">' + agent.name + ' · ' + agent.role + '</div>' +
        '<div class="modal-tags">' + tagsHtml + '</div>' +
      '</div>' +
    '</div>' +
    '<div class="modal-section">' +
      '<div class="modal-section-label"><span class="label-dot"></span> Tarefa Atual</div>' +
      '<div class="modal-section-body"><strong style="color:' + agent.color + '">' + agent.currentTask + '</strong></div>' +
    '</div>' +
    '<div class="modal-section">' +
      '<div class="modal-section-label"><span class="label-dot"></span> Bloqueios</div>' +
      '<div class="modal-section-body ' + (blockerHasContent ? 'danger' : 'success') + '">' +
        (blockerHasContent ? agent.blockers : '✓ Sem bloqueios') +
      '</div>' +
    '</div>' +
    '<div class="modal-section">' +
      '<div class="modal-section-label"><span class="label-dot"></span> Próximo Passo</div>' +
      '<div class="modal-section-body">' + agent.nextStep + '</div>' +
    '</div>' +
    '<div class="modal-section chat-section">' +
      '<div class="modal-section-label">' +
        '<span class="label-dot"></span> Chat com ' + agent.name +
        ' <span class="api-badge" id="api-status-badge"></span>' +
      '</div>' +
      '<div class="chat-messages" id="chat-messages-' + id + '">' + chatHtml + '</div>' +
      '<div class="chat-input-row">' +
        '<input type="text" class="chat-input" id="chat-input-' + id + '"' +
          ' placeholder="Pergunte algo para ' + agent.name + '..." maxlength="1000"' +
          ' onkeydown="if(event.key===\'Enter\'&&!event.shiftKey){event.preventDefault();sendChatMessage(\'' + id + '\');}" />' +
        '<button class="chat-send-btn" id="chat-send-' + id + '"' +
          ' onclick="sendChatMessage(\'' + id + '\')">Enviar</button>' +
      '</div>' +
    '</div>' +
    '<div class="modal-actions">' +
      '<button class="modal-btn" onclick="closeAgentModal()">Fechar</button>' +
      '<button class="modal-btn primary"' +
        ' onclick="sendChatMessage(\'' + id + '\',\'Faça uma análise rápida da situação atual e dê sua principal recomendação.\')">▶ Pedir Análise</button>' +
    '</div>';

  modal.classList.add('open');
  updateApiStatusBadge();

  setTimeout(function() {
    const msgs = document.getElementById('chat-messages-' + id);
    if (msgs) msgs.scrollTop = msgs.scrollHeight;
  }, 50);
}

function closeAgentModal() {
  const modal = document.getElementById('agent-modal');
  if (modal) modal.classList.remove('open');
  state.selected = null;
  document.querySelectorAll('.agent-card').forEach(function(c) { c.classList.remove('selected'); });
}

(function() {
  const m = document.getElementById('agent-modal');
  if (m) m.addEventListener('click', function(e) { if (e.target.id === 'agent-modal') closeAgentModal(); });
})();

document.addEventListener('keydown', function(e) { if (e.key === 'Escape') closeAgentModal(); });

/* ════════════════════════════════════════════════════════════
   CHAT REAL
   ════════════════════════════════════════════════════════════ */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/\n/g, '<br>');
}

function buildChatBubble(msg) {
  const isUser = msg.role === 'user';
  const cls    = isUser ? 'chat-bubble user' : 'chat-bubble assistant';
  const label  = isUser ? 'Você' : (msg.agentName || 'Agente');
  return '<div class="' + cls + '">' +
    '<div class="bubble-label">' + label + '</div>' +
    '<div class="bubble-text">' + escapeHtml(msg.content) + '</div>' +
    '</div>';
}

async function sendChatMessage(agentId, prefillMessage) {
  const agent = AGENTS.find(function(a) { return a.id === agentId; });
  if (!agent) return;

  const inputEl = document.getElementById('chat-input-' + agentId);
  const sendBtn = document.getElementById('chat-send-' + agentId);
  const msgsEl  = document.getElementById('chat-messages-' + agentId);
  if (!msgsEl) return;

  const message = prefillMessage || (inputEl ? inputEl.value.trim() : '');
  if (!message) return;

  if (inputEl) inputEl.value = '';
  if (sendBtn) { sendBtn.disabled = true; sendBtn.textContent = '...'; }

  if (!state.chatHistories[agentId]) state.chatHistories[agentId] = [];

  state.chatHistories[agentId].push({ role: 'user', content: message });
  msgsEl.insertAdjacentHTML('beforeend', buildChatBubble({ role: 'user', content: message }));
  msgsEl.scrollTop = msgsEl.scrollHeight;

  const typingId = 'typing-' + Date.now();
  msgsEl.insertAdjacentHTML('beforeend',
    '<div class="chat-bubble assistant typing" id="' + typingId + '">' +
      '<div class="bubble-label">' + agent.name + '</div>' +
      '<div class="bubble-text typing-dots"><span></span><span></span><span></span></div>' +
    '</div>'
  );
  msgsEl.scrollTop = msgsEl.scrollHeight;

  try {
    const res = await fetch(API_BASE + '/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: message,
        agentId: agentId,
        history: state.chatHistories[agentId].slice(-10),
        sessionId: 'office-' + agentId + '-' + Date.now(),
      }),
      signal: AbortSignal.timeout(30000),
    });

    const typingEl = document.getElementById(typingId);
    if (typingEl) typingEl.remove();

    if (!res.ok) {
      const err = await res.json().catch(function() { return {}; });
      msgsEl.insertAdjacentHTML('beforeend', buildChatBubble({
        role: 'assistant',
        content: '\u26a0\ufe0f Erro ' + res.status + ': ' + (err.error || 'Tente novamente.'),
        agentName: agent.name,
      }));
    } else {
      const data = await res.json();
      const reply = data.reply || '';
      state.chatHistories[agentId].push({ role: 'assistant', content: reply });
      msgsEl.insertAdjacentHTML('beforeend', buildChatBubble({
        role: 'assistant',
        content: reply,
        agentName: agent.name,
      }));
      state.apiOnline = true;
      updateApiStatusBadge();
    }
  } catch (err) {
    const typingEl = document.getElementById(typingId);
    if (typingEl) typingEl.remove();
    state.apiOnline = false;
    updateApiStatusBadge();
    const isTimeout = err.name === 'TimeoutError' || err.name === 'AbortError';
    msgsEl.insertAdjacentHTML('beforeend', buildChatBubble({
      role: 'assistant',
      content: isTimeout
        ? '\u23f1\ufe0f Tempo limite excedido. Tente novamente.'
        : '\uD83D\uDD0C N\u00e3o foi poss\u00edvel conectar ao backend.',
      agentName: agent.name,
    }));
  } finally {
    if (sendBtn) { sendBtn.disabled = false; sendBtn.textContent = 'Enviar'; }
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }
}

/* ════════════════════════════════════════════════════════════
   STANDUP FEED
   ════════════════════════════════════════════════════════════ */
function addFeedMsg(opts) {
  const feed = document.getElementById('standup-feed');
  if (!feed) return;
  const msg = document.createElement('div');
  msg.className = 'feed-msg';
  msg.style.setProperty('--feed-color', opts.color);
  msg.innerHTML =
    '<div class="feed-msg-head">' +
      '<span class="feed-author">' + opts.name + '</span>' +
      '<span class="feed-time">' + (opts.time || 'agora') + '</span>' +
    '</div>' +
    '<div class="feed-text">' + opts.text + '</div>';
  feed.appendChild(msg);
  feed.scrollTop = feed.scrollHeight;
}

(function() {
  const btn = document.getElementById('btn-clear-feed');
  if (btn) btn.addEventListener('click', function() {
    const feed = document.getElementById('standup-feed');
    if (!feed) return;
    feed.innerHTML =
      '<div class="feed-msg system"><div class="feed-msg-head">' +
      '<span class="feed-author">Sistema</span><span class="feed-time">agora</span>' +
      '</div><div class="feed-text">Feed limpo. Pronto para uma nova Daily.</div></div>';
  });
})();

/* ════════════════════════════════════════════════════════════
   DAILY STANDUP — integração real com fallback local
   ════════════════════════════════════════════════════════════ */
(function() {
  const btnStandup = document.getElementById('btn-standup');
  if (!btnStandup) return;

  btnStandup.addEventListener('click', function() {
    if (state.standupRunning) return;
    startStandup(btnStandup);
  });

  async function startStandup(btn) {
    state.standupRunning = true;
    btn.classList.add('running');
    btn.querySelector('span:last-child').textContent = 'Daily em andamento...';

    addFeedMsg({ name: 'Sistema', color: '#D4AF37',
      text: '<strong>Daily Standup iniciada.</strong> Consultando os agentes via OpenClaw...' });

    if (state.apiOnline === false) {
      addFeedMsg({ name: 'Sistema', color: '#f87171', text: '\u26a0\ufe0f Backend offline. Usando dados locais.' });
      startStandupMocked(btn);
      return;
    }

    try {
      const res = await fetch(API_BASE + '/api/standup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: 'Resuma em 2-3 frases o que voc\u00ea est\u00e1 trabalhando hoje na Prosper Sound e se h\u00e1 algum bloqueio ou risco.',
        }),
        signal: AbortSignal.timeout(60000),
      });

      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();

      let delay = 500;
      data.standup.forEach(function(item) {
        const agent = AGENTS.find(function(a) { return a.id === item.agentId; });
        if (!agent) return;
        setTimeout(function() {
          addFeedMsg({
            name: agent.name + ' · ' + agent.fullName,
            color: agent.color,
            text: item.status === 'ok' ? escapeHtml(item.reply) : '\u26a0\ufe0f Agente indispon\u00edvel.',
          });
        }, delay);
        delay += 1200;
      });

      setTimeout(function() {
        addFeedMsg({ name: 'Sistema', color: '#D4AF37',
          text: '<strong>Daily encerrada.</strong> Reportes reais via OpenClaw. \u2615' });
        finishStandup(btn);
      }, delay + 800);

      state.apiOnline = true;
      updateApiStatusBadge();

    } catch (err) {
      state.apiOnline = false;
      updateApiStatusBadge();
      addFeedMsg({ name: 'Sistema', color: '#f87171',
        text: '\u26a0\ufe0f Falha no backend: ' + err.message + '. Usando dados locais.' });
      startStandupMocked(btn);
    }
  }

  function startStandupMocked(btn) {
    var i = 0;
    function reportNext() {
      if (i >= AGENTS.length) {
        setTimeout(function() {
          addFeedMsg({ name: 'Sistema', color: '#D4AF37',
            text: '<strong>Daily encerrada.</strong> Reportes locais consolidados. \u2615' });
          finishStandup(btn);
        }, 1200);
        return;
      }
      const agent = AGENTS[i];
      const s = agent.standup;
      addFeedMsg({
        name: agent.name + ' · ' + agent.fullName,
        color: agent.color,
        text: '<strong>O que fiz:</strong> ' + s.done + '<br><br>' +
              '<strong>O que estou fazendo:</strong> ' + s.doing + '<br><br>' +
              '<strong>Bloqueios:</strong> ' + s.blocker + '<br><br>' +
              '<strong>Recomenda\u00e7\u00e3o:</strong> ' + s.rec,
      });
      i++;
      state.standupTimer = setTimeout(reportNext, 1800 + Math.random() * 600);
    }
    setTimeout(reportNext, 700);
  }

  function finishStandup(btn) {
    state.standupRunning = false;
    btn.classList.remove('running');
    btn.querySelector('span:last-child').textContent = 'Iniciar Daily Standup';
  }
})();

/* ════════════════════════════════════════════════════════════
   INICIALIZAR
   ════════════════════════════════════════════════════════════ */
function init() {
  renderAgents();
  renderAgentsList();
  checkApiStatus();
  setInterval(checkApiStatus, 120000);
  console.log('%c\uD83C\uDFE2 Prosper Sound AI Office', 'color:#D4AF37;font-weight:bold;font-size:14px');
  console.log('%c  v3.0 \u2014 Integra\u00e7\u00e3o real com OpenClaw Gateway', 'color:#888;font-size:11px');
  console.log('%c  Backend: ' + API_BASE, 'color:#888;font-size:11px');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
