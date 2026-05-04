# Prosper Sound — AI Office

> **Protótipo visual de escritório isométrico pixel-art** com agentes de IA da Prosper Sound.
> 100% local · 100% mockado · sem banco · sem APIs · sem dados reais.

![preview](office-floor.png)

---

## Sobre

Interface de escritório consultivo de IA em estilo pixel-art top-down premium (inspirado em Stardew Valley / RPG Maker). Apresenta 9 ambientes ricamente decorados — sala do CEO, sala de reunião, área técnica, marketing, compliance, lounge, copa, descompressão e hall central — com 5 agentes de IA posicionados nas suas respectivas salas.

Construído em **HTML + CSS + JavaScript vanilla**. Sem framework, sem build, sem dependências de runtime. Roda em qualquer servidor de arquivos estáticos.

### 9 Ambientes

| Sala | Agente | Personalidade |
|------|--------|---------------|
| CEO / Estratégia | COO | Mesa executiva, biblioteca, poltronas de couro |
| Daily Standup | (todos) | Mesa oval, telas, whiteboard, plantas |
| Área Técnica | CTO + QA | Bancadas, monitores, servers, LEDs azuis |
| Biblioteca / Compliance | Compliance | Estantes, certificados, atmosfera silenciosa |
| Hall Central | — | Mármore preto com veios dourados, recepção |
| Copy / Marketing | Copy | Mood board, neon "CREATE", cores rosa |
| Lounge | — | Sofá veludo, tapete, plantas, leitura |
| Copa & Café | — | Espresso pro, mini-bar, banquetas |
| Descompressão | — | Bean bags, hammock, arcade, vinil |

### 5 Agentes

| Agente | Cor | Função | Localização |
|--------|-----|--------|-------------|
| **COO** (Maya Reis) | Dourado | Operações & Estratégia | Sala CEO |
| **CTO** (Alex Vargas) | Azul | Arquitetura & Engenharia | Área Técnica |
| **QA** (Sofia Lima) | Verde | Testes & Validação | Área Técnica |
| **Copy** (Diego Soares) | Rosa | Marketing & Conteúdo | Copy / Marketing |
| **Compliance** (Júlia Tavares) | Âmbar | Riscos & Conformidade | Biblioteca |

---

## Como Rodar Localmente

Como o projeto é HTML/JS puro, basta servir os arquivos com qualquer servidor estático.

### Opção 1 — Python (mais simples, já vem instalado)

```bash
cd prosper-ai-office-v2
python3 -m http.server 8080
```

Abra no navegador: **http://localhost:8080**

### Opção 2 — Node.js (npx serve)

```bash
cd prosper-ai-office-v2
npx serve . -p 8080
```

### Opção 3 — VS Code Live Server

Instale a extensão **Live Server**, abra a pasta no VS Code, clique com o botão direito em `index.html` → **Open with Live Server**.

---

## Funcionalidades Interativas

| Ação | Resultado |
|------|-----------|
| **Hover sobre o agente** | Tooltip com nome, função e tarefa atual |
| **Clique no agente** | Modal com prompt base, tarefa, bloqueios, próximo passo e botão "Pedir Análise" |
| **Clique no card lateral** | Mesmo efeito de clicar no agente na cena |
| **Botão "Iniciar Daily Standup"** | Os 5 agentes reportam sequencialmente no feed lateral |
| **Botão "Pedir Análise"** | Mensagem de análise mockada do agente é adicionada ao feed |
| **Botão "limpar"** | Limpa o feed do standup |
| **Tecla Esc** | Fecha o modal aberto |

---

## Build para Produção

O projeto não precisa de build — os arquivos são servidos diretamente:

```bash
# Os arquivos prontos para deploy são:
ls -lh
# index.html      ← Marcação principal
# styles.css      ← Estilos
# data.js         ← Dados dos agentes
# office.js       ← Lógica e renderização
# office-floor.png← Imagem do escritório (pixel art)
# README.md       ← Este arquivo
```

Se quiser minificar:

```bash
# Instalar terser
npm install -g terser

# Minificar JS
terser data.js office.js -c -m -o office.min.js

# Atualizar index.html para apontar para office.min.js
```

---

## Deploy na Hostinger — Subdomínio `office.prospersound.com.br`

### Cenário A — Hosting Compartilhado (mais simples)

1. **Criar o subdomínio**
   - hPanel → **Domínios** → **Subdomínios**
   - Criar: `office.prospersound.com.br`
   - Apontar para a pasta: `/public_html/office`

2. **Fazer upload dos arquivos**
   - hPanel → **File Manager** → `/public_html/office/`
   - Fazer upload destes arquivos:
     - `index.html`
     - `styles.css`
     - `data.js`
     - `office.js`
     - `office-floor.png`

3. **Ativar HTTPS (SSL)**
   - hPanel → **SSL** → ativar Let's Encrypt para `office.prospersound.com.br`
   - Aguardar 5-10 min para propagação

4. **Pronto!** Acesse `https://office.prospersound.com.br`

### Cenário B — VPS Hostinger (Nginx)

Se você comprou uma VPS separada (recomendado para isolamento total da Prosper Sound), use este script:

```bash
cat > /tmp/setup-office.sh <<'EOF'
#!/bin/bash
set -e

DOMAIN="office.prospersound.com.br"
WEBROOT="/var/www/ai-office"
EMAIL="seu-email@prospersound.com.br"  # ALTERE

echo "═══ Instalando Nginx + Certbot ═══"
apt-get update -y
apt-get install -y nginx certbot python3-certbot-nginx unzip

echo "═══ Criando webroot ═══"
mkdir -p $WEBROOT
echo "Faça o upload dos arquivos para $WEBROOT antes de continuar."
echo "Arquivos esperados: index.html, styles.css, data.js, office.js, office-floor.png"

echo "═══ Configurando Nginx ═══"
cat > /etc/nginx/sites-available/ai-office <<NGINX
server {
    listen 80;
    server_name $DOMAIN;
    root $WEBROOT;
    index index.html;

    # Compressão
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml image/svg+xml;
    gzip_min_length 1000;

    # Cache de assets estáticos
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|webp)$ {
        expires 7d;
        add_header Cache-Control "public, max-age=604800";
    }

    # Headers de segurança
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    # SPA fallback (caso adicione rotas no futuro)
    location / {
        try_files \$uri \$uri/ /index.html;
    }

    # Logs
    access_log /var/log/nginx/ai-office.access.log;
    error_log /var/log/nginx/ai-office.error.log;
}
NGINX

ln -sf /etc/nginx/sites-available/ai-office /etc/nginx/sites-enabled/ai-office
nginx -t && systemctl reload nginx

echo "═══ Ativando HTTPS com Let's Encrypt ═══"
certbot --nginx -d $DOMAIN --non-interactive --agree-tos -m $EMAIL --redirect

systemctl enable nginx
systemctl reload nginx

echo "═══ Deploy concluído! ═══"
echo ""
echo "Acesse: https://$DOMAIN"
echo "Logs Nginx: /var/log/nginx/ai-office.{access,error}.log"
EOF

bash /tmp/setup-office.sh
```

#### Upload dos arquivos para a VPS

```bash
# Da sua máquina local, dentro da pasta prosper-ai-office-v2:
scp index.html styles.css data.js office.js office-floor.png \
    root@SEU_IP_HOSTINGER:/var/www/ai-office/

# Ou via rsync (preserva permissões):
rsync -avz --delete \
  index.html styles.css data.js office.js office-floor.png \
  root@SEU_IP_HOSTINGER:/var/www/ai-office/
```

#### Configurar DNS na Hostinger

1. hPanel → **DNS / Nameservers** → **Adicionar Registro**
2. Tipo: `A`
3. Nome: `office`
4. Aponta para: `IP da sua VPS`
5. TTL: `14400`
6. Salvar e aguardar propagação (até 30 min)

---

## Estrutura do Projeto

```
prosper-ai-office-v2/
├── index.html         ← Marcação HTML (header, stage, sidebar, modal)
├── styles.css         ← Estilos premium dark/dourado
├── data.js            ← Dados mockados dos 5 agentes
├── office.js          ← Lógica: render, hover, modal, standup, clock
├── office-floor.png   ← Planta pixel-art (1600x1600px) gerada por IA
├── package.json       ← Scripts npm opcionais
└── README.md          ← Este arquivo
```

---

## Customização

### Editar dados dos agentes

Abra `data.js` e edite o array `AGENTS`:

```js
{
  id: 'coo',
  name: 'COO',
  fullName: 'Maya Reis',
  role: 'Operações & Estratégia',
  pos: { x: 18, y: 22 },           // posição no escritório (% da imagem)
  currentTask: '...',
  blockers: '...',
  nextStep: '...',
  promptBase: '...',                // prompt base do agente
  standup: {
    done: '...',
    doing: '...',
    blocker: '...',
    rec: '...'
  }
}
```

### Reposicionar agentes na cena

Cada agente tem `pos: { x, y }` em **porcentagem** (0-100) da imagem do escritório:

| Sala | x aproximado | y aproximado |
|------|--------------|--------------|
| CEO | 18 | 22 |
| Standup | 50 | 22 |
| Área Técnica | 80 | 22 |
| Biblioteca | 18 | 50 |
| Hall | 50 | 50 |
| Marketing | 80 | 50 |
| Lounge | 18 | 80 |
| Copa | 50 | 80 |
| Descompressão | 80 | 80 |

### Mudar cores do tema

Abra `styles.css` e edite as variáveis CSS no topo (`:root`).

---

## Compatibilidade

| Browser | Suporte |
|---------|---------|
| Chrome / Edge 90+ | ✅ Completo |
| Firefox 88+ | ✅ Completo |
| Safari 14+ | ✅ Completo |
| iOS / Android | ✅ Responsivo |

---

## Próximos Passos (Etapa 2 — após aprovação)

- [ ] Integração segura com **OpenClaw Gateway**
- [ ] Conexão real com agentes de IA (LLMs)
- [ ] Histórico persistente de standups
- [ ] Notificações em tempo real (WebSocket)
- [ ] Sistema de tasks e tickets internos
- [ ] Métricas de performance dos agentes
- [ ] Animação dos bonequinhos andando entre salas

---

## Aviso de Segurança

> Este protótipo é **100% mockado** e **isolado da Prosper Sound de produção**.
>
> ❌ **Não acessa:** banco de dados, CPF, KYC, contratos, PIX, royalties, secrets, APIs pagas.
> ✅ **Pode ser hospedado** em qualquer ambiente público (VPS separada recomendada).
>
> Recomenda-se hospedar em uma **VPS separada da infra de produção** para garantir isolamento total.

---

*Prosper Sound AI Office · v2.1 · Pixel-Art Premium Edition*
