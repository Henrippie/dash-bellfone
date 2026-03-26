# Bellfone-Dash: Full-Stack Architecture

**Versão:** 1.0
**Data:** 26 de Março de 2026
**Owner:** Aria (Architect)
**Status:** APROVADO PARA IMPLEMENTAÇÃO

---

## 1. Visão Geral da Arquitetura

Bellfone-Dash é uma aplicação full-stack minimalista que consolida métricas de Google Ads e Meta Ads em um dashboard unificado. A arquitetura segue padrão **monolith com separação clara entre layers**, otimizada para performance, escalabilidade e manutenibilidade.

### Princípios Arquiteturais

1. **Stateless Backend** — Permite horizontal scaling automático
2. **Cache-First Approach** — Redis para dados de campanha (1h TTL)
3. **Async-First Jobs** — BullMQ para sincronização de dados sem bloquear APIs
4. **Data Consolidation** — Unified data layer (PostgreSQL) para queries simples e rápidas
5. **Security at Borders** — OAuth2 + JWT para autenticação; API rate limiting
6. **Progressive Enhancement** — Frontend funciona com dados em cache; sincronização em background

---

## 2. Arquitetura em Camadas (4 Layers)

```
┌────────────────────────────────────────────────────────┐
│                  LAYER 1: Frontend (Next.js)           │
│    React Components | TailwindCSS | SWR caching        │
│    Runs in browser | Deployed to Vercel                │
└────────────┬───────────────────────────────────────────┘
             │ HTTPS / JSON
             ▼
┌────────────────────────────────────────────────────────┐
│          LAYER 2: Auth + API Gateway (Next.js)         │
│    NextAuth.js | OAuth2 | JWT | Middleware             │
│    Rate limiting | CORS | Request validation           │
└────────────┬───────────────────────────────────────────┘
             │ Internal / JSON
             ▼
┌────────────────────────────────────────────────────────┐
│      LAYER 3: Backend Services (Express + Node.js)     │
│    - AuthService (OAuth2 token management)             │
│    - GoogleAdsService (fetch campaigns + metrics)      │
│    - MetaAdsService (fetch campaigns + metrics)        │
│    - ReportService (CSV/PDF generation)                │
│    - DataSyncService (orchestrates background jobs)    │
└────────┬───────────────────────────────────┬──────────┘
         │                                   │
         ▼                                   ▼
    ┌─────────────────────────────────────────────────┐
    │  LAYER 4: Data + Infrastructure                │
    │  ├─ PostgreSQL (relational data)               │
    │  ├─ Redis (cache + session)                    │
    │  ├─ S3/MinIO (export files)                    │
    │  ├─ BullMQ (background jobs)                   │
    │  └─ External APIs                              │
    │     ├─ Google Ads API                          │
    │     └─ Meta Ads API                            │
    └─────────────────────────────────────────────────┘
```

---

## 3. Component Breakdown

### Layer 1: Frontend (Next.js 14 + React 18)

**Tech Stack:**
- Framework: Next.js 14 (App Router)
- Language: TypeScript 5.0.2
- Styling: TailwindCSS v4 + shadcn/ui
- Charts: Recharts
- HTTP Client: TanStack Query (SWR) + Fetch API
- Forms: React Hook Form + Zod
- Icons: Lucide React
- Hosting: Vercel

**Page Structure:**
```
app/
├── (auth)/
│   ├── login/
│   │   └── page.tsx
│   └── callback/
│       └── [provider]/
│           └── page.tsx
├── (dashboard)/
│   ├── layout.tsx (Header + Sidebar)
│   ├── dashboard/
│   │   └── page.tsx (Main KPIs + Charts + Table)
│   ├── campaigns/
│   │   └── page.tsx (Campaign details)
│   └── settings/
│       ├── accounts/
│       │   └── page.tsx
│       └── preferences/
│           └── page.tsx
└── api/
    └── [...] (Client-side HTTP calls to /api/*)
```

**Components (Atomic Design):**
- Atoms (5): Button, Input, Badge, Icon, Text
- Molecules (4): MetricCard, FormField, SearchBar, TableRow
- Organisms (4): Header, Sidebar, DashboardGrid, ChartContainer
- Templates (1): DashboardLayout

**Data Flow:**
1. Component loads
2. TanStack Query fetches from `/api/dashboard` (or cache hit)
3. SWR background refresh if stale (1h)
4. If fresh data available, UI updates
5. Local state manages filters (URL-synced for deep linking)

**Performance Optimization:**
- Code splitting: Dynamic imports for heavy charts
- Image optimization: next/image for any assets
- Bundle: TailwindCSS purge unused CSS
- Target: <2s initial load, <5s on 4G mobile

---

### Layer 2: Auth Gateway (Next.js API Routes)

**Tech Stack:**
- Framework: Next.js API Routes (serverless on Vercel)
- Auth: NextAuth.js v5 + OAuth2 (Google + Meta)
- Session: JWT stored in HTTP-only cookies
- Middleware: Rate limiting, CORS, input validation

**Endpoints:**
```
POST /api/auth/[...nextauth]           → NextAuth callback
GET  /api/auth/session                  → Current user session
POST /api/auth/signout                  → Logout
GET  /api/dashboard                     → Fetch KPIs + charts data
GET  /api/campaigns                     → Fetch campaigns table
GET  /api/export/csv                    → Generate CSV
GET  /api/export/pdf                    → Generate PDF
POST /api/accounts/connect              → Connect Google/Meta account
GET  /api/accounts/list                 → List connected accounts
```

**NextAuth Configuration:**
```javascript
// Authentication flow
Google OAuth2 → JWT token issued → HTTP-only cookie
↓
Subsequent requests: Cookie auth → Rate limit check → Route handler
↓
Route handler validates token → Calls Express backend → Returns cached response
```

**Rate Limiting Strategy:**
```
- Per user: 100 requests / minute
- Per IP: 1000 requests / minute
- Burst handling: Reject with 429, suggest retry after 60s
```

**CORS Configuration:**
```
Allowed origins:
- https://bellfone-dash.vercel.app (prod)
- http://localhost:3000 (dev)

Credentials: Include (for cookies)
Methods: GET, POST, OPTIONS
```

---

### Layer 3: Backend Services (Express + Node.js)

**Tech Stack:**
- Runtime: Node.js 18+
- Framework: Express.js
- Language: TypeScript
- Database ORM: Prisma
- Job Queue: BullMQ + Redis
- HTTP Client: Axios
- Hosting: Railway or Render

**Service Architecture:**

```
Express Server (localhost:4000)
├── Middleware
│   ├── Error handling
│   ├── Request logging
│   ├── CORS from Next.js
│   └── API key validation
│
├── Services
│   ├── AuthService
│   │   ├── exchangeOAuthCode()
│   │   ├── refreshToken()
│   │   └── validateSession()
│   │
│   ├── GoogleAdsService
│   │   ├── listAccounts()
│   │   ├── listCampaigns()
│   │   ├── getMetrics()
│   │   └── updateTokenIfNeeded()
│   │
│   ├── MetaAdsService
│   │   ├── listAccounts()
│   │   ├── listCampaigns()
│   │   ├── getMetrics()
│   │   └── updateTokenIfNeeded()
│   │
│   ├── DataSyncService
│   │   ├── syncUserData()
│   │   ├── syncGoogleAds()
│   │   ├── syncMetaAds()
│   │   └── aggregateMetrics()
│   │
│   └── ReportService
│       ├── generateCSV()
│       ├── generatePDF()
│       └── uploadToS3()
│
├── Controllers (Route Handlers)
│   ├── /campaigns/list
│   ├── /campaigns/:id/details
│   ├── /metrics/dashboard
│   ├── /export/csv
│   └── /export/pdf
│
└── Jobs (BullMQ)
    ├── syncGoogleAds (hourly)
    ├── syncMetaAds (hourly)
    ├── generateReport (on-demand)
    └── cleanupExpiredTokens (daily)
```

**Key Design Decisions:**

1. **No Real-time Updates**
   - APIs polled hourly via background jobs (not webhooks)
   - Reduces complexity; matches rate limit constraints
   - UI shows "last updated at X" timestamp

2. **Async Data Sync**
   - Initial campaign list fetch: Synchronous (user waits ~2-5s)
   - Metric updates: Async via BullMQ after initial response
   - Client polls for status updates

3. **Token Management**
   - Store OAuth tokens encrypted in PostgreSQL
   - Refresh automatically when expired (before 5min)
   - Never return tokens to frontend

4. **Error Handling**
   - API rate limits: Backoff + retry (exponential)
   - Network errors: Fallback to cached data
   - Auth errors: Return 401 → frontend redirects to login

---

### Layer 4: Data + Infrastructure

#### PostgreSQL Database

**Schema (Simplified):**

```sql
-- Users & Authentication
users (
  id UUID PRIMARY KEY,
  email VARCHAR UNIQUE,
  name VARCHAR,
  created_at TIMESTAMP
)

-- OAuth Tokens
oauth_tokens (
  id UUID PRIMARY KEY,
  user_id UUID FOREIGN KEY,
  provider VARCHAR (google|meta),
  access_token TEXT ENCRYPTED,
  refresh_token TEXT ENCRYPTED,
  expires_at TIMESTAMP,
  created_at TIMESTAMP
)

-- Connected Accounts (Google/Meta)
connected_accounts (
  id UUID PRIMARY KEY,
  user_id UUID FOREIGN KEY,
  provider VARCHAR (google|meta),
  account_id VARCHAR,
  account_name VARCHAR,
  is_active BOOLEAN DEFAULT true,
  last_synced_at TIMESTAMP
)

-- Campaigns (Unified)
campaigns (
  id UUID PRIMARY KEY,
  user_id UUID FOREIGN KEY,
  account_id UUID FOREIGN KEY,
  external_id VARCHAR,
  name VARCHAR,
  platform VARCHAR (google|meta),
  status VARCHAR (active|paused|ended),
  daily_budget DECIMAL,
  created_at TIMESTAMP,
  updated_at TIMESTAMP,
  UNIQUE(user_id, account_id, external_id)
)

-- Campaign Metrics (Aggregated Daily)
campaign_metrics (
  id UUID PRIMARY KEY,
  campaign_id UUID FOREIGN KEY,
  date DATE,
  impressions INTEGER,
  clicks INTEGER,
  spend DECIMAL,
  conversions INTEGER,
  ctr DECIMAL (CTR),
  cpc DECIMAL,
  roas DECIMAL (Meta only),
  cpa DECIMAL (Meta only),
  created_at TIMESTAMP,
  INDEX(campaign_id, date)
)
```

**Indexes:**
```sql
-- Performance critical
CREATE INDEX idx_campaigns_user_account ON campaigns(user_id, account_id);
CREATE INDEX idx_metrics_campaign_date ON campaign_metrics(campaign_id, date);
CREATE INDEX idx_oauth_user_provider ON oauth_tokens(user_id, provider);
```

**Partition Strategy:**
- Partition campaign_metrics by MONTH for better query performance on large datasets

#### Redis Cache

**Key Structure:**

```
// Campaign list (1h TTL)
campaigns:user:{userId}:account:{accountId} → JSON array of campaigns

// Aggregated KPIs (1h TTL)
kpis:user:{userId}:period:{period} → {
  totalSpend, totalConversions, avgROAS, avgCPC, avgCTR, delta%
}

// Session data
session:{sessionId} → {
  userId, email, expiresAt
}

// Rate limit counter
ratelimit:user:{userId}:{minute} → count
```

#### AWS S3 / MinIO

**Purpose:** Store exported CSV/PDF files

**Bucket Structure:**
```
bellfone-dash-exports/
├── users/
│   └── {userId}/
│       ├── {reportId}-{timestamp}.csv
│       └── {reportId}-{timestamp}.pdf
```

**Expiration Policy:** Files auto-delete after 7 days

#### BullMQ Background Jobs

**Job Queue:**

```javascript
// Queue configuration
const dataQueue = new Queue('data-sync', {
  connection: redis,
  defaultJobOptions: {
    removeOnComplete: true,
    removeOnFail: false
  }
});

// Jobs
dataQueue.process('sync-google-ads', syncGoogleAds);
dataQueue.process('sync-meta-ads', syncMetaAds);
dataQueue.process('generate-report', generateReport);

// Scheduled jobs
dataQueue.add('sync-google-ads', {}, { repeat: { cron: '0 * * * *' } }); // hourly
dataQueue.add('sync-meta-ads', {}, { repeat: { cron: '0 * * * *' } });   // hourly
```

**Job Retry Strategy:**
```
Attempt 1: Immediate
Attempt 2: 5 min delay
Attempt 3: 30 min delay
Attempt 4: 2 hour delay
Max attempts: 4
```

---

## 4. Data Flow Diagrams

### Login Flow

```
1. User clicks "Login with Google"
   ↓
2. NextAuth redirects to Google OAuth
   ↓
3. User authorizes Bellfone-Dash
   ↓
4. Google redirects to /api/auth/callback/google
   ↓
5. NextAuth exchanges code for token
   ↓
6. Backend saves token encrypted in PostgreSQL
   ↓
7. JWT session issued → HTTP-only cookie
   ↓
8. User redirected to dashboard
```

### Data Sync Flow

```
1. User loads dashboard
   ↓
2. Frontend calls GET /api/dashboard
   ↓
3. NextAuth validates session → calls Express backend
   ↓
4. Backend checks Redis cache (key: campaigns:user:{id}:account:{aid})
   ↓
5. If cache hit → return cached data immediately (< 100ms)
   ↓
6. If cache miss → queue BullMQ job: "sync-google-ads" + "sync-meta-ads"
   ↓
7. Jobs run async:
   a) Refresh OAuth tokens if expired
   b) Fetch campaigns from APIs
   c) Save to PostgreSQL
   d) Aggregate metrics
   e) Update Redis cache (1h TTL)
   ↓
8. Frontend receives response while jobs running in background
   ↓
9. When jobs complete, backend updates aggregation table
   ↓
10. Frontend polls for updated data via SWR (optional, or waits 1h cache)
```

### Metrics Display Flow

```
Dashboard Grid Request:
  ↓
  Aggregate metrics across all campaigns:

  SELECT
    SUM(spend) as total_spend,
    SUM(conversions) as total_conversions,
    AVG(roas) as avg_roas,
    AVG(cpc) as avg_cpc,
    AVG(ctr) as avg_ctr
  FROM campaign_metrics
  WHERE campaign_id IN (...) AND date >= ?

  ↓
  Compare with previous period → calculate delta %
  ↓
  Format for display (currency, decimals, etc.)
  ↓
  Cache result (Redis) for 1 hour
  ↓
  Return to frontend as JSON
```

### Export Flow (CSV)

```
1. User clicks "Export CSV"
   ↓
2. Frontend opens modal (select period, metrics, accounts)
   ↓
3. POST /api/export/csv { period, metrics, accounts }
   ↓
4. Backend validates params → queues BullMQ job: "generate-report"
   ↓
5. Job runs:
   a) Query PostgreSQL for campaign_metrics
   b) Format as CSV (headers + rows)
   c) Upload to S3
   d) Return S3 signed URL
   ↓
6. Backend returns URL to frontend
   ↓
7. Frontend redirects to S3 → browser downloads CSV
```

---

## 5. API Specification

### REST Endpoints

#### Authentication

```
POST /api/auth/signin
  Body: { provider: "google" | "meta" }
  Response: { redirectUrl: "https://oauth.provider.com/..." }

POST /api/auth/callback/:provider
  Query: { code, state }
  Response: Sets HTTP-only cookie + redirects to /dashboard

POST /api/auth/signout
  Response: Clears cookie, redirects to /

GET /api/auth/session
  Response: { userId, email, picture, provider }
```

#### Dashboard Data

```
GET /api/dashboard?period=7d|30d&accountId=?
  Response: {
    period: "2026-03-19 to 2026-03-26",
    kpis: {
      totalSpend: 12450,
      totalConversions: 284,
      avgROAS: 3.2,
      avgCPC: 1.85,
      avgCTR: 2.4,
      delta: { spend: 12.5, conversions: -3.2 }
    },
    charts: {
      spendTrend: [{ date: "2026-03-19", spend: 400, ... }, ...],
      conversionsByPlatform: [{ platform: "google", count: 150, ... }, ...],
      roasTrend: [{ date, roas }, ...]
    },
    lastUpdated: "2026-03-26T14:30:00Z"
  }

GET /api/campaigns?accountId=?&page=1&limit=20&sort=spend_desc
  Response: {
    data: [
      { id, name, platform, status, spend, conversions, roas, cpc, date_range },
      ...
    ],
    pagination: { page: 1, limit: 20, total: 240 },
    lastUpdated: "..."
  }

GET /api/accounts/list
  Response: {
    connected: [
      { id, provider, name, active, lastSynced },
      ...
    ]
  }

POST /api/accounts/connect
  Body: { provider: "google" | "meta" }
  Response: { redirectUrl: "https://oauth.provider.com/..." }
```

#### Export

```
POST /api/export/csv
  Body: {
    period: { start: "2026-03-01", end: "2026-03-31" },
    metrics: ["spend", "conversions", "roas"],
    accounts: ["all"] | [accountIds]
  }
  Response: {
    downloadUrl: "https://s3.amazonaws.com/...",
    expiresIn: 3600
  }

POST /api/export/pdf
  Body: { same as CSV }
  Response: { downloadUrl, expiresIn }
```

---

## 6. Performance Targets & Optimization

| Metric | Target | How |
|--------|--------|-----|
| **Initial Load** | < 2s | Code splitting, Vercel edge cache, SWR |
| **Dashboard Render** | < 500ms | Pre-render KPIs + charts server-side |
| **API Response** | < 1s | Redis cache hit + index queries |
| **Mobile Load (4G)** | < 5s | Image optimization, bundle minification |
| **Database Query** | < 100ms | Indexes on (user_id, date), partitioning |
| **Chart Render** | < 300ms | Recharts virtualization for large datasets |

**Caching Strategy:**

```
Frontend (Browser):
  - HTTP cache headers (max-age=3600)
  - SWR for background updates

Backend (Redis):
  - Campaign list: 1h TTL
  - Metrics aggregation: 1h TTL
  - Session: 24h TTL
  - Rate limit counters: Per-minute
```

**Database Optimization:**

```
Slow Query Prevention:
  1. Index on (user_id, account_id) for user account queries
  2. Composite index on (campaign_id, date) for metric queries
  3. Partition campaign_metrics by MONTH for large tables
  4. Denormalize totals in separate table (updated hourly)

Query Strategy:
  - Pre-aggregate metrics hourly → separate table
  - Query aggregation table instead of raw metrics
  - Reduces query time from 2-5s to < 100ms
```

---

## 7. Security Architecture

### Authentication & Authorization

```
Flow:
  1. User logs in with OAuth2 (Google/Meta)
  2. Backend receives code → exchanges for access_token
  3. Access_token stored encrypted in PostgreSQL
  4. JWT session issued to frontend (HTTP-only cookie)
  5. All requests include JWT → validated in middleware

JWT Payload:
  {
    userId: "uuid",
    provider: "google",
    iat: timestamp,
    exp: timestamp + 24h
  }
```

### Token Management

```
Access Token:
  - Lifetime: 1h (or provider's expiration)
  - Stored: Encrypted in PostgreSQL
  - Refreshed: Automatically 5min before expiration

Refresh Token:
  - Lifetime: 30 days (or provider's)
  - Stored: Encrypted in PostgreSQL
  - Rotation: New token issued on each refresh

Session Token (JWT):
  - Lifetime: 24h
  - Stored: HTTP-only, Secure cookie
  - No refresh: Requires re-login after 24h
```

### API Security

```
Rate Limiting:
  - Per user: 100 req/min
  - Per IP: 1000 req/min
  - Burst: Reject with 429 + Retry-After header

Input Validation:
  - All params validated with Zod schemas
  - No raw SQL queries (Prisma ORM)
  - XSS prevention: React auto-escapes

CORS:
  - Allowed origins: Whitelisted domains only
  - Credentials: Include (for cookies)
  - Methods: GET, POST, OPTIONS
  - Headers: Content-Type, Authorization

HTTPS:
  - TLS 1.2+ mandatory
  - Strict-Transport-Security header
  - Secure cookies (SameSite=Lax)
```

### Data Protection

```
At Rest:
  - PostgreSQL passwords: bcrypt
  - OAuth tokens: AES-256 encryption
  - S3 files: Server-side encryption

In Transit:
  - All APIs: HTTPS only
  - Internal services: HTTPS or private network

Secrets Management:
  - Store in environment variables or AWS Secrets Manager
  - Never commit to git
  - Rotate regularly
```

---

## 8. Scalability Strategy

### Horizontal Scaling

```
Frontend (Stateless):
  - Deploy multiple Vercel instances
  - Auto-scale based on traffic
  - No session affinity needed (JWT)

Backend (Stateless):
  - Deploy multiple Express instances
  - Load balance with Railway/Render
  - Auto-scale based on CPU/memory

Database (Read Replicas):
  - Primary PostgreSQL (write)
  - 2+ read replicas (queries)
  - Automatic failover

Cache (Redis Cluster):
  - Multi-node Redis cluster
  - Auto-failover
  - Persistence: AOF
```

### Load Distribution

```
User Requests → Vercel Edge Network
  ↓ (geo-routed)
Next.js API Routes → Rate limiting
  ↓ (distributed)
Express Backend Pool → Load balanced
  ↓ (query routing)
PostgreSQL (write → primary, read → replicas)
Redis Cache Pool
S3 (unlimited)
External APIs (with exponential backoff)
```

### Database Scaling

```
Vertical Scaling:
  - CPU: 2 → 4 → 8 cores
  - Memory: 4GB → 8GB → 16GB
  - Storage: Auto-expand

Horizontal Scaling:
  - Partitioning: campaign_metrics by MONTH
  - Archival: Move old metrics to cheaper storage
  - Read replicas: For heavy dashboard queries
```

---

## 9. Deployment Architecture

### Development

```
Local machine:
  - Next.js: npm run dev (localhost:3000)
  - Express: npm run dev (localhost:4000)
  - PostgreSQL: Docker (docker-compose up)
  - Redis: Docker
```

### Staging

```
Environment: Railway/Render staging branch
  - Frontend: Vercel preview (from PR)
  - Backend: Railway staging environment
  - Database: PostgreSQL staging (separate from prod)
  - Redis: Staging instance
```

### Production

```
Environment: Fully managed production

Frontend: Vercel
  - Auto-deploy on main branch
  - CDN edge network
  - Automatic scaling

Backend: Railway or Render
  - Auto-deploy on git tag
  - 3+ replicas (high availability)
  - Auto-scaling based on load

Database: Managed PostgreSQL
  - HA with automatic failover
  - Daily backups (30-day retention)
  - Read replicas for analytics

Cache: Managed Redis
  - Cluster with auto-failover
  - Persistence enabled
  - Memory: 4GB (scale as needed)

Monitoring:
  - Error tracking: Sentry
  - Performance: New Relic / Datadog
  - Uptime: UptimeRobot (99.5% SLA)
```

---

## 10. Implementation Roadmap (by Phase)

### Phase 1: Foundation (Week 1-2)
- [ ] Project setup (Next.js + Express + Prisma)
- [ ] Authentication (NextAuth + OAuth2)
- [ ] Database schema (users, oauth_tokens, connected_accounts)
- [ ] Basic layout (Header + Sidebar + Grid)
- [ ] **Deliverable:** Can login with Google, see empty dashboard

### Phase 2: Data Integration (Week 3-4)
- [ ] Google Ads API integration (read campaigns + metrics)
- [ ] Meta Ads API integration
- [ ] Background job sync (BullMQ)
- [ ] Data aggregation layer
- [ ] Dashboard KPI cards + sample data
- [ ] **Deliverable:** Can see real campaign data in dashboard

### Phase 3: Features (Week 5-6)
- [ ] Charts (Recharts)
- [ ] Campaign table with pagination
- [ ] Filters (date range, account selector, search)
- [ ] URL-based filtering (deep linking)
- [ ] **Deliverable:** Full functional dashboard

### Phase 4: Export & Polish (Week 7-8)
- [ ] CSV export
- [ ] PDF export (with charts)
- [ ] Performance optimization (Lighthouse 80+)
- [ ] Mobile responsiveness (tested on devices)
- [ ] **Deliverable:** Feature-complete MVP

### Phase 5: QA & Hardening (Week 9-10)
- [ ] End-to-end tests
- [ ] Load testing (1000 concurrent users)
- [ ] Security audit
- [ ] Documentation
- [ ] **Deliverable:** Production-ready

---

## 11. Technology Stack Summary

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **Frontend** | Next.js | 14 | Full-stack framework |
| | React | 18 | UI library |
| | TypeScript | 5.0.2 | Type safety |
| | TailwindCSS | v4 | Styling |
| | shadcn/ui | latest | Component library |
| | Recharts | 2.10+ | Charts |
| | TanStack Query | 5.x | Data fetching |
| **Backend** | Node.js | 18+ | Runtime |
| | Express | 4.18 | HTTP server |
| | TypeScript | 5.0.2 | Type safety |
| | Prisma | 5.x | ORM |
| | NextAuth | 5.x | Authentication |
| **Queue** | BullMQ | 5.x | Background jobs |
| | Redis | 7.x | Message broker |
| **Database** | PostgreSQL | 15+ | Primary database |
| | Redis | 7.x | Cache |
| **Storage** | AWS S3 | — | File storage |
| **External** | Google Ads API | v17 | Campaign data |
| | Meta Ads API | v19 | Campaign data |
| **Deployment** | Vercel | — | Frontend hosting |
| | Railway/Render | — | Backend hosting |

---

## 12. Critical Decisions & Rationale

| Decision | Choice | Why |
|----------|--------|-----|
| **Architecture** | Monolith (Next.js + Express) | Simpler to start; can split microservices later if needed |
| **Authentication** | OAuth2 + JWT | Industry standard; secure; familiar to users |
| **Caching** | Redis | Fast; supports complex data structures; good for rate limiting |
| **Jobs** | BullMQ | Reliable; integrates well with Node.js; good DX |
| **Real-time** | Polled (not webhooks) | Simpler implementation; matches API constraints |
| **Data Aggregation** | Denormalized table | Pre-aggregated metrics = fast queries for dashboard |
| **Frontend Lib** | Next.js (not Remix) | Better performance; mature ecosystem; Vercel integration |
| **Hosting** | Vercel + Railway | Simplicity; auto-scaling; good DX; cost-effective initially |

---

## 13. Monitoring & Observability

### Metrics to Track

```
Frontend:
  - Page load time (Lighthouse)
  - Time to interactive (TTI)
  - Cumulative Layout Shift (CLS)
  - API response time

Backend:
  - Request latency (p50, p95, p99)
  - Error rate (4xx, 5xx)
  - Database query time
  - Cache hit rate

Infrastructure:
  - CPU / Memory usage
  - Database connections
  - Redis memory usage
  - Job queue depth
```

### Alerting Rules

```
Critical:
  - Error rate > 1%
  - API latency p95 > 5s
  - Database down
  - Cache cluster down

Warning:
  - Error rate > 0.1%
  - API latency p95 > 2s
  - Database replication lag > 10s
  - Redis memory > 80%
```

---

## 14. Approval & Sign-off

| Role | Status | Date |
|------|--------|------|
| Architect (Aria) | ✅ APPROVED | 2026-03-26 |
| CTO/Lead Dev | Pending | — |
| Security Review | Pending | — |

---

**Next Phase:** @sm drafts user stories from Epic structure (Phase 5 - Story Management)

**Implementation Ready:** YES

---

*Full-Stack Architecture for Bellfone-Dash Dashboard*
*Generated by Aria (Architect) | 2026-03-26*
