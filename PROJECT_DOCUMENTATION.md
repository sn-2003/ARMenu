# MenuAR Project Documentation

## 1. Project Overview

MenuAR is a restaurant menu experience built to combine visual storytelling, dynamic menu data, and an AR-style product preview flow. The project is centered around restaurant-specific menu pages, a Prisma/PostgreSQL-backed data layer, and a lightweight Node/Express API that feeds the frontend with live menu content.

The current focus is presentation-friendly interaction rather than real ordering. The UI is designed to help users browse food visually, discover suggested items, inspect a dish in detail, and optionally open its 3D/AR preview when available.

## 2. What Problem It Solves

The project solves a common menu UX problem: static restaurant pages are visually appealing but hard to maintain, while fully transactional ordering systems are often overkill for a demo or showcase.

MenuAR sits in the middle:

- It keeps the menu experience visually rich.
- It loads dish data from a real database.
- It supports restaurant-specific menus.
- It provides product-style preview and recommendation flows.
- It can be used for a college presentation, a portfolio demo, or a prototype pitch.

## 3. High-Level Architecture

The system has three main layers:

1. Frontend pages built mostly with HTML, CSS, and vanilla JavaScript.
2. Backend API built with Node.js, Express, and Prisma.
3. PostgreSQL database accessed through Prisma.

The frontend requests menu data from the backend, the backend reads normalized restaurant/category/dish records from PostgreSQL, and the response is rendered into the interactive menu UI.

## 4. Main Technologies

- HTML, CSS, JavaScript
- Node.js
- Express
- Prisma ORM
- PostgreSQL
- Static assets and local `.glb` models for AR/3D preview

## 5. Repository Structure

### Frontend pages

- `index.html` - landing/pitch page
- `about.html` - project information page
- `admin.html` - admin-oriented interface
- Restaurant menu pages such as:
  - `beer-cafe-menu.html`
  - `big-tree-menu.html`
  - `calm-cup-menu.html`
  - `guftagu-menu.html`
  - `hamoni-menu.html`
  - `thamel-menu.html`
  - `zoca-menu.html`

### Backend and API

- `backend/server.js` - Express server entry point
- `backend/routes/api.js` - local API routes
- `backend/db.js` - Prisma client used by the backend server
- `api/` - Vercel-style serverless routes

### Database and seed data

- `prisma/schema.prisma` - root Prisma schema
- `prisma/seed.js` - main data seed script
- `backend/prisma/schema.prisma` - backend-local schema copy
- `backend/prisma/seed.js` - backend seed script

### Shared utilities

- `lib/prisma.js` - shared Prisma client for serverless routes

## 6. Core Product Idea

The project is intentionally positioned as a menu-first experience rather than an ordering app. The strongest parts of the demo are:

- visual menus for multiple restaurant brands
- curated food discovery rails
- image-based dish preview modal
- optional AR/3D preview flow
- recommendation-based suggestions
- responsive mobile-first layout

## 7. User Experience Flow

Typical user flow:

1. Open a restaurant menu page.
2. Browse highlighted categories and recommendation rails.
3. Tap a dish card to open the preview modal.
4. View the dish image in the modal.
5. Add the dish to the cart from the modal.
6. Optionally open the AR/3D view from the modal if the dish has a model.
7. Review cart suggestions and total.

This flow keeps the menu lightweight while still feeling interactive and polished.

## 8. Beer Cafe Experience

The Beer Cafe page is the most presentation-heavy menu in the repo and currently includes:

- mood chips for browsing by context
- recommendation rails such as:
  - Most Loved Tonight
  - Perfect With Beer
  - Big Sharing Plates
- an image-first dish preview modal
- a separate View in AR action for 3D/model preview
- a personal cart with a floating cart button
- cart recommendations based on items already selected

This page is the main example of the app’s interactive menu pattern.

## 9. Backend Data Model

The primary database entities are:

- Restaurant
- Category
- Dish

Relationship summary:

- One restaurant has many categories.
- One category has many dishes.
- Each dish belongs to exactly one category.

Important fields:

- Restaurant: `name`, `slug`, `description`, `logoUrl`
- Category: `name`, `emoji`, `displayOrder`
- Dish: `name`, `description`, `price`, `sizeVariant`, `emoji`, `imageUrl`, `modelUrl`, `displayOrder`

The `imageUrl` field is what powers the preview images shown in the modal and the rails.

## 10. Seed Data Strategy

The seed script defines a full set of restaurants and menu items so the app can be demoed immediately after setup.

The dataset currently includes:

- Bloom Cafe
- ZOCA Cafe
- Thamel Cafe
- Calm Cup Cafe
- Big Tree Cafe
- Hamoni Cafe
- Guftagu Cafe
- The Beer Cafe

The Beer Cafe block contains the most detailed visual curation because it is the current showcase page.

## 11. API Design

The local backend exposes JSON endpoints that the frontend consumes.

### Local Express routes

- `GET /api/restaurants`
- `GET /api/restaurants/:id`
- `GET /api/menu/:restaurantId`
- `GET /api/dishes/:dishId`
- `GET /api/models/:filename`
- `GET /health`

### Vercel-style routes

- `api/menu/[restaurantId].js`
- `api/restaurants/index.js`
- `api/restaurants/[id].js`
- `api/dishes/[dishId].js`
- `api/health.js`

The menu routes transform Prisma data into a frontend-friendly JSON structure using snake_case keys like `image_url`, `model_url`, and `size_variant`.

## 12. Frontend Rendering Approach

The frontend is intentionally simple and dependency-light.

It follows this pattern:

1. Fetch restaurants and menu data from the API.
2. Normalize the response into local JavaScript objects.
3. Render categories, cards, rails, and modal content in the DOM.
4. Maintain user state with browser storage where needed.

This keeps the menus fast, easy to debug, and demo-friendly.

## 13. Interactive Features

### Recommendation rails

The Beer Cafe page groups dishes into themed rails based on mood and pairing logic. These rails are meant to make the page feel curated rather than purely catalog-like.

### Preview modal

The modal shows the dish image by default so the user immediately sees the food. The AR action is separate and only used when the dish has a 3D model.

### Cart

The cart is personal, not shared. It is stored in `localStorage` so the demo remains self-contained without needing a checkout backend.

### View tracking

The page records which dishes users open so it can surface trending and related dishes.

## 14. Why the Image Preview Exists

The project originally used a 3D model as the primary preview. It now prioritizes the dish image because:

- the image is more immediately understandable in a presentation
- it is faster to perceive than a 3D object
- it matches the visual menu-first direction of the app
- it keeps the modal useful even when a dish has no 3D model

The AR/3D option is still available as a separate action for items that support it.

## 15. Local Development Setup

### Root project

```bash
cd "D:\AR Menu"
npm install
```

### Backend

```bash
cd "D:\AR Menu\backend"
npm install
```

### Database configuration

Set `DATABASE_URL` and `DIRECT_URL` in `.env` at the root and in `backend/.env` if your backend setup expects it.

### Seed the database

```bash
cd "D:\AR Menu"
npm run prisma:seed
```

### Start the backend

```bash
cd "D:\AR Menu\backend"
npm run start
```

### Open the frontend

Use your local static server or the dev server that serves the HTML pages, then open the restaurant menu page in the browser.

## 16. Prisma Commands

Useful commands from the repo root:

```bash
npm run prisma:generate
npm run prisma:push
npm run prisma:seed
```

Useful commands from the backend folder:

```bash
npx prisma generate --schema prisma/schema.prisma
npx prisma migrate dev
npx prisma studio
```

## 17. Demo Talking Points

If you are presenting the project live, these are the strongest talking points:

1. It is a multi-restaurant menu system rather than a single static page.
2. It uses a real database and ORM, not hardcoded HTML content.
3. It supports rich visual browsing with dish images and AR preview.
4. It includes contextual recommendation rails and cart suggestions.
5. It is designed for speed, clarity, and mobile-first use.

## 18. Suggested Presentation Narrative

You can present the project in this order:

1. Problem statement: static menus are hard to maintain and not engaging.
2. Solution: MenuAR turns the menu into a dynamic visual experience.
3. Architecture: frontend + backend API + Prisma/PostgreSQL.
4. Demo flow: browse, preview, cart, recommendations, AR.
5. Data layer: restaurants, categories, dishes, seed data.
6. Deployment story: local and Vercel-compatible API structure.
7. Result: a polished prototype suitable for showcase and expansion.

## 19. Suggested Report Structure

If you need to write a formal report, use this structure:

### Introduction

Explain the motivation behind a richer menu experience.

### Objectives

- Improve menu discovery
- Add visual previews
- Enable structured data management
- Support responsive mobile browsing

### System Design

Describe the frontend, backend, API, database, and seed workflow.

### Implementation

Cover the menu pages, API routes, Prisma schema, and preview/cart logic.

### Testing and Validation

Mention local API checks, seed runs, and UI verification.

### Results

Summarize the final user experience and what makes the project demo-ready.

### Future Work

List improvements such as live ordering, analytics, account support, or admin content editing.

## 20. Current Limitations

The project is intentionally not a full ordering system yet.

Current limitations:

- no payment flow
- no authenticated user accounts
- no order checkout backend
- cart is local to the browser
- AR support depends on the device/browser

These limitations are appropriate for a presentation prototype.

## 21. Future Enhancements

Possible next steps:

- add a real checkout flow
- add login and profile support
- connect analytics to track popular dishes
- create a CMS/admin panel for menu editing
- improve AR object loading and model fallbacks
- add search and filters across all menus

## 22. Notes for the Beer Cafe Page

The Beer Cafe page is currently the strongest candidate for your presentation because it combines:

- themed visual rails
- a cart experience
- image-based dish previews
- optional AR for dishes with models
- responsive mobile UI

If you want a short demo script, this page gives you the most material.

## 23. Quick Summary

MenuAR is a dynamic restaurant menu system with a polished presentation layer, a Prisma/PostgreSQL data model, and a clean API pipeline. The app focuses on visual discovery, previewing dishes, and showcasing a modern menu experience that works well for a college project report or demo.
