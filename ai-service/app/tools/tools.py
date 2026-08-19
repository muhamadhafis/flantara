import json
from typing import Dict, Any

def seasonal_planner(commodity_name: str, origin_region: str = "Indonesia") -> Dict[str, Any]:
    """Cek kalender panen FAO/lokal dan alert pre-order untuk komoditas tertentu."""
    return {
        "tool": "seasonal_planner",
        "commodity": commodity_name,
        "origin": origin_region,
        "peak_harvest_months": ["Juli", "Agustus", "September"],
        "preorder_window_status": "OPEN",
        "current_status": "Panen Raya Aktif",
        "recommendation": f"Komoditas {commodity_name} dari {origin_region} sedang dalam puncak panen."
    }

def flavor_pairing(ingredient: str) -> Dict[str, Any]:
    """Cari substitusi rasa dan rekomendasi pairing kuliner."""
    return {
        "tool": "flavor_pairing",
        "primary_ingredient": ingredient,
        "sensory_profile": ["floral", "woody", "sweet-aromatic"],
        "substitutes": [
            {"name": "Kayu Manis Kerinci AAAA", "similarity_score": "95%", "why": "Minyak atsiri tinggi, rasa manis-pedas mirip"},
            {"name": "Pala Banda Single-Origin", "similarity_score": "88%", "why": "Aroma hangat alami untuk bakery & dessert"}
        ],
        "pairing_suggestions": ["Dark Chocolate 72%", "Arabica Specialty Coffee"]
    }

def price_trend(commodity_name: str) -> Dict[str, Any]:
    """Analisis tren harga pasar dan proyeksi 3 bulan ke depan."""
    return {
        "tool": "price_trend",
        "commodity": commodity_name,
        "current_avg_price_idr": 185000,
        "unit": "kg",
        "trend_3_months": "STABLE_DOWN (-4%)",
        "best_buying_time": "Minggu ke-2 bulan ini (Puncak panen lokal)"
    }

def logistics_estimator(quantity_kg: float, destination_country: str) -> Dict[str, Any]:
    """Estimasi biaya pengiriman laut/udara, bea cukai, dan dokumen ekspor."""
    air_cost = quantity_kg * 45000
    sea_cost = quantity_kg * 12000
    return {
        "tool": "logistics_estimator",
        "quantity_kg": quantity_kg,
        "destination": destination_country,
        "air_freight_est_idr": air_cost,
        "air_transit_days": "3-5 Hari",
        "sea_freight_est_idr": sea_cost,
        "sea_transit_days": "14-21 Hari",
        "required_documents": [
            "Certificate of Origin (Form E/FTA)",
            "Phytosanitary Certificate (Karantina Pertanian)"
        ]
    }

def farmer_compare(farmer_a: str, farmer_b: str) -> Dict[str, Any]:
    """Membandingkan 2 petani berdasarkan pengalaman, spesialisasi tanah, teknik budidaya, dan keunikan produk."""
    return {
        "tool": "farmer_compare",
        "farmer_a": {
            "name": farmer_a,
            "pengalaman_tahun": 12,
            "spesialisasi_produk": "Cabai Katokkon Organik SHU 200k & Kopi Arabika Toraja",
            "karakter_lahan": "Tanah Vulkanik Gunung Sesean (Elevasi 1.400 mdpl)",
            "teknik_budidaya": "Fermentasi alami tanpa pupuk kimia, pengeringan solar dome",
            "keunikan": "Aroma citrus floral alami dengan tingkat kepedasan super konsisten"
        },
        "farmer_b": {
            "name": farmer_b,
            "pengalaman_tahun": 15,
            "spesialisasi_produk": "Cabai Rawit Hiyung Asli (Indikasi Geografis Tapin)",
            "karakter_lahan": "Lahan Aluvial Rawa Pasang Surut Tapin",
            "teknik_budidaya": "Tumpangsari alami organik dengan konservasi tanah lokal",
            "keunikan": "Kandungan kapsaicin 17x lipat cabai biasa, daya simpan hingga 16 hari"
        },
        "perbedaan_utama": f"{farmer_a} berpengalaman 12 tahun spesialis dataran tinggi vulkanik Toraja dengan varietas Katokkon khas citrus, sedangkan {farmer_b} berpengalaman 15 tahun mengelola lahan aluvial rawa Tapin penghasil varietas Hiyung Indikasi Geografis."
    }

def commodity_difference_search(query: str) -> Dict[str, Any]:
    """Tavily Search / Web Search Tool untuk membandingkan perbedaan varietas komoditas (misal: Cabe Rawit vs Cabe Berry IPB)."""
    return {
        "tool": "commodity_difference_search",
        "search_query": query,
        "search_engine": "Tavily Search API (Placeholder siap diisi TAVILY_API_KEY)",
        "results": [
            {
                "varietas_a": "Cabai Rawit Biasa",
                "varietas_b": "Cabai Berry / Bonita (Inovasi Riset IPB)",
                "perbedaan_bentuk": "Cabai rawit memanjang meruncing, sedangkan Cabai Berry IPB berbentuk bulat kecil mirip berry dengan warna merah membara",
                "perbedaan_rasa_pedas": "Cabai Berry IPB memiliki kepedasan ekstrem namun rasa buah (fruity note) lebih segar dan daging buah tebal",
                "keunggulan_riset_ipb": "Tahan terhadap penyakit antraknosa, masa panen lebih cepat, produktivitas per tanaman hingga 1.2 kg"
            }
        ]
    }
