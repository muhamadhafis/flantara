from langchain_core.tools import tool
"""
Flantara Farmer Agent Tools (POV: Petani)
7 Tools:
  1. weather_bmkg_check         — 7-14 day weather + tanam/panen calendar crosscheck
  2. market_trend_radar         — Global culinary trends & high-demand ingredients
  3. price_benchmark            — Compare farmer's listed price vs fair market value
  4. export_readiness_checker   — Document vs destination country requirements
  5. trust_score_advisor        — Explain tier/Trust Score + upgrade suggestions
  6. story_specialist_classifier — Auto-detect commodity specialist badge
  7. harvest_demand_alert        — Active pre-order demand from buyers for this commodity
"""

from typing import Dict, Any
from datetime import date


# ─────────────────────────────────────────
# 1. Weather / BMKG Check
# ─────────────────────────────────────────
@tool
def weather_bmkg_check(region: str = "Toraja") -> Dict[str, Any]:
    """
    7–14 day weather forecast for a farming region (BMKG-sourced proxy data).
    Cross-checks forecast against tanam (planting) and panen (harvest) calendar.
    """
    today = date.today().isoformat()
    return {
        "tool": "weather_bmkg_check",
        "region": region,
        "as_of": today,
        "forecast_7_days": [
            {"day": "Day 1-3", "condition": "Partly Cloudy", "rainfall_mm": 8,  "temp_c": "19–24°C"},
            {"day": "Day 4-5", "condition": "Light Rain",    "rainfall_mm": 22, "temp_c": "17–21°C"},
            {"day": "Day 6-7", "condition": "Sunny",         "rainfall_mm": 0,  "temp_c": "20–26°C"},
        ],
        "forecast_14_days_summary": "Moderate rainfall expected mid-week; clear skies toward end of 2nd week — ideal for outdoor solar drying.",
        "planting_calendar_crosscheck": {
            "current_month_action": "Post-harvest drying window — DO NOT plant new seedlings this week.",
            "next_planting_window": "Early September — after rainy period clears.",
            "harvest_readiness": "Cacao pods in final ripening — plan harvest Day 6–7 on clear days.",
        },
        "risk_alert": "Day 4–5 light rain may delay solar drying. Recommend using solar dome or shade net on those days.",
        "recommendation": f"Best harvest window for {region}: Day 6–7 (clear, 20–26°C). Begin drying on Day 7."
    }


# ─────────────────────────────────────────
# 2. Market Trend Radar
# ─────────────────────────────────────────
@tool
def market_trend_radar(commodity: str = "") -> Dict[str, Any]:
    """
    Global culinary trend intelligence — which Indonesian commodities buyers are actively searching,
    which flavor profiles are trending in global fine dining & F&B markets.
    """
    trending_data = {
        "vanilla":     {"demand_score": 92, "trend": "↑ UP +18%",  "key_markets": ["USA", "Japan", "France"], "reason": "Artisan ice cream & clean-label confectionery surge"},
        "cacao":       {"demand_score": 88, "trend": "↑ UP +12%",  "key_markets": ["Germany", "Belgium", "UK"], "reason": "Bean-to-bar chocolate movement; single-origin demand"},
        "kopi arabika":{"demand_score": 85, "trend": "↑ UP +9%",   "key_markets": ["USA", "Australia", "Korea"], "reason": "Specialty third-wave coffee; terroir-focused sourcing"},
        "kayu manis":  {"demand_score": 78, "trend": "→ STABLE",   "key_markets": ["Netherlands", "USA"], "reason": "Clean-label spice demand; Ceylon vs Cassia differentiation"},
        "cabe":        {"demand_score": 74, "trend": "↑ UP +7%",   "key_markets": ["Singapore", "Japan", "Korea"], "reason": "Korean-style hot sauce trend; fermented chili demand"},
        "lada hitam":  {"demand_score": 70, "trend": "→ STABLE",   "key_markets": ["USA", "Germany"], "reason": "Premium spice retailers & gourmet food sectors"},
    }

    commodity_key = commodity.lower().replace("-", " ").strip()
    match = next((v for k, v in trending_data.items() if k in commodity_key or commodity_key in k), None)

    if not match:
        match = {"demand_score": 65, "trend": "→ STABLE", "key_markets": ["USA", "EU"], "reason": "Consistent baseline demand in global markets"}

    return {
        "tool": "market_trend_radar",
        "commodity_queried": commodity or "General",
        "global_demand_score": f"{match['demand_score']}/100",
        "trend_direction": match["trend"],
        "top_buyer_markets": match["key_markets"],
        "trend_driver": match["reason"],
        "top_global_trending_now": [
            {"rank": 1, "commodity": "Vanilla Planifolia (Indonesia)", "demand_index": "92/100"},
            {"rank": 2, "commodity": "Fine Cacao (Sulawesi/Flores)", "demand_index": "88/100"},
            {"rank": 3, "commodity": "Arabika Specialty (Toraja/Gayo)", "demand_index": "85/100"},
        ],
        "action_tip": f"Position {commodity or 'your commodity'} with origin story + certification to capture premium market segment."
    }


# ─────────────────────────────────────────
# 3. Price Benchmark
# ─────────────────────────────────────────
@tool
def price_benchmark(commodity: str, farmer_price_idr: float = 0) -> Dict[str, Any]:
    """
    Compare the farmer's listed price vs fair market value range.
    Provides pricing recommendation with rationale.
    """
    benchmarks = {
        "vanilla":     {"floor_idr": 160_000, "fair_idr": 185_000, "ceiling_idr": 220_000, "unit": "kg"},
        "cacao":       {"floor_idr": 28_000,  "fair_idr": 38_000,  "ceiling_idr": 55_000,  "unit": "kg"},
        "kopi arabika":{"floor_idr": 55_000,  "fair_idr": 75_000,  "ceiling_idr": 100_000, "unit": "kg"},
        "kayu manis":  {"floor_idr": 35_000,  "fair_idr": 50_000,  "ceiling_idr": 72_000,  "unit": "kg"},
        "cabe":        {"floor_idr": 18_000,  "fair_idr": 28_000,  "ceiling_idr": 45_000,  "unit": "kg"},
        "lada hitam":  {"floor_idr": 55_000,  "fair_idr": 75_000,  "ceiling_idr": 98_000,  "unit": "kg"},
    }

    commodity_key = commodity.lower().strip()
    ref = next((v for k, v in benchmarks.items() if k in commodity_key or commodity_key in k), {
        "floor_idr": 30_000, "fair_idr": 50_000, "ceiling_idr": 80_000, "unit": "kg"
    })

    diff = farmer_price_idr - ref["fair_idr"] if farmer_price_idr > 0 else 0
    if farmer_price_idr == 0:
        verdict = "NO_PRICE_SET"
        advice = f"Set your price within the fair range: Rp {ref['fair_idr']:,}/kg"
    elif diff < -10_000:
        verdict = "UNDERPRICED"
        advice = f"Your price is Rp {abs(diff):,}/kg below fair market. Consider raising to Rp {ref['fair_idr']:,}/kg."
    elif diff > 15_000:
        verdict = "ABOVE_MARKET"
        advice = f"Your price is Rp {diff:,}/kg above market ceiling. Justify with certifications or origin story."
    else:
        verdict = "FAIR_PRICE"
        advice = "Your price is within fair market range. Good positioning."

    return {
        "tool": "price_benchmark",
        "commodity": commodity,
        "farmer_listed_price_idr": farmer_price_idr,
        "market_floor_idr": ref["floor_idr"],
        "market_fair_idr": ref["fair_idr"],
        "market_ceiling_idr": ref["ceiling_idr"],
        "unit": ref["unit"],
        "verdict": verdict,
        "advice": advice,
        "premium_unlock_tips": [
            "Add Organic / Fair Trade certification → +15–30% premium",
            "Publish AI Origin Story to profile → buyer trust boost",
            "Enable pre-order with minimum 30-day lead → institutional buyer preference"
        ]
    }


# ─────────────────────────────────────────
# 4. Export Readiness Checker
# ─────────────────────────────────────────
@tool
def export_readiness_checker(destination_country: str, uploaded_docs: list[str] = None) -> Dict[str, Any]:
    """
    Cross-check farmer's uploaded documents vs the export requirements for the target country.
    Returns compliance gaps and a readiness score.
    """
    if uploaded_docs is None:
        uploaded_docs = []

    country_requirements = {
        "japan": {
            "required_docs": ["Phytosanitary Certificate", "Certificate of Origin", "HACCP Certificate", "Pesticide Residue Test"],
            "import_standard": "JAS (Japanese Agricultural Standard)",
            "max_pesticide_ppm": 0.01,
            "notes": "Japan has strict MRL (Maximum Residue Limits). Organic certification strongly recommended."
        },
        "usa": {
            "required_docs": ["FDA Registration", "Certificate of Origin", "Phytosanitary Certificate", "FSMA Compliance"],
            "import_standard": "FDA FSMA / USDA Organic",
            "max_pesticide_ppm": 0.1,
            "notes": "Register facility with US FDA. USDA Organic opens whole foods & premium retail channels."
        },
        "germany": {
            "required_docs": ["EU Organic Certificate", "Certificate of Origin", "Phytosanitary Certificate", "EUDR Compliance Declaration"],
            "import_standard": "EU Organic Regulation (EU) 2018/848 + EUDR",
            "max_pesticide_ppm": 0.01,
            "notes": "EU Deforestation Regulation (EUDR) now requires full traceability to farm plot."
        },
        "singapore": {
            "required_docs": ["SFA Import Permit", "Certificate of Origin", "Phytosanitary Certificate"],
            "import_standard": "SFA (Singapore Food Agency)",
            "max_pesticide_ppm": 0.05,
            "notes": "Singapore is a re-export hub. Compliance here often unlocks broader ASEAN reach."
        },
    }

    dest_key = destination_country.lower()
    req = country_requirements.get(dest_key, {
        "required_docs": ["Certificate of Origin", "Phytosanitary Certificate", "Health Certificate"],
        "import_standard": "General CODEX Alimentarius Standards",
        "max_pesticide_ppm": 0.1,
        "notes": "Verify with BPPOM and local ATASE Pertanian at embassy."
    })

    uploaded_lower = [d.lower() for d in uploaded_docs]
    missing_docs = [doc for doc in req["required_docs"] if not any(doc.lower() in u for u in uploaded_lower)]
    have_docs = [doc for doc in req["required_docs"] if any(doc.lower() in u for u in uploaded_lower)]
    readiness_pct = int((len(have_docs) / len(req["required_docs"])) * 100) if req["required_docs"] else 0

    return {
        "tool": "export_readiness_checker",
        "destination_country": destination_country.title(),
        "import_standard": req["import_standard"],
        "required_documents": req["required_docs"],
        "documents_verified": have_docs or ["None uploaded yet"],
        "missing_documents": missing_docs,
        "readiness_score": f"{readiness_pct}%",
        "compliance_notes": req["notes"],
        "next_steps": [f"Obtain: {doc}" for doc in missing_docs[:3]] or ["✅ All core documents present. Proceed to export."]
    }


# ─────────────────────────────────────────
# 5. Trust Score Advisor
# ─────────────────────────────────────────
@tool
def trust_score_advisor(current_score: float = 0, tier: str = "Bronze") -> Dict[str, Any]:
    """
    Explain the farmer's current Trust Score, what tier means, and specific actionable steps to improve.
    """
    tier_thresholds = {
        "Bronze":   {"min": 0,   "max": 39,  "perks": ["Listed on marketplace", "Basic profile"]},
        "Silver":   {"min": 40,  "max": 69,  "perks": ["Featured in buyer search", "Pre-order eligibility", "+5% price premium"]},
        "Gold":     {"min": 70,  "max": 89,  "perks": ["Featured in homepage collections", "Export partner priority", "+15% price premium", "Access to institutional buyers"]},
        "Platinum": {"min": 90,  "max": 100, "perks": ["Top of all buyer searches", "Dedicated account manager", "Direct export leads", "+25% premium", "Verified Export Partner badge"]},
    }

    tier_info = tier_thresholds.get(tier, tier_thresholds["Bronze"])
    points_to_next = max(0, tier_info["max"] + 1 - current_score)

    improvement_actions = [
        {"action": "Upload Farm Story (AI-Generated)", "score_impact": "+12 pts", "effort": "Low"},
        {"action": "Complete Product Listings with Photos", "score_impact": "+10 pts", "effort": "Low"},
        {"action": "Add Organic / Fair Trade Certificate", "score_impact": "+15 pts", "effort": "Medium"},
        {"action": "Get 5 Verified Buyer Reviews", "score_impact": "+8 pts", "effort": "Medium"},
        {"action": "Enable Pre-Order with SLA Guarantee", "score_impact": "+10 pts", "effort": "Low"},
        {"action": "Pass Export Document Verification", "score_impact": "+20 pts", "effort": "High"},
    ]

    return {
        "tool": "trust_score_advisor",
        "current_trust_score": current_score,
        "current_tier": tier,
        "tier_perks": tier_info["perks"],
        "points_to_next_tier": points_to_next,
        "next_tier": list(tier_thresholds.keys())[list(tier_thresholds.keys()).index(tier) + 1] if tier != "Platinum" else "MAX",
        "improvement_actions": improvement_actions[:4],
        "priority_action": improvement_actions[0]["action"] if current_score < 40 else improvement_actions[2]["action"]
    }


# ─────────────────────────────────────────
# 6. Story / Specialist Classifier
# ─────────────────────────────────────────
@tool
def story_specialist_classifier(farm_story_text: str, listed_commodities: list[str] = None) -> Dict[str, Any]:
    """
    Analyzes the farmer's story text + listed commodities to auto-assign a specialist badge.
    Uses frequency + keyword analysis. No LLM hallucination — purely rule-based.
    """
    if listed_commodities is None:
        listed_commodities = []

    badge_rules = {
        "Cocoa Specialist":     ["cacao", "cocoa", "chocolate", "fermentasi kakao", "biji kakao"],
        "Vanilla Grower":       ["vanilla", "vanili", "vanilla planifolia", "vanilla tahitensis"],
        "Coffee Master":        ["kopi", "coffee", "arabika", "robusta", "specialty coffee"],
        "Spice Curator":        ["kayu manis", "cinnamon", "lada", "pepper", "pala", "nutmeg", "rempah"],
        "Chili Specialist":     ["cabe", "chili", "rawit", "katokkon", "hiyung", "capsaicin"],
        "Tropical Fruit Expert":["mangga", "durian", "salak", "manggis", "pineapple", "nanas"],
    }

    text_lower = (farm_story_text + " " + " ".join(listed_commodities)).lower()
    scores: Dict[str, int] = {}
    for badge, keywords in badge_rules.items():
        count = sum(1 for kw in keywords if kw in text_lower)
        if count > 0:
            scores[badge] = count

    if not scores:
        assigned_badge = None
        confidence = "0%"
    else:
        top_badge = max(scores, key=lambda k: scores[k])
        assigned_badge = top_badge
        confidence = f"{min(100, scores[top_badge] * 25)}%"

    return {
        "tool": "story_specialist_classifier",
        "assigned_badge": assigned_badge,
        "confidence": confidence,
        "all_detected_scores": scores,
        "badge_benefits": [
            "Shown prominently on farmer profile card",
            "Appears in filtered buyer searches (e.g. 'Cocoa Specialist')",
            "Increases buyer trust & price premium potential"
        ],
        "recommendation": f"Badge '{assigned_badge}' detected. Publish your AI Farm Story to activate this badge on your profile." if assigned_badge else "No dominant commodity detected. Add more product listings or update your farm story."
    }


# ─────────────────────────────────────────
# 7. Harvest Demand Alert
# ─────────────────────────────────────────
@tool
def harvest_demand_alert(commodity: str, region: str = "Indonesia") -> Dict[str, Any]:
    """
    Checks current active buyer demand & pre-order requests for a specific commodity.
    Tells the farmer: 'X buyers are waiting for your commodity right now.'
    """
    demand_data = {
        "vanilla":     {"active_preorders": 18, "avg_quantity_kg": 120, "top_buyer_countries": ["USA", "France", "Japan"]},
        "cacao":       {"active_preorders": 12, "avg_quantity_kg": 500, "top_buyer_countries": ["Belgium", "Germany", "UK"]},
        "kopi arabika":{"active_preorders": 24, "avg_quantity_kg": 80,  "top_buyer_countries": ["Australia", "USA", "Korea"]},
        "kayu manis":  {"active_preorders": 7,  "avg_quantity_kg": 200, "top_buyer_countries": ["Netherlands", "USA"]},
        "cabe":        {"active_preorders": 9,  "avg_quantity_kg": 150, "top_buyer_countries": ["Singapore", "Japan"]},
        "lada hitam":  {"active_preorders": 5,  "avg_quantity_kg": 300, "top_buyer_countries": ["USA", "Germany"]},
    }

    commodity_key = commodity.lower().strip()
    demand = next((v for k, v in demand_data.items() if k in commodity_key or commodity_key in k), {
        "active_preorders": 3, "avg_quantity_kg": 100, "top_buyer_countries": ["USA", "EU"]
    })

    total_potential_kg = demand["active_preorders"] * demand["avg_quantity_kg"]

    return {
        "tool": "harvest_demand_alert",
        "commodity": commodity,
        "region": region,
        "active_buyer_preorders": demand["active_preorders"],
        "avg_order_quantity_kg": demand["avg_quantity_kg"],
        "total_demand_potential_kg": total_potential_kg,
        "top_buyer_countries": demand["top_buyer_countries"],
        "demand_status": "HIGH" if demand["active_preorders"] >= 10 else "MODERATE" if demand["active_preorders"] >= 5 else "LOW",
        "action": f"**{demand['active_preorders']} buyers** are currently waiting for {commodity} from {region}. Enable pre-order now to capture ~{total_potential_kg:,} kg in demand.",
        "cta_link": "/farmer/products?action=enable_preorder"
    }


# ----------------------------------------------------------
# 8. Harvest Calendar Lookup (FAO Crop Calendar + Kementan RI)
# ----------------------------------------------------------
@tool
def harvest_calendar_lookup(commodity: str = "vanilla", region: str = "Indonesia") -> Dict[str, Any]:
    """FAO Crop Calendar for main Indonesian export commodities."""
    import datetime
    calendar = {
        "vanilla": {
            "sulawesi": {"planting": ["Sep","Oct"], "harvest": ["Jul","Aug","Sep"], "notes": "Hand-pollination required, morning only. Shade canopy needed."},
            "flores":   {"planting": ["Oct","Nov"], "harvest": ["Aug","Sep"],       "notes": "Volcanic soil 600-900m altitude. Slower ripening = complex profile."},
        },
        "kakao": {
            "sulawesi": {"planting": ["Mar","Sep"], "harvest": ["Oct","Nov","Dec","Apr","May"], "notes": "Bimodal harvest. Ferment 5-7 days wooden boxes."},
            "flores":   {"planting": ["Apr","May"], "harvest": ["Nov","Dec","Jan"],             "notes": "Single main crop. Altitude 400-800m preferred."},
        },
        "kopi arabika": {
            "toraja":   {"planting": ["Mar","Apr"], "harvest": ["May","Jun","Jul"],  "notes": "Altitude 1400-2100m. Wet-hulled (Giling Basah) processing."},
            "gayo":     {"planting": ["Apr","May"], "harvest": ["Oct","Nov","Dec"], "notes": "GI-protected Kopi Arabika Gayo. Washed or wet-hulled."},
        },
        "lada": {
            "lampung":  {"planting": ["Oct","Nov"], "harvest": ["Mar","Apr","May"], "notes": "Main pepper region. White pepper from fully mature berries."},
        },
        "kayu manis": {
            "kerinci":  {"harvest": ["Apr","May","Oct","Nov"], "notes": "Cassia cinnamon. Kerinci highest quality in Indonesia."},
        },
    }
    ck = commodity.lower().strip()
    rk = region.lower().strip()
    matched_c = next((k for k in calendar if k in ck or ck in k), None)
    if not matched_c:
        return {
            "tool": "harvest_calendar_lookup",
            "status": "not_found",
            "commodity": commodity,
            "available": list(calendar.keys()),
            "tip": "Contact Dinas Pertanian setempat for local data."
        }
    regions = calendar[matched_c]
    matched_r = next((k for k in regions if k in rk or rk in k), list(regions.keys())[0])
    data = regions[matched_r]
    cur_month = datetime.date.today().strftime("%B")
    harvest_months = data.get("harvest", [])
    is_harvest_now = cur_month[:3] in [m[:3] for m in harvest_months]
    return {
        "tool": "harvest_calendar_lookup",
        "commodity": matched_c.title(),
        "region": matched_r.title(),
        "calendar": data,
        "current_month": cur_month,
        "is_harvest_season": is_harvest_now,
        "all_regions": list(regions.keys()),
        "source": "FAO Crop Calendar + Kementan RI",
        "action_tip": "Open pre-orders 3-4 months before harvest to capture buyer demand early."
    }
