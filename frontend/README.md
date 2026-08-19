# 🌾 Flantara Frontend — Next.js 16 Web Application

Aplikasi web modern **Flantara** berbasis **Next.js 16 (App Router + Turbopack)** dan **TailwindCSS v4**, dirancang khusus sebagai platform perdagangan komoditas pertanian berkelanjutan Indonesia untuk menghubungkan petani lokal dengan pembeli/eksportir global.

---

## 🚀 Teknologi Utama

- **Framework**: Next.js 16.2 (App Router dengan Turbopack)
- **Runtime**: Node.js 20+
- **Styling**: TailwindCSS v4 + Custom Design Tokens (Earth & Premium Craft Aesthetics: Warm Cream, Terracotta, Forest Green, Gold Accent)
- **Icons**: Lucide React
- **Markdown & Math**: `react-markdown` + `remark-gfm` + Custom Typography Components
- **API & AI Integration**: Fetch API, Direct Groq SDK Fallback, Microservice AI Client

---

## 🛠️ Fitur-Fitur Utama Frontend

1. **AI Product Quality Scanner (`/farmer/quality-scanner`)**:
   - Kamera pemindai kualitas produk real-time dengan penghentian stream otomatis saat pindah halaman.
   - Preset sampel produk (Kakao Berau, Vanili Alor, Cabai Katokkon Toraja, Manggis Wanayasa).
2. **AI Taste & Sensory Matcher (`/matcher`, `/sensory-matcher`)**:
   - Pencocokan profil rasa dan spesifikasi komoditas berbasis AI dengan skor persentase kecocokan.
3. **Flantara AI Chatbots**:
   - **Buyer Chatbot**: Spesialis sourcing ekspor & investasi global (Bahasa Inggris).
   - **Farmer Chatbot**: Asisten pintar petani untuk analisis cuaca BMKG, estimasi harga, dan strategi panen (Bahasa Indonesia).
4. **Export Readiness & Trust Score (`/farmer/export-readiness`)**:
   - Dashboard kesiapan dokumen ekspor (Phytosanitary, Organic, Fair Trade) dan level Trust Score petani.
5. **Responsif Mobile & Desktop**:
   - Navigasi khusus tampilan ponsel dengan `BottomTabBar` dan tombol pintas "Scan Produk".

---

## 📋 Konfigurasi Environment (`.env.local`)

Buat file `.env.local` di dalam folder `frontend/`:

```env
# URL Backend API Express (Port 3010)
NEXT_PUBLIC_API_URL=http://localhost:3010/api

# URL Python AI Microservice (Port 8000)
NEXT_PUBLIC_AI_SERVICE_URL=http://localhost:8000

# (Opsional) API Key Groq jika backend AI offline
GROQ_API_KEY=gsk_your_groq_api_key
```

---

## 💻 Panduan Menjalankan Secara Manual (Development)

### 1. Prasyarat
- Node.js versi 20 atau lebih baru terinstall di sistem.
- `npm` v10+

### 2. Install Dependencies

```bash
cd frontend
npm install
```

### 3. Jalankan Server Development

```bash
npm run dev
```

Aplikasi frontend akan berjalan di **`http://localhost:3000`** dengan fitur hot-reload otomatis dari Turbopack.

### 4. Build untuk Production (Opsional)

```bash
# Uji kompilasi production build
npm run build

# Menjalankan server hasil build
npm start
```

---

## 🐳 Panduan Menjalankan via Docker

### Opsi A: Menjalankan Frontend Saja (Standalone Container)

#### 1. Build Docker Image Frontend

```bash
cd frontend
docker build -t flantara-frontend:latest .
```

#### 2. Jalankan Container Frontend

```bash
docker run -d \
  --name flantara-frontend \
  -p 3000:3000 \
  -e NEXT_PUBLIC_API_URL=http://localhost:3010/api \
  -e NEXT_PUBLIC_AI_SERVICE_URL=http://localhost:8000 \
  flantara-frontend:latest
```

Frontend akan dapat diakses di `http://localhost:3000`.

---

### Opsi B: Menjalankan Bersama Seluruh Stack (Recommended)

Jalankan perintah ini di direktori utama project (`flantara/`):

```bash
docker compose up --build -d
```

Perintah ini akan membuat & menjalankan 4 container secara otomatis:
- `flantara-frontend` (Port 3000)
- `aic-market-api` (Port 3010)
- `flantara-ai-service` (Port 8000)
- `aic-market-db` (Port 5442)

Menghentikan container stack:
```bash
docker compose down
```

---

## 📁 Struktur Folder Frontend

```text
frontend/
├── public/                 # Asset gambar, favicon, dan preset foto produk
│   └── images/
│       └── samples/        # Sampel gambar hasil olahan AI
├── src/
│   ├── app/                # Next.js App Router (Halaman & Endpoint Router)
│   │   ├── api/ai/         # API Proxy Routes ke AI Service & Groq Fallback
│   │   ├── farmer/         # Halaman Dashboard, Scanner, & Produk Petani
│   │   ├── buyer/          # Halaman Dashboard & Pesanan Pembeli
│   │   ├── matcher/        # Halaman AI Taste & Commodity Matcher
│   │   ├── layout.tsx      # Root Layout & Theme Provider
│   │   └── page.tsx        # Homepage Utama Flantara
│   ├── components/         # Reusable Components
│   │   ├── ai/             # Chatbot Popup (Buyer & Farmer)
│   │   ├── layout/         # Header, Footer, & BottomTabBar Mobile
│   │   └── ui/             # Card, Button, Badge, Modal, Input
│   └── lib/                # Shared Utilities & Client API Wrappers
│       ├── api.ts          # Axios / Fetch client ke Backend API
│       ├── groq.ts         # Direct Groq SDK Integration
│       └── utils.ts        # Helper functions
├── Dockerfile              # Dockerfile Multi-stage Next.js Standalone
├── .dockerignore           # Pengabaian node_modules saat build Docker
├── next.config.ts          # Konfigurasi Next.js (Standalone Mode)
├── package.json
└── README.md               # Dokumentasi Frontend ini
```

---

## 📄 Lisensi & Kontribusi

Project Flantara dikembangkan untuk kompetisi Agribisnis & Teknologi AI Indonesia. All rights reserved.
