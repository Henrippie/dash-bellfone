# Bellfone-Dash

**Unified Google Ads + Meta Ads Dashboard**

Bellfone-Dash is a minimalista web dashboard for real-time consolidation of metrics from Google Ads and Meta Ads, enabling marketing professionals to monitor campaign performance across multiple platforms in one place.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ ([download](https://nodejs.org/))
- npm 9+ (comes with Node.js)

### Installation

```bash
# Clone repository (already done)
cd bellfone-dash

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000 in your browser
```

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Create production build
- `npm run start` - Start production server
- `npm run lint` - Run ESLint to check code style
- `npm run typecheck` - Run TypeScript type checker

## 📁 Project Structure

```
bellfone-dash/
├── app/                      # Next.js app directory
│   ├── (auth)/              # Auth pages (login, callback)
│   ├── (dashboard)/         # Dashboard pages
│   ├── api/                 # API routes
│   ├── globals.css          # Global styles + Tailwind imports
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/              # React components (Atomic Design)
│   ├── atoms/               # Base components (Button, Input, Badge, Icon, Text)
│   ├── molecules/           # Combinations (MetricCard, FormField, SearchBar, TableRow)
│   ├── organisms/           # Complex sections (Header, Sidebar, DashboardGrid, ChartContainer)
│   └── templates/           # Page layouts (DashboardLayout)
├── lib/                     # Utility functions and configurations
├── hooks/                   # Custom React hooks
├── types/                   # TypeScript type definitions
├── docs/                    # Project documentation
│   ├── PRD.md              # Product Requirements Document
│   ├── ARCHITECTURE.md      # Full-stack architecture
│   ├── IMPLEMENTATION_PLAN.md # Implementation roadmap
│   ├── DESIGN_SYSTEM.md    # UI/UX design system
│   ├── COMPONENT_SPECS.md  # Component specifications
│   └── EPIC.md             # Epic structure and stories
├── package.json            # Project dependencies
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
├── .eslintrc.json          # ESLint configuration
├── .prettierrc.json        # Prettier configuration
└── next.config.js          # Next.js configuration
```

## 🎨 Design System

Bellfone-Dash follows **Atomic Design methodology**:

- **Atoms**: Base components (Button, Input, Badge, Icon, Text)
- **Molecules**: Simple combinations (MetricCard, FormField, SearchBar, TableRow)
- **Organisms**: Complex sections (Header, Sidebar, DashboardGrid, ChartContainer)
- **Templates**: Page layouts (DashboardLayout)
- **Pages**: Specific page instances

See `docs/DESIGN_SYSTEM.md` for complete design specifications.

## 🏗️ Technology Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 14, React 18, TypeScript 5.3 |
| **Styling** | TailwindCSS v3, PostCSS, Autoprefixer |
| **Linting** | ESLint, Prettier |
| **Backend** | Express.js, Node.js (Phase 2) |
| **Database** | PostgreSQL, Prisma ORM (Phase 2) |
| **Cache** | Redis (Phase 2) |
| **Auth** | NextAuth.js, OAuth2 (Phase 2) |

## 📚 Documentation

- **PRD.md**: Product vision, requirements, personas, success metrics
- **ARCHITECTURE.md**: Complete system architecture, tech stack, data flows
- **IMPLEMENTATION_PLAN.md**: 5-phase implementation roadmap with 46 stories
- **DESIGN_SYSTEM.md**: UI/UX principles, colors, typography, components
- **COMPONENT_SPECS.md**: Detailed component specifications with TypeScript interfaces
- **EPIC.md**: Epic structure breaking down work into stories

## 🔧 Development Workflow

### Phase 1: Foundation & Authentication (Week 1-2)
- [x] Next.js 14 + TypeScript setup
- [ ] Express backend setup
- [ ] PostgreSQL + Redis setup
- [ ] GitHub Actions CI/CD
- [ ] NextAuth.js configuration
- [ ] Frontend layout components

### Phase 2: Data Integration (Week 3-4)
- Google Ads API integration
- Meta Ads API integration
- Background job synchronization
- API endpoints

### Phase 3: Dashboard UI (Week 5-6)
- KPI cards and metrics
- Charts and visualizations
- Campaign table
- Filters and sorting

### Phase 4: Export & Optimization (Week 7-8)
- CSV export
- PDF export
- Performance optimization
- Mobile responsiveness

### Phase 5: QA & Production (Week 9-10)
- Testing (unit, integration, E2E)
- Security audit
- Monitoring setup
- Production deployment

## 📝 Development Standards

### Code Style

- **Formatting**: Prettier (auto-format on save)
- **Linting**: ESLint (run before commit)
- **Type Safety**: TypeScript strict mode
- **Component Naming**: PascalCase
- **File Organization**: Atomic Design pattern

### Before Committing

```bash
# Run linting
npm run lint

# Run type checking
npm run typecheck

# Build verification
npm run build
```

### Git Workflow

- Create feature branch: `git checkout -b feature/1.1.1-story-name`
- Commit with conventional message: `feat: implement story name`
- Push to remote (use @github-devops agent)
- Create Pull Request via GitHub

## 🚨 Getting Help

- See `docs/ARCHITECTURE.md` for system design
- See `docs/DESIGN_SYSTEM.md` for UI specifications
- See `docs/IMPLEMENTATION_PLAN.md` for task breakdown

## 📊 Project Status

**Current Phase**: Phase 1 - Foundation & Authentication
**Started**: March 26, 2026
**Status**: In Progress

---

**Next Steps**: Install dependencies with `npm install`, then start development server with `npm run dev`
