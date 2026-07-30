# AIC Market

E-commerce komoditas petani Indonesia. Platform jual-beli bahan komoditas langsung dari petani.

## Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Backend | Node.js + Express + TypeScript |
| Database | PostgreSQL 16 |
| ORM | Prisma |
| Auth | JWT (bcrypt + jsonwebtoken) |
| Validation | Zod |
| Container | Docker / Podman + Docker Compose |

## Arsitektur

```
aic-project/
├── backend/
│   ├── prisma/           # Schema & migrations
│   ├── src/
│   │   ├── config/       # DB, env, logger
│   │   ├── controllers/  # Request handlers
│   │   ├── middleware/    # Auth, role, error, validation
│   │   ├── routes/       # Route definitions
│   │   ├── services/     # Business logic
│   │   ├── types/        # Shared types
│   │   ├── utils/        # Helpers
│   │   └── validators/   # Zod schemas
│   ├── tests/            # Integration tests
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
└── README.md
```

## Quick Start

### Prerequisites

- [Docker](https://docker.com) atau [Podman](https://podman.io) + [podman-compose](https://github.com/containers/podman-compose)

### 1. Build & Run

```bash
# Docker
docker compose up -d

# Podman
podman-compose up -d
```

### 2. Migrate Database & Seed

```bash
docker exec aic-market-api npx prisma db push
docker exec aic-market-api npx prisma db seed
```

Atau via Podman:
```bash
podman exec aic-market-api npx prisma db push
podman exec aic-market-api npx prisma db seed
```

### 3. Akses API

```
Base URL:  http://localhost:3010/api
Swagger:   http://localhost:3010/api-docs
Health:    http://localhost:3010/api/health
```

## API Documentation

Akses Swagger UI interaktif di `http://localhost:3010/api-docs` untuk explore dan test semua endpoint.

### Login Credentials (Seed Data)

Semua user password: `password123`

| Email | Role | Nama |
|-------|------|------|
| budi@farm.id | PETANI | Pak Budi (Tani Makmur Jaya) |
| sari@farm.id | PETANI | Bu Sari (Sari Bumi Lestari) |
| adi@farm.id | PETANI | Pak Adi (Adi Tani Sejahtera) |
| dewi@farm.id | PETANI | Bu Dewi (Dewi Agro Farm) |
| eko@farm.id | PETANI | Pak Eko (Eko Rempah Nusantara) |
| fitri@farm.id | PETANI | Bu Fitri (Fitri Organik) |
| gunawan@farm.id | PETANI | Pak Gunawan (Gunawan Tani) |
| heni@farm.id | PETANI | Bu Heni (Heni Berry Garden) |
| indra@farm.id | PETANI | Pak Indra (Indra Perkasa Tani) |
| juwita@farm.id | PETANI | Bu Juwita (Juwita Lestari) |
| karta@farm.id | PETANI | Pak Karta (Karta Tani) |
| laras@farm.id | PETANI | Bu Laras (Laras Rempah) |
| dian@email.com | PEMBELI | Dian Pratama |
| rudi@email.com | PEMBELI | Rudi Hartono |

### Endpoint Utama

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | - | Register user |
| POST | `/api/auth/login` | - | Login |
| GET | `/api/products` | - | List produk (filter, search, pagination) |
| GET | `/api/products/trends` | - | Produk tren (week/month) |
| GET | `/api/products/pre-order` | - | Produk pre-order |
| GET | `/api/products/recommendations` | Token | Rekomendasi AI by transaksi |
| GET | `/api/products/trending-farmers` | - | Petani tren |
| GET | `/api/categories/groups` | - | Grup komoditas |
| GET | `/api/search?q=` | - | Search produk & petani |
| POST | `/api/transactions` | Pembeli | Beli produk |

## Commands

### Docker / Podman

```bash
docker compose up -d          # Start services
docker compose down           # Stop services
docker compose build          # Rebuild images
docker compose logs -f        # View logs
docker exec aic-market-api npx prisma db push   # Migrate
docker exec aic-market-api npx prisma db seed   # Seed
docker exec aic-market-api npm test             # Run tests
docker exec -it aic-market-api sh               # Shell
```

Ganti `docker` dengan `podman` untuk Podman.

### Development (Lokal)

```bash
cd backend
npm install
npm run dev              # Hot reload
npm test                 # Run tests
npm run db:seed          # Seed database
npm run db:studio        # Prisma Studio (DB GUI)
```

## Testing

```bash
# Dengan container running
docker exec aic-market-api npm test

# Lokal (butuh PostgreSQL di localhost:5442)
cd backend && npm test
```

## Grup Komoditas

| Grup | Komoditas |
|------|-----------|
| 🌶️ SPICY GALA | Cabai rawit, keriting, besar, hijau, gendot |
| 🍫 DESSERT PARTY | Kakao, vanilla, kopi arabika, kopi robusta, gula aren |
| 🍓 BERRY PICNIC | Stroberi, blueberry, ceri tanah, murbei, ciplukan |
| 🫚 SPICE RUMBLING | Jahe, kunyit, lengkuas, kayu manis, pala, cengkeh, lada, serai, kemiri, kencur |

## License

MIT
