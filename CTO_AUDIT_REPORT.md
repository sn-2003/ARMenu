# MenuAR — CTO Technical Audit & Redesign Blueprint

> **Author:** Acting Founding CTO  
> **Date:** March 2026  
> **Status:** Comprehensive Engineering Audit  
> **Target:** Production-Ready SaaS for 10 → 100,000+ Restaurants

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Current Architecture Analysis](#2-current-architecture-analysis)
3. [Strengths & Weaknesses](#3-strengths--weaknesses)
4. [Redesign: SaaS-Ready Architecture](#4-redesign-saas-ready-architecture)
5. [Professional Folder Structure](#5-professional-folder-structure)
6. [Code Organization Plan](#6-code-organization-plan)
7. [Component Architecture](#7-component-architecture)
8. [Backend Review](#8-backend-review)
9. [Database Design](#9-database-design)
10. [Startup Readiness Checklist](#10-startup-readiness-checklist)
11. [Implementation Roadmap](#11-implementation-roadmap)
12. [Refactoring Plan](#12-refactoring-plan)
13. [Industry Best Practices Comparison](#13-industry-best-practices-comparison)
14. [Architecture Diagrams](#14-architecture-diagrams)
15. [Engineering Handbook](#15-engineering-handbook)

---

## 1. Executive Summary

### Current State
MenuAR is a functional MVP that demonstrates smart QR menus with mood-based browsing, recommendation rails, AR previews, and cart functionality. It works for a demo. It would fail at scale.

### Core Problems
| Problem | Severity | Impact |
|---------|----------|--------|
| No frontend framework | Critical | Impossible to maintain at scale |
| Duplicate schemas/seeds | High | Divergent code, data corruption risk |
| No authentication | Critical | Zero security, no tenant isolation |
| Per-restaurant HTML pages | High | O(n) maintenance, cannot scale beyond 10 |
| No TypeScript | High | Fragile code, poor DX, onboarding friction |
| No testing | Critical | Deploying blind, regression guaranteed |
| API inconsistency | Medium | Frontend must handle both formats |
| No caching | High | Every request hits DB, latency at scale |
| No CI/CD | High | Manual deploys, no safety net |
| No monitoring | Medium | Blind in production |
| No rate limiting | High | Vulnerable to abuse |

### The Verdict
This is a promising **college project** that needs systematic professionalization. The UX concepts are solid. The engineering needs a complete rewrite with modern stack choices.

**Estimated effort to production-ready SaaS:** 3-4 months with 2 senior engineers + 1 designer.

---

## 2. Current Architecture Analysis

### 2.1 Overall Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        FRONTEND                             │
│                                                             │
│  index.html (Pitch)  │  beer-cafe-menu.html  │  admin.html │
│  thamel-menu.html    │  guftagu-menu.html    │  etc...     │
│                                                             │
│  (Vanilla HTML/CSS/JS — No framework, No components)       │
└─────────────────────────┬───────────────────────────────────┘
                          │ fetch()
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                      BACKEND (DUAL)                          │
│                                                             │
│  backend/server.js (Express)    │  api/ (Vercel Serverless) │
│  routes/api.js                  │  api/menu/[id].js         │
│                                 │  api/restaurants/...      │
│  (Local Node/Express)           │  (Vercel Edge Functions)  │
└─────────────────────────┬───────┴─────────────┬─────────────┘
                          │                     │
                          ▼                     ▼
┌─────────────────────────────────────────────────────────────┐
│                      PRISMA CLIENTS (DUAL)                   │
│                                                             │
│  backend/db.js          │      lib/prisma.js                │
│  (used by Express)      │      (used by Vercel routes)      │
└─────────────────────────┬───────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                      DATABASE (SINGLE)                       │
│                                                             │
│  PostgreSQL via Prisma                                      │
│  Tables: restaurants, categories, dishes                    │
│  No users, no orders, no analytics, no audit                │
└─────────────────────────────────────────────────────────────┘
```

### 2.2 Data Flow

```
User scans QR Code → Opens beer-cafe-menu.html
  → JS fetches GET /api/menu/{restaurantId}
    → Express route handler (or Vercel function)
      → Prisma query: findMany categories with include dishes
        → PostgreSQL
      ← Returns JSON array of categories with nested dishes
    ← Frontend renders cards, rails, tabs
  → User taps dish → openModel() → modal with image
  → User taps AR → launchAR() → model-viewer with .glb
  → Cart stored in localStorage
```

### 2.3 State Management
- **No global state.** Each page manages its own state.
- Cart stored in `localStorage` — per-browser, not per-user.
- Dish view tracking via `localStorage` — per-browser.
- Mood filter state: in-memory variable.
- Cart open/close: inline toggle.

### 2.4 Authentication
**None.** Zero. The `admin.html` page has no login. Anyone who finds the URL can view/edit all restaurant data.

### 2.5 API Design Issues
1. **Inconsistent Responses:** Local Express returns `[{id, name, dishes}]` but Vercel route returns `{restaurant: {...}, menu: [...]}`
2. **No Pagination:** `/api/menu/:restaurantId` returns ALL dishes. A restaurant with 500 dishes gets a single massive payload.
3. **No Caching Headers:** No ETag, no Last-Modified, no Cache-Control.
4. **No Validation:** No request schema validation, no type coercion, no sanitization.
5. **Snake_case in API but camelCase in Prisma:** `size_variant` vs `sizeVariant` — manual mapping required.

---

## 3. Strengths & Weaknesses

### 3.1 Strengths ✅

| Strength | Why It Matters |
|----------|----------------|
| **Visual UI Design** | The dark theme, mood chips, rails, and card designs are genuinely impressive for a vanilla JS project |
| **Mood-Based Discovery** | Great UX pattern — categorizing by intent rather than menu section |
| **Progressive Dish Loading** | "Show more" pattern prevents DOM bloat |
| **AR Integration** | model-viewer integration works and provides a differentiator |
| **Cart Recommendations** | PAIRING_MAP-based suggestions show understanding of upsell mechanics |
| **Responsive Design** | Works well on mobile, which is the primary use case |
| **Prisma ORM Choice** | Good technology choice — type-safe queries, migrations |
| **QR Code Generation** | Built-in for desktop viewing |

### 3.2 Weaknesses ❌

| Weakness | Severity | Why It Hurts |
|----------|----------|--------------|
| **No Frontend Framework** | Critical | Every new feature requires hand-rolled DOM manipulation. State management is ad-hoc. Onboarding new devs is slow. |
| **Duplicate Schemas** | High | `prisma/schema.prisma` and `backend/prisma/schema.prisma` can diverge. Two seed files mean inconsistent data. |
| **Per-Restaurant HTML Files** | Critical | 10 restaurants = 10 HTML files. 1,000 restaurants = 1,000 files. Impossible. |
| **No TypeScript** | High | No type safety means runtime errors that could be caught at compile time. Poor IDE support. |
| **No Authentication** | Critical | Anyone can access admin panel. No user isolation. No tenant security. |
| **No Testing** | Critical | No unit tests, no integration tests, no E2E tests. Cannot refactor safely. |
| **Hardcoded MOOD_MAP** | Medium | Mood-to-dish mapping is hardcoded in JS. Should be configurable per restaurant. |
| **Hardcoded PAIRING_MAP** | Medium | Pairing suggestions hardcoded. Should be data-driven. |
| **API Inconsistency** | Medium | Two backends returning different shapes — confusion and bug potential. |
| **No Error Boundaries** | Medium | One JS error can break the entire menu page. |
| **Cart is LocalStorage Only** | Medium | Cart doesn't persist across devices. No server-side cart. |
| **No Analytics** | High | No server-side tracking. Only basic localStorage view counts. |
| **No Rate Limiting** | High | API is unprotected. Easy to DDoS or scrape. |
| **No CI/CD Pipeline** | High | Deployments are manual and risky. |
| **No Monitoring** | High | No error tracking, no performance monitoring, no uptime alerts. |
| **No Logging Strategy** | Medium | Only console.log with no levels, no structured logging. |
| **No Environment Separation** | Medium | No clear dev/staging/prod strategy. |

### 3.3 Code Smells

1. **Magic Strings Everywhere:** `'after-work'`, `'catch-up'`, `'party'` appear in MOOD_MAP, HTML data attributes, CSS classes — no constants.
2. **Script Tag in HTML:** ~500 lines of JS directly in `beer-cafe-menu.html` — impossible to test.
3. **Two Prisma Clients:** `backend/db.js` and `lib/prisma.js` both create PrismaClient instances.
4. **Two Schemas:** `prisma/schema.prisma` has `directUrl` while `backend/prisma/schema.prisma` doesn't.
5. **Promise.all Without Error Handling:** `admin.html` uses `Promise.all` for menu fetches but doesn't handle partial failures gracefully.
6. **No Input Sanitization:** Prices passed as strings, no validation on numeric fields.
7. **CSS: display:none Grid:** `features-grid` has duplicate with `style="display:none"` hiding old content.
8. **onclick in HTML:** Event handlers attached via HTML attributes (security risk with CSP).
9. **escapeHtml Rolled by Hand:** Should be a library or framework built-in.
10. **FALLBACK_RESTAURANT_ID = 1:** Hardcoded fallback assumes restaurant 1 always exists.

---

## 4. Redesign: SaaS-Ready Architecture

### 4.1 Technology Stack Recommendation

| Layer | Technology | Why |
|-------|-----------|-----|
| **Frontend Framework** | Next.js 14 (React, App Router) | SSR for SEO, RSC for performance, file-based routing, built-in API routes |
| **Type Safety** | TypeScript | Non-negotiable for a SaaS codebase |
| **Styling** | Tailwind CSS | Utility-first, consistent design system, small bundles |
| **State Management** | Zustand + React Query | Zustand for client state, React Query for server state/caching |
| **Backend** | Next.js API Routes + TRPC | End-to-end type safety, no API inconsistency |
| **Database ORM** | Prisma (keep) | Already using it — good choice. Upgrade to latest. |
| **Database** | PostgreSQL (keep) | Proven, scalable, great ecosystem |
| **Auth** | NextAuth.js / Clerk | Social login, magic links, multi-tenant ready |
| **Caching** | Redis (Upstash) | Session cache, menu cache, rate limiting counters |
| **CDN** | Cloudflare + Image Optimization | Static assets, 3D models, optimized images |
| **File Storage** | AWS S3 / Cloudflare R2 | 3D models, restaurant images, logos |
| **Queue/Jobs** | BullMQ + Redis | Background tasks: PDF parsing, image processing, analytics |
| **Monitoring** | Sentry + Datadog/PostHog | Error tracking, performance, product analytics |
| **CI/CD** | GitHub Actions | Tests, lint, build, deploy |
| **Testing** | Vitest + Playwright | Unit tests + E2E |
| **API Protocol** | tRPC | End-to-end type safety between frontend and backend |

### 4.2 Multi-Tenancy Strategy

**Chosen Model: Row-Level Isolation (Row-Level Tenancy)**

```
Table: restaurants
  - id (PK)
  - tenant_id (UUID, unique per restaurant)
  - name, slug, etc.

All data tables include restaurant_id FK.
Queries ALWAYS filter by restaurant_id (or tenant_id).
```

**Why Row-Level over Database-Per-Tenant:**
- Single database is simpler to operate at 1,000-10,000 restaurants
- Shared infrastructure = lower cost per tenant
- Easier to manage migrations
- PostgreSQL Row-Level Security (RLS) can enforce tenant isolation at DB level

**When to reconsider Database-Per-Tenant:**
- At 10,000+ restaurants with strict compliance requirements
- If any tenant has GDPR "right to deletion" that would be complex with shared tables

### 4.3 Caching Strategy

```
┌─────────────┐     ┌─────────────────┐     ┌──────────────┐
│  Browser     │────▶│  CDN (Cloudflare) │────▶│  Next.js     │
│  Cache       │     │  Cache:          │     │  Server      │
│  Cache-      │     │  - Static assets │     │  (API Route) │
│  Control     │     │  - 3D models     │     │              │
│  headers     │     │  - Optimized     │     │              │
│              │     │    images        │     │              │
└─────────────┘     └─────────────────┘     └──────┬───────┘
                                                   │
                                          ┌────────▼───────┐
                                          │  Redis Cache    │
                                          │  TTL
