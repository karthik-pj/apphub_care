# CareFlow Systems Platform

## Overview

CareFlow Systems is a healthcare CRM/SaaS platform serving as the entry point to a suite of 8 interconnected healthcare apps (CareBuild, CareSet, CareView, CareAlert, CareLog, CarePath, CareOrg, CareAPI). The platform provides authentication, a dashboard with app cards, an admin panel for user management with activity tracking, feature access controls, and usage-based billing preparation. Multi-language support covers German, English, French, Spanish, and Italian.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

- **Exportable Design System** (`client/src/stylesheet/`): Complete reusable stylesheet folder with Logo, colors, ThemeProvider (day/night), LanguageSelector, UserMenu, CopyRight, version mechanism, and shared styles. Integrated into dashboard and wrapped in App.tsx ThemeProvider. All components accept `variant="glass"|"default"` for use on gradient vs plain backgrounds.
- **NDA Signing Flow**: Non-admin users must sign a 4-page Mutual NDA before accessing the platform. The `/nda` page shows contracting party details form (first name, last name, company), 4 pages of NDA content with initials required per page, and a final signature + acceptance step. Admin users bypass NDA entirely. `useNdaGate` hook in Router checks auth state before querying `/api/nda/status` to prevent cache bypass. Login invalidates NDA status cache.
- **Dashboard Circle Sizing**: App circles enlarged to 27% container size (from 24%), overall container increased to 560px (from 480px), reduced vertical spacing below the circular arrangement.
- **App Configs & Hover Tooltips**: Dashboard app circles show rich hover tooltips with descriptions, use cases, page links, and datasheet links fetched from the `app_configs` database table via `/api/apps`
- **Admin App Management**: New page at `/admin/apps` for editing app details (name, subtitle, description, use cases, page URL, datasheet URL, brand color). Accessible via "Apps" button in dashboard header for admin users.
- **Datasheet Viewer**: View-only datasheet page at `/datasheet/:appId` with watermark overlay (CareFlow logo, user email, "Strictly Confidential" text) using iframe with sandbox restrictions
- **Activity Tracking**: `useActivityTracker` hook integrated at App.tsx Router level, auto-logs page visits with duration to `/api/activity`
- **Admin Navigation**: Dashboard header shows "Admin" and "Apps" buttons for admin-role users
- **Admin Panel**: User Management (list/create/edit/delete users) and User Detail pages (activity timeline, usage stats, feature toggles for 8 apps)
- **Role-based Access**: Admin routes protected via `requireAdmin` middleware; dashboard conditionally shows admin navigation
- **i18n**: Full translation system with localStorage persistence for login, dashboard, and admin pages (DE, EN, FR, ES, IT)
- **Design**: AA Stetica Medium font for branding, pure CSS gradient background, responsive logo scaling, brand colors #2e5cbf / #008ed3

## System Architecture

### Frontend
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side router) — not React Router
- **State/Data Fetching**: TanStack React Query for server state management
- **Forms**: React Hook Form with Zod validation via `@hookform/resolvers`
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode support)
- **UI Components**: shadcn/ui component library (new-york style) built on Radix UI primitives. Components live in `client/src/components/ui/`
- **Animations**: Framer Motion (used in the circular app arrangement component)
- **Fonts**: DM Sans, Playfair Display, Fira Code, Geist Mono, AA Stetica Medium (loaded from Google Fonts / CDN)
- **Build Tool**: Vite with React plugin
- **Path Aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`, `@assets/` maps to `attached_assets/`
- **i18n**: Custom translation system in `client/src/lib/i18n.ts` with localStorage persistence

### Backend
- **Runtime**: Node.js with TypeScript (via tsx)
- **Framework**: Express 5
- **API Pattern**: REST API under `/api/` prefix. Routes defined in `server/routes.ts`
- **Authentication**: Session-based auth using `express-session` with PostgreSQL session store (`connect-pg-simple`). Password hashing uses Node's built-in `scrypt` with random salts
- **Authorization**: Role-based access control (admin/user roles). Admin routes protected with `requireAdmin` middleware
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` — shared between client and server for type safety
- **Database Schema Management**: `drizzle-kit push` (no migration files needed for dev)
- **Seeding**: `server/seed.ts` seeds a demo admin user on startup

### Database Schema
- **users**: id, username, password, displayName, role (admin/user), status, createdAt, lastLoginAt
- **activity_logs**: id, userId, action, appId, route, durationSeconds, metadata (jsonb), createdAt
- **feature_access**: id, userId, appId, enabled, grantedAt, grantedBy
- **app_configs**: appId (PK), name, subtitle, description, useCases (newline-separated), pageUrl, datasheetUrl, color, updatedAt

### Project Structure
```
client/           → React frontend (Vite)
  src/
    components/   → App components + shadcn/ui components
    pages/        → Route pages (login, dashboard, admin-users, admin-user-detail, admin-apps, datasheet-viewer, not-found)
    hooks/        → Custom React hooks (use-activity-tracker, use-toast, etc.)
    lib/          → Utilities (queryClient, cn helper, i18n)
server/           → Express backend
  index.ts        → Server entry point
  routes.ts       → API route definitions (auth, admin, activity endpoints)
  storage.ts      → Database access layer (IStorage interface)
  auth.ts         → Password hashing/comparison
  seed.ts         → Database seeding (demo admin user)
  db.ts           → Drizzle/PostgreSQL connection
  vite.ts         → Vite dev server middleware
  static.ts       → Production static file serving
shared/           → Shared code between client and server
  schema.ts       → Drizzle table definitions + Zod schemas
migrations/       → Drizzle migration output directory
attached_assets/  → Design assets and reference files
script/           → Build scripts
```

### Key Design Decisions

1. **Shared Schema**: The `shared/` directory contains Drizzle table definitions and Zod validation schemas used by both frontend and backend, ensuring type consistency across the stack.

2. **Storage Interface Pattern**: `server/storage.ts` defines an `IStorage` interface with a `DatabaseStorage` implementation. This abstraction allows swapping storage backends if needed.

3. **Session-based Auth (not JWT)**: Uses server-side sessions stored in PostgreSQL. The session secret defaults to a hardcoded value but should use `SESSION_SECRET` env var in production.

4. **Single Server Architecture**: In development, Vite runs as middleware inside Express. In production, Express serves the pre-built static files from `dist/public/`.

5. **Build Process**: Custom build script (`script/build.ts`) uses Vite for the frontend and esbuild for the server, bundling select dependencies to reduce cold start times.

6. **Activity Tracking**: Client-side `useActivityTracker` hook logs page visits and duration using `navigator.sendBeacon` for beforeunload events. Server-side activity logging for login events.

7. **Feature Access**: Toggle-based per-user feature access for the 8 healthcare apps, manageable from admin user detail page.

## Demo Credentials

- Email: demo@careflow.com
- Password: CareFlow2024!
- Role: admin

## External Dependencies

### Database
- **PostgreSQL** — Required. Connection via `DATABASE_URL` environment variable
- Used for application data (users, activity_logs, feature_access tables) and session storage

### Environment Variables
- `DATABASE_URL` — PostgreSQL connection string (required)
- `SESSION_SECRET` — Session encryption key (optional, has default fallback)

### Key NPM Packages
- `drizzle-orm` + `drizzle-kit` — ORM and schema management
- `express-session` + `connect-pg-simple` — Session management with PG store
- `framer-motion` — Animations (circular app arrangement)
- `wouter` — Client-side routing
- `@tanstack/react-query` — Server state management
- `react-hook-form` + `zod` — Form handling and validation
- Full shadcn/ui component set via Radix UI primitives

### Replit-specific
- `@replit/vite-plugin-runtime-error-modal` — Runtime error overlay
- `@replit/vite-plugin-cartographer` — Dev tooling (dev only)
- `@replit/vite-plugin-dev-banner` — Dev banner (dev only)
