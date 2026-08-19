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
| AI Service | Python 3.11, FastAPI, LangGraph, Groq SDK |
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
├── ai-service/        # Python FastAPI AI Service
│   ├── app/
│   │   ├── main.py    # FastAPI routes & entry point
│   │   ├── llm.py     # Groq LLM integration
│   │   ├── graph.py   # Buyer agent workflow (LangGraph)
│   │   ├── farmer_graph.py # Farmer agent workflow (LangGraph)
│   │   └── tools/     # Agent tools (BMKG weather, price benchmark, OCR, etc.)
│   ├── Dockerfile
│   └── requirements.txt
└── docker-compose.yml
```

---

## Cara Menjalankan dengan Docker (Recommended)

### Prasyarat
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) terinstall dan berjalan
- Port `3000` (Frontend Next.js), `3010` (Backend API), `8000` (AI Service), dan `5442` (PostgreSQL) tidak digunakan

### Langkah 1 — Clone & masuk ke direktori

```bash
cd flantara
```

### Langkah 2 — Jalankan Seluruh Stack dengan Docker Compose

```bash
docker compose up --build -d
```

Ini akan secara otomatis membendung & menjalankan 4 service sekaligus:
1. **Frontend (Next.js)** ➜ `http://localhost:3000` (Container `flantara-frontend`)
2. **Backend API (Node.js/Express)** ➜ `http://localhost:3010` (Container `aic-market-api`)
3. **AI Microservice (Python FastAPI/Groq/LangGraph)** ➜ `http://localhost:8000` (Container `flantara-ai-service`)
4. **Database (PostgreSQL 16)** ➜ `localhost:5442` (Container `aic-market-db`)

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

## Perintah Prisma yang Berguna (Via Docker Container)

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

### AI Service Endpoints (Port 8000)

| Method | Endpoint | Keterangan | Auth |
|---|---|---|---|
| GET | `/health` | Health check AI service status | — |
| POST | `/buyer/chat` | AI agent chat khusus Buyer | — |
| POST | `/farmer/chat` | AI agent chat khusus Farmer | — |
| POST | `/farmer/ocr-extract` | Upload & ekstraksi data sertifikat/lahan (PDF/DOCX/TXT) | — |
| POST | `/farmer/tool` | Direct tool call (weather_bmkg_check, price_benchmark, dll.) | — |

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

### AI Service (`ai-service/.env`)

| Variable | Default | Keterangan |
|---|---|---|
| `PORT` | `8000` | Port server AI Service |
| `GROQ_API_KEY` | — | API Key Groq default |
| `GROQ_API_KEY_FARMER` | — | API Key Groq khusus role Farmer (opsional) |
| `GROQ_API_KEY_BUYER` | — | API Key Groq khusus role Buyer (opsional) |
| `LLM_MODEL` | `openai/gpt-oss-120b` | Model LLM yang digunakan |

---
