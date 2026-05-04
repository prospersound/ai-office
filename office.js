/* ════════════════════════════════════════════════════════════
   PROSPER SOUND — AI OFFICE · MOTOR PRINCIPAL
   ════════════════════════════════════════════════════════════ */

const state = {
  selected: null,
  standupRunning: false,
  standupTimer: null
};

/* ── Carregar dados (data.js precisa estar carregado primeiro) */
const AGENTS = window.AGENTS || [];
const ROOMS = window.ROOMS || [];

/* ════════════════════════════════════════════════════════════
   RELÓGIO
   ════════════════════════════════════════════════════════════ */
function tickClock() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  document.getElementById('clock').textContent = `${hh}:${mm}`;
}
setInterval(tickClock, 1000); tickClock();

/* ════════════════════════════════════════════════════════════
   AVATAR SVG (bonequinho pixel-art simples)
   ════════════════════════════════════════════════════════════ */
function buildAgentSvg(agent) {
  const c = agent.color;
  const skin = '#f3c89a';
  const skinDark = '#c89a6a';
  const hair = '#2a1a0c';
  const dark = '#0c0c14';
  // SVG estilo pixel art simples
  return `
    <svg class="agent-svg" width="48" height="64" viewBox="0 0 48 64" xmlns="http://www.w3.org/2000/svg">
      <!-- Sombra -->
      <ellipse cx="24" cy="60" rx="11" ry="2.5" fill="rgba(0,0,0,0.45)"/>
      <!-- Pernas -->
      <rect x="17" y="42" width="6" height="14" fill="${dark}"/>
      <rect x="25" y="42" width="6" height="14" fill="${dark}"/>
      <rect x="16" y="55" width="8" height="3" fill="#1a1a20"/>
      <rect x="24" y="55" width="8" height="3" fill="#1a1a20"/>
      <!-- Corpo (camisa com cor do agente) -->
      <rect x="14" y="28" width="20" height="16" fill="${c}"/>
      <rect x="13" y="28" width="22" height="2" fill="${c}" opacity="0.8"/>
      <rect x="14" y="42" width="20" height="2" fill="${c}" opacity="0.6"/>
      <!-- Sombra do corpo -->
      <rect x="14" y="38" width="20" height="6" fill="rgba(0,0,0,0.18)"/>
      <!-- Braços -->
      <rect x="10" y="28" width="4" height="14" fill="${c}"/>
      <rect x="34" y="28" width="4" height="14" fill="${c}"/>
      <rect x="10" y="40" width="4" height="3" fill="${skin}"/>
      <rect x="34" y="40" width="4" height="3" fill="${skin}"/>
      <!-- Pescoço -->
      <rect x="20" y="24" width="8" height="6" fill="${skinDark}"/>
      <!-- Cabeça -->
      <rect x="16" y="10" width="16" height="16" fill="${skin}"/>
      <rect x="14" y="12" width="2" height="12" fill="${skinDark}"/>
      <rect x="32" y="12" width="2" height="12" fill="${skinDark}"/>
      <rect x="16" y="24" width="16" height="2" fill="${skinDark}"/>
      <!-- Cabelo -->
      <rect x="14" y="6" width="20" height="6" fill="${hair}"/>
      <rect x="16" y="4" width="16" height="3" fill="${hair}"/>
      <rect x="13" y="10" width="3" height="6" fill="${hair}"/>
      <rect x="32" y="10" width="3" height="6" fill="${hair}"/>
      <!-- Olhos -->
      <rect x="19" y="16" width="3" height="3" fill="white"/>
      <rect x="26" y="16" width="3" height="3" fill="white"/>
      <rect x="20" y="17" width="2" height="2" fill="${dark}"/>
      <rect x="27" y="17" width="2" height="2" fill="${dark}"/>
      <!-- Sorriso -->
      <rect x="20" y="21" width="8" height="1" fill="${dark}"/>
      <rect x="19" y="20" width="1" height="1" fill="${dark}"/>
      <rect x="28" y="20" width="1" height="1" fill="${dark}"/>
    </svg>
  `;
}

/* ════════════════════════════════════════════════════════════
   RENDERIZAR AGENTES NA CENA
   ════════════════════════════════════════════════════════════ */
function renderAgents() {
  const layer = document.getElementById('agents-layer');
  layer.innerHTML = '';

  AGENTS.forEach(agent => {
    const el = document.createElement('div');
    el.className = 'agent';
    el.dataset.agentId = agent.id;
    el.style.left = agent.pos.x + '%';
    el.style.top = agent.pos.y + '%';
    el.style.setProperty('--agent-color', agent.color);

    el.innerHTML = `
      <div class="agent-label">${agent.name}</div>
      ${buildAgentSvg(agent)}
      <div class="agent-status-dot ${agent.statusType === 'warn' ? 'warn' : ''}"></div>
    `;

    el.addEventListener('mouseenter', e => showHoverTip(agent, el));
    el.addEventListener('mouseleave', hideHoverTip);
    el.addEventListener('click', e => {
      e.stopPropagation();
      openAgentModal(agent.id);
    });

    layer.appendChild(el);
  });
}

/* ════════════════════════════════════════════════════════════
   HOVER TIP
   ════════════════════════════════════════════════════════════ */
function showHoverTip(agent, target) {
  const tip = document.getElementById('hover-tip');
  tip.innerHTML = `
    <div class="tip-name">${agent.fullName}</div>
    <div class="tip-role">${agent.role}</div>
    <div class="tip-task">${agent.currentTask}</div>
  `;
  tip.style.borderColor = agent.color + '88';

  // Posicionar próximo ao bonequinho
  const stage = document.getElementById('stage-inner');
  const targetRect = target.getBoundingClientRect();
  const stageRect = stage.getBoundingClientRect();
  const left = targetRect.left - stageRect.left + targetRect.width / 2;
  const top = targetRect.bottom - stageRect.top + 8;
  tip.style.left = (left - 120) + 'px';
  tip.style.top = top + 'px';
  tip.classList.add('show');
}

function hideHoverTip() {
  document.getElementById('hover-tip').classList.remove('show');
}

/* ════════════════════════════════════════════════════════════
   PAINEL LATERAL — LISTA DE AGENTES
   ════════════════════════════════════════════════════════════ */
function renderAgentsList() {
  const list = document.getElementById('agents-list');
  list.innerHTML = '';
  AGENTS.forEach(agent => {
    const card = document.createElement('div');
    card.className = 'agent-card';
    card.dataset.agentId = agent.id;
    card.style.setProperty('--agent-color', agent.color);
    card.style.setProperty('--agent-bg', agent.bgColor);
    card.style.setProperty('--agent-glow', agent.glowColor);

    card.innerHTML = `
      <div class="agent-card-row">
        <div class="agent-avatar">${agent.emoji}</div>
        <div class="agent-card-info">
          <div class="agent-card-name">${agent.name}</div>
          <div class="agent-card-role">${agent.role}</div>
        </div>
        <div class="agent-card-status">
          <div class="status-dot ${agent.statusType === 'warn' ? 'warn' : ''}"></div>
        </div>
      </div>
      <div class="agent-card-task">${agent.currentTask}</div>
    `;

    card.addEventListener('click', () => openAgentModal(agent.id));
    list.appendChild(card);
  });
}

/* ════════════════════════════════════════════════════════════
   MODAL
   ════════════════════════════════════════════════════════════ */
function openAgentModal(id) {
  const agent = AGENTS.find(a => a.id === id);
  if (!agent) return;

  state.selected = id;
  document.querySelectorAll('.agent-card').forEach(c => {
    c.classList.toggle('selected', c.dataset.agentId === id);
  });

  const modal = document.getElementById('agent-modal');
  const content = document.getElementById('modal-content');

  content.style.setProperty('--agent-color', agent.color);
  content.style.setProperty('--agent-bg', agent.bgColor);
  content.style.setProperty('--agent-glow', agent.glowColor);

  const blockerHasContent = agent.blockers && !agent.blockers.toLowerCase().includes('nenhum');

  content.innerHTML = `
    <button class="modal-close" onclick="closeAgentModal()">×</button>

    <div class="modal-head">
      <div class="modal-avatar">${agent.emoji}</div>
      <div class="modal-head-info">
        <div class="modal-name">${agent.fullName}</div>
        <div class="modal-role">${agent.name} · ${agent.role}</div>
        <div class="modal-tags">
          ${agent.tags.map(t => `<span class="modal-tag">${t}</span>`).join('')}
        </div>
      </div>
    </div>

    <div class="modal-section">
      <div class="modal-section-label"><span class="label-dot"></span> Prompt Base</div>
      <div class="modal-section-body">${agent.promptBase}</div>
    </div>

    <div class="modal-section">
      <div class="modal-section-label"><span class="label-dot"></span> Tarefa Atual</div>
      <div class="modal-section-body">
        <strong style="color:${agent.color}">${agent.currentTask}</strong><br>
        <span style="color:var(--text-dim);font-size:11px">Última atualização: ${agent.lastUpdate} · Sala: ${agent.room}</span>
      </div>
    </div>

    <div class="modal-section">
      <div class="modal-section-label"><span class="label-dot"></span> Bloqueios</div>
      <div class="modal-section-body ${blockerHasContent ? 'danger' : 'success'}">
        ${agent.blockers}
      </div>
    </div>

    <div class="modal-section">
      <div class="modal-section-label"><span class="label-dot"></span> Próximo Passo</div>
      <div class="modal-section-body">${agent.nextStep}</div>
    </div>

    <div class="modal-actions">
      <button class="modal-btn" onclick="closeAgentModal()">Fechar</button>
      <button class="modal-btn primary" onclick="askAnalysis('${agent.id}')">▶ Pedir Análise</button>
    </div>
  `;

  modal.classList.add('open');
}

function closeAgentModal() {
  document.getElementById('agent-modal').classList.remove('open');
  state.selected = null;
  document.querySelectorAll('.agent-card').forEach(c => c.classList.remove('selected'));
}

document.getElementById('agent-modal').addEventListener('click', e => {
  if (e.target.id === 'agent-modal') closeAgentModal();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeAgentModal();
});

/* ════════════════════════════════════════════════════════════
   AÇÃO MOCKADA: PEDIR ANÁLISE
   ════════════════════════════════════════════════════════════ */
function askAnalysis(id) {
  const agent = AGENTS.find(a => a.id === id);
  if (!agent) return;
  closeAgentModal();
  addFeedMsg({
    name: `${agent.name} (Análise solicitada)`,
    color: agent.color,
    text: gerarAnalise(agent)
  });
}

function gerarAnalise(agent) {
  const analyses = {
    coo: 'Análise operacional concluída. Recomendo priorizar 3 frentes: (1) <strong>aumentar throughput de curadoria</strong>, (2) <strong>reduzir lead time de onboarding</strong> de artistas, (3) <strong>fechar o gap de SLA</strong> com o time técnico. Posso preparar um plano de 30 dias?',
    cto: 'Análise técnica concluída. O ponto crítico é a <strong>refatoração do módulo de royalties</strong> antes da próxima integração. Sugiro <strong>congelar a interface da API</strong>, escrever testes de contrato e só então abrir para integração externa. Risco médio se mantermos como está.',
    qa: 'Análise de qualidade concluída. Cobertura atual está em <strong>72%</strong>, com gap principal nos fluxos de pagamento. Recomendo <strong>aumentar para 85%</strong> antes do próximo release, focando em casos edge de cálculo de splits multi-nível.',
    copy: 'Análise de marca concluída. O posicionamento "<strong>Royalties Justos</strong>" está performando bem nos testes A/B. Sugiro escalar para uma série de 4 reels educativos e revisar com Compliance antes de publicar para garantir conformidade regulatória.',
    compliance: 'Análise de risco concluída. Identifiquei <strong>2 pontos de atenção média</strong> no fluxo atual: (1) tratamento de dados de menores e (2) base legal para envio de comunicações. Sugiro pausar mudanças no schema de PII até concluirmos a revisão LGPD.'
  };
  return analyses[agent.id] || 'Análise gerada (mockada).';
}

/* ════════════════════════════════════════════════════════════
   STANDUP FEED
   ════════════════════════════════════════════════════════════ */
function addFeedMsg({ name, color, text, time = 'agora' }) {
  const feed = document.getElementById('standup-feed');
  const msg = document.createElement('div');
  msg.className = 'feed-msg';
  msg.style.setProperty('--feed-color', color);
  msg.innerHTML = `
    <div class="feed-msg-head">
      <span class="feed-author">${name}</span>
      <span class="feed-time">${time}</span>
    </div>
    <div class="feed-text">${text}</div>
  `;
  feed.appendChild(msg);
  feed.scrollTop = feed.scrollHeight;
}

document.getElementById('btn-clear-feed').addEventListener('click', () => {
  document.getElementById('standup-feed').innerHTML = `
    <div class="feed-msg system">
      <div class="feed-msg-head">
        <span class="feed-author">Sistema</span>
        <span class="feed-time">agora</span>
      </div>
      <div class="feed-text">Feed limpo. Pronto para uma nova Daily.</div>
    </div>
  `;
});

/* ════════════════════════════════════════════════════════════
   DAILY STANDUP — simulação sequencial
   ════════════════════════════════════════════════════════════ */
const btnStandup = document.getElementById('btn-standup');

btnStandup.addEventListener('click', () => {
  if (state.standupRunning) return;
  startStandup();
});

function startStandup() {
  state.standupRunning = true;
  btnStandup.classList.add('running');
  btnStandup.querySelector('span:last-child').textContent = 'Daily em andamento...';

  // Mensagem de abertura
  addFeedMsg({
    name: 'Sistema',
    color: '#D4AF37',
    text: '<strong>Daily Standup iniciada.</strong> Os agentes vão reportar em sequência.'
  });

  let i = 0;
  const reportNext = () => {
    if (i >= AGENTS.length) {
      // Encerramento
      setTimeout(() => {
        addFeedMsg({
          name: 'Sistema',
          color: '#D4AF37',
          text: '<strong>Daily encerrada.</strong> Reportes consolidados. Bom trabalho time! ☕'
        });
        finishStandup();
      }, 1200);
      return;
    }

    const agent = AGENTS[i];
    const s = agent.standup;
    const text = `
      <strong>O que fiz:</strong> ${s.done}<br><br>
      <strong>O que estou fazendo:</strong> ${s.doing}<br><br>
      <strong>Bloqueios:</strong> ${s.blocker}<br><br>
      <strong>Recomendação:</strong> ${s.rec}
    `;
    addFeedMsg({
      name: `${agent.name} · ${agent.fullName}`,
      color: agent.color,
      text
    });
    i++;
    state.standupTimer = setTimeout(reportNext, 1800 + Math.random() * 600);
  };

  setTimeout(reportNext, 700);
}

function finishStandup() {
  state.standupRunning = false;
  btnStandup.classList.remove('running');
  btnStandup.querySelector('span:last-child').textContent = 'Iniciar Daily Standup';
}

/* ════════════════════════════════════════════════════════════
   INICIALIZAR
   ════════════════════════════════════════════════════════════ */
function init() {
  renderAgents();
  renderAgentsList();
  console.log('%c🏢 Prosper Sound AI Office', 'color:#D4AF37;font-weight:bold;font-size:14px');
  console.log('%c  Protótipo visual mockado · v2.1', 'color:#888;font-size:11px');
  console.log('%c  ' + AGENTS.length + ' agentes carregados', 'color:#888;font-size:11px');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
