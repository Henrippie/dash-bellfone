# Bellfone-Dash: Product Requirements Document (PRD)

**Versão:** 1.0
**Data:** 26 de Março de 2026
**Status:** APROVADO PARA DESENVOLVIMENTO
**Proprietário do Produto:** Morgan (PM)

---

## 1. Visão Geral do Produto

**Nome:** Bellfone-Dash
**Descrição:** Dashboard web minimalista e funcional para visualização unificada de métricas de Google Ads e Meta Ads em tempo real.

**Objetivo Estratégico:**
Permitir que agências de marketing e proprietários de PMEs monitorem performance de campanhas publicitárias em múltiplas plataformas através de uma interface limpa, intuitiva e altamente funcional, reduzindo tempo de análise e melhorando tomadas de decisão.

---

## 2. Problema e Oportunidade

### Problema
- Gestores precisam acessar múltiplas plataformas (Google Ads, Meta Ads) separadamente
- Falta de visão unificada leva a análises fragmentadas
- Interfaces sobrecarregadas dificultam leitura rápida de métricas-chave
- Exportação manual é tediosa e propensa a erros

### Oportunidade
- Consolidar dados em um dashboard único e clean
- Reduzir tempo gasto em monitoramento de campanhas
- Facilitar relatórios executivos com exportação simplificada
- Escala: 1000s de agências que pagam $99-299/mês por ferramenta

---

## 3. Públicos-Alvo (Personas)

### Persona 1: Agência Digital Pequena
- **Nome:** Carlos (Gestor de Campanhas)
- **Necessidade:** Monitorar múltiplas contas de clientes
- **Pain Point:** Alternar entre plataformas consome 2h/dia
- **Métrica de Sucesso:** Reduzir tempo de monitoramento em 50%

### Persona 2: Proprietário PME
- **Nome:** Fernanda (CEO E-commerce)
- **Necessidade:** Entender ROI de campanhas publicitárias
- **Pain Point:** Relatórios técnicos são complexos
- **Métrica de Sucesso:** Aumentar ROI das campanhas em 20%

### Persona 3: Analista de Marketing
- **Nome:** Lucas (Senior Analyst)
- **Necessidade:** Criar relatórios detalhados para stakeholders
- **Pain Point:** Consolidação manual leva 4h/semana
- **Métrica de Sucesso:** Automatizar 80% dos relatórios

---

## 4. Requisitos Funcionais

### 4.1 Integração com Google Ads (RF1)
```
Objetivo: Conectar e extrair dados de contas Google Ads
```
- **Autenticação:** OAuth2 via Google
- **Dados suportados:**
  - Impressões, Cliques, CTR, CPC
  - Conversões, Custo por Conversão
  - Gastos totais
  - Segmentação por Campanha, Grupo de Anúncios, Palavra-chave
- **Frequência de atualização:** A cada hora (configurável)
- **Suporte múltiplas contas:** Sim, até 10 contas por usuário

### 4.2 Integração com Meta Ads (RF2)
```
Objetivo: Conectar e extrair dados de contas Meta Ads (Facebook/Instagram)
```
- **Autenticação:** OAuth2 via Meta
- **Dados suportados:**
  - Impressões, Cliques, CTR
  - CPA (Cost Per Action), ROAS (Return on Ad Spend)
  - Conversões
  - Gastos totais
  - Segmentação por Campanha, Conjunto de Anúncios, Anúncio
- **Frequência de atualização:** A cada hora (configurável)
- **Suporte múltiplas contas:** Sim, até 10 contas por usuário

### 4.3 Dashboard Unificado (RF3)
```
Objetivo: Exibir todas as métricas em uma interface limpa e intuitiva
```
- **Layout Principal:**
  - Header: Logo, seletor de conta, período, botão de exportação
  - Sidebar: Menu de navegação, perfil usuário
  - Main Content: Cards de KPI, Gráficos, Tabela de campanhas

- **Cards de Métricas (KPI):**
  - Spend total (Google + Meta combinado)
  - Conversões totais
  - ROAS médio (Meta)
  - CPC médio (Google)
  - CTR médio
  - Comparativo mês anterior (% delta)

- **Gráficos:**
  - Gráfico de linha: Spend diário (últimos 30 dias)
  - Gráfico de barra: Conversões por campanha
  - Gráfico de linha: ROAS diário (Meta)
  - Tabela: Detalhes de campanhas (ordenável, paginada)

- **Responsividade:**
  - Desktop: Layout full 3-colunas
  - Tablet: Layout 2-colunas, gráficos empilhados
  - Mobile: Layout 1-coluna, cards em stack

### 4.4 Exportação de Relatórios (RF4)
```
Objetivo: Permitir exportação de dados e gráficos em formatos estruturados
```
- **Formatos suportados:**
  - CSV: Tabela bruta de campanhas
  - PDF: Relatório visual com gráficos + métricas resumidas
  - Email: Enviar relatório automaticamente

- **Opções de customização:**
  - Selecionar período
  - Selecionar métricas a incluir
  - Selecionar contas (Google, Meta ou ambas)
  - Incluir gráficos (sim/não)

- **Templates de relatório:**
  - Executivo (resumo de KPIs)
  - Detalhado (todas as métricas)
  - Comparativo (mês vs. mês)

### 4.5 Filtros e Seleção (RF5)
```
Objetivo: Permitir navegação e filtragem rápida de dados
```
- **Seletores disponíveis:**
  - Dropdown: Conta Google Ads
  - Dropdown: Conta Meta Ads
  - Date Range Picker: Período (últimos 7 dias, 30 dias, customizado)
  - Search/Filter: Campanhas por nome
  - Segmentação: Por Campanha, Grupo de Anúncios, Anúncio

- **Comportamento:**
  - Filtros aplicados em tempo real
  - URL reflete seleção (deep linking)
  - Persistência de seleção na sessão

### 4.6 UI Minimalista (RF6)
```
Objetivo: Design limpo, focado em dados, sem poluição visual
```
- **Paleta de cores:**
  - Primária: Branco (#FFFFFF)
  - Secundária: Cinza claro (#F5F5F5)
  - Texto: Cinza escuro (#333333)
  - Acentos: Verde para positivo (#22C55E), Vermelho para negativo (#EF4444)

- **Tipografia:**
  - Font stack: Inter, sans-serif
  - Heading: 24px bold para títulos principais
  - Body: 14px regular para conteúdo
  - Caption: 12px para labels

- **Espaçamento:**
  - Base unit: 8px
  - Cards: padding 16px
  - Margins: múltiplos de 8px

- **Componentes:**
  - Cards: Sombra sutil, rounded corners (8px)
  - Buttons: Minimum 44px height (mobile accessible)
  - Input fields: 40px height
  - Icons: 20px size padrão

---

## 5. Requisitos Não-Funcionais

### 5.1 Performance (NFR1)
- **Tempo de carregamento inicial:** < 3 segundos (target < 2s)
- **Atualização de dados:** < 2 segundos após filtro
- **Capacidade:** Suportar 5000+ campanhas simultâneas
- **Query otimização:** Índices em account_id, campaign_id, date

### 5.2 Segurança (NFR2)
- **Autenticação:** OAuth2 + JWT com refresh tokens
- **Autorização:** Role-based access control (RBAC)
  - Roles: Admin, Manager, Viewer
  - Viewer: Leitura apenas
  - Manager: Leitura + exportação
  - Admin: Acesso total
- **Criptografia:**
  - Tokens de API em vault (AWS Secrets Manager)
  - Senhas com bcrypt
  - HTTPS obrigatório (TLS 1.2+)
- **Rate limiting:** 100 req/min por user
- **CORS:** Configurado para domínios autorizados

### 5.3 Escalabilidade (NFR3)
- **Arquitetura:** Stateless backend (horizontal scaling)
- **Cache:** Redis para dados de campanha (TTL 1 hora)
- **Database:** PostgreSQL com read replicas
- **File storage:** S3 para exports
- **Suporte:** 1000+ usuários simultâneos

### 5.4 Responsividade (NFR4)
- **Breakpoints:**
  - Desktop: 1920px+
  - Tablet: 768px - 1024px
  - Mobile: 320px - 767px
- **Touch-friendly:** Minimum 44px tap targets
- **Performance mobile:** < 5s em 4G

### 5.5 Confiabilidade (NFR5)
- **Uptime:** 99.5% SLA
- **Backup:** Backup diário (30 dias retention)
- **Disaster Recovery:** RTO 1h, RPO 15min
- **Monitoring:** Alertas em downtime > 5min

---

## 6. Arquitetura de Alto Nível (Visão Técnica)

```
Bellfone-Dash Architecture (Simplificado)

┌─────────────────────────────────────────┐
│         Frontend (Next.js)              │
│  React + TailwindCSS + shadcn/ui       │
│  Recharts/Tremor para gráficos         │
└─────────┬───────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────┐
│    API Gateway + Auth (NextAuth)        │
└─────────┬───────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────┐
│  Backend APIs (Node.js/Express)         │
│  - Auth Service (OAuth2)                │
│  - Google Ads Service                   │
│  - Meta Ads Service                     │
│  - Report Service                       │
└─────────┬───────────────────────────────┘
          │
    ┌─────┴─────┬─────────┬──────────┐
    ▼           ▼         ▼          ▼
  PG DB       Redis      S3         Queues
            (Cache)   (Exports)   (Bull/BG)
```

**Stack Recomendado:**
- Frontend: Next.js 14 + TypeScript + TailwindCSS + shadcn/ui
- Gráficos: Recharts ou Tremor
- Backend: Express.js + Node.js
- Database: PostgreSQL
- Cache: Redis
- Jobs: Bull (BullMQ) para processamento assíncrono
- Storage: AWS S3 para PDFs/CSVs
- Hosting: Vercel (frontend) + Railway/Render (backend)

---

## 7. Cronograma (Roadmap)

### Fase 1: MVP (Semanas 1-4)
- Setup infraestrutura (Git, CI/CD)
- Design System básico
- Layout do dashboard
- Integração Google Ads (read-only)
- Integração Meta Ads (read-only)
- Cards de KPI estáticos

### Fase 2: Funcionalidades Core (Semanas 5-8)
- Gráficos de dados
- Filtros e seletores
- Exportação CSV
- Autenticação + RBAC
- Cache de dados

### Fase 3: Polimento (Semanas 9-10)
- Exportação PDF
- Responsividade mobile
- Performance otimizada
- Testes automatizados
- Documentação

---

## 8. Métricas de Sucesso

| Métrica | Target | Owner |
|---------|--------|-------|
| **Adoção** | 100+ usuários / 30 dias | Product |
| **Engagement** | 5+ min/sessão média | Product |
| **Relatórios** | 30% das sessões geram export | Product |
| **NPS** | 7+ | Support |
| **Uptime** | 99.5% | DevOps |
| **Page Load** | <2s | Engineering |

---

## 9. Riscos e Mitigação

| Risco | Probabilidade | Impacto | Mitigação |
|-------|---------------|--------|-----------|
| **API rate limits Google/Meta** | Alta | Alto | Implementar cache, queue system |
| **Compliance GDPR/CCPA** | Média | Alto | Audit, Policy, Data retention |
| **Churn de usuários** | Média | Médio | Onboarding, Feature prioritization |
| **Performance sob carga** | Baixa | Alto | Load testing, Auto-scaling |

---

## 10. Definição de Pronto (Definition of Done)

Uma feature é considerada "pronta" quando:
- [ ] Código escrito com 80%+ cobertura de testes
- [ ] Code review aprovado
- [ ] Documentação atualizada
- [ ] QA testou e aprovou
- [ ] Performance validada (< target)
- [ ] Security review passed
- [ ] Analytics integrada
- [ ] Documentação de usuário criada

---

## 11. Aprovações

| Stakeholder | Assinatura | Data |
|-------------|-----------|------|
| Product Manager (Morgan) | ✅ | 26/03/2026 |
| CTO/Architecture | Pending | - |
| QA Lead | Pending | - |

---

**Próximo:** Fase 2 — UX/Design System com @ux-design-expert
