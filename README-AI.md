# Fitur AI pada Flantara (Architecture & Features)

Dokumentasi ini memberikan gambaran umum mengenai sistem AI yang terintegrasi di dalam platform **Flantara**. Flantara menggunakan pendekatan AI yang komprehensif, menggabungkan pemrosesan *Language Models* (LLM) di *backend* (Python) dan integrasi *frontend* (Next.js API Routes).

## 🧠 Arsitektur AI

1. **Frontend AI Routes (\rontend/src/app/api/ai/\)**
   Bertindak sebagai *proxy* dan *handler* langsung untuk interaksi pengguna. Menggunakan Groq SDK dan integrasi langsung ke *endpoint* AI.
   
2. **AI Service Backend (\i-service/\)**
   Layanan mikro (*microservice*) berbasis Python (FastAPI/LangGraph) yang menangani tugas-tugas AI yang lebih kompleks yang membutuhkan memori (*state*), alat eksternal (*tools*), dan alur berbasis graf (*graph-based workflow*).
   - \llm.py\: Konfigurasi *Language Model* (biasanya qwen/qwen3.6-27b atau Llama3 via Groq).
   - \graph.py\ & \armer_graph.py\: State graph untuk alur obrolan kompleks (Agentic AI) menggunakan LangGraph.
   - \	ools/\: Alat khusus bagi agen AI (contoh: \ocr_tools\ untuk membaca dokumen, \armer_tools\ untuk pencarian data petani).

---

## 🚀 Daftar Fitur AI (Endpoints)

### 👨‍🍳 Untuk Culinary Buyer (Pembeli/Koki)

* **Menu-to-Ingredient Matcher (\/api/ai/matcher\ & \/api/ai/parse-pdf\)**
  Memungkinkan pembeli mengunggah menu restoran (PDF) atau teks. AI akan mendeteksi hidangan, mengekstrak bahan bakunya, dan mencocokkannya dengan produk premium petani lokal yang tersedia di Flantara.
  
* **Flavor Pairing (\/api/ai/flavor-pairing\)**
  Sistem rekomendasi AI untuk menemukan kombinasi bahan (contoh: *Pecar/cacao* + *Vanilla*) berdasarkan profil rasa (*flavor profiling*).
  
* **Taste Classifier (\/api/ai/taste-classifier\)**
  Mengklasifikasikan bahan mentah berdasarkan kategori rasanya menggunakan analisis AI.

* **Global Chatbot (\/api/ai/chatbot\)**
  Asisten virtual pintar untuk memandu pembeli mencari bahan, menavigasi katalog, dan memberikan saran kuliner.

### 🧑‍🌾 Untuk Petani (Farmers)

* **Farmer Story Generator (\/api/ai/farmer-story\)**
  Membantu petani menyusun cerita (*storytelling*) yang menarik tentang kebun, metode organik, dan sejarah mereka untuk meningkatkan nilai jual di profil mereka.

* **Seasonal Crop Planner (\/api/ai/seasonal-planner\)**
  AI yang memberikan rekomendasi jadwal tanam dan panen berdasarkan tren musim dan permintaan pasar saat ini.

* **Price Trend Predictor (\/api/ai/price-trend\)**
  AI analitik yang menganalisis tren harga komoditas untuk membantu petani mematok harga yang kompetitif namun menguntungkan.

* **Farmer Chat & Compare (\/api/ai/farmer-chat\ & \/api/ai/farmer-compare\)**
  Asisten cerdas untuk membandingkan metrik petani dan membantu mereka melakukan perbaikan atau mengambil *insight* dari petani lain (anonim/statistik regional).

### 🚚 Logistik & Sistem
* **Logistics AI (\/api/ai/logistics\)**
  Optimalisasi rute logistik untuk pengiriman dari desa (petani) ke kota (pembeli), mengkalkulasi waktu tempuh dan rute paling efisien untuk menjaga kesegaran bahan mentah.

---

## 🛠️ Stack Teknologi AI
- **LLM Provider:** Groq Cloud (Kecepatan *inference* tinggi)
- **Model Default:** Qwen (qwen3.6-27b) / Llama Series
- **Agentic Framework:** LangChain & LangGraph (Python)
- **PDF Processing:** pdfjs-dist / pdf-parse
- **Backend:** Next.js Serverless Functions + Python FastAPI

