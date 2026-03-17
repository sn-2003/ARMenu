# MenuAR Backend API (with Prisma ORM)

Node.js + Express + Prisma ORM backend for MenuAR — serves menu data from PostgreSQL and manages 3D model URLs.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Set Up Environment Variables

```bash
cp .env.example .env
```

Edit `.env` with your PostgreSQL connection URL:

**Option A: Local PostgreSQL**
```
DATABASE_URL="postgresql://postgres:password@localhost:5432/menuAR_db"
PORT=3001
NODE_ENV=development
```

**Option B: Supabase (Recommended)**
1. Go to https://supabase.com → Create project
2. In project settings, copy the "Connection string" 
3. Paste as DATABASE_URL in `.env`

**Option C: Railway**
1. Go to https://railway.app → Create project
2. Add PostgreSQL plugin
3. Copy connection string to `.env`

### 3. Set Up Database with Prisma

```bash
npm run migrate
```

This will:
- Create tables based on `prisma/schema.prisma`
- Set up the database schema

### 4. Seed Sample Data

```bash
npm run seed
```

This will create:
- Bloom Cafe restaurant
- Pizza & Drinks categories
- Sample dishes (Margherita Regular, Large, Latte)

Output:
```
✓ Restaurant: Bloom Cafe (ID: 1)
✓ Pizza category created (ID: 1)
✓ Drinks category created (ID: 2)
✓ Pizza dishes created
✓ Coffee dishes created

✅ Database seeded successfully!
📍 Restaurant ID: 1
🔗 Use ID 1 to fetch menu: /api/menu/1
```

### 5. Start the Server

**Development (with auto-reload):**
```bash
npm run dev
```

**Production:**
```bash
npm start
```

Server runs on `http://localhost:3001`

---

## 📊 API Endpoints

### 1. Get All Restaurants
```
GET /api/restaurants
```

### 2. Get Single Restaurant
```
GET /api/restaurants/:id
```

### 3. Get Full Menu ⭐ (Most Important)
```
GET /api/menu/:restaurantId
```

**Example:**
```bash
curl http://localhost:3001/api/menu/1
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "Pizza",
    "emoji": "🍕",
    "dishes": [
      {
        "id": 1,
        "name": "Margherita Pizza",
        "description": "Classic San Marzano tomato...",
        "price": "299",
        "size_variant": "Regular",
        "model_url": "/models/mpizzar.glb",
        "emoji": "🍕"
      }
    ]
  }
]
```

### 4. Get Single Dish
```
GET /api/dishes/:dishId
```

### 5. Health Check
```
GET /health
```

---

## 📂 Project Structure

```
backend/
├── server.js                    # Express server
├── db.js                        # Prisma client
├── routes/
│   └── api.js                  # API endpoints
├── prisma/
│   ├── schema.prisma           # Database schema
│   └── seed.js                 # Seed script
├── package.json                # Dependencies + scripts
├── .env.example                # Environment template
├── .gitignore                  # Git ignore rules
└── models/                     # 3D model files (create)
    ├── mpizzar.glb
    ├── mpizzal.glb
    └── coffee.glb
```

---

## 🗄️ Prisma Commands

### View database in Prisma Studio
```bash
npx prisma studio
```
Opens http://localhost:5555 with interactive database UI.

### Generate Prisma client
```bash
npx prisma generate
```

### Create migration for schema changes
```bash
npx prisma migrate dev --name add_new_field
```

### Reset database (⚠️ deletes all data)
```bash
npx prisma migrate reset
```

### Push schema to database (for Vercel)
```bash
npx prisma db push
```

---

## 🔧 Common Tasks

### Add a New Restaurant
```javascript
await prisma.restaurant.create({
  data: {
    name: 'Pizza Palace',
    slug: 'pizza-palace',
    description: 'Best pizzas in town'
  }
});
```

### Add a Category
```javascript
await prisma.category.create({
  data: {
    restaurantId: 1,
    name: 'Pasta',
    emoji: '🍝',
    displayOrder: 3
  }
});
```

### Add a Dish
```javascript
await prisma.dish.create({
  data: {
    categoryId: 1,
    name: 'Spaghetti Carbonara',
    description: 'Creamy pasta with bacon',
    price: 250.00,
    sizeVariant: 'Regular',
    emoji: '🍝',
    modelUrl: '/models/pasta.glb'
  }
});
```

---

## 🚢 Deploying to Vercel

### 1. Create `vercel.json`
```json
{
  "buildCommand": "npm install",
  "env": {
    "DATABASE_URL": "@database_url"
  }
}
```

### 2. Push to GitHub
```bash
git add .
git commit -m "Add Prisma backend"
git push
```

### 3. Deploy in Vercel
1. Import GitHub repo in Vercel
2. Add environment variables:
   - `DATABASE_URL` → Your PostgreSQL connection string
3. Deploy!

### 4. Set up Prisma in production
```bash
# In Vercel project settings:
npm install
npx prisma migrate deploy
npm run seed
```

---

## 🐛 Troubleshooting

### Error: `Can't reach database server`
- Check DATABASE_URL is correct
- Ensure PostgreSQL is running
- Test connection with `psql`

### Error: `relation "restaurants" does not exist`
- Run `npm run migrate`
- Then `npm run seed`

### Models not loading in frontend
- Ensure `.glb` files are in `backend/models/`
- Check `model_url` in database
- Test: `curl http://localhost:3001/models/mpizzar.glb`

### Port 3001 already in use
- Change `PORT` in `.env`
- Or kill process: `lsof -ti:3001 | xargs kill -9` (Mac/Linux)

### Prisma Studio not opening
- Make sure DATABASE_URL is set
- Run: `npx prisma studio`

---

## 📚 Prisma Resources

- **Docs:** https://www.prisma.io/docs/
- **Studio:** Interactive database UI
- **Migrations:** Track schema changes in version control
- **Relations:** Easy querying with `.include()` and `.select()`

---

## 🔐 Security Tips

- ✅ Never commit `.env` file
- ✅ Use `.env.example` as template
- ✅ Rotate database passwords regularly
- ✅ Add input validation on API endpoints
- ✅ Rate limit production APIs
- ✅ Use HTTPS in production

---

**Ready to go!** Need help? Check the main documentation or reach out.
