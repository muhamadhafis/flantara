import io
import json
import re
import logging
from typing import Dict, Any

from app.llm import get_llm_client, get_llm_model

logger = logging.getLogger("uvicorn.error")

THINK_BLOCK_RE = re.compile(r"<think>[\s\S]*?</think>", re.IGNORECASE)
CODE_FENCE_RE = re.compile(r"```(?:json)?\s*([\s\S]*?)\s*```", re.IGNORECASE)

PROFILE_TEMPLATE: Dict[str, Any] = {
    "farm_name": "",
    "farm_location": "",
    "commodity": "",
    "cultivation_method": "",
    "soil_info": "",
    "altitude": "",
    "fermentation_duration": "",
    "drying_method": "",
    "harvest_method": "",
    "family_history": "",
    "certifications": [],
    "sensory_tags": [],
    "additional_details": "",
    "farm_story_draft": "",
}


def extract_text_from_pdf(file_bytes):
    try:
        import PyPDF2

        reader = PyPDF2.PdfReader(io.BytesIO(file_bytes))
        return "\n".join([pg.extract_text() or " " for pg in reader.pages]).strip()
    except Exception as e:
        logger.warning("PDF text extraction failed: %s", e)
        return ""


def extract_text_from_docx(file_bytes):
    try:
        from docx import Document

        doc = Document(io.BytesIO(file_bytes))
        return "\n".join([p.text.strip() for p in doc.paragraphs if p.text.strip()])
    except Exception as e:
        logger.warning("DOCX text extraction failed: %s", e)
        return ""


def extract_text_by_type(file_bytes, filename):
    n = filename.lower()
    if n.endswith(".pdf"):
        return extract_text_from_pdf(file_bytes)
    elif n.endswith(".docx"):
        return extract_text_from_docx(file_bytes)
    return file_bytes.decode("utf-8", errors="replace")


def _clean_llm_json(content: str) -> str:
    text = THINK_BLOCK_RE.sub("", content or "")
    fence = CODE_FENCE_RE.search(text)
    if fence:
        text = fence.group(1)
    text = text.strip()
    if not text.startswith("{"):
        start, end = text.find("{"), text.rfind("}")
        if start != -1 and end > start:
            text = text[start : end + 1]
    return text


def parse_farm_profile_with_llm(raw_text):
    profile = dict(PROFILE_TEMPLATE)

    try:
        client = get_llm_client("farmer")
        model_name = get_llm_model("farmer")
    except Exception as e:
        logger.warning("LLM client unavailable (%s), falling back to rule-based", e)
        return _rule_based_extraction(raw_text)

    schema = json.dumps(profile)
    system_prompt = (
        "Extract farm data into JSON. Return ONLY valid JSON:\n"
        + schema
        + "\nDo NOT invent info. sensory_tags: max 5. farm_story_draft: 2-3 sentences."
    )
    try:
        resp = client.chat.completions.create(
            model=model_name,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": raw_text[:4000]},
            ],
            temperature=0.1,
            max_tokens=900,
            response_format={"type": "json_object"},
        )
        content = resp.choices[0].message.content or ""
        p = json.loads(_clean_llm_json(content))
        merged = {**profile, **{k: v for k, v in p.items() if k in profile}}
        merged["_source"] = "llm"
        merged["_raw_text_preview"] = raw_text[:500]
        return merged
    except Exception as e:
        logger.warning(
            "LLM profile parsing failed (model=%s), falling back to rule-based: %s",
            model_name,
            e,
        )
        return _rule_based_extraction(raw_text)


def _rule_based_extraction(text):
    tl = text.lower()
    commodity_map = {
        "vanilla": "Vanilla",
        "kakao": "Kakao",
        "kopi": "Kopi",
    }
    commodity = next((v for k, v in commodity_map.items() if k in tl), "")
    profile = dict(PROFILE_TEMPLATE)
    profile["commodity"] = commodity
    profile["_source"] = "rule_based"
    return profile
