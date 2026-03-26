# Bellfone-Dash: Detailed Implementation Plan

**Versão:** 1.0
**Data:** 26 de Março de 2026
**Owner:** Aria (Architect)
**Status:** READY FOR STORY BREAKDOWN

---

## Overview

Este documento quebra a arquitetura em **5 fases de implementação** com **subtarefas executáveis**, dependências claras, e critérios de aceição. Cada fase é um milestone independente que produz um deliverable testável.

---

## Phase 1: Foundation & Authentication (Week 1-2)

**Goal:** Setup projeto, integrar OAuth2, estabelecer base de dados

**Deliverable:** Usuário consegue fazer login com Google e ver dashboard vazio

### Phase 1.1: Project Setup (3 dias)

**Stories:**
1. Initialize Next.js 14 + TypeScript project
   - [ ] Create Next.js project with app router
   - [ ] Configure TypeScript (strict mode)
   - [ ] Setup TailwindCSS v4 + shadcn/ui
   - [ ] Configure ESLint + Prettier
   - [ ] Setup Git repository + branch strategy
   - **AC:** Project runs on localhost:3000, builds without errors

2. Initialize Express backend project
   - [ ] Create Express.js TypeScript project
   - [ ] Setup environment variables (.env.local, .env.production)
   - [ ] Configure CORS middleware
   - [ ] Setup error handling middleware
   - [ ] Configure logging (Winston or Pino)
   - **AC:** Express runs on localhost:4000, responds to health check

3. Setup PostgreSQL database locally
   - [ ] Create docker-compose.yml for PostgreSQL + Redis
   - [ ] Initialize Prisma ORM
   - [ ] Create database schema (Phase 1.2 design)
   - [ ] Run migrations
   - **AC:** `npx prisma studio` shows empty database with tables

4. Setup CI/CD pipeline (GitHub Actions)
   - [ ] Lint + typecheck workflow
   - [ ] Test workflow
   - [ ] Build workflow for production
   - [ ] Deploy workflow to staging (Vercel + Railway)
   - **AC:** PR generates check status on GitHub

### Phase 1.2: Database Schema & ORM (2 dias)

**Stories:**
1. Design & implement database schema
   - [ ] Create users table
   - [ ] Create oauth_tokens table (with encryption)
   - [ ] Create connected_accounts table
   - [ ] Add indexes for queries
   - [ ] Create Prisma schema file (schema.prisma)
   - [ ] Write first migration
   - **AC:** Prisma schema validates; migrations run without errors

2. Setup Prisma ORM & utilities
   - [ ] Create Prisma client singleton
   - [ ] Create TypeScript types from Prisma schema
   - [ ] Setup seed script (optional for dev)
   - [ ] Create database query utilities
   - **AC:** `npx prisma generate` succeeds; types available in IDE

### Phase 1.3: NextAuth.js Integration (3 dias)

**Stories:**
1. Configure NextAuth.js v5
   - [ ] Install NextAuth + dependencies
   - [ ] Create auth.ts configuration file
   - [ ] Define providers (Google, Meta)
   - [ ] Configure JWT encoding/decoding
   - [ ] Setup callback handlers (signIn, redirect, session)
   - [ ] Create [...nextauth].ts route handler
   - **AC:** NextAuth routes accessible (/api/auth/signin, etc.)

2. Implement Google OAuth2 provider
   - [ ] Register Bellfone-Dash as Google Cloud project
   - [ ] Create OAuth2 credentials (Client ID + Secret)
   - [ ] Configure redirect URIs
   - [ ] Test login flow in development
   - [ ] Store tokens encrypted in database
   - **AC:** Can login with Google account; redirected to dashboard

3. Implement Meta OAuth2 provider
   - [ ] Register app in Meta Business Manager
   - [ ] Create OAuth2 credentials
   - [ ] Configure redirect URIs
   - [ ] Test login flow
   - [ ] Store tokens encrypted
   - **AC:** Can login with Meta account; redirected to dashboard

4. Implement session persistence
   - [ ] Setup HTTP-only cookies for JWT
   - [ ] Implement /api/auth/session endpoint
   - [ ] Create session middleware in Express backend
   - [ ] Test cross-domain session validation
   - **AC:** Session persists across page reloads; logout clears session

### Phase 1.4: Frontend Layout Components (2 dias)

**Stories:**
1. Build atomic design foundation
   - [ ] Create Button atom (5 variants, 3 sizes)
   - [ ] Create Input atom (5 types, all states)
   - [ ] Create Badge atom
   - [ ] Create Icon atom (Lucide React integration)
   - [ ] Create Text atom (typography hierarchy)
   - [ ] Test all components in isolation
   - **AC:** All atoms render correctly; Storybook working (optional)

2. Create Header organism
   - [ ] Design Header layout (64px height)
   - [ ] Implement logo placeholder
   - [ ] Add user menu dropdown
   - [ ] Add logout button
   - [ ] Make responsive for mobile
   - **AC:** Header renders on all pages; user can logout

3. Create Sidebar organism
   - [ ] Design Sidebar (256px width)
   - [ ] Add navigation items (Dashboard, Settings)
   - [ ] Implement active state highlighting
   - [ ] Add collapse toggle (optional)
   - [ ] Make responsive (hamburger on mobile)
   - **AC:** Navigation works; user can click between pages

4. Create DashboardLayout template
   - [ ] Combine Header + Sidebar
   - [ ] Implement main content area
   - [ ] Setup responsive breakpoints (mobile/tablet/desktop)
   - [ ] Test layout on multiple screen sizes
   - **AC:** Layout looks good on mobile, tablet, desktop

### Phase 1.5: Authentication Flow Integration (2 dias)

**Stories:**
1. Build login page UI
   - [ ] Create /app/(auth)/login/page.tsx
   - [ ] Design login card (logo, buttons for Google/Meta)
   - [ ] Add "Connecting..." state
   - [ ] Implement error display
   - [ ] Make mobile-friendly
   - **AC:** Login page renders; buttons redirect to OAuth providers

2. Implement OAuth callback handling
   - [ ] Create /app/(auth)/callback/[provider]/page.tsx
   - [ ] Handle OAuth callback (code exchange)
   - [ ] Show loading state while processing
   - [ ] Redirect to dashboard on success
   - [ ] Show error message on failure
   - **AC:** OAuth callback works; user redirected to dashboard

3. Protect dashboard routes with middleware
   - [ ] Create middleware.ts in root
   - [ ] Check for valid session on protected routes
   - [ ] Redirect unauthorized users to login
   - [ ] Test with multiple browser tabs
   - **AC:** Cannot access /dashboard without login

4. Implement logout flow
   - [ ] Create logout button in user menu
   - [ ] Implement POST /api/auth/signout
   - [ ] Clear session + cookies
   - [ ] Redirect to login page
   - **AC:** User can logout; session cleared; redirected to login

---

## Phase 2: Data Integration & API (Week 3-4)

**Goal:** Fetch real campaign data from Google Ads & Meta Ads APIs

**Deliverable:** Dashboard shows real campaign data (KPIs + sample metrics)

### Phase 2.1: Google Ads API Integration (3 dias)

**Stories:**
1. Setup Google Ads API client
   - [ ] Create Google Ads service class
   - [ ] Implement token refresh logic
   - [ ] Setup error handling + retry
   - [ ] Create type definitions
   - **AC:** Service can authenticate and make requests

2. Fetch Google Ads campaigns
   - [ ] Implement listAccounts() method
   - [ ] Implement listCampaigns() method
   - [ ] Map to unified schema
   - [ ] Store in PostgreSQL
   - [ ] Handle paginated results
   - **AC:** Can fetch campaigns; stored in campaigns table

3. Fetch Google Ads metrics
   - [ ] Implement getMetrics() method (impressions, clicks, spend)
   - [ ] Implement getConversions() method
   - [ ] Store daily metrics in campaign_metrics table
   - [ ] Handle historical data (last 30 days)
   - **AC:** Campaign metrics visible in database

4. Test Google Ads integration
   - [ ] Test with sandbox account
   - [ ] Verify token refresh on expiration
   - [ ] Test error scenarios (rate limit, auth error)
   - [ ] Verify data accuracy
   - **AC:** Integration tests pass; can verify data in database

### Phase 2.2: Meta Ads API Integration (3 dias)

**Stories:**
1. Setup Meta Ads API client
   - [ ] Create Meta Ads service class
   - [ ] Implement token refresh logic
   - [ ] Setup error handling
   - [ ] Create type definitions
   - **AC:** Service can authenticate

2. Fetch Meta Ads campaigns
   - [ ] Implement listAccounts() method
   - [ ] Implement listCampaigns() method
   - [ ] Map to unified schema
   - [ ] Store in PostgreSQL
   - [ ] Handle paginated results
   - **AC:** Can fetch campaigns; merged with Google campaigns

3. Fetch Meta Ads metrics
   - [ ] Implement getMetrics() method (impressions, clicks, spend, ROAS, CPA)
   - [ ] Implement getConversions() method
   - [ ] Store in campaign_metrics table
   - [ ] Handle historical data
   - **AC:** Meta metrics visible in database

4. Test Meta Ads integration
   - [ ] Test with Meta sandbox
   - [ ] Verify all metric types
   - [ ] Test error handling
   - [ ] Verify data accuracy
   - **AC:** Integration tests pass

### Phase 2.3: Background Job Sync (BullMQ) (2 dias)

**Stories:**
1. Setup BullMQ + Redis
   - [ ] Configure Redis connection
   - [ ] Setup Bull queue
   - [ ] Create queue event handlers
   - [ ] Test job creation + processing
   - **AC:** Jobs can be queued and processed

2. Implement sync jobs
   - [ ] Create syncGoogleAds job
   - [ ] Create syncMetaAds job
   - [ ] Setup retry logic + dead letter queue
   - [ ] Add logging for job execution
   - **AC:** Jobs run and logs are visible

3. Schedule hourly sync
   - [ ] Schedule syncGoogleAds to run hourly
   - [ ] Schedule syncMetaAds to run hourly
   - [ ] Add job status tracking
   - [ ] Handle failed jobs gracefully
   - **AC:** Jobs run automatically every hour

4. Implement data aggregation
   - [ ] Create job: aggregateMetrics (run after sync jobs)
   - [ ] Calculate totals + averages
   - [ ] Store in denormalized table
   - [ ] Update cache (Redis)
   - **AC:** Aggregated data available immediately after sync

### Phase 2.4: API Endpoints (2 dias)

**Stories:**
1. Implement /api/dashboard endpoint
   - [ ] Query aggregated metrics
   - [ ] Group by platform (Google vs Meta)
   - [ ] Calculate deltas vs previous period
   - [ ] Cache response (1 hour)
   - [ ] Return JSON
   - **AC:** Endpoint returns KPI data; can call from frontend

2. Implement /api/campaigns endpoint
   - [ ] Query campaigns table
   - [ ] Support pagination (limit, offset)
   - [ ] Support sorting (spend, conversions, etc.)
   - [ ] Support filtering (platform, status)
   - [ ] Return paginated JSON
   - **AC:** Can paginate through campaigns

3. Implement /api/accounts/list endpoint
   - [ ] Query connected_accounts for user
   - [ ] Return account ID + name + sync status
   - [ ] Cache results
   - **AC:** Frontend knows which accounts are connected

4. Test all endpoints
   - [ ] Test with cURL / Postman
   - [ ] Verify authentication middleware
   - [ ] Verify error handling
   - [ ] Verify rate limiting
   - **AC:** All endpoints working; tests pass

---

## Phase 3: Frontend Dashboard & UI (Week 5-6)

**Goal:** Display campaign data in visual dashboard with charts and filters

**Deliverable:** Full dashboard showing KPIs, charts, and campaign table

### Phase 3.1: KPI Cards (2 dias)

**Stories:**
1. Build MetricCard molecule
   - [ ] Create MetricCard component
   - [ ] Display label + value + delta
   - [ ] Show "vs previous period" badge
   - [ ] Add hover effects
   - [ ] Test responsive sizing
   - **AC:** MetricCard renders with all states

2. Fetch KPI data
   - [ ] Call /api/dashboard from dashboard page
   - [ ] Handle loading state (skeletons)
   - [ ] Handle error state (retry button)
   - [ ] Display data in MetricCards
   - **AC:** Dashboard page shows real KPI data

3. Implement 6 KPI cards
   - [ ] Total Spend (Google + Meta)
   - [ ] Total Conversions
   - [ ] Avg ROAS (Meta)
   - [ ] Avg CPC (Google)
   - [ ] Avg CTR
   - [ ] Comparison vs last month
   - **AC:** All 6 cards display with correct formatting

### Phase 3.2: Charts (Recharts) (3 dias)

**Stories:**
1. Build ChartContainer organism
   - [ ] Create wrapper component for Recharts
   - [ ] Handle responsive sizing
   - [ ] Add loading state (skeleton)
   - [ ] Add error state (retry)
   - **AC:** ChartContainer renders correctly

2. Implement Spend Trend LineChart
   - [ ] Fetch daily spend data (last 30 days)
   - [ ] Create LineChart with 2 series (Google + Meta)
   - [ ] Add tooltip + legend
   - [ ] Add grid lines + axis labels
   - [ ] Test with different data ranges
   - **AC:** Chart displays correctly; interactive

3. Implement Conversions BarChart
   - [ ] Fetch conversion data by campaign
   - [ ] Create stacked BarChart
   - [ ] Color by platform (Google = blue, Meta = purple)
   - [ ] Add hover tooltips
   - [ ] Sort by highest conversions
   - **AC:** Chart displays correctly

4. Implement ROAS Trend LineChart (Meta only)
   - [ ] Fetch daily ROAS from Meta
   - [ ] Create LineChart
   - [ ] Mark threshold (1.0 = break-even)
   - [ ] Add reference line
   - **AC:** Chart displays correctly

### Phase 3.3: Campaign Table (2 dias)

**Stories:**
1. Build Table components
   - [ ] Create TableRow molecule
   - [ ] Create TableHeader with sort indicators
   - [ ] Create Pagination controls
   - [ ] Implement selection checkboxes (optional)
   - **AC:** Table components render correctly

2. Implement campaigns table
   - [ ] Call /api/campaigns from dashboard
   - [ ] Display 20 campaigns per page
   - [ ] Show: Name, Platform, Status, Spend, Conversions, ROAS/CPC
   - [ ] Clickable row for details (future)
   - [ ] Handle loading + error states
   - **AC:** Table displays data; pagination works

3. Implement sorting
   - [ ] Sort by spend (desc default)
   - [ ] Sort by conversions
   - [ ] Sort by date created
   - [ ] Persist sort in URL (deep linking)
   - **AC:** Sorting works; URL reflects sort state

4. Implement responsive table
   - [ ] Table scrolls horizontally on mobile
   - [ ] Hide non-critical columns on small screens
   - [ ] Test on iPhone + Android
   - **AC:** Table usable on mobile

### Phase 3.4: Filters & Deep Linking (2 dias)

**Stories:**
1. Build FilterBar molecule
   - [ ] Create date range picker (7d, 30d, custom)
   - [ ] Create account dropdown (Google/Meta/Both)
   - [ ] Create platform filter dropdown
   - [ ] Create search input (campaign name)
   - **AC:** FilterBar renders with all controls

2. Implement date range filter
   - [ ] Parse date range from URL params
   - [ ] Display date range in picker
   - [ ] Call API with start_date + end_date params
   - [ ] Refresh dashboard on change
   - [ ] Show "Last 7 days" label
   - **AC:** Date filtering works; URL updates

3. Implement account filter
   - [ ] Fetch connected accounts from /api/accounts/list
   - [ ] Populate dropdown
   - [ ] Filter campaigns by account_id
   - [ ] Persist in URL params
   - **AC:** Account filtering works

4. Implement search filter
   - [ ] Search by campaign name (client-side or API)
   - [ ] Filter table rows in real-time
   - [ ] Show "No results" if no matches
   - [ ] Clear search button
   - **AC:** Search works; updates table instantly

---

## Phase 4: Export & Performance Optimization (Week 7-8)

**Goal:** Export data; optimize performance to meet targets

**Deliverable:** CSV/PDF export working; Lighthouse 80+; <2s page load

### Phase 4.1: CSV Export (2 dias)

**Stories:**
1. Build export modal UI
   - [ ] Create modal with export options
   - [ ] Select period (same as dashboard filter)
   - [ ] Select metrics (checkboxes)
   - [ ] Select accounts (Google/Meta/Both)
   - [ ] Add download button
   - **AC:** Modal renders with all options

2. Implement CSV generation
   - [ ] Create /api/export/csv endpoint
   - [ ] Query campaigns + metrics for period
   - [ ] Format as CSV (headers + rows)
   - [ ] Handle large datasets (10,000+ rows)
   - [ ] Upload to S3
   - **AC:** Can generate CSV manually (test endpoint)

3. Connect export to frontend
   - [ ] POST to /api/export/csv from modal
   - [ ] Show loading state ("Generating...")
   - [ ] Receive S3 signed URL
   - [ ] Trigger browser download
   - [ ] Clear modal on success
   - **AC:** Export button works; CSV downloads

4. Test CSV export
   - [ ] Verify CSV opens in Excel
   - [ ] Verify formatting (headers, decimals)
   - [ ] Test with 0 data, 1000+ rows
   - [ ] Test special characters in names
   - **AC:** CSV exports correctly; opens in Excel

### Phase 4.2: PDF Export (2 dias)

**Stories:**
1. Implement PDF generation
   - [ ] Choose library (Puppeteer or ReportLab)
   - [ ] Create PDF template
   - [ ] Include KPI summary cards
   - [ ] Include charts (as images)
   - [ ] Include campaign table
   - **AC:** PDF can be generated

2. Create /api/export/pdf endpoint
   - [ ] Fetch report data
   - [ ] Generate PDF
   - [ ] Upload to S3
   - [ ] Return signed URL
   - **AC:** Endpoint works; PDF generates

3. Connect PDF export to frontend
   - [ ] Add PDF option in export modal
   - [ ] POST to /api/export/pdf
   - [ ] Show progress + loading state
   - [ ] Trigger download
   - **AC:** PDF export button works

4. Test PDF export
   - [ ] Verify PDF opens in reader
   - [ ] Verify charts render
   - [ ] Verify formatting + styling
   - [ ] Test with different date ranges
   - **AC:** PDF exports correctly

### Phase 4.3: Performance Optimization (2 dias)

**Stories:**
1. Frontend performance optimization
   - [ ] Code splitting: Lazy load chart components
   - [ ] Image optimization: Use next/image
   - [ ] Bundle analysis: Identify large dependencies
   - [ ] Minification: Verify TailwindCSS purge
   - [ ] Test Lighthouse score
   - **AC:** Lighthouse score >= 80

2. API performance optimization
   - [ ] Database query profiling: Identify slow queries
   - [ ] Add indexes if missing
   - [ ] Optimize N+1 queries
   - [ ] Enable query result caching (Redis)
   - [ ] Test API latency p95 < 500ms
   - **AC:** API calls return in < 500ms

3. Caching strategy optimization
   - [ ] Verify Redis cache hits (log hit rate)
   - [ ] Adjust TTL based on update frequency
   - [ ] Implement HTTP cache headers (max-age=3600)
   - [ ] Setup CDN cache for static assets
   - **AC:** Cache hit rate > 90%

4. Load testing
   - [ ] Test with 100 concurrent users
   - [ ] Test with 1000 concurrent users
   - [ ] Identify bottlenecks
   - [ ] Verify auto-scaling works
   - **AC:** Can handle 1000 users; API < 2s p95

### Phase 4.4: Mobile Responsiveness (1 dia)

**Stories:**
1. Test responsive design
   - [ ] Desktop (1920px) — full layout
   - [ ] Tablet (1024px) — sidebar collapsed
   - [ ] Mobile (375px) — single column
   - [ ] Verify touch targets >= 44px
   - [ ] Test on real devices (iPhone, Android)
   - **AC:** All breakpoints work; touch targets correct

2. Optimize mobile experience
   - [ ] Reduce chart complexity on mobile
   - [ ] Stack KPI cards vertically
   - [ ] Simplify table (hide non-critical columns)
   - [ ] Bottom sheet for modals (optional)
   - [ ] Test performance on 4G
   - **AC:** Mobile experience smooth; <5s on 4G

---

## Phase 5: Quality Assurance & Deployment (Week 9-10)

**Goal:** Comprehensive testing + production readiness

**Deliverable:** Production deployment; monitoring setup; 99.5% uptime SLA

### Phase 5.1: Automated Testing (2 dias)

**Stories:**
1. Unit tests
   - [ ] Test utility functions (formatting, calculations)
   - [ ] Test React components (atoms + molecules)
   - [ ] Test Express service classes
   - [ ] Coverage target: >= 80%
   - **AC:** `npm test` passes; coverage reports generated

2. Integration tests
   - [ ] Test login flow (OAuth callback)
   - [ ] Test data sync pipeline
   - [ ] Test export flow
   - [ ] Test API error scenarios
   - **AC:** Integration tests pass

3. End-to-end tests (Cypress)
   - [ ] Test login → dashboard → filter → export
   - [ ] Test different account types (Google + Meta)
   - [ ] Test error scenarios
   - [ ] Test on multiple browsers
   - **AC:** E2E tests pass; CI runs them on PR

### Phase 5.2: Security & Compliance (1 dia)

**Stories:**
1. Security audit
   - [ ] Review OAuth token storage (encryption)
   - [ ] Verify CORS + CSRF protection
   - [ ] Check for XSS vulnerabilities
   - [ ] Verify rate limiting
   - [ ] Check for SQL injection (Prisma protects)
   - **AC:** Security audit passes; no critical issues

2. Data protection
   - [ ] Verify HTTPS everywhere
   - [ ] Verify cookies are HTTP-only + Secure
   - [ ] Check S3 bucket policies (no public access)
   - [ ] Verify environment variables not in code
   - **AC:** Data protection verified

3. Privacy compliance (optional MVP)
   - [ ] Privacy policy page
   - [ ] Cookie consent banner
   - [ ] Data deletion flow (GDPR)
   - **AC:** Privacy features implemented

### Phase 5.3: Documentation & Knowledge Transfer (1 dia)

**Stories:**
1. Create developer documentation
   - [ ] README: Setup + local development
   - [ ] API documentation (endpoints, auth, examples)
   - [ ] Architecture decisions (ADRs)
   - [ ] Deployment guide
   - [ ] Troubleshooting guide
   - **AC:** Docs are complete + accessible

2. Create user documentation
   - [ ] Getting started guide
   - [ ] Feature walkthrough (dashboard, filters, export)
   - [ ] FAQ
   - [ ] Video tutorials (optional)
   - **AC:** Docs are clear + helpful

### Phase 5.4: Production Deployment & Monitoring (1 dia)

**Stories:**
1. Deploy to production
   - [ ] Setup production database (managed PostgreSQL)
   - [ ] Setup production Redis cluster
   - [ ] Setup production S3 bucket
   - [ ] Deploy frontend to Vercel (auto on main branch)
   - [ ] Deploy backend to Railway/Render
   - [ ] Setup CDN (Vercel edge)
   - **AC:** App accessible at bellfone-dash.vercel.app

2. Setup monitoring + alerting
   - [ ] Error tracking (Sentry)
   - [ ] Performance monitoring (Datadog / New Relic)
   - [ ] Uptime monitoring (UptimeRobot)
   - [ ] Custom dashboards (Grafana)
   - [ ] Alert rules (error rate, latency, uptime)
   - **AC:** Dashboard shows all metrics

3. Setup backups + disaster recovery
   - [ ] Daily PostgreSQL backups
   - [ ] 30-day retention
   - [ ] Test backup restoration
   - [ ] Document RTO (1 hour) + RPO (15 min)
   - **AC:** Backup process verified

4. Verify production readiness
   - [ ] Load test (1000 concurrent users)
   - [ ] Smoke tests pass
   - [ ] Monitoring alerts working
   - [ ] Deployment workflow smooth
   - [ ] Rollback plan documented
   - **AC:** Ready for GA launch

---

## Dependencies & Sequencing

```
Phase 1: Foundation & Auth
├── Phase 1.1 (Project Setup) [3d]
├── Phase 1.2 (Database) [2d] — depends on 1.1
├── Phase 1.3 (NextAuth) [3d] — depends on 1.1, 1.2
└── Phase 1.4, 1.5 (Layout & Auth Flow) [4d] — depends on 1.1, 1.3

Phase 2: Data Integration
├── Phase 2.1 (Google Ads API) [3d] — depends on Phase 1
├── Phase 2.2 (Meta Ads API) [3d] — parallel with 2.1
├── Phase 2.3 (BullMQ Jobs) [2d] — depends on 2.1, 2.2
└── Phase 2.4 (API Endpoints) [2d] — depends on 2.1, 2.2, 2.3

Phase 3: Dashboard UI
├── Phase 3.1 (KPI Cards) [2d] — depends on Phase 2
├── Phase 3.2 (Charts) [3d] — depends on Phase 2
├── Phase 3.3 (Table) [2d] — depends on Phase 2
└── Phase 3.4 (Filters) [2d] — depends on 3.1, 3.2, 3.3

Phase 4: Export & Optimization
├── Phase 4.1 (CSV Export) [2d] — depends on Phase 3
├── Phase 4.2 (PDF Export) [2d] — depends on Phase 3
├── Phase 4.3 (Performance) [2d] — depends on 3, 4.1, 4.2
└── Phase 4.4 (Mobile) [1d] — depends on 3, 4

Phase 5: QA & Deployment
├── Phase 5.1 (Testing) [2d] — depends on Phase 4
├── Phase 5.2 (Security) [1d] — parallel with 5.1
├── Phase 5.3 (Documentation) [1d] — parallel with 5.1
└── Phase 5.4 (Production) [1d] — depends on all
```

**Critical Path:** 26 working days (~5-6 weeks)

---

## Estimation Summary

| Phase | Stories | Days | Person-Days |
|-------|---------|------|------------|
| **1: Foundation** | 12 | 10 | 10 |
| **2: Data Integration** | 8 | 10 | 10 |
| **3: Dashboard UI** | 8 | 9 | 9 |
| **4: Export & Optimization** | 10 | 7 | 7 |
| **5: QA & Deployment** | 8 | 5 | 5 |
| **TOTAL** | **46** | **41** | **41** |

**Assumptions:**
- 1 developer (full-time)
- 8 hours/day
- No unexpected blockers
- Can parallelize independent tasks

**Risks & Buffers:**
- API integration issues: +2-3 days
- Performance optimization: +1-2 days
- Security review findings: +1 day

**Total with Buffer:** 45-50 days (~9-10 weeks)

---

## Quality Gates

**Phase Completion Criteria:**

| Phase | Gate | Criteria |
|-------|------|----------|
| **1** | GO/NO-GO | Login works; session persists; no JS errors |
| **2** | GO/NO-GO | Real data fetches; displayed in dashboard; metrics correct |
| **3** | GO/NO-GO | Charts render; filters work; UI responsive; looks good |
| **4** | GO/NO-GO | Export works (CSV + PDF); performance >= targets |
| **5** | GO/NO-GO | Tests pass; monitoring working; ready for production |

**Approval Path:**
- @dev implements → @qa tests → @architect reviews → @pm approves → deploy

---

## Rollout Strategy

**Staging Deployment:** After Phase 4.3 (performance optimization)
- 1 week in staging with internal testing
- Performance metrics validation
- Security audit

**Production Deployment:** After Phase 5.4 completion
- Gradual rollout (if possible via feature flags)
- Canary deployment: 10% traffic initially
- Monitor error rate + latency
- Full rollout after 24h if stable

**Post-Launch:**
- 24/7 monitoring for first week
- Daily standup (bug fixes + optimization)
- Weekly retrospective
- Monthly product reviews (usage metrics, NPS)

---

**Next:** @sm drafts detailed user stories from this plan

---

*Implementation Plan for Bellfone-Dash*
*Generated by Aria (Architect) | 2026-03-26*
