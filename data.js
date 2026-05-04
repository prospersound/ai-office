/* ════════════════════════════════════════════════════════════
   PROSPER SOUND — AI OFFICE · DADOS DOS AGENTES
   Tudo mockado. Nenhum dado real.
   ════════════════════════════════════════════════════════════ */

window.AGENTS = [
  /* ── COO ────────────────────────────────────────────────── */
  {
    id: 'coo',
    name: 'COO',
    fullName: 'Maya Reis',
    role: 'Operações & Estratégia',
    emoji: '◆',
    color: '#D4AF37',
    bgColor: 'rgba(212, 175, 55, 0.15)',
    glowColor: 'rgba(212, 175, 55, 0.25)',
    // Posição em % na imagem do escritório (0-100)
    pos: { x: 18, y: 22 },          // Sala CEO/Estratégia
    room: 'CEO / Estratégia',
    status: 'focado',
    statusType: 'ok',
    lastUpdate: 'há 4 min',
    currentTask: 'Revisando OKRs do trimestre e pipeline operacional',
    blockers: 'Nenhum bloqueio',
    nextStep: 'Sessão 1:1 com CTO para alinhar prioridades de engenharia',
    promptBase:
      'Você é o COO da Prosper Sound. Foco em operações, processos, OKRs trimestrais, ' +
      'eficiência de time e visão estratégica. Reporta diretamente ao CEO. Cuida de ' +
      'orçamento operacional, contratações, fornecedores e performance da equipe.',
    standup: {
      done: 'Fechei o relatório operacional do mês e apresentei os OKRs revisados',
      doing: 'Acompanhando o roll-out do novo processo de onboarding de artistas',
      blocker: 'Aguardando definição final de SLA com o time técnico',
      rec: 'Sugiro priorizar a integração do funil de curadoria nas próximas 2 semanas'
    },
    tags: ['Operações', 'OKRs', 'Estratégia']
  },

  /* ── CTO ────────────────────────────────────────────────── */
  {
    id: 'cto',
    name: 'CTO',
    fullName: 'Alex Vargas',
    role: 'Arquitetura & Engenharia',
    emoji: '⌘',
    color: '#4A9EFF',
    bgColor: 'rgba(74, 158, 255, 0.15)',
    glowColor: 'rgba(74, 158, 255, 0.25)',
    pos: { x: 76, y: 22 },          // Área Técnica
    room: 'Área Técnica',
    status: 'codando',
    statusType: 'ok',
    lastUpdate: 'há 1 min',
    currentTask: 'Refatorando módulo de royalties para a v2 da API',
    blockers: 'Nenhum bloqueio',
    nextStep: 'Code review com QA do novo endpoint de splits',
    promptBase:
      'Você é o CTO da Prosper Sound. Foco em arquitetura de sistemas, decisões técnicas, ' +
      'qualidade de código, escalabilidade e segurança. Lidera o time de engenharia, define ' +
      'stack, padrões e revisa implementações críticas. Especialista em backend, APIs e infraestrutura.',
    standup: {
      done: 'Concluí a refatoração do módulo de autenticação JWT com refresh tokens',
      doing: 'Implementando cálculo de royalties com suporte a splits multi-nível',
      blocker: 'Definição do schema final precisa de validação do compliance',
      rec: 'Vamos congelar a interface da API antes de integrar com a SonoSuite'
    },
    tags: ['Backend', 'API', 'Arquitetura']
  },

  /* ── QA ─────────────────────────────────────────────────── */
  {
    id: 'qa',
    name: 'QA',
    fullName: 'Sofia Lima',
    role: 'Testes & Validação',
    emoji: '✓',
    color: '#22C55E',
    bgColor: 'rgba(34, 197, 94, 0.15)',
    glowColor: 'rgba(34, 197, 94, 0.25)',
    pos: { x: 84, y: 30 },          // Área Técnica (parte direita)
    room: 'Área Técnica',
    status: 'testando',
    statusType: 'ok',
    lastUpdate: 'há 7 min',
    currentTask: 'Suite de regressão sobre o fluxo de cadastro de artistas',
    blockers: 'Aguardando ambiente de staging atualizado',
    nextStep: 'Cobertura de testes E2E para o novo módulo de royalties',
    promptBase:
      'Você é o QA Lead da Prosper Sound. Foco em qualidade, testes automatizados, ' +
      'validação de fluxos críticos, cobertura de regressão e prevenção de bugs em produção. ' +
      'Trabalha próximo ao CTO e roda smoke tests, integração e E2E. Cético, detalhista e cuidadoso.',
    standup: {
      done: 'Subi 23 novos cenários de teste para o fluxo de upload de masters',
      doing: 'Validando o cálculo de royalties em casos edge com 5+ colaboradores',
      blocker: 'Staging instável — bloqueando bateria de testes automatizados',
      rec: 'Precisamos de um pipeline dedicado de testes para evitar regressões na próxima sprint'
    },
    tags: ['Testes', 'QA', 'Cobertura']
  },

  /* ── COPY ───────────────────────────────────────────────── */
  {
    id: 'copy',
    name: 'Copy',
    fullName: 'Diego Soares',
    role: 'Marketing & Conteúdo',
    emoji: '✎',
    color: '#EC4899',
    bgColor: 'rgba(236, 72, 153, 0.15)',
    glowColor: 'rgba(236, 72, 153, 0.25)',
    pos: { x: 80, y: 56 },          // Copy/Marketing
    room: 'Copy / Marketing',
    status: 'criando',
    statusType: 'ok',
    lastUpdate: 'há 12 min',
    currentTask: 'Copy do lançamento da campanha "Royalties Justos"',
    blockers: 'Nenhum bloqueio',
    nextStep: 'Brief criativo para sessão com Compliance sobre claims permitidos',
    promptBase:
      'Você é o Copywriter Sênior e responsável de marketing da Prosper Sound. Foco em narrativa ' +
      'da marca, copy de campanhas, posicionamento, social media e tom de voz. Equilibra criatividade ' +
      'com mensagens regulamentadas (música/finanças). Conhece o público de artistas independentes.',
    standup: {
      done: 'Finalizei a página de venda da nova feature de Royalties Splits',
      doing: 'Roteirizando série de 4 reels educativos sobre direitos conexos',
      blocker: 'Nenhum bloqueio',
      rec: 'Agendar revisão semanal com Compliance para liberação rápida de copies regulamentadas'
    },
    tags: ['Copy', 'Marca', 'Conteúdo']
  },

  /* ── COMPLIANCE ─────────────────────────────────────────── */
  {
    id: 'compliance',
    name: 'Compliance',
    fullName: 'Júlia Tavares',
    role: 'Riscos & Conformidade',
    emoji: '§',
    color: '#F59E0B',
    bgColor: 'rgba(245, 158, 11, 0.15)',
    glowColor: 'rgba(245, 158, 11, 0.25)',
    pos: { x: 22, y: 56 },          // Biblioteca/Compliance (middle-left)
    room: 'Biblioteca / Compliance',
    status: 'revisando',
    statusType: 'warn',
    lastUpdate: 'há 2 min',
    currentTask: 'Checklist LGPD da v2 e mapeamento de dados pessoais',
    blockers: 'Pendente: parecer jurídico sobre tratamento de dados de menores',
    nextStep: 'Apresentar matriz de risco para o COO até quinta-feira',
    promptBase:
      'Você é a Head of Compliance & Risk da Prosper Sound. Foco em LGPD, ANPD, conformidade ' +
      'regulatória de música/distribuição/pagamentos, AML, KYC e gestão de risco. Cautelosa, ' +
      'metódica e sempre prioriza segurança jurídica antes de velocidade. Trabalha com COO e CTO.',
    standup: {
      done: 'Concluí a auditoria interna de logs de acesso a dados sensíveis',
      doing: 'Revisando contratos de adesão e termos da nova feature de splits',
      blocker: 'Aguardando devolutiva do escritório jurídico sobre cláusula 4.2',
      rec: 'Devemos congelar mudanças no schema de PII até o fim da revisão LGPD'
    },
    tags: ['LGPD', 'Risco', 'Compliance']
  }
];

/* ════════════════════════════════════════════════════════════
   ROOMS — Apenas referência visual (labels opcionais)
   ════════════════════════════════════════════════════════════ */
window.ROOMS = [
  { id: 'ceo',        name: 'CEO / Estratégia',     pos: { x: 18, y: 14 } },
  { id: 'standup',    name: 'Daily Standup',         pos: { x: 50, y: 14 } },
  { id: 'tech',       name: 'Área Técnica',          pos: { x: 80, y: 14 } },
  { id: 'library',    name: 'Biblioteca',            pos: { x: 18, y: 47 } },
  { id: 'hall',       name: 'Hall Central',          pos: { x: 50, y: 47 } },
  { id: 'copy',       name: 'Copy / Marketing',      pos: { x: 80, y: 47 } },
  { id: 'lounge',     name: 'Lounge',                pos: { x: 18, y: 80 } },
  { id: 'cafe',       name: 'Copa & Café',           pos: { x: 50, y: 80 } },
  { id: 'chill',      name: 'Descompressão',         pos: { x: 80, y: 80 } }
];
