# Bellfone-Dash: Epic Structure

**Epic ID:** BELLFONE-EPIC-001
**Título:** Dashboard de Métricas Unificado (Google Ads + Meta Ads)
**Status:** PLANEJADO
**Data Criação:** 26 de Março de 2026

---

## 1. Visão Geral da Epic

Entregar um dashboard minimalista e funcional que consolida métricas de Google Ads e Meta Ads em uma interface única, permitindo que gestores de marketing monitorem performance de campanhas com eficiência.

**Objetivo:** Reduzir tempo de análise de campanhas em 60% e aumentar ROI através de visualização unificada e exportação simplificada.

---

## 2. Epics Quebradas em Stories

### Epic 1.1: Setup e Infraestrutura Base
**Owner:** @devops + @architect
**Duração Estimada:** 1-2 semanas
**Status:** INICIADO

#### Story 1.1.1: Inicializar Projeto Next.js + TypeScript
- [ ] Setup Next.js 14 + TypeScript
- [ ] Configurar TailwindCSS + shadcn/ui
- [ ] Setup ESLint, Prettier, Husky
- [ ] Configurar variáveis de ambiente
- **AC:** Projeto roda em localhost:3000, builds sem erros

#### Story 1.1.2: Configurar CI/CD (GitHub Actions)
- [ ] Workflow para lint + typecheck + test
- [ ] Deploy automático para Vercel
- [ ] Secrets management (GitHub Secrets)
- **AC:** Push gera deploy automático

#### Story 1.1.3: Setup Database + Migrations
- [ ] PostgreSQL local + produção
- [ ] Prisma ORM configurado
- [ ] Migrations iniciais (users, accounts, campaigns)
- **AC:** `prisma generate` sem erros

#### Story 1.1.4: Setup Authentication (NextAuth + OAuth)
- [ ] NextAuth.js integrado
- [ ] Google OAuth configurado
- [ ] Meta OAuth configurado
- [ ] JWT e refresh tokens
- **AC:** Login/logout funcional

---

### Epic 1.2: Design System e Componentes UI
**Owner:** @ux-design-expert + @dev
**Duração Estimada:** 1-2 semanas
**Status:** NÃO INICIADO

#### Story 1.2.1: Criar Design System
- [ ] Paleta de cores (branco, cinza, acentos)
- [ ] Tipografia (Inter, sizes)
- [ ] Espaçamento (8px grid)
- [ ] Componentes base (Button, Input, Card)
- **AC:** Design System documento + componentes em Storybook

#### Story 1.2.2: Componentes de Métrica
- [ ] MetricCard (KPI display)
- [ ] StatBadge (delta %)
- [ ] MetricGrid (layout responsivo)
- [ ] SkeletonLoader
- **AC:** Componentes renderizam sem dados

#### Story 1.2.3: Componentes de Gráficos
- [ ] LineChart (Recharts)
- [ ] BarChart (Recharts)
- [ ] Legenda customizada
- [ ] Responsividade em mobile
- **AC:** Gráficos renderizam com dados mock

#### Story 1.2.4: Componentes de Filtros
- [ ] DateRangePicker
- [ ] SelectDropdown (contas)
- [ ] SearchFilter (campanhas)
- [ ] FilterBar container
- **AC:** Filtros controlados, callbacks funcionam

---

### Epic 1.3: Layout Principal do Dashboard
**Owner:** @dev + @ux-design-expert
**Duração Estimada:** 1 semana
**Status:** NÃO INICIADO

#### Story 1.3.1: Header e Sidebar
- [ ] Header com logo, seletor de conta, período
- [ ] Sidebar com navegação
- [ ] Dark mode toggle (opcional)
- [ ] Responsividade mobile (hamburger menu)
- **AC:** Layout renderiza corretamente em desktop/tablet/mobile

#### Story 1.3.2: Main Dashboard Layout
- [ ] Grid de KPI cards (top)
- [ ] Container de gráficos (meio)
- [ ] Tabela de campanhas (bottom)
- [ ] Responsive breakpoints (desktop/tablet/mobile)
- **AC:** Todos os elementos visíveis no viewport correto

#### Story 1.3.3: Página de Configurações
- [ ] Form para conectar Google Ads
- [ ] Form para conectar Meta Ads
- [ ] Revoke/desconectar contas
- [ ] Preferências de usuário
- **AC:** Dados salvos no database

---

### Epic 1.4: Integração com Google Ads API
**Owner:** @dev + @architect
**Duração Estimada:** 1.5-2 semanas
**Status:** NÃO INICIADO

#### Story 1.4.1: Setup Google Ads Client + Auth
- [ ] Configurar google-ads-api library
- [ ] OAuth2 flow com Google
- [ ] Token refresh automático
- [ ] Error handling
- **AC:** Consegue listar contas do usuário

#### Story 1.4.2: Fetch Google Ads Campaigns
- [ ] Query campaigns, budget, status
- [ ] Fetch performance metrics (impressões, cliques, spend)
- [ ] Fetch conversions, CPC
- [ ] Implement caching (Redis, 1h TTL)
- **AC:** Dashboard exibe dados do Google Ads

#### Story 1.4.3: Sync Data em Background
- [ ] Criar job BullMQ para atualizar dados
- [ ] Executar a cada hora
- [ ] Retry em caso de erro
- [ ] Log de sincronização
- **AC:** Dados atualizados automaticamente a cada hora

#### Story 1.4.4: Error Handling e Rate Limits
- [ ] Tratar API rate limits
- [ ] Exibir mensagens de erro amigáveis
- [ ] Fallback para cache quando API indisponível
- [ ] Alert para token expirado
- **AC:** App não quebra sob rate limit

---

### Epic 1.5: Integração com Meta Ads API
**Owner:** @dev + @architect
**Duração Estimada:** 1.5-2 semanas
**Status:** NÃO INICIADO

#### Story 1.5.1: Setup Meta Ads Client + Auth
- [ ] Configurar facebook-sdk/meta-ads library
- [ ] OAuth2 flow com Meta
- [ ] Token refresh automático
- [ ] Permissions handling (ads_management)
- **AC:** Consegue listar ad accounts do usuário

#### Story 1.5.2: Fetch Meta Ads Campaigns
- [ ] Query campaigns, budget, status
- [ ] Fetch performance metrics (impressões, cliques, spend)
- [ ] Fetch conversions, CPA, ROAS
- [ ] Implement caching (Redis, 1h TTL)
- **AC:** Dashboard exibe dados do Meta Ads

#### Story 1.5.3: Sync Data em Background
- [ ] Criar job BullMQ para atualizar dados
- [ ] Executar a cada hora
- [ ] Retry em caso de erro
- [ ] Log de sincronização
- **AC:** Dados atualizados automaticamente a cada hora

#### Story 1.5.4: Error Handling e Rate Limits
- [ ] Tratar API rate limits
- [ ] Exibir mensagens de erro amigáveis
- [ ] Fallback para cache quando API indisponível
- [ ] Alert para token expirado
- **AC:** App não quebra sob rate limit

---

### Epic 1.6: Data Display e Filtros
**Owner:** @dev
**Duração Estimada:** 1-1.5 semanas
**Status:** NÃO INICIADO

#### Story 1.6.1: Exibir KPI Cards
- [ ] Total Spend (Google + Meta)
- [ ] Total Conversions
- [ ] ROAS médio (Meta)
- [ ] CPC médio (Google)
- [ ] CTR médio
- [ ] Delta % vs. período anterior
- **AC:** Todos os 6 KPIs exibidos corretamente

#### Story 1.6.2: Gráficos de Tendência
- [ ] LineChart: Spend diário (últimos 30 dias)
- [ ] BarChart: Conversões por campanha
- [ ] LineChart: ROAS diário (Meta)
- [ ] Tooltips com detalhes ao hover
- **AC:** Gráficos renderizam com dados reais

#### Story 1.6.3: Tabela de Campanhas
- [ ] Listar campanhas de ambas plataformas
- [ ] Colunas: Nome, Plataforma, Spend, Conversões, ROAS/CPC, Status
- [ ] Sort por coluna
- [ ] Paginação (20 por página)
- [ ] Link para detalhes da campanha
- **AC:** Tabela renderiza 100+ campanhas sem lag

#### Story 1.6.4: Sistema de Filtros
- [ ] DateRangePicker (7d, 30d, custom)
- [ ] Dropdown: Conta Google Ads
- [ ] Dropdown: Conta Meta Ads
- [ ] Search: Filtrar por nome de campanha
- [ ] URL reflete filtros (deep linking)
- **AC:** Filtros funcionam, URL atualiza corretamente

---

### Epic 1.7: Exportação de Relatórios
**Owner:** @dev
**Duração Estimada:** 1 semana
**Status:** NÃO INICIADO

#### Story 1.7.1: Exportação CSV
- [ ] Gerar CSV com dados da tabela
- [ ] Incluir período nos dados
- [ ] Download automático no browser
- [ ] Nomear arquivo: `bellfone-report-{date}.csv`
- **AC:** CSV downloadável, abre corretamente em Excel

#### Story 1.7.2: Exportação PDF
- [ ] Usar library (pdfkit ou puppeteer)
- [ ] Incluir KPI cards como summary
- [ ] Incluir gráficos como imagens
- [ ] Styling profissional
- [ ] Incluir timestamp e logo
- **AC:** PDF gerado, renderiza gráficos corretamente

#### Story 1.7.3: Modal de Exportação
- [ ] Modal com opções: CSV, PDF
- [ ] Selecionar período customizado
- [ ] Selecionar quais métricas incluir
- [ ] Selecionar contas (Google, Meta, ambas)
- [ ] Callback de download
- **AC:** Modal funcional, downloads funcionam

#### Story 1.7.4: Email de Relatório (Opcional)
- [ ] Enviar relatório por email
- [ ] Scheduling de relatórios automáticos
- [ ] Templates de email
- **AC:** Email enviado, PDF anexado

---

### Epic 1.8: Otimização de Performance
**Owner:** @dev + @architect
**Duração Estimada:** 0.5-1 semana
**Status:** NÃO INICIADO

#### Story 1.8.1: Cache Strategy
- [ ] Redis cache para dados de campanha (1h TTL)
- [ ] SWR (Stale-While-Revalidate) no frontend
- [ ] Cache headers HTTP (ETag, Last-Modified)
- **AC:** Requisição repetida carrega do cache < 100ms

#### Story 1.8.2: Database Indexing
- [ ] Índices em: account_id, campaign_id, date
- [ ] Query analysis e otimização
- [ ] Test com 5000+ campanhas
- **AC:** Dashboard carrega em < 2s com 5000 campanhas

#### Story 1.8.3: Frontend Performance
- [ ] Code splitting (lazy loading)
- [ ] Image optimization
- [ ] Bundle size analysis
- [ ] Lighthouse score 80+
- **AC:** Lighthouse score 80+ em Vercel

#### Story 1.8.4: Monitoring e Logging
- [ ] Setup Sentry para error tracking
- [ ] Logging de API calls
- [ ] Performance monitoring (New Relic ou similar)
- **AC:** Dashboard de monitoramento acessível

---

### Epic 1.9: Segurança e Compliance
**Owner:** @architect + @qa
**Duração Estimada:** 0.5 semana
**Status:** NÃO INICIADO

#### Story 1.9.1: RBAC (Role-Based Access Control)
- [ ] Admin, Manager, Viewer roles
- [ ] Permissões por feature
- [ ] Middleware de autorização
- [ ] Auditoria de acessos
- **AC:** Diferentes roles veem features corretas

#### Story 1.9.2: Data Security
- [ ] Secrets em AWS Secrets Manager
- [ ] HTTPS obrigatório
- [ ] Rate limiting (100 req/min/user)
- [ ] CORS configurado
- **AC:** Secrets não exposto em logs

#### Story 1.9.3: GDPR/Privacy
- [ ] Privacy policy na aplicação
- [ ] Consentimento de cookies
- [ ] Delete data flow (user right to be forgotten)
- **AC:** Política visível, delete funciona

---

### Epic 1.10: Testes e QA
**Owner:** @qa
**Duração Estimada:** 1 semana
**Status:** NÃO INICIADO

#### Story 1.10.1: Unit Tests
- [ ] 80%+ coverage em util functions
- [ ] Components com snapshot tests
- [ ] Mock API calls
- **AC:** `npm test` passa com 80%+ coverage

#### Story 1.10.2: Integration Tests
- [ ] Login flow
- [ ] Data sync (Google + Meta)
- [ ] Export flow
- **AC:** Testes passam em CI/CD

#### Story 1.10.3: E2E Tests (Cypress)
- [ ] Login → Dashboard → Filter → Export flow
- [ ] Error scenarios
- [ ] Mobile responsiveness
- **AC:** Todos os fluxos testados, CI rodas Cypress

#### Story 1.10.4: Performance Tests
- [ ] Load testing (1000 usuários)
- [ ] Database stress test
- [ ] API rate limit handling
- **AC:** App aguenta 1000 usuários simultâneos

---

## 3. Dependências Entre Stories

```
1.1.1 (Setup Next.js)
    ↓
1.1.2 (CI/CD) + 1.1.3 (Database) + 1.1.4 (Auth)
    ↓
1.2.1-1.2.4 (Design System) + 1.4.1 + 1.5.1 (API Setup)
    ↓
1.3.1-1.3.3 (Dashboard Layout)
    ↓
1.4.2-1.4.4 (Google Ads) + 1.5.2-1.5.4 (Meta Ads)
    ↓
1.6.1-1.6.4 (Display + Filters)
    ↓
1.7.1-1.7.4 (Exportação)
    ↓
1.8.1-1.8.4 (Performance)
    ↓
1.9.1-1.9.3 (Segurança)
    ↓
1.10.1-1.10.4 (Testes)
```

---

## 4. Estimates e Timeline

| Epic | Stories | Est. Horas | Timeline |
|------|---------|-----------|----------|
| 1.1 | 4 | 80 | Sem 1-2 |
| 1.2 | 4 | 60 | Sem 1-2 |
| 1.3 | 3 | 40 | Sem 2 |
| 1.4 | 4 | 80 | Sem 3 |
| 1.5 | 4 | 80 | Sem 3 |
| 1.6 | 4 | 60 | Sem 4 |
| 1.7 | 4 | 40 | Sem 4-5 |
| 1.8 | 4 | 40 | Sem 5 |
| 1.9 | 3 | 30 | Sem 5 |
| 1.10 | 4 | 60 | Sem 5-6 |
| **TOTAL** | **38** | **530h** | **~6-8 semanas** |

---

## 5. Métricas de Sucesso (Epic Completion)

- ✅ Todas as 38 stories completadas e testadas
- ✅ Dashboard rodando em produção (Vercel)
- ✅ 99.5% uptime no primeiro mês
- ✅ <2s page load time
- ✅ 100+ usuários no primeiro mês
- ✅ NPS 7+
- ✅ Zero critical bugs em produção

---

**Próximo:** Ativar @ux-design-expert para Fase 3 (UX/Design System)
