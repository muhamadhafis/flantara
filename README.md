# Flantara

Flantara adalah platform B2B sourcing bahan premium Indonesia. Kami menghubungkan petani lokal dengan pembeli internasional seperti chef, hotel butik, dan bisnis kuliner, dengan dukungan AI untuk pencocokan rasa, verifikasi sumber, dan transparansi rantai pasokan.

## Ringkasan Proyek

Repositori ini berisi dua bagian utama:

- **Backend**: API server Node.js + Express + TypeScript dengan PostgreSQL dan Prisma.
- **Frontend**: Aplikasi Next.js yang menampilkan katalog produk, fitur pencarian, AI matcher, dan halaman profil.

## Struktur Proyek

```
flantara/
├── backend/        # API server, database, auth, transaksi, dan layanan bisnis
├── frontend/       # Next.js app, UI, komponen, dan pengalaman pengguna multi-bahasa
├── docker-compose.yml
└── README.md       # Dokumentasi tunggal untuk seluruh proyek
```

## Tech Stack

| Layer      | Teknologi                            |
| ---------- | ------------------------------------ |
| Frontend   | Next.js 16, TypeScript, Tailwind CSS |
| Backend    | Node.js, Express, TypeScript         |
| Database   | PostgreSQL 16                        |
| ORM        | Prisma                               |
| Auth       | JWT + bcrypt                         |
| Validation | Zod                                  |
| Container  | Docker / Podman + Docker Compose     |

## Frontend

Aplikasi frontend berada di `frontend/` dan menyediakan:

- Halaman publik: Beranda, Jelajah, Petani, Spotlights, Tentang
- Autentikasi pengguna: login dan daftar
- Pencarian bahan dan AI matcher
- Komponen chatbot AI
- Dukungan bahasa Inggris dan Indonesia
- UI responsif untuk desktop dan mobile

### Menjalankan Frontend

```bash
cd frontend
npm install
npm run dev
```

Buka aplikasi di `http://localhost:3000`.

## Backend

Backend berada di `backend/` dan menyediakan endpoint untuk autentikasi, produk, kategori, transaksi, dan data petani.

### Menjalankan Backend

```bash
cd backend
npm install
npm run dev
```

Secara default API akan tersedia di `http://localhost:3010`.

### Konfigurasi Database

Pastikan PostgreSQL tersedia dan konfigurasi environment pada backend sesuai dengan `backend/.env`.

### Migrasi dan Seed

```bash
docker exec aic-market-api npx prisma db push
docker exec aic-market-api npx prisma db seed
```

Atau jika menggunakan Podman:

```bash
podman exec aic-market-api npx prisma db push
podman exec aic-market-api npx prisma db seed
```

## Menjalankan dengan Docker / Podman

```bash
# Docker
docker compose up -d

# Podman
podman-compose up -d
```

## Akses API

```
Base URL:  http://localhost:3010/api
Swagger:   http://localhost:3010/api-docs
Health:    http://localhost:3010/api/health
```

## Endpoint Utama

| Method | Endpoint                         | Auth    | Description                              |
| ------ | -------------------------------- | ------- | ---------------------------------------- |
| POST   | `/api/auth/register`             | -       | Register user                            |
| POST   | `/api/auth/login`                | -       | Login                                    |
| GET    | `/api/products`                  | -       | List produk (filter, search, pagination) |
| GET    | `/api/products/trends`           | -       | Produk tren (week/month)                 |
| GET    | `/api/products/pre-order`        | -       | Produk pre-order                         |
| GET    | `/api/products/recommendations`  | Token   | Rekomendasi AI by transaksi              |
| GET    | `/api/products/trending-farmers` | -       | Petani tren                              |
| GET    | `/api/categories/groups`         | -       | Grup komoditas                           |
| GET    | `/api/search?q=`                 | -       | Search produk & petani                   |
| POST   | `/api/transactions`              | Pembeli | Beli produk                              |

## Seed Data

Semua user password: `password123`

| Email           | Role    | Nama                           |
| --------------- | ------- | ------------------------------ |
| budi@farm.id    | PETANI  | Pak Budi (Tani Makmur Jaya)    |
| sari@farm.id    | PETANI  | Bu Sari (Sari Bumi Lestari)    |
| adi@farm.id     | PETANI  | Pak Adi (Adi Tani Sejahtera)   |
| dewi@farm.id    | PETANI  | Bu Dewi (Dewi Agro Farm)       |
| eko@farm.id     | PETANI  | Pak Eko (Eko Rempah Nusantara) |
| fitri@farm.id   | PETANI  | Bu Fitri (Fitri Organik)       |
| gunawan@farm.id | PETANI  | Pak Gunawan (Gunawan Tani)     |
| heni@farm.id    | PETANI  | Bu Heni (Heni Berry Garden)    |
| indra@farm.id   | PETANI  | Pak Indra (Indra Perkasa Tani) |
| juwita@farm.id  | PETANI  | Bu Juwita (Juwita Lestari)     |
| karta@farm.id   | PETANI  | Pak Karta (Karta Tani)         |
| laras@farm.id   | PETANI  | Bu Laras (Laras Rempah)        |
| dian@email.com  | PEMBELI | Dian Pratama                   |
| rudi@email.com  | PEMBELI | Rudi Hartono                   |

## Development Commands

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
npm install
npm run dev
```

## Testing

```bash
# Dengan container running
docker exec aic-market-api npm test

# Lokal (butuh PostgreSQL di localhost:5442)
cd backend && npm test
```

## Grup Komoditas

| Grup              | Komoditas                                                                      |
| ----------------- | ------------------------------------------------------------------------------ |
| 🌶️ SPICY GALA     | Cabai rawit, keriting, besar, hijau, gendot                                    |
| 🍫 DESSERT PARTY  | Kakao, vanilla, kopi arabika, kopi robusta, gula aren                          |
| 🍓 BERRY PICNIC   | Stroberi, blueberry, ceri tanah, murbei, ciplukan                              |
| 🫚 SPICE RUMBLING | Jahe, kunyit, lengkuas, kayu manis, pala, cengkeh, lada, serai, kemiri, kencur |

## License

Developer Muda
