# MenuAR SaaS Implementation Plan

## Phase 0: Foundation (Days 1-2)
- [ ] Consolidate duplicate Prisma schemas into single source of truth
- [ ] Unify Prisma clients (backend/db.js + lib/prisma.js → lib/prisma.ts)
- [ ] Create proper `.env` structure with environment separation
- [ ] Set up Next.js + TypeScript project
- [ ] Add essential npm scripts

## Phase 1: Core Backend Redesign (Days 3-5)
- [ ] Design complete Prisma schema with multi-tenancy
- [ ] Add tables: User, Tenant/Restaurant, Theme, Mood, Pairing, Order, Analytics
- [ ] Create tRPC router structure
- [ ] Add authentication with NextAuth.js
- [ ] Add restaurant ownership/isolation middleware
- [ ] Migrate seed data to new schema

## Phase 2: Dynamic Menu System (Days 6-8)
- [ ] Build dynamic menu page (one page for ALL restaurants)
- [ ] Add theme support per restaurant (colors, fonts, layout)
- [ ] Create RestaurantLayout component with dynamic theming
- [ ] Build DishCard component
- [ ] Build MoodChips component
- [ ] Build RecommendationRail component
- [ ] Build Cart system (localStorage + server sync)
- [ ] Build AR/3D viewer component

## Phase 3: Admin Dashboard (Days 9-11)
- [ ] Restaurant admin login
- [ ] Menu CRUD (create/edit/delete categories and dishes)
- [ ] Theme customization UI
- [ ] Mood and pairing configuration
- [ ] Analytics dashboard (views, popular items)

## Phase 4: Infrastructure (Days 12-14)
- [ ] Set up CI/CD (GitHub Actions)
- [ ] Add Redis caching layer
- [ ] Add rate limiting
- [ ] Add error tracking (Sentry)
- [ ] Add logging (structured)
- [ ] Configure CDN for static assets
- [ ] Image optimization pipeline

## Phase 5: Enterprise Features (Days 15-20)
- [ ] Custom domain support
- [ ] White-label option
- [ ] QR code generation per table
- [ ] POS integration API
- [ ] Subscription/billing
- [ ] Multi-language support
- [ ] Audit logging

