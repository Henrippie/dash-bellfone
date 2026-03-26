# Bellfone-Dash: Architecture Summary (Executive)

**Data:** 26 de Março de 2026 | **Owner:** Aria (Architect)

---

## 🎯 Architecture Overview

**Bellfone-Dash** é um dashboard full-stack minimalista para consolidar métricas de Google Ads e Meta Ads.

### 4-Layer Architecture

```
┌─────────────────────────────┐
│   Frontend (Next.js)        │  ← React + TailwindCSS + Recharts
│   Vercel deployment         │
├─────────────────────────────┤
│   Auth Gateway (NextAuth)   │  ← OAuth2 + JWT + Rate limiting
├─────────────────────────────┤
│   Backend (Express)         │  ← Services: Auth, Google Ads, Meta Ads, Reports
│   Railway/Render deployment │
├─────────────────────────────┤
│   Data Layer                │  ← PostgreSQL, Redis, S3, BullMQ
└─────────────────────────────┘
```

### Core Design Principles

1. **Stateless Backend** — Scales horizontally
2. **Cache-First** — Redis 1h TTL for campaign data
3. **Async Jobs** — BullMQ for hourly data sync (non-blocking)
4. **Unified Data** — PostgreSQL stores consolidated metrics
5. **Security at Borders** — OAuth2 + JWT + Rate limiting

---

## 📊 Technology Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| **Frontend** | Next.js 14 + React 18 + TypeScript | Modern, fast, Vercel-optimized |
| **Styling** | TailwindCSS v4 + shadcn/ui | Atomic Design ready; zero CSS bloat |
| **Charts** | Recharts | React-native, lightweight, responsive |
| **Backend** | Express + Node.js + TypeScript | Battle-tested; rapid iteration |
| **Database** | PostgreSQL | Relational; good for aggregations |
| **Cache** | Redis | Fast; supports complex operations |
| **Jobs** | BullMQ | Reliable queuing; great DX |
| **Storage** | AWS S3 | Exports; scalable; cheap |
| **Auth** | NextAuth.js + OAuth2 | Industry standard; secure |

---

## 🔄 Data Flow (High-Level)

```
1. User logs in with Google/Meta OAuth
   ↓
2. Token stored encrypted in PostgreSQL
   ↓
3. Frontend loads dashboard
   ↓
4. Backend checks Redis cache
   ↓
5. If cache miss → queue background jobs (BullMQ)
   ↓
6. Jobs fetch from Google Ads + Meta Ads APIs
   ↓
7. Data saved to PostgreSQL
   ↓
8. Aggregated metrics cached in Redis
   ↓
9. Frontend displays (from cache)
```

**Key Insight:** Users see data immediately from cache. Jobs update in background (no page blocking).

---

## 📈 Performance Targets

| Metric | Target | Strategy |
|--------|--------|----------|
| **Initial Load** | <2s | Code splitting, SWR, Vercel edge cache |
| **API Response** | <500ms p95 | Redis cache, DB indexes, query optimization |
| **Dashboard Render** | <300ms | Pre-aggregated metrics table |
| **Mobile (4G)** | <5s | Image optimization, minimal JS |
| **Database Query** | <100ms | Indexes on (user_id, date); denormalization |

---

## 🔐 Security Architecture

```
Authentication:
  Google OAuth2 → Access Token + Refresh Token
  ↓
  Tokens stored encrypted in database
  ↓
  JWT session issued (HTTP-only cookie)

Per-Request:
  JWT validated → Rate limit checked (100 req/min per user)
  ↓
  Input validated with Zod schemas
  ↓
  Request routed to backend service
  ↓
  Response cached (if applicable)
```

**Security Layers:**
- OAuth2 for user authentication (no passwords)
- JWT for stateless session management
- Rate limiting to prevent abuse
- Input validation to prevent injection
- Encrypted token storage
- HTTPS everywhere (TLS 1.2+)

---

## 📦 MVP Scope (10 Weeks)

### Phase 1: Foundation (Week 1-2)
- ✅ Project setup (Next.js + Express)
- ✅ PostgreSQL + Prisma ORM
- ✅ NextAuth.js + OAuth2 (Google + Meta)
- ✅ Frontend layout (Header, Sidebar, Grid)

### Phase 2: Data Integration (Week 3-4)
- ✅ Google Ads API integration
- ✅ Meta Ads API integration
- ✅ BullMQ background jobs (hourly sync)
- ✅ API endpoints for dashboard

### Phase 3: Dashboard UI (Week 5-6)
- ✅ KPI cards (6 metrics with deltas)
- ✅ Charts (Spend trend, Conversions, ROAS)
- ✅ Campaign table (paginated, sortable)
- ✅ Filters (date range, account, search)

### Phase 4: Export & Optimization (Week 7-8)
- ✅ CSV export
- ✅ PDF export (with charts)
- ✅ Performance optimization (Lighthouse 80+)
- ✅ Mobile responsive design

### Phase 5: QA & Production (Week 9-10)
- ✅ Automated testing (unit, integration, E2E)
- ✅ Security audit
- ✅ Monitoring setup (Sentry, Datadog)
- ✅ Production deployment

**Total:** 46 stories, ~41 person-days, ~9-10 weeks with one developer

---

## 🚀 Deployment Strategy

### Development
```
Local machine:
  - Next.js dev server (localhost:3000)
  - Express dev server (localhost:4000)
  - Docker Postgres + Redis
```

### Staging
```
Vercel Preview (from PR)
  + Railway staging environment
  + Separate staging DB + Redis
```

### Production
```
Frontend: Vercel (auto-deploys from main)
  - Global CDN edge network
  - Automatic scaling

Backend: Railway/Render
  - 3+ replicas (high availability)
  - Auto-scaling

Database: Managed PostgreSQL
  - HA with automatic failover
  - Daily backups (30-day retention)
  - Read replicas for dashboard queries

Monitoring: Sentry + Datadog
  - Error tracking
  - Performance metrics
  - Uptime: 99.5% SLA
```

---

## 📊 Feature Matrix

| Feature | Priority | Phase | Effort | Status |
|---------|----------|-------|--------|--------|
| **Login (OAuth2)** | P0 | 1 | M | Roadmap |
| **Dashboard KPIs** | P0 | 2-3 | M | Roadmap |
| **Campaign Data** | P0 | 2 | L | Roadmap |
| **Charts** | P0 | 3 | M | Roadmap |
| **Filters** | P0 | 3 | M | Roadmap |
| **CSV Export** | P1 | 4 | S | Roadmap |
| **PDF Export** | P1 | 4 | M | Roadmap |
| **Mobile Responsive** | P1 | 4 | M | Roadmap |
| **Dark Mode** | P2 | Future | S | Future |
| **Scheduled Reports** | P2 | Future | L | Future |

---

## ⚠️ Critical Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| **Monolith vs Microservices** | Monolith | Simpler to start; can split later if needed |
| **Real-time vs Polled** | Polled (1h) | Simpler; matches API rate limits; good for dashboard use case |
| **Cache Strategy** | Redis TTL 1h | Balances freshness with performance; users see data immediately |
| **Job Processing** | BullMQ + Redis | Async non-blocking; doesn't delay user requests |
| **Data Aggregation** | Denormalized table | Pre-aggregated metrics = fast dashboard queries |
| **Frontend Framework** | Next.js | Better performance than Remix; mature; Vercel integration |
| **Hosting** | Vercel + Railway | Simplicity; auto-scaling; cost-effective for MVP |

---

## 🎨 Design Approach

**Atomic Design Methodology:**

- **Atoms (5):** Button, Input, Badge, Icon, Text
- **Molecules (4):** MetricCard, FormField, SearchBar, TableRow
- **Organisms (4):** Header, Sidebar, DashboardGrid, ChartContainer
- **Templates (1):** DashboardLayout

**Design System:** Minimalismo funcional
- Neutral color palette (white + gray scale)
- Status colors (green/red/amber/blue)
- WCAG AA accessibility
- Responsive: mobile/tablet/desktop

---

## 📋 Success Metrics

| Metric | Target | Owner |
|--------|--------|-------|
| **Page Load** | <2s | Engineering |
| **Dashboard Uptime** | 99.5% | DevOps |
| **User Adoption** | 100+ users / 30 days | Product |
| **Engagement** | 5+ min/session | Product |
| **Export Usage** | 30% of sessions | Product |
| **NPS** | 7+ | Support |
| **Lighthouse Score** | 80+ | Engineering |

---

## 🔍 Risks & Mitigations

| Risk | Probability | Impact | Mitigation |
|------|------------|--------|-----------|
| **API Rate Limits** | High | High | Cache + queue system; backoff strategy |
| **Data Sync Delays** | Medium | Medium | Background jobs; async processing; UI shows "updating..." |
| **Performance Issues** | Low | High | Load testing; profiling; database optimization |
| **Auth Token Expiration** | Low | Medium | Automatic refresh; retry logic |
| **Database Scaling** | Low | High | Partitioning; read replicas; monitoring |

---

## 📚 Documentation Produced

1. **ARCHITECTURE.md** (14 sections)
   - 4-layer architecture diagram
   - Data flow diagrams
   - REST API specification
   - Security architecture
   - Performance optimization
   - Deployment strategy

2. **IMPLEMENTATION_PLAN.md** (5 phases)
   - 46 detailed stories
   - Dependencies & sequencing
   - Quality gates
   - Estimation (41 person-days)
   - Rollout strategy

3. **ARCHITECTURE_SUMMARY.md** (this document)
   - Executive overview
   - Technology choices
   - Key decisions

---

## ✅ Approval Status

| Role | Status | Date |
|------|--------|------|
| **Architect (Aria)** | ✅ APPROVED | 2026-03-26 |
| **Next Approver** | Pending | — |

---

## 🎬 Next Phase

**Fase 5: Gestão de Histórias (@sm)**

River (Scrum Master) will:
1. Read ARCHITECTURE.md + IMPLEMENTATION_PLAN.md
2. Draft detailed user stories from Phase 1 structure
3. Create story templates (acceptance criteria, subtasks, estimates)
4. Prepare for Fase 6: Development (@dev)

---

**Generated by Aria (Architect) | 2026-03-26**

*Full technical documentation ready at:*
- `/docs/ARCHITECTURE.md` (full detail)
- `/docs/IMPLEMENTATION_PLAN.md` (execution roadmap)
- `/docs/EPIC.md` (business epic structure)
- `/docs/PRD.md` (product requirements)
- `/docs/DESIGN_SYSTEM.md` (UI/UX system)
- `/docs/COMPONENT_SPECS.md` (component definitions)
