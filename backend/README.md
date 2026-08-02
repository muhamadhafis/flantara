# Backend Flantara

Backend ini adalah API server berbasis Node.js, Express, dan TypeScript untuk platform Flantara. Server menyediakan endpoint untuk autentikasi, produk, kategori, transaksi, dan integrasi data petani.

## Ringkasan

- Bahasa: TypeScript
- Framework: Express
- Database: PostgreSQL 16
- ORM: Prisma
- Otentikasi: JWT dengan bcrypt
- Validasi: Zod

## Struktur Folder

- `src/config/` - konfigurasi database, environment, dan swagger
- `src/controllers/` - handler request
- `src/middleware/` - auth, error, validasi, dan role
- `src/routes/` - definisi endpoint
- `src/services/` - logika bisnis utama
- `src/types/` - tipe data bersama
- `src/utils/` - helper umum
- `src/validators/` - skema Zod untuk request

## Menjalankan Lokal

```bash
cd backend
npm install
npm run dev
```

## Docker / Podman

```bash
docker compose up -d
```

## Endpoint Utama

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/products`
- `GET /api/products/trends`
- `GET /api/products/pre-order`
- `GET /api/products/recommendations`
- `GET /api/products/trending-farmers`
- `GET /api/categories/groups`
- `GET /api/search?q=`
- `POST /api/transactions`

## Catatan

Pastikan container `aic-market-api` sudah berjalan sebelum melakukan migrasi dan seeding database dengan Prisma.
