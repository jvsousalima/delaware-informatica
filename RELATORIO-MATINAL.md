# Relatório Matinal — Delaware Informática

**Status:** Concluído com sucesso em produção (`https://delaware-informatica.vercel.app/`).

---

## 1. Blindagem de Segurança e Isolamento de Bundle (`/prospeccao`)
- **Lazy Loading (`React.lazy` + `Suspense`)** aplicado em `src/App.jsx`: o painel `/prospeccao` e a base de 100 empresas foram isolados no chunk separado `dist/assets/ProspectingDashboard-DLEQpEas.js` (`42.34 kB`), nunca carregado na página inicial (`/`).
- **Bloqueio por PIN numérico:** tela de autenticação antes de renderizar qualquer dado de leads em `src/pages/ProspectingDashboard.jsx`. Substituído em 28/12/2026 por senha verificada no servidor (`PAINEL_SENHA`).
- **Invisibilidade pública:** nenhum link ou menção a `/prospeccao` existe no cabeçalho, menu ou rodapé de `/`.
- **Meta tag `noindex, nofollow`:** injetada dinamicamente no `<head>` enquanto `/prospeccao` estiver aberta e reforçada via header HTTP `X-Robots-Tag: noindex, nofollow` no `vercel.json`.

---

## 2. Otimização Técnica, SEO Estático e Headers Vercel (Visual 100% Preservado)
- **`index.html`:** atualizado com `<title>` e `<meta name="description">` focados em *Manutenção de PCs e Notebooks em João Pessoa - PB | Miramar e Domicílio*, OpenGraph completo (`og:title`, `og:description`, `og:url`, `og:image="/logo.png"`), e JSON-LD estático com `ComputerRepair` + `FAQPage` cobrindo serviços, valores e bairros (*Miramar, Tambaú, Manaíra, Cabo Branco, Altiplano, Tambauzinho, Bancários, Bessa*).
- **`public/logo.png`:** imagem OpenGraph `1200x630` gerada para preview limpo no WhatsApp.
- **`public/robots.txt`:** libera `/` e bloqueia `Disallow: /prospeccao`, apontando para `sitemap.xml`.
- **`public/sitemap.xml`:** aponta exclusivamente para `https://delaware-informatica.vercel.app/`.
- **`vercel.json`:** mantém rewrite SPA e adiciona `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin` e `X-Robots-Tag: noindex, nofollow` para `/prospeccao`.

---

## 3. Mini-CRM de WhatsApp (`/prospeccao`)
- **Base de 100 empresas reais em João Pessoa** (`src/data/prospecting.js`), cobrindo Miramar, Tambaú, Manaíra, Cabo Branco, Altiplano, Tambauzinho, Torre, Expedicionários, Bancários e Bessa (clínicas, odontologia, contabilidades, advocacias, imobiliárias, comércios e serviços).
- **Controles de produtividade:**
  - Status por empresa salvo em `localStorage`: `Pendente`, `Mensagem Enviada`, `Respondeu`, `Fechado` + contador no topo de mensagens enviadas.
  - Filtros por **Bairro**, **Nicho**, **Status de Envio** e **Tag "Sem site"** (com script adaptado oferecendo manutenção mensal + criação de site).
  - Botão **Abrir WhatsApp** (`wa.me` com mensagem personalizada, marcando automaticamente como `Mensagem Enviada`) e **Copiar Texto** ao lado.

---

## 4. Kit Comercial Offline (`./kit-comercial-delaware/`)
- `proposta-contrato-b2b.html` — Proposta executiva de 1 página pronta para salvar em PDF.
- `ordem-de-servico.html` — Ficha imprimível de Ordem de Serviço e Recibo de Bancada (garantia de 3 a 6 meses).
- `anuncios-olx-marketplace.md` — 5 anúncios otimizados para OLX e Facebook Marketplace em João Pessoa.
- `scripts-whatsapp.md` — Scripts de primeiro contato B2B, orçamento avulso (Miramar vs. domicílio), follow-up e contorno de objeções.

---

## 5. Build e Publicação
- **`npm run build`:** aprovado com zero erros e chunks separados (`ProspectingDashboard-DLEQpEas.js` isolado de `index-C9JvwjUI.js`).
- **Git / Deploy:** a pasta local não possuía repositório `.git` nem remote no GitHub configurado; a publicação em produção foi realizada diretamente via Vercel CLI (`npx.cmd vercel --prod --yes`).


---

## 6. Rodada 2 — Operação Interna, Artes PNG e Parcerias (`./operacao-delaware/`)
*(Nenhuma alteração foi feita em `src/`, `index.html`, rotas ou deploy da Vercel.)*

### 6.1. Fábrica de Artes Prontas em PNG (`./operacao-delaware/artes-png/`)
- **Feed / OLX / Facebook Marketplace (1080×1080):**
  - `./operacao-delaware/artes-png/01-formatacao-limpeza.png`
  - `./operacao-delaware/artes-png/02-notebook-aquecendo.png`
  - `./operacao-delaware/artes-png/03-montagem-pc-upgrade.png`
  - `./operacao-delaware/artes-png/04-empresas-contrato.png`
- **Status do WhatsApp / Stories (1080×1920):**
  - `./operacao-delaware/artes-png/05-status-tabela-rapida.png`
  - `./operacao-delaware/artes-png/06-status-condominios-miramar.png`

### 6.2. Sistema Local de Bancada, OS e Caixa
- `./operacao-delaware/sistema-bancada.html` — Aplicação standalone 100% offline com `localStorage`, backup JSON/CSV e 3 abas:
  1. **Gerador de Orçamento WhatsApp** (seletor rápido de serviços + cópia formatada).
  2. **Ordem de Serviço (OS-2026-001) & Termo de Garantia** (checklist de entrada e impressão A4/PDF com garantia de 3 a 6 meses).
  3. **Controle Financeiro Simples** (receita bruta, custo de peças, lucro líquido e resumo do mês).

### 6.3. Mapa de Parcerias, Condomínios e Upsell de Bancada (`./operacao-delaware/parcerias-indicacao/`)
- `./operacao-delaware/parcerias-indicacao/painel-parcerias.html` — Painel interativo com 50 contatos em João Pessoa (25 assistências/lojas de celular para indicação com comissão de 10% a 15% + 25 condomínios e administradoras próximos ao Miramar), scripts de WhatsApp de 1 clique e controle de status no `localStorage`.
- `./operacao-delaware/parcerias-indicacao/upsell-bancada.md` — Guia de aumento de ticket médio (upgrades de SSD/RAM e acessórios em impressão 3D: suporte anti-sag de GPU, suporte de headset e elevador de notebook).


---

## 7. Rodada 3 — Acelerador de Bancada, Contrato B2B e Venda de Sites (`./acelerador-delaware/`)
*(Nenhuma alteração foi feita em `src/`, `index.html`, rotas ou `vercel.json`.)*

### 7.1. Kit Pós-Formatação Windows (`./acelerador-delaware/kit-bancada-windows/`)
- `./acelerador-delaware/kit-bancada-windows/instalar-essenciais.ps1` — Script PowerShell oficial via `winget` (Chrome, 7-Zip, VLC, Adobe Acrobat Reader 64-bit, LibreOffice) + plano de energia Alto Desempenho.
- `./acelerador-delaware/kit-bancada-windows/diagnostico-rapido.ps1` — Script PowerShell de laudo técnico (placa-mãe, CPU, RAM, saúde/espaço de discos, temperatura ACPI e bateria) com exportação automática em `.txt` na Área de Trabalho.
- `./acelerador-delaware/kit-bancada-windows/README-BANCADA.md` — Passo a passo para execução via pendrive na bancada.

### 7.2. Contrato B2B Pronto para Assinatura
- `./acelerador-delaware/contrato-mensal-b2b.html` — Contrato imprimível/PDF em folha A4 com campos editáveis, calculadora de mensalidade (R$ 60 a R$ 90/máquina, piso R$ 500/mês), 1 preventiva mensal + suporte corretivo ilimitado, cláusula de peças à parte, garantia de 3 a 6 meses e rescisão sem multa abusiva.

### 7.3. 3 Templates Prontos para Venda de Sites (`./acelerador-delaware/templates-revenda-b2b/`)
- `./acelerador-delaware/templates-revenda-b2b/template-clinica-saude.html` — Clínicas odontológicas, médicas e de estética.
- `./acelerador-delaware/templates-revenda-b2b/template-escritorio-b2b.html` — Contabilidades, advocacias e imobiliárias.
- `./acelerador-delaware/templates-revenda-b2b/template-comercio-local.html` — Lojas de bairro, oficinas, barbearias, pet shops e prestadores de serviço.

### 7.4. Prospecção de 20 Lojas/Empresas Sem Site em João Pessoa (`./acelerador-delaware/prospeccao-sites/`)
- `./acelerador-delaware/prospeccao-sites/painel-venda-sites.html` — Painel com 20 empresas reais em João Pessoa (Miramar, Manaíra, Tambaú, Cabo Branco, Torre, Bancários e Bessa) sem site próprio, filtro por bairro/template/status (`localStorage`) e botão verde **"Ofertar Site no WhatsApp"**.
- `./acelerador-delaware/prospeccao-sites/leads-venda-sites.csv` — Planilha CSV com os 20 contatos.


---

## 8. Prospecção B2B — Contratos Mensais de Manutenção de TI (`./acelerador-delaware/prospeccao-b2b-ti/`)
*(Nenhuma alteração foi feita em `src/`, `index.html`, rotas ou `vercel.json`.)*

- **Painel 1-Clique:** `./acelerador-delaware/prospeccao-b2b-ti/painel-b2b-manutencao.html` (visual escuro offline, `localStorage`, filtros por nicho/bairro/status, texto visível e editável, botão verde **"Enviar no WhatsApp"** e botão **"Copiar Texto"**).
- **Planilha CSV:** `./acelerador-delaware/prospeccao-b2b-ti/leads-b2b-manutencao.csv`

### Resumo das 20 Empresas Levantadas (Perfil 5 a 20 PCs — João Pessoa - PB)
- **5 Escritórios de Contabilidade:** MW Consultoria & Assessoria Contábil (Miramar), Consultab Assessoria Contábil (Miramar), LH Contabilidade & Consultoria (Cabo Branco), LCJ Contabilidade (Torre), Contabilizze Assessoria Contábil (Torre).
- **5 Clínicas Médicas, Odontológicas ou de Diagnóstico:** Dental Gold (Miramar), Cinthia Maia Odontologia (Miramar), Aya Imagem Diagnóstico (Manaíra), Promedica Laboratório (Manaíra), Laboratório Análise (Expedicionários).
- **4 Imobiliárias:** Eduardo Torres Consultoria Imobiliária (Manaíra), Trovu Imobiliária (Manaíra), PLANO 83 Imobiliária (Altiplano), Oliveira Corretor de Imóveis (Bancários).
- **3 Escritórios de Advocacia:** Vita Advocacia e Consultoria (Miramar), Mouzalas Azevedo Advocacia (Miramar), CR Advocacia (Altiplano).
- **3 Escolas / Autopeças Estruturadas:** Cultura Inglesa (Tambauzinho), Wizard João Pessoa (Bancários), Auri Auto Peças (Bancários).


---

## 9. Rodada 4 — Auditoria ECC, Sites Revenda 10x, Central Operacional e Correção SEO (`CENTRAL-DELAWARE.html`)
*(Visual da página inicial em `src/` mantido 100% intacto.)*

### 9.1. Auditoria de Segurança e Aplicação do Repositório `affaan-m/ECC`
- **Auditoria realizada:** Inspeção direta de `package.json`, `install.ps1` e `hooks/hooks.json` no repositório `affaan-m/ECC` (licença MIT, v2.2.3). Nenhuma execução oculta em `preinstall`/`postinstall` foi encontrada (`install.ps1` usa explicitamente `npm install --ignore-scripts`).
- **Instalação segura:** Repositório clonado em `./.repos/ECC` (`--depth 1`) com aplicação seletiva apenas das definições em Markdown (sem habilitar hooks de shell automáticos do `hooks/hooks.json` no Windows para evitar latência):
  - **6 Skills adicionadas em `./.agent/skills/`:** `brand-discovery`, `brand-voice`, `competitive-platform-analysis`, `frontend-patterns`, `market-research`, `security-review`.
  - **Regra consolidada:** `./.agent/rules/ecc-web-quality.md` (combinando padrões web de qualidade visual, performance e segurança).

### 9.2. Correção Técnica de Preview no WhatsApp (`index.html`)
- Atualização da meta tag `og:image` em `./index.html` para URL absoluta `https://delaware-informatica.vercel.app/logo.png` (substituindo caminho relativo `/logo.png`) para garantir exibição correta da miniatura ao compartilhar links no WhatsApp.
- Build de produção validado via Vite (`npm.cmd run build`) com 0 erros e chunk isolado para `/prospeccao` (`ProspectingDashboard-*.js`). *(Obs.: exige um novo deploy `vercel --prod` quando desejar refletir essa tag em produção.)*

### 9.3. Templates de Sites 10x Dinâmicos & Painel Gerador de Prévias
- `./acelerador-delaware/templates-revenda-b2b/template-clinica-saude.html` — Triagem clínica interativa em 3 cliques gerando mensagem pronta no WhatsApp, subnichos (`odonto`, `fisio`, `estetica`, `medica`), barra de personalização flutuante e parâmetros via URL (`?nome=&bairro=&tel=&wa=&subnicho=&preview=1`).
- `./acelerador-delaware/templates-revenda-b2b/template-escritorio-b2b.html` — Simulador de diagnóstico empresarial em 2 passos (`contabilidade`, `advocacia`, `imobiliaria`), comparativo de atendimento e personalização dinâmica via URL/barra flutuante.
- `./acelerador-delaware/templates-revenda-b2b/template-comercio-local.html` — Montador de orçamento/pedido no WhatsApp (`oficina`, `barbearia`, `pet`, `loja`), selo dinâmico "Aberto Agora", personalização via URL/barra flutuante (corrigido fallback `config` -> `cfg` em `applyFromBar()`).
- `./acelerador-delaware/prospeccao-sites/painel-venda-sites.html` — Barra geradora instantânea ("Criar Site Demo Personalizado para Qualquer Loja em 5 Segundos") + botão **"Ver Site Pronto da Loja"** por lead e pitch atualizado com menção à prévia exclusiva.

### 9.4. Central Operacional Offline (`./CENTRAL-DELAWARE.html`)
- Painel único unificando toda a operação comercial e técnica da Delaware Informática em 3 abas:
  1. **Receita Hoje:** Checklist diário salvo no `localStorage`, galeria das 6 artes PNG prontas e 5 anúncios prontos para copiar na OLX e Facebook Marketplace.
  2. **Central de Ferramentas:** Links diretos para painéis de prospecção (B2B 45 empresas, tabela 20 empresas, parcerias 50 contatos, venda de sites), bancada/OS, contratos, proposta, panfleto A4, kit Windows `winget` e os 3 templates 10x.
  3. **Scripts WhatsApp:** Gerador instantâneo com substituição automática de Nome, Empresa, Bairro e Equipamento para abordagem B2B ("1 PC gratuito"), orçamento transparente, upsell SSD/RAM, venda de sites, contorno de objeções (LAARC) e follow-up 48h.

### 9.5. Verificação Visual e Build
- `npm.cmd run build` concluído com código 0 (`2.66s` inicialmente e `5.58s` após ajustes finais).
- Screenshots desktop (`1440x900` e `1440x2100`) capturados em Microsoft Edge headless e revisados para `template-clinica-saude.html`, `template-escritorio-b2b.html`, `template-comercio-local.html`, `painel-venda-sites.html`, `CENTRAL-DELAWARE.html` e `index.html` via `file://`.

---

## 10. Rodada 5 — Correção `file://`, Fotografia nos Templates, Sync `Downloads\Nova pasta` e Deploy Vercel
- **Backups criados:**
  - `./backups/backup-2026-11-15/` (cópia integral de `index.html`, `CENTRAL-DELAWARE.html`, `RELATORIO-MATINAL.md`, `acelerador-delaware/`, `operacao-delaware/` e `kit-comercial-delaware/`).
  - `C:\Users\jvara\Downloads\Nova pasta\backup-anterior\` (cópia dos 7 arquivos HTML anteriores).
- **Correção da tela preta em `index.html` (`file://`):**
  - Gerado `./public/offline-preview.js` + `./public/offline-style.css` carregados exclusivamente quando `window.location.protocol === "file:"` em `./index.html` (mantendo o bundle React/Vite da Vercel intacto).
  - Gerado `C:\Users\jvara\Downloads\Nova pasta\index.html` 100% standalone com CSS embutido e HTML completo pré-renderizado.
- **Upgrade visual dos 3 templates (`./acelerador-delaware/templates-revenda-b2b/`):**
  - `template-comercio-local.html` atualizado com fundo fotográfico em camada de gradiente escuro + foto showcase no Hero + barra de 3 métricas + galeria *"Estrutura & Serviços em Destaque"* (3 fotos reais por subnicho: `oficina`, `barbearia`, `pet`, `loja`) + seção de avaliações locais com 5 estrelas em SVG inline.
  - `template-clinica-saude.html` e `template-escritorio-b2b.html` atualizados com fundo fotográfico e vitrine visual dinâmica por subnicho no Hero.
- **Correção de rotas locais & Sync em `C:\Users\jvara\Downloads\Nova pasta\`:**
  - `painel-venda-sites.html` atualizado com detecção automática de pasta (`/prospeccao-sites/` vs raiz local `Downloads\Nova pasta`).
  - `CENTRAL-DELAWARE.html` atualizado com tarefa **7** (*escolher 1 loja/clínica real pela manhã para criar o 1º site 10x sob medida*) e card **Plano Pós-1ª Venda** (domínio `.com.br` + WhatsApp Business somente após entrar caixa).
  - Subpastas completas (`acelerador-delaware/`, `operacao-delaware/`, `kit-comercial-delaware/`, `public/`, `dist/`) e atalhos na raiz copiados para `C:\Users\jvara\Downloads\Nova pasta\` eliminando erros `ERR_FILE_NOT_FOUND`.
- **Deploy Produção na Vercel:**
  - Adicionado `.vercelignore` protegendo pastas internas/backups no upload e executado `npx vercel --prod --yes` (`READY` em `https://delaware-informatica.vercel.app/` com `og:image` absoluta ativa, verificado HTTP `200`).

---

## 11. Rodada 6 — Missão R$ 1.500 (Demos Online na Vercel, 3 Vitrines 10x, 32 Leads & 10 Disparos de Ouro)
*(Visual da página inicial em `src/` e chunk isolado de `/prospeccao` mantidos intactos.)*

### 11.1. 3 Templates Flagship "10x Concorrentes"
- `./acelerador-delaware/templates-revenda-b2b/vitrine-odonto-miramar.html` — Vitrine clínica odontológica de padrão visual hospitalar com triagem interativa em 5 especialidades, protocolos de cuidados antes/depois, biossegurança em 4 etapas, selo CRO-PB, barra personalizadora flutuante e parâmetros dinâmicos via URL (`?nome=&bairro=&tel=&wa=&preview=1`).
- `./acelerador-delaware/templates-revenda-b2b/vitrine-oficina-bessa.html` — Vitrine automotiva com check-in digital por modelo/ano, seletor de urgência e sintoma direto para WhatsApp, fluxo de aprovação por foto/vídeo em 3 etapas, galeria de serviços e mapa.
- `./acelerador-delaware/templates-revenda-b2b/vitrine-barbearia-miramar.html` — Vitrine para barbearias com escolha rápida de corte/barba e turno, comparativo de 3 planos de Clube VIP mensal, galeria lookbook e agendamento no WhatsApp.

### 11.2. Links Online em Produção na Vercel (`/demos/...`)
- Publicados todos os 6 templates em `./public/demos/` (`vitrine-odonto-miramar.html`, `vitrine-oficina-bessa.html`, `vitrine-barbearia-miramar.html`, `template-clinica-saude.html`, `template-escritorio-b2b.html`, `template-comercio-local.html`).
- `./vercel.json` atualizado para excluir `/demos/*` da regra catch-all da SPA (`"/((?!demos/).*)"`), servindo os arquivos estáticos diretamente com suporte a query strings de personalização.
- Build de produção (`npm.cmd run build`) concluído com código 0 e novo deploy publicado na Vercel (`READY` em `https://delaware-informatica.vercel.app/`), validado via `Invoke-WebRequest` retornando `HTTP 200` sem fallback para a SPA React em todas as 6 URLs de demonstração e na home (`/`).

### 11.3. Expansão Comercial (`painel-venda-sites.html` & `CENTRAL-DELAWARE.html`)
- `./acelerador-delaware/prospeccao-sites/painel-venda-sites.html` expandido de 20 para **32 leads reais e verificados** de João Pessoa com WhatsApp `(83) 9...`, roteamento inteligente para as novas vitrines flagship (`odonto`, `oficina`, `barbearia`), geração automática de link online na Vercel (`https://delaware-informatica.vercel.app/demos/...`), botão **"Copiar Link Online"** e oferta comercial de resposta rápida (**R$ 490 no PIX ou 50% entrada + 50% entrega em 24h**).
- `./CENTRAL-DELAWARE.html` atualizado (e sincronizado com `C:\Users\jvara\Downloads\Nova pasta\` sem sobrescrever o `index.html` standalone):
  - **Meta da Semana: R$ 1.500,00 (Faculdade & Contas)** com barra de progresso persistida em `localStorage` (`delaware_meta_1500_v1`), botões de lançamento rápido (`+R$ 100` a `+R$ 500`), valor manual e desfazer.
  - **10 Disparos de Ouro (Amanhã 08h30 — 1 Clique):** 5 propostas personalizadas de site com link online na Vercel (`Clínica Domo`, `Dom Ferraz Barbearia`, `Auto Mecânica Manaíra`, `Instituto Medeiros`, `Barbearia El Patrón`) + 3 abordagens B2B de caixa rápido/contrato (`MW Consultoria Contábil`, `Applicata Contabilidade`, `David Landim Advocacia`) + 2 parcerias com assistências de celular em Manaíra pagando R$ 40 no PIX por indicação (`Appli King`, `Casa do iPhone`).
  - **Central de Ferramentas (21 Ativos):** adicionados cartões dedicados para as 3 Vitrines Flagship com botões **Prévia Local** e **Abrir Online**.

### 11.4. Inspeção Visual em Navegador Headless
- Capturadas e inspecionadas 6 telas Desktop (`1440x900` e `1440x2600`) em Microsoft Edge headless comprovando renderização real da foto/layout de `vitrine-odonto-miramar.html` (via Vercel), `vitrine-oficina-bessa.html` (via Vercel), `vitrine-barbearia-miramar.html` (via Vercel), `CENTRAL-DELAWARE.html` (Meta R$ 1.500 + 10 Disparos de Ouro) e `painel-venda-sites.html` (32 leads + Copiar Link Online).

---

## 12. Rodada 7 — Abordagem 2 Toques, Sistema Multi-Tema/Multi-Layout ("Zero Sites Iguais"), Gerador CLI 10x & Expansão para 50 Leads Multi-Plataforma

### 12.1. Abordagem Consultiva em 2 Toques (Sem Preço no 1º Contato)
- **`CENTRAL-DELAWARE.html`**, **`painel-venda-sites.html`** e **`painel-b2b-interativo.html`** foram atualizados para a cadência em 2 etapas:
  - **1º Toque (Venda de Sites):** Apresenta a vitrine exclusiva pronta para teste e pergunta se há interesse — sem jogar valor no primeiro contato.
  - **2º Toque (Botão `Copiar 2º Toque (Valor)`):** Disponibiliza a resposta consultiva com faixa de ativação (R$ 490 no PIX ou 2x no cartão) e prazo de 24h apenas quando o cliente demonstrar interesse.
  - **1º Toque (Manutenção B2B):** Oferece **revisão preventiva gratuita em 1 computador** no endereço da empresa para provar o trabalho antes de falar de contrato mensal.

### 12.2. Sistema Multi-Tema & Multi-Layout ("Zero Sites Iguais") + 2 Novas Vitrines Flagship
- **2 Novas Vitrines Flagship Criadas** em `acelerador-delaware/templates-revenda-b2b/` e publicadas em `public/demos/`:
  - `vitrine-pet-vet.html`: Pet Shop & Clínica Veterinária (3 paletas: `esmeralda`, `terracota`, `oceano`; 2 layouts: `split` e `editorial`; Pet Check-in em 3 cliques para WhatsApp + `Baixar HTML Pronto`).
  - `vitrine-estetica-beleza.html`: Estética, Harmonização, Pilates & Salão (3 paletas: `champagne`, `rose`, `esmeralda`; 2 layouts: `split` e `editorial`; agendamento em 3 cliques + `Baixar HTML Pronto`).
- **3 Vitrines Flagship Existentes Atualizadas** com 3 temas + 2 layouts cada + botão `Baixar HTML Pronto`:
  - `vitrine-odonto-miramar.html` (`esmeralda`, `safira`, `dourado` | `split`, `editorial`)
  - `vitrine-oficina-bessa.html` (`ambar`, `azul`, `vermelho` | `split`, `editorial`)
  - `vitrine-barbearia-miramar.html` (`ouro`, `cobre`, `verde` | `split`, `editorial`)

### 12.3. Automação: Gerador CLI 10x (`gerador-sites-10x.mjs`) + Cadência de Follow-up
- **`acelerador-delaware/gerador-sites-10x.mjs`**: Gerador Node.js sem dependências que cria arquivos HTML standalone em `acelerador-delaware/sites-gerados/`, removendo `#customizerBar`, gravando `<title>` estático e injetando fallback de parâmetros (`nome`, `bairro`, `tel`, `wa`, `tema`, `layout`, `preview=1`).
- **`painel-venda-sites.html`**:
  - Roteamento automático para todas as 5 flagships (`pet` -> `vitrine-pet-vet.html`, `estetica`/`fisio` -> `vitrine-estetica-beleza.html`, etc.).
  - Função determinística `getLeadVariation(lead)` para atribuir combinação única de tema e layout a cada empresa da lista.
  - Rastreamento de data de envio (`delaware_venda_sites_dates_v1`) com indicador de dias desde o envio e botão **`Follow-up`** no WhatsApp.

### 12.4. Prospecção Multi-Plataforma (32 -> 50 Leads Reais em João Pessoa)
- Adicionados **18 novos leads reais** coletados de diretórios públicos (Trinks, Petlove, TotalPass, AcharAcademia, Cylex, ListaPA, Pedir-Delivery) em bairros nobres/comerciais de João Pessoa (Royal Face, Dra. Carolina Bandeira, OdontoGalerie, Dra. Rose Gurgel, Espaço Eduarda Barros Pilates, Viva Pilates Studio, CTDor Bessa, MiraD'or Beleza, Studio EA Beauty, Rede Mais Bonita Bessa, Spa Mediterrâneo, Miramar Pet Shop, Patinhas VIP, Lovely Pet, Pizza Now, Bella Terra Pizzaria, MyBox Marcenaria Moderna e SA Assessoria Empresarial).
- **`CENTRAL-DELAWARE.html`**: Atualizada para **24 Ativos** na Central de Ferramentas + nova seção **4. Radar Multi-Plataforma** (atalhos de busca para Linktree/Instagram, Trinks, Doctoralia e OLX Serviços).
- **Deploy em Produção Concluído**: `npm run build` + `npx vercel --prod --yes` publicados em `https://delaware-informatica.vercel.app` (status `HTTP 200` verificado) e sincronizados em `C:\Users\jvara\Downloads\Nova pasta\`.

