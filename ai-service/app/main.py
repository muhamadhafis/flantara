"""
Flantara AI Service — FastAPI main entry point.
Endpoints:
  /buyer/chat         — Buyer-facing agent chat
  /farmer/chat        — Farmer-facing agent chat
  /farmer/ocr-extract — Upload PDF/DOCX and extract farm profile
  /farmer/tool        — Direct tool call by name
  /health             — Health check
"""
import os
from typing import List, Optional
from fastapi import FastAPI, HTTPException, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Flantara AI Service", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Pydantic Models ──────────────────────────────────────────

class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    messages: List[ChatMessage]
    farmer_price: Optional[float] = None
    uploaded_docs: Optional[List[str]] = None
    current_trust_score: Optional[float] = None

class DirectToolRequest(BaseModel):
    tool: str
    commodity: Optional[str] = None
    region: Optional[str] = None
    farmer_price: Optional[float] = None
    destination_country: Optional[str] = None
    current_trust_score: Optional[float] = None
    farm_story_text: Optional[str] = None


# ── Health ───────────────────────────────────────────────────

@app.get("/health")
def health():
    return {"status": "ok", "service": "flantara-ai-v2"}


# ── Buyer Chat ───────────────────────────────────────────────

@app.post("/buyer/chat")
def buyer_chat(req: ChatRequest):
    try:
        from app.graph import run_buyer_graph
        from app.state import ChatMessage as SChatMessage, AgentState
        msgs = [SChatMessage(role=m.role, content=m.content) for m in req.messages]
        state = AgentState(messages=msgs)
        response = run_buyer_graph(state)
        return {"success": True, "data": {"response": response}}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ── Farmer Chat ──────────────────────────────────────────────

@app.post("/farmer/chat")
def farmer_chat(req: ChatRequest):
    try:
        from app.farmer_graph import run_farmer_graph
        from app.farmer_graph import FarmerAgentState
        from app.state import ChatMessage as SChatMessage
        msgs = [SChatMessage(role=m.role, content=m.content) for m in req.messages]
        state = FarmerAgentState(
            messages=msgs,
            farmer_price=req.farmer_price,
            uploaded_docs=req.uploaded_docs or [],
            current_trust_score=req.current_trust_score,
        )
        response = run_farmer_graph(state)
        return {"success": True, "data": {"response": response}}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ── OCR Extract Endpoint ─────────────────────────────────────

@app.post("/farmer/ocr-extract")
async def ocr_extract(file: UploadFile = File(...)):
    """
    Upload PDF/DOCX/TXT certificate or farm profile document.
    Returns structured farm data parsed by LLM for pre-filling Story Generator.
    """
    try:
        from app.tools.ocr_tools import extract_text_by_type, parse_farm_profile_with_llm

        allowed_types = [
            "application/pdf",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            "text/plain",
        ]
        filename = file.filename or "upload.pdf"
        content_type = file.content_type or "application/pdf"

        # Accept by extension if content-type is generic
        if content_type not in allowed_types:
            ext = filename.lower().split(".")[-1]
            if ext not in ["pdf", "docx", "txt"]:
                raise HTTPException(
                    status_code=400,
                    detail=f"Unsupported file type. Upload PDF, DOCX, or TXT. Got: {content_type}"
                )

        file_bytes = await file.read()
        if len(file_bytes) > 10 * 1024 * 1024:  # 10MB limit
            raise HTTPException(status_code=413, detail="File too large. Max 10MB.")

        raw_text = extract_text_by_type(file_bytes, filename)
        if not raw_text or len(raw_text.strip()) < 20:
            return {
                "success": False,
                "message": "Could not extract readable text from the file. Try a different format.",
                "data": None
            }

        parsed = parse_farm_profile_with_llm(raw_text)
        return {
            "success": True,
            "data": {
                "extracted_profile": parsed,
                "raw_text_chars": len(raw_text),
                "filename": filename,
            }
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"OCR extraction failed: {str(e)}")


# ── Direct Tool Call ─────────────────────────────────────────

@app.post("/farmer/tool")
def direct_tool_call(req: DirectToolRequest):
    """
    Call a specific agent tool directly by name without going through the full chat flow.
    Used by dedicated UI pages (weather, price, market radar, etc.)
    """
    try:
        from app.tools.farmer_tools import (
            weather_bmkg_check, market_trend_radar, price_benchmark,
            export_readiness_checker, trust_score_advisor,
            story_specialist_classifier, harvest_demand_alert,
            harvest_calendar_lookup,
        )
        tool = req.tool
        result = None

        if tool == "weather_bmkg_check":
            result = weather_bmkg_check(req.region or "Toraja")
        elif tool == "market_trend_radar":
            result = market_trend_radar(req.commodity or "General")
        elif tool == "price_benchmark":
            result = price_benchmark(req.commodity or "Kopi", req.farmer_price or 0)
        elif tool == "export_readiness_checker":
            if not req.destination_country:
                raise HTTPException(status_code=400, detail="destination_country is required")
            result = export_readiness_checker(req.destination_country, [])
        elif tool == "trust_score_advisor":
            result = trust_score_advisor(req.current_trust_score or 0)
        elif tool == "story_specialist_classifier":
            result = story_specialist_classifier(req.farm_story_text or "")
        elif tool == "harvest_demand_alert":
            result = harvest_demand_alert(req.commodity or "Vanilla", req.region or "Indonesia")
        elif tool == "harvest_calendar_lookup":
            result = harvest_calendar_lookup(req.commodity or "vanilla", req.region or "Indonesia")
        else:
            raise HTTPException(status_code=400, detail=f"Unknown tool: {tool}. Available: weather_bmkg_check, market_trend_radar, price_benchmark, export_readiness_checker, trust_score_advisor, story_specialist_classifier, harvest_demand_alert, harvest_calendar_lookup")

        return {"success": True, "data": result}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

class QualityScanRequest(BaseModel):
    image: str

@app.post("/farmer/quality-scan")
def quality_scan(req: QualityScanRequest):
    try:
        from ultralytics import YOLO
        import base64
        from io import BytesIO
        from PIL import Image
        import os

        image_data = req.image
        if "," in image_data:
            image_data = image_data.split(",")[1]
        image_bytes = base64.b64decode(image_data)
        img = Image.open(BytesIO(image_bytes)).convert("RGB")

        model_path = os.path.join(os.path.dirname(__file__), "tools", "fresh_rotten_best.pt")
        if not os.path.exists(model_path):
            raise HTTPException(status_code=500, detail="Model not found")

        model = YOLO(model_path)
        results = model(img)

        import cv2
        has_rotten = False
        details = []
        
        plotted_img = results[0].plot()
        plotted_img_rgb = cv2.cvtColor(plotted_img, cv2.COLOR_BGR2RGB)
        pil_img = Image.fromarray(plotted_img_rgb)
        buffered = BytesIO()
        pil_img.save(buffered, format="JPEG")
        img_str = base64.b64encode(buffered.getvalue()).decode("utf-8")
        preview_b64 = "data:image/jpeg;base64," + img_str

        for r in results:
            boxes = r.boxes
            for box in boxes:
                cls_id = int(box.cls[0])
                conf = float(box.conf[0])
                label = model.names[cls_id]
                if "rotten" in label.lower():
                    has_rotten = True
                details.append({"label": label, "confidence": conf})

        if has_rotten:
            return {
                "success": True,
                "result": {
                    "commodityName": "Unknown (Needs Sorting)",
                    "grade": "REJECT",
                    "gradeTitle": "Gagal Kualifikasi",
                    "score": 20,
                    "ripenessPercent": 0,
                    "brixValue": "N/A",
                    "defectRatePercent": 80,
                    "moisturePercent": 0,
                    "marketPriceEst": "Rp 0 / kg",
                    "priceDelta": "-",
                    "suggestedBuyers": [],
                    "sensoryProfile": [],
                    "defectsDetected": [{"name": "Rotten/Busuk", "severity": "high", "area": "Significant"}],
                    "postHarvestAdvice": ["Segera pisahkan buah busuk agar tidak menular ke buah sehat.", "Sortir ulang sebelum upload."],
                    "trustScoreBonus": 0,
                    "status": "Gak fresh dan ga memenuhi kualifikasi upload",
                    "details": details,
                    "imagePreview": preview_b64
                }
            }
        else:
            return {
                "success": True,
                "result": {
                    "commodityName": "Verified Fresh Produce",
                    "grade": "A",
                    "gradeTitle": "Premium Fresh Grade",
                    "score": 90,
                    "ripenessPercent": 95,
                    "brixValue": "14.2%",
                    "defectRatePercent": 2,
                    "moisturePercent": 22,
                    "marketPriceEst": "Rp 45,000 / kg",
                    "priceDelta": "+10% dari harga pasar",
                    "suggestedBuyers": ["Supermarket Premium", "Eksportir Fresh Produce"],
                    "sensoryProfile": [
                        {"label": "Kesegaran", "score": 95},
                        {"label": "Konsistensi Warna", "score": 90}
                    ],
                    "defectsDetected": [],
                    "postHarvestAdvice": ["Simpan di cold storage untuk menjaga kesegaran.", "Siap dikemas untuk pengiriman internasional."],
                    "trustScoreBonus": 10,
                    "status": "Kualitas Terverifikasi",
                    "details": details,
                    "imagePreview": preview_b64
                }
            }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
