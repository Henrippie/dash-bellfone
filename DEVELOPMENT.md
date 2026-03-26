# Bellfone Dash - Development Guide

## 🚀 Quick Start

### Option 1: Run Everything (Recommended)
```bash
npm run dev:full
```

This starts:
- **Frontend**: http://localhost:3001 (Next.js)
- **Backend**: http://localhost:4000 (Express)
- **Database**: PostgreSQL on localhost:5433 (Docker)
- **Cache**: Redis on localhost:6379 (Docker)

### Option 2: Run with Shell Script
```bash
./start-dev.sh
```

Automatically checks and starts Docker containers if needed.

### Option 3: Run Services Separately
```bash
# Terminal 1: Frontend
npm run dev

# Terminal 2: Backend
npm run backend:dev

# Terminal 3: Database (optional - only if Docker not running)
docker-compose up
```

## 📱 Access the Application

| Service | URL | Purpose |
|---------|-----|---------|
| Login Page | http://localhost:3001/login | OAuth login UI |
| Dashboard | http://localhost:3001 | Main app (redirects to login) |
| Backend Health | http://localhost:4000/health | API health check |
| Prisma Studio | Run `npm run db:studio` | Database GUI |

## 🏗️ Project Structure

```
bellfone-dash/
├── app/                    # Next.js app directory
│   ├── login/             # Login page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page (redirects to /login)
│   └── globals.css        # Global styles
│
├── components/
│   ├── atoms/             # Base components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Badge.tsx
│   │   ├── Icon.tsx
│   │   └── Text.tsx
│   ├── molecules/         # Component combinations
│   ├── organisms/         # Complex UI sections
│   └── templates/         # Page layouts
│
├── lib/
│   ├── prisma.ts         # Prisma client singleton
│   └── ...               # Utilities
│
├── prisma/
│   ├── schema.prisma     # Database schema
│   └── migrations/       # Database migrations
│
├── backend/              # Express.js backend
│   ├── src/
│   │   └── index.ts      # Server entry point
│   ├── dist/             # Compiled output
│   └── package.json
│
├── docker-compose.yml    # PostgreSQL + Redis
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS config
└── tsconfig.json         # TypeScript config
```

## 🛠️ Available Commands

### Development
```bash
npm run dev              # Frontend only (port 3001)
npm run dev:full        # Frontend + Backend
npm run backend:dev     # Backend only (port 4000)
```

### Building
```bash
npm run build           # Build Next.js app
npm run backend:build   # Build Express backend
```

### Database
```bash
npm run db:migrate      # Create/run migrations
npm run db:push         # Push schema to database
npm run db:studio       # Open Prisma Studio GUI
```

### Code Quality
```bash
npm run lint            # ESLint
npm run typecheck       # TypeScript validation
```

## 🐳 Docker Services

Start containers:
```bash
docker-compose up -d
```

Stop containers:
```bash
docker-compose down
```

View logs:
```bash
docker-compose logs -f postgres   # PostgreSQL logs
docker-compose logs -f redis      # Redis logs
```

## 📊 Database Connection

**Connection String:**
```
postgresql://bellfone:dev_password@localhost:5433/bellfone_db
```

**Database Tables:**
- `users` - User accounts
- `oauth_tokens` - OAuth2 tokens (Google, Meta)
- `connected_accounts` - Linked ad accounts
- `campaigns` - Campaign data
- `campaign_metrics` - Daily metrics

**Access with Prisma Studio:**
```bash
npm run db:studio
```

## 🔧 Environment Variables

**Frontend (.env):**
```
DATABASE_URL="postgresql://bellfone:dev_password@localhost:5433/bellfone_db?schema=public"
```

**Backend (.env.local):**
```
PORT=4000
NODE_ENV=development
DATABASE_URL=postgresql://bellfone:dev_password@localhost:5433/bellfone_db
REDIS_URL=redis://localhost:6379
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on specific port
lsof -i :3001  # Check what's using port 3001
kill -9 <PID>  # Kill the process

# Or use different port
npm run dev -- -p 3002
```

### Docker Issues
```bash
# Stop all containers
docker-compose down -v

# Restart fresh
docker-compose up -d
```

### Database Connection Failed
```bash
# Check if PostgreSQL is running
docker-compose ps

# View PostgreSQL logs
docker-compose logs postgres

# Recreate containers
docker-compose down -v
docker-compose up -d
```

### Prisma Issues
```bash
# Regenerate Prisma client
npx prisma generate

# Reset database
npx prisma migrate reset  # ⚠️ WARNING: Deletes all data
```

## 📚 Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Frontend | Next.js | 14.2.35 |
| UI Library | React | 18.3.1 |
| Styling | TailwindCSS | 3.4.0 |
| Backend | Express.js | 5.2.1 |
| Database | PostgreSQL | 15-alpine |
| Cache | Redis | 7-alpine |
| ORM | Prisma | 7.5.0 |
| Language | TypeScript | 6.0.2 |

## 📖 Next Steps

- [ ] Phase 1.3: Configure NextAuth.js v5
- [ ] Phase 1.3.2: Register Google OAuth2 credentials
- [ ] Phase 1.3.3: Register Meta OAuth2 credentials
- [ ] Phase 1.4: Build more UI components (Header, Sidebar, Layout)
- [ ] Phase 1.5: Implement authentication flows

## 📝 Notes

- Frontend runs on **port 3001** (not 3000) to avoid conflicts
- Backend runs on **port 4000**
- PostgreSQL runs on **port 5433** (not 5432) to avoid local PostgreSQL conflicts
- All services are configured in `docker-compose.yml`
- No environment variables need to be set manually - they're pre-configured

---

For more information, see the main README.md
