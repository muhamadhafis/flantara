# Flantara — AI Export Copilot for Indonesia's Spice Economy

Premium single-origin Indonesian ingredients sourced directly from verified farmers. AI-powered menu-to-ingredient matching for global culinary professionals.

---

## Key Features

1. **Multi-Role Dynamic Dashboard Layout**: Automatic visual layouts and navigations depending on the user's logged role (Farmer vs B2B Buyer), persistent via LocalStorage.
2. **AI-Powered Sensory Matcher**: Search and match Indonesian single-origin cacao, vanilla, and micro-lot coffee using natural language reicpe and flavor descriptions.
3. **Interactive Trust Framework**: Multi-tier verification process (In Progress, Verified, Certified) checking identity, farm coordinates, soil composition, and escrow transaction history.
4. **B2B Escrow Transactions**: Secure transactions ensuring funds are only released to farmers after successful cargo delivery and verification.
5. **Farmer Story Generator**: Empowering growers to generate profiles describing their soil, heritage, and cultivation methods.
6. **Export Readiness Assistant**: Step-by-step guides and checklists ensuring regulatory export compliance for global markets.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion |
| Backend | Node.js, Express, TypeScript, Prisma ORM |
| Database | PostgreSQL 16 |
| Auth | JWT (jsonwebtoken + bcryptjs) |
| Container | Docker + Docker Compose |

---

## Project Structure

```
flantara/
├── frontend/          # Next.js App
│   ├── src/
│   │   ├── app/       # Pages (App Router)
│   │   ├── components/
│   │   ├── lib/
│   │   │   ├── api/   # API service layer (auth, products, farmers, transactions)
│   │   │   └── mock/  # Mock data (used before backend is running)
│   │   └── types/
│   └── .env.local     # NEXT_PUBLIC_API_URL
├── backend/           # Express API
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── validators/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   └── .env           # DATABASE_URL, JWT_SECRET, PORT
└── docker-compose.yml
```

---

## Cara Menjalankan dengan Docker (Recommended)

### Prasyarat
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) terinstall dan berjalan
- Port `3010` (API) dan `5442` (PostgreSQL) tidak digunakan

### Langkah 1 — Clone & masuk ke direktori

```bash
cd flantara
```

### Langkah 2 — Jalankan Docker Compose

```bash
docker compose up --build -d
```

Ini akan:
1. Build image backend dari `./backend/Dockerfile`
2. Menjalankan PostgreSQL 16 di container `aic-market-db`
3. Menjalankan Express API di container `aic-market-api` (port 3010)

### Langkah 3 — Migrasi Database

Setelah container berjalan, jalankan migrasi Prisma ke dalam container backend:

```bash
docker compose exec api npx prisma migrate deploy
```

### Langkah 4 — Seed Data (Opsional)

```bash
docker compose exec api npx prisma db seed
```

### Langkah 5 — Cek status

```bash
# Lihat log semua container
docker compose logs -f

# Cek health API
curl http://localhost:3010/api/health
```

Response yang diharapkan:
```json
{ "success": true, "data": { "status": "ok" } }


```

### Menghentikan Container

```bash
docker compose down

# Hapus volume database juga (reset total)
docker compose down -v
```

---

## Cara Menjalankan Secara Manual (Development)

### Backend

#### 1. Setup environment

```bash
cd backend
cp .env.example .env
```

Isi `.env`:
```env
NODE_ENV=development
PORT=3010
DATABASE_URL=postgresql://aic_user:aic_pass@localhost:5442/aic_market?schema=public
JWT_SECRET=dev-secret-aic-market-2024
JWT_EXPIRES_IN=7d
```

#### 2. Jalankan PostgreSQL via Docker (Only Database)

```bash
docker compose up db -d
```

#### 3. Install dependencies

```bash
cd backend
npm install
```

#### 4. Migrasi Database

```bash
npx prisma migrate dev --name init
```

Perintah ini akan:
- Membuat tabel-tabel di database berdasarkan `prisma/schema.prisma`
- Generate Prisma Client
- Menyimpan file migrasi di `prisma/migrations/`

#### 5. Seed Data

```bash
npx prisma db seed
```

#### 6. Jalankan backend

```bash
npm run dev
```

Backend berjalan di `http://localhost:3010`

---

### Frontend

#### 1. Setup environment

```bash
cd frontend
cp .env.local
```

Isi `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3010/api
```

#### 2. Install dependencies

```bash
npm install
```

#### 3. Jalankan frontend

```bash
npm run dev
```

Frontend berjalan di `http://localhost:3000`

---

## Perintah Prisma yang Berguna

| Perintah | Keterangan |
|---|---|
| `npx prisma migrate dev --name <nama>` | Buat & jalankan migrasi baru (development) |
| `npx prisma migrate deploy` | Jalankan semua pending migrations (production/docker) |
| `npx prisma migrate reset` | Reset database + re-run semua migrasi + seed |
| `npx prisma db seed` | Jalankan seed data saja |
| `npx prisma studio` | Buka GUI database di browser (port 5555) |
| `npx prisma generate` | Re-generate Prisma Client |
| `npx prisma db push` | Sync schema ke database tanpa migrasi (prototyping) |

---

## API Endpoints

| Method | Endpoint | Keterangan | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Daftar akun baru | — |
| POST | `/api/auth/login` | Login | — |
| GET | `/api/products` | List produk dengan filter | — |
| GET | `/api/products/trends` | List produk sedang tren | — |
| GET | `/api/products/pre-order` | List produk pre-order | — |
| GET | `/api/products/trending-farmers` | List petani teratas/terpopuler | — |
| GET | `/api/products/recommendations` | Rekomendasi produk berbasis AI | Login |
| GET | `/api/products/:id` | Detail produk | — |
| POST | `/api/products` | Buat produk baru | Petani |
| PUT | `/api/products/:id` | Update produk | Petani (owner) |
| DELETE | `/api/products/:id` | Hapus produk | Petani (owner) |
| GET | `/api/farmers` | List petani | — |
| GET | `/api/farmers/:id` | Detail petani | — |
| PUT | `/api/farmers/profile` | Update profil petani | Petani |
| GET | `/api/transactions` | List transaksi saya | Login |
| GET | `/api/transactions/:id` | Detail transaksi | Login |
| POST | `/api/transactions` | Buat transaksi baru | Pembeli |
| PUT | `/api/transactions/:id/status` | Update status transaksi (Cancel/Complete) | Petani & Pembeli |
| GET | `/api/search` | Pencarian produk | — |
| GET | `/api/categories` | List kategori | — |
| GET | `/api/categories/groups` | List grup rasa kategori | — |
| GET | `/api/categories/:id/products` | List produk berdasarkan kategori | — |
| GET | `/api/api-docs` | Dokumentasi Swagger UI | — |

---

## Frontend API Services

File-file di `frontend/src/lib/api/` menyediakan typed wrappers untuk semua endpoint:

```typescript
import { authApi, productsApi, farmersApi, transactionsApi } from '@/lib/api';

// Login
const result = await authApi.login({ email, password });

// Get products
const products = await productsApi.getAll({ search: 'cacao', status: 'AVAILABLE' });

// Get farmers
const farmers = await farmersApi.getAll({ location: 'Sulawesi' });

// Create transaction
const tx = await transactionsApi.create({ productId: 'prod-1', quantity: 5 });
```

Token JWT disimpan otomatis ke `localStorage` setelah login dan dikirim sebagai `Authorization: Bearer <token>` di setiap request.

---

## Environment Variables

### Backend (`backend/.env`)

| Variable | Default | Keterangan |
|---|---|---|
| `NODE_ENV` | `development` | Environment mode |
| `PORT` | `3010` | Port server |
| `DATABASE_URL` | — | PostgreSQL connection string |
| `JWT_SECRET` | — | Secret untuk signing JWT |
| `JWT_EXPIRES_IN` | `7d` | Durasi token berlaku |

### Frontend (`frontend/.env.local`)

| Variable | Default | Keterangan |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `http://localhost:3010/api` | URL backend API |

---

## Troubleshooting

**Container tidak mau start:**
```bash
docker compose logs api
docker compose logs db
```

**Database connection refused:**
- Pastikan container `db` sudah `healthy` sebelum `api` start
- Cek port `5442` tidak dipakai aplikasi lain

**Prisma migration error:**
```bash
# Reset total (hapus semua data)
docker compose exec api npx prisma migrate reset --force
```

**Frontend tidak bisa hit API (CORS error):**
- Pastikan `NEXT_PUBLIC_API_URL` di `.env.local` sudah benar
- Backend default allow semua origin (`cors()`) — aman untuk development
