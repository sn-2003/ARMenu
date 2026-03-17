# MenuAR Backend + Frontend Integration Guide

Quick setup to connect your backend API with Prisma ORM + dynamic menu frontend.

## ✨ Why Prisma?

- **Type-safe** — Autocomplete for queries
- **No SQL** — Write queries in JavaScript
- **Migrations** — Track schema changes in Git
- **Studio** — Visual database UI
- **Less boilerplate** — Cleaner code than raw SQL

## 🚀 Quick Start (10 minutes)

### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 2: Set Up `.env` with PostgreSQL Connection

```bash
cp .env.example .env
```

Edit `backend/.env`:

**Local PostgreSQL:**
```
DATABASE_URL="postgresql://postgres:password@localhost:5432/menuAR_db"
PORT=3001
```

**Supabase (Recommended):**
```
DATABASE_URL="postgresql://[user]:[password]@[host].[project].supabase.co:5432/[database]"
```

**Railway:**
```
DATABASE_URL="postgresql://[user]:[password]@[host]:[port]/[database]"
```

### Step 3: Create Database Schema

```bash
npm run migrate
```

This runs Prisma migrations to create tables.

### Step 4: Populate with Sample Data

```bash
npm run seed
```

Creates Bloom Cafe restaurant with sample menu.

### Step 5: Start Backend Server

```bash
npm run dev
```

Server running: `http://localhost:3001`

### Step 6: Test API

```bash
curl http://localhost:3001/api/menu/1
```

Or visit in browser: `http://localhost:3001/health`

### Step 7: Open Dynamic Menu Frontend

```
http://localhost:8080/demo-menu-dynamic.html
```

(Make sure your static server is still running on port 8080)

---

## 📊 API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/restaurants` | All restaurants |
| GET | `/api/restaurants/:id` | Single restaurant |
| GET | `/api/menu/:restaurantId` | Full menu + categories + dishes |
| GET | `/api/dishes/:dishId` | Single dish |
| GET | `/health` | Server health |

---

## 🗂️ Project Structure

```
d:\AR Menu\
├── index.html                     (Pitch page)
├── about.html                     (About us)
├── demo-menu.html                 (Static demo — deprecated)
├── demo-menu-dynamic.html         (NEW! Uses backend API)
│
├── backend/
│   ├── server.js                  (Express server)
│   ├── db.js                      (Prisma client)
│   ├── package.json
│   ├── .env                       (⚠️ Add to .gitignore)
│   ├── .gitignore
│   │
│   ├── routes/
│   │   └── api.js                （API endpoints)
│   │
│   ├── prisma/
│   │   ├── schema.prisma          (Database schema — edit here!)
│   │   └── seed.js                (Seed script)
│   │
│   └── models/                    (Create this folder)
│       ├── mpizzar.glb
│       ├── mpizzal.glb
│       └── coffee.glb
│
└── .git/
```

---

## 🛠️ Common Tasks

### View Database in Prisma Studio
```bash
cd backend
npx prisma studio
```
Opens interactive UI at `http://localhost:5555`

### Add a New Restaurant (in database)
```bash
npx prisma studio
# → Click "Restaurant" table
# → Click "Add record"
```

Or via SQL:
```sql
INSERT INTO restaurants (name, slug, description)
VALUES ('New Restaurant', 'new-restaurant', 'Description here');
```

### Reset Database (⚠️ deletes all data)
```bash
npm run migrate reset
```

### Make Schema Changes
Edit `backend/prisma/schema.prisma` → Run:
```bash
npm run migrate dev --name describe_change
```

---

## 🚢 Deploying to Vercel

### Before Deployment:
1. Push code to GitHub (don't commit `.env`!)
2. Create `.env.production` with production DATABASE_URL

### In Vercel Dashboard:
1. Import GitHub repo
2. Add Environment Variable:
   - Key: `DATABASE_URL`
   - Value: Your production PostgreSQL connection string
3. Deploy!

### After Deployment:
Run migrations in Vercel:
```bash
vercel env pull  # Pull remote .env
npm run migrate  # Run migrations
npm run seed     # Seed data
```

---

## 🔍 Prisma Schema Explained

Edit `backend/prisma/schema.prisma` to modify database structure:

```prisma
model Restaurant {
  id          Int                 # Auto-increment
  name        String @unique      # Must be unique
  slug        String @unique      # URL-friendly name
  description String?             # Optional field
  categories  Category[]          # Relation: one restaurant has many categories
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Category {
  id            Int
  restaurantId  Int
  restaurant    Restaurant @relation(fields: [restaurantId])  # Foreign key
  name          String
  dishes        Dish[]      # One category has many dishes
}

model Dish {
  id            Int
  categoryId    Int
  category      Category @relation(fields: [categoryId])
  name          String
  price         Decimal @db.Decimal(10, 2)   # Price with 2 decimals
  modelUrl      String?     # Optional field
}
```

---

## 🔗 Data Flow

```
User opens demo-menu-dynamic.html
        ↓
JavaScript fetches http://localhost:3001/api/menu/1
        ↓
Express Route Handler → routes/api.js
        ↓
Prisma Query: prisma.category.findMany(...)
        ↓
PostgreSQL Database
        ↓
Returns JSON { categories: [...], dishes: [...] }
        ↓
Frontend renders menu dynamically
        ↓
User taps "View in 3D"
        ↓
model-viewer loads .glb from /models/ endpoint
```

---

## 🐛 Troubleshooting

| Error | Solution |
|-------|----------|
| `Can't reach database` | Check DATABASE_URL, ensure PostgreSQL running |
| `relation "restaurants" does not exist` | Run `npm run migrate` |
| `ECONNREFUSED 127.0.0.1:5432` | Start PostgreSQL service |
| `Port 3001 already in use` | Change PORT in .env or kill process |
| `Cannot find module '@prisma/client'` | Run `npm install` |
| `Models not loading` | Ensure .glb in `backend/models/`, check model_url |

---

## 💡 Pro Tips

- **Keep .env secure**: Add to `.gitignore`, never push to GitHub
- **Backup before reset**: Export database if it has real data
- **Use Prisma Studio**: Visual editor easier than SQL
- **Test locally first**: Before deploying to production
- **Monitor free tier limits**: PostgreSQL free tier has limits

---

## 📚 Next Steps

1. ✅ Setup backend with Prisma
2. ✅ Connect frontend to API
3. 🎯 Add admin dashboard
4. 🎯 Add drag-drop menu builder
5. 🎯 Connect Stripe for payments
6. 🎯 Deploy to production

---

Ready! Run `npm run dev` and visit `http://localhost:8080/demo-menu-dynamic.html` 🚀
