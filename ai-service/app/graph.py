import os
import json
import re
from typing import Dict, Any, List
from dotenv import load_dotenv

from app.llm import get_llm_client, get_llm_model
from app.state import AgentState
from app.tools.tools import (
    seasonal_planner, flavor_pairing, price_trend,
    logistics_estimator, farmer_compare, taste_classifier,
    commodity_difference_search
)

load_dotenv()

# ── Router & Intent Detection Node ──
def intent_router_node(state: AgentState) -> AgentState:
    messages = state.messages
    if not messages:
        return state

    last_user_msg = [m for m in messages if m.role == "user"][-1].content.lower()

    if any(k in last_user_msg for k in ["variety", "difference", "varietas", "berry chili", "ipb", "compare commodity", "species"]):
        state.detected_tool = "commodity_difference_search"

    elif any(k in last_user_msg for k in ["compare", "farmer", "petani", "dian", "syahril", "vs", "versus"]):
        state.detected_tool = "farmer_compare"
        words = re.findall(r'\b[A-Z][a-z]+\b', last_user_msg)
        if len(words) >= 2:
            state.farmer_a = words[0]
            state.farmer_b = words[1]
        elif len(words) == 1:
            state.farmer_a = words[0]

    elif any(k in last_user_msg for k in ["shipping", "freight", "customs", "tax", "export", "logistics", "delivery", "kg", "japan", "singapore", "ongkir"]):
        state.detected_tool = "logistics_estimator"
        nums = re.findall(r'\d+', last_user_msg)
        if nums:
            state.logistics_quantity_kg = float(nums[0])
        countries = ["japan", "singapore", "germany", "usa", "australia", "netherlands", "korea", "jepang", "singapura"]
        for c in countries:
            if c in last_user_msg:
                state.logistics_destination = c.capitalize()
                break

    elif any(k in last_user_msg for k in ["season", "harvest", "calendar", "pre-order", "availability"]):
        state.detected_tool = "seasonal_planner"
    elif any(k in last_user_msg for k in ["substitute", "pairing", "flavor", "flavor profile", "ganti", "cocok"]):
        state.detected_tool = "flavor_pairing"
    elif any(k in last_user_msg for k in ["price", "trend", "cost", "market", "cheap", "harga"]):
        state.detected_tool = "price_trend"
    else:
        state.detected_tool = "taste_classifier"

    return state

# ── Data Shaping & Validation Node ──
def data_shaping_validator_node(state: AgentState) -> AgentState:
    tool = state.detected_tool

    if tool == "farmer_compare":
        if not state.farmer_a or not state.farmer_b:
            state.needs_clarification = True
            if state.farmer_a:
                state.clarification_question = f"Sure! You selected **{state.farmer_a}**. Please mention 1 more farmer or region to compare with (e.g. *Syahril Tapin* or *Hasan Kerinci*)?"
            else:
                state.clarification_question = "Sure, I can compare farmers for you! Please mention 2 farmers or regional origins to compare (e.g., *Pak Dian Toraja* and *Pak Syahril Tapin*)?"
            return state

    if tool == "logistics_estimator":
        if not state.logistics_quantity_kg or not state.logistics_destination:
            state.needs_clarification = True
            missing = []
            if not state.logistics_quantity_kg:
                missing.append("quantity/weight (in kg)")
            if not state.logistics_destination:
                missing.append("destination country/city")
            state.clarification_question = f"Please specify: **{', '.join(missing)}** to calculate accurate freight & customs estimates."
            return state

    state.needs_clarification = False
    return state

# ── Tool Execution Node ──
def tool_execution_node(state: AgentState) -> AgentState:
    tool = state.detected_tool
    last_user_msg = [m for m in state.messages if m.role == "user"][-1].content

    if tool == "farmer_compare":
        state.tool_result = farmer_compare(state.farmer_a or "Farmer A", state.farmer_b or "Farmer B")
    elif tool == "commodity_difference_search":
        state.tool_result = commodity_difference_search(last_user_msg)
    elif tool == "logistics_estimator":
        state.tool_result = logistics_estimator(state.logistics_quantity_kg or 50, state.logistics_destination or "Japan")
    elif tool == "seasonal_planner":
        state.tool_result = seasonal_planner(last_user_msg)
    elif tool == "flavor_pairing":
        state.tool_result = flavor_pairing(last_user_msg)
    elif tool == "price_trend":
        state.tool_result = price_trend(last_user_msg)
    else:
        state.tool_result = taste_classifier(last_user_msg)

    return state

# ── Synthesis & Response Generation Node ──
def response_synthesizer_node(state: AgentState) -> str:
    """Generate professional, global export-ready ENGLISH response."""
    if state.needs_clarification:
        return state.clarification_question or "Please provide additional details."

    client = get_llm_client("buyer")
    model_name = get_llm_model("buyer")
    tool = state.detected_tool

    link_guidelines = {
        "farmer_compare": "[👨‍🌾 View Farmer Profiles & Certifications](/farmers)",
        "commodity_difference_search": "[🌶️ Explore Chili & Commodity Catalog](/explore?search=chili)",
        "logistics_estimator": "[✈️ Open Logistics Estimator & Cargo Slot](/buyer/dashboard)",
        "seasonal_planner": "[📅 Lock Harvest Pre-Order Slot](/explore?search=vanilla)",
        "flavor_pairing": "[🌱 Explore Flavor Substitutes Catalog](/explore?search=spices)",
        "price_trend": "[📊 Order at Lowest Market Rate](/explore?search=coffee)",
        "taste_classifier": "[🎨 Browse Curated Taste Style Collections](/explore)"
    }
    tool_link = link_guidelines.get(tool, "[🛒 View Sourcing Catalog](/explore)")

    system_prompt = f"""You are Flantara's Senior Global Sourcing & Investment AI Specialist.
ALWAYS RESPOND EXCLUSIVELY IN HIGH-LEVEL PROFESSIONAL ENGLISH FOR GLOBAL EXPORT BUYERS AND INVESTORS.

GLOBAL EXPORT FORMATTING GUIDELINES:
1. MAX 500 TOKENS OUTPUT. Clear, professional, structured, persuasive for global buyers/importers.
2. USE HEAVY BOLDING for all prices, metrics, certifications, origins, and key takeaways (e.g. **$12.50 / kg**, **Organic & Fair Trade**, **Peak Harvest**).
3. FOCUS ON EXPORT ADVANTAGES: Quality standards, international certifications, origin terroir, logistics readiness.
4. END YOUR RESPONSE WITH THIS EXACT DYNAMIC BUTTON LINK:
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


def run_buyer_graph(state: AgentState) -> Dict[str, Any]:
    s1 = intent_router_node(state)
    s2 = data_shaping_validator_node(s1)
    if s2.needs_clarification:
        return {
            "messages": [
                {"role": "assistant", "content": s2.clarification_question or "Please provide more details."}
            ]
        }
    s3 = tool_execution_node(s2)
    response_text = response_synthesizer_node(s3)
    return {
        "messages": [
            {"role": "assistant", "content": response_text}
        ]
    }
