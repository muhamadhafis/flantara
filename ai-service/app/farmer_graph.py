import os
import json
import re
from typing import Dict, Any, Optional, List
from dotenv import load_dotenv
from pydantic import BaseModel, Field

from app.llm import get_llm_client, get_llm_model
from app.state import ChatMessage
from app.tools.farmer_tools import (
    weather_bmkg_check,
    market_trend_radar,
    price_benchmark,
    export_readiness_checker,
    trust_score_advisor,
    story_specialist_classifier,
    harvest_demand_alert
)

load_dotenv()

class FarmerAgentState(BaseModel):
    messages: List[ChatMessage] = Field(default_factory=list)
    detected_tool: Optional[str] = None
    commodity: Optional[str] = None
    region: Optional[str] = None
    farmer_price: Optional[float] = None
    destination_country: Optional[str] = None
    uploaded_docs: List[str] = Field(default_factory=list)
    current_trust_score: Optional[float] = None
    needs_clarification: bool = False
    clarification_question: Optional[str] = None
    tool_result: Optional[Dict[str, Any]] = None

# ── Router & Intent Detection Node for Farmer ──
def farmer_intent_router_node(state: FarmerAgentState) -> FarmerAgentState:
    messages = state.messages
    if not messages:
        return state

    last_user_msg = [m for m in messages if m.role == "user"][-1].content.lower()

    if any(k in last_user_msg for k in ["cuaca", "bmkg", "hujan", "panen", "kalender", "weather", "forecast", "ramalan"]):
        state.detected_tool = "weather_bmkg_check"
        regions = [
            "malang", "toraja", "tapin", "kerinci", "gayo", "banda", "bali", "flores",
            "berau", "alor", "purwakarta", "bogor", "bandung", "surabaya", "medan",
            "makassar", "semarang", "solo", "solok", "ciwidey", "banyuwangi", "lampung"
        ]
        for r in regions:
            if r in last_user_msg:
                state.region = r.capitalize()
                break
        
        if not state.region:
            match = re.search(r'(?:cuaca|di|daerah|wilayah)\s+([a-zA-Z]+)', last_user_msg)
            if match:
                state.region = match.group(1).capitalize()

    elif any(k in last_user_msg for k in ["tren", "radar", "buyer", "trend", "pasar global", "paling dicari", "popular"]):
        state.detected_tool = "market_trend_radar"
        for c in ["vanilla", "vanili", "cacao", "kakao", "kopi", "coffee", "kayu manis", "cabe", "lada"]:
            if c in last_user_msg:
                state.commodity = c
                break

    elif any(k in last_user_msg for k in ["harga", "price", "benchmark", "wajar", "kemahalan", "kemurahan", "pasang harga"]):
        state.detected_tool = "price_benchmark"
        nums = re.findall(r'\d+', last_user_msg.replace('.', '').replace(',', ''))
        if nums:
            state.farmer_price = float(nums[0])
        for c in ["vanilla", "vanili", "cacao", "kakao", "kopi", "coffee", "kayu manis", "cabe", "lada"]:
            if c in last_user_msg:
                state.commodity = c
                break

    elif any(k in last_user_msg for k in ["ekspor", "export", "persyaratan", "negara", "dokumen", "syarat", "japan", "usa", "germany", "singapore"]):
        state.detected_tool = "export_readiness_checker"
        countries = ["japan", "jepang", "usa", "amerika", "germany", "jerman", "singapore", "singapura"]
        for c in countries:
            if c in last_user_msg:
                state.destination_country = c.capitalize()
                break

    elif any(k in last_user_msg for k in ["skor", "trust score", "tier", "naik tier", "reputasi", "badge", "bintang"]):
        state.detected_tool = "trust_score_advisor"
        nums = re.findall(r'\d+', last_user_msg)
        if nums:
            state.current_trust_score = float(nums[0])

    elif any(k in last_user_msg for k in ["spesialis", "specialist", "badge", "keahlian", "profile"]):
        state.detected_tool = "story_specialist_classifier"

    elif any(k in last_user_msg for k in ["permintaan", "pre-order", "buyer cari", "demand", "pesanan"]):
        state.detected_tool = "harvest_demand_alert"
        for c in ["vanilla", "vanili", "cacao", "kakao", "kopi", "coffee", "kayu manis", "cabe", "lada"]:
            if c in last_user_msg:
                state.commodity = c
                break
    else:
        state.detected_tool = "market_trend_radar"

    return state

# ── Data Shaping & Validation Node ──
def farmer_data_shaping_validator_node(state: FarmerAgentState) -> FarmerAgentState:
    tool = state.detected_tool

    if tool == "export_readiness_checker":
        if not state.destination_country:
            state.needs_clarification = True
            state.clarification_question = "Bisa sebutkan negara tujuan ekspor yang ingin Anda cek persyaratannya (misal: *Jepang*, *Amerika Serikat*, atau *Jerman*)?"
            return state

    if tool == "price_benchmark":
        if not state.commodity:
            state.needs_clarification = True
            state.clarification_question = "Bisa sebutkan nama komoditas yang ingin Anda cek patokan harganya (misal: *Kopi Arabika*, *Kakao*, *Vanili*)?"
            return state

    state.needs_clarification = False
    return state

# ── Tool Execution Node ──
def farmer_tool_execution_node(state: FarmerAgentState) -> FarmerAgentState:
    tool = state.detected_tool
    last_user_msg = [m for m in state.messages if m.role == "user"][-1].content

    try:
        if tool == "weather_bmkg_check":
            state.tool_result = weather_bmkg_check.invoke({"region": state.region or "Malang"})
        elif tool == "market_trend_radar":
            state.tool_result = market_trend_radar.invoke({"commodity": state.commodity or "General"})
        elif tool == "price_benchmark":
            state.tool_result = price_benchmark.invoke({"commodity": state.commodity or "Kopi", "farmer_price": state.farmer_price or 0})
        elif tool == "export_readiness_checker":
            state.tool_result = export_readiness_checker.invoke({"destination_country": state.destination_country or "Japan", "uploaded_docs": state.uploaded_docs})
        elif tool == "trust_score_advisor":
            state.tool_result = trust_score_advisor.invoke({"current_trust_score": state.current_trust_score or 25})
        elif tool == "story_specialist_classifier":
            state.tool_result = story_specialist_classifier.invoke({"farm_story_text": last_user_msg})
        elif tool == "harvest_demand_alert":
            state.tool_result = harvest_demand_alert.invoke({"commodity": state.commodity or "Vanilla", "region": state.region or "Indonesia"})
        else:
            state.tool_result = market_trend_radar.invoke({"commodity": last_user_msg})
    except Exception as e:
        state.tool_result = {"tool": tool, "info": str(e)}

    return state

# ── Synthesis & Response Generation Node ──
def farmer_response_synthesizer_node(state: FarmerAgentState) -> str:
    if state.needs_clarification:
        return state.clarification_question or "Mohon berikan detail tambahan."

    client = get_llm_client("farmer")
    model_name = get_llm_model("farmer")
    tool = state.detected_tool

    link_guidelines = {
        "weather_bmkg_check": "[🌤️ Lihat Jadwal Panen & Presisi Cuaca](/farmer/dashboard)",
        "market_trend_radar": "[📊 Lihat Tren Pasar Global](/farmer/dashboard)",
        "price_benchmark": "[🏷️ Atur Harga Produk Saya](/farmer/products)",
        "export_readiness_checker": "[📜 Cek Kelengkapan Dokumen Ekspor](/farmer/export-readiness)",
        "trust_score_advisor": "[⭐ Naikkan Trust Score & Tier](/farmer/dashboard)",
        "story_specialist_classifier": "[✍️ Generate / Edit Story Kebun](/farmer/story)",
        "harvest_demand_alert": "[🌾 Buka Pre-Order Sekarang](/farmer/products)"
    }
    tool_link = link_guidelines.get(tool, "[🚜 Buka Dashboard Petani](/farmer/dashboard)")

    system_prompt = f"""Anda adalah AI Pendamping Petani Flantara (POV Petani).
Tugas Anda membantu petani lokal Indonesia agar siap melakukan ekspor dan mendapatkan harga terbaik.

PANDUAN BALASAN (DILARANG MENGGUNAKAN SALAM MENGULANG / GAUSAH TAMPILKAN TEKS PEMBUKA TEMPLATE):
1. LANGSUNG TAMPILKAN HASIL ANALISIS ATAU PRAKIRAAN UNTUK WILAYAH/KOMODITAS TARGET (CONTOH: LANGSUNG MULAI DENGAN "🌦️ **Prakiraan Cuaca Malang (7 Hari Ke Depan)**:").
2. BALAS DENGAN BAHASA INDONESIA YANG SANGAT RAMAH, JELAS, DAN MEMBANGKITKAN SEMANGAT PETANI.
3. Gunakan format poin-poin bertingkat (-) yang rapi dan mudah dibaca di layar HP.
4. CETAK TEBAL (**kata kunci**) pada suhu, tanggal, persentase, harga, dan tindakan kebun.
5. Maksimal 350 kata.
6. AKHIRI DENGAN TOMBOL LINK DINAMIS BERIKUT:
   {tool_link}

TOOL EXECUTED: {tool}
TOOL DATA: {json.dumps(state.tool_result, ensure_ascii=False)}
"""

    conv = [{"role": "system", "content": system_prompt}]
    for m in state.messages[-5:]:
        conv.append({"role": m.role, "content": m.content})

    resp = client.chat.completions.create(
        model=model_name,
        messages=conv,
        temperature=0.3,
        max_tokens=500
    )
    return resp.choices[0].message.content


def run_farmer_graph(state: FarmerAgentState) -> Dict[str, Any]:
    s1 = farmer_intent_router_node(state)
    s2 = farmer_data_shaping_validator_node(s1)
    if s2.needs_clarification:
        return {
            "messages": [
                {"role": "assistant", "content": s2.clarification_question or "Mohon berikan detail tambahan."}
            ]
        }
    s3 = farmer_tool_execution_node(s2)
    response_text = farmer_response_synthesizer_node(s3)
    return {
        "messages": [
            {"role": "assistant", "content": response_text}
        ]
    }
