import os, io, json
from typing import Dict, Any
from app.llm import get_llm_client, get_llm_model

def extract_text_from_pdf(file_bytes):
    try:
        import PyPDF2
        reader = PyPDF2.PdfReader(io.BytesIO(file_bytes))
        return chr(10).join([pg.extract_text() or chr(32) for pg in reader.pages]).strip()
    except Exception as e:
        return str(e)

def extract_text_from_docx(file_bytes):
    try:
        from docx import Document
        doc = Document(io.BytesIO(file_bytes))
        return chr(10).join([p.text.strip() for p in doc.paragraphs if p.text.strip()])
    except Exception as e:
        return str(e)

def extract_text_by_type(file_bytes, filename):
    n = filename.lower()
    if n.endswith(chr(46)+chr(112)+chr(100)+chr(102)): return extract_text_from_pdf(file_bytes)
    elif n.endswith(chr(46)+chr(100)+chr(111)+chr(99)+chr(120)): return extract_text_from_docx(file_bytes)
    return file_bytes.decode(chr(117)+chr(116)+chr(102)+chr(45)+chr(56), errors=chr(114)+chr(101)+chr(112)+chr(108)+chr(97)+chr(99)+chr(101))

SCHEMA_KEYS = [chr(102)+chr(97)+chr(114)+chr(109)+chr(95)+chr(110)+chr(97)+chr(109)+chr(101), chr(102)+chr(97)+chr(114)+chr(109)+chr(95)+chr(108)+chr(111)+chr(99)+chr(97)+chr(116)+chr(105)+chr(111)+chr(110)]

def parse_farm_profile_with_llm(raw_text):
    try:
        client = get_llm_client("farmer")
        model_name = get_llm_model("farmer")
    except Exception:
        return _rule_based_extraction(raw_text)

    schema = json.dumps({chr(102)+chr(97)+chr(114)+chr(109)+chr(95)+chr(110)+chr(97)+chr(109)+chr(101): chr(32), chr(102)+chr(97)+chr(114)+chr(109)+chr(95)+chr(108)+chr(111)+chr(99)+chr(97)+chr(116)+chr(105)+chr(111)+chr(110): chr(32), chr(99)+chr(111)+chr(109)+chr(109)+chr(111)+chr(100)+chr(105)+chr(116)+chr(121): chr(32), chr(99)+chr(117)+chr(108)+chr(116)+chr(105)+chr(118)+chr(97)+chr(116)+chr(105)+chr(111)+chr(110)+chr(95)+chr(109)+chr(101)+chr(116)+chr(104)+chr(111)+chr(100): chr(32), chr(115)+chr(111)+chr(105)+chr(108)+chr(95)+chr(105)+chr(110)+chr(102)+chr(111): chr(32), chr(97)+chr(108)+chr(116)+chr(105)+chr(116)+chr(117)+chr(100)+chr(101): chr(32), chr(102)+chr(101)+chr(114)+chr(109)+chr(101)+chr(116)+chr(97)+chr(116)+chr(105)+chr(111)+chr(110)+chr(95)+chr(100)+chr(117)+chr(114)+chr(97)+chr(116)+chr(105)+chr(111)+chr(110): chr(32), chr(100)+chr(114)+chr(121)+chr(105)+chr(110)+chr(107)+chr(95)+chr(109)+chr(101)+chr(116)+chr(104)+chr(111)+chr(100): chr(32), chr(104)+chr(97)+chr(114)+chr(118)+chr(101)+chr(115)+chr(116)+chr(95)+chr(109)+chr(101)+chr(116)+chr(104)+chr(111)+chr(100): chr(32), chr(102)+chr(97)+chr(109)+chr(105)+chr(108)+chr(121)+chr(95)+chr(104)+chr(105)+chr(115)+chr(116)+chr(111)+chr(114)+chr(121): chr(32), chr(99)+chr(101)+chr(114)+chr(116)+chr(105)+chr(102)+chr(105)+chr(99)+chr(97)+chr(116)+chr(105)+chr(111)+chr(110)+chr(115): [], chr(115)+chr(101)+chr(110)+chr(115)+chr(111)+chr(114)+chr(121)+chr(95)+chr(116)+chr(97)+chr(103)+chr(115): [], chr(97)+chr(100)+chr(100)+chr(105)+chr(116)+chr(105)+chr(111)+chr(110)+chr(97)+chr(108)+chr(95)+chr(100)+chr(101)+chr(116)+chr(97)+chr(105)+chr(108)+chr(115): chr(32), chr(102)+chr(97)+chr(114)+chr(109)+chr(95)+chr(115)+chr(116)+chr(111)+chr(114)+chr(121)+chr(95)+chr(100)+chr(114)+chr(97)+chr(102)+chr(116): chr(32)})
    sys = chr(69)+chr(120)+chr(116)+chr(114)+chr(97)+chr(99)+chr(116)+chr(32)+chr(102)+chr(97)+chr(114)+chr(109)+chr(32)+chr(100)+chr(97)+chr(116)+chr(97)+chr(32)+chr(105)+chr(110)+chr(116)+chr(111)+chr(32)+chr(74)+chr(83)+chr(79)+chr(78)+chr(46)+chr(32)+chr(82)+chr(101)+chr(116)+chr(117)+chr(114)+chr(110)+chr(32)+chr(79)+chr(78)+chr(76)+chr(89)+chr(32)+chr(118)+chr(97)+chr(108)+chr(105)+chr(100)+chr(32)+chr(74)+chr(83)+chr(79)+chr(78)+chr(58)+chr(10) + schema + chr(10)+chr(68)+chr(111)+chr(32)+chr(78)+chr(79)+chr(84)+chr(32)+chr(105)+chr(110)+chr(118)+chr(101)+chr(110)+chr(116)+chr(32)+chr(105)+chr(110)+chr(102)+chr(111)+chr(46)+chr(32)+chr(115)+chr(101)+chr(110)+chr(115)+chr(111)+chr(114)+chr(121)+chr(95)+chr(116)+chr(97)+chr(103)+chr(115)+chr(58)+chr(32)+chr(109)+chr(97)+chr(120)+chr(32)+chr(53)+chr(46)+chr(32)+chr(102)+chr(97)+chr(114)+chr(109)+chr(95)+chr(115)+chr(116)+chr(111)+chr(114)+chr(121)+chr(95)+chr(100)+chr(114)+chr(97)+chr(102)+chr(116)+chr(58)+chr(32)+chr(50)+chr(45)+chr(51)+chr(32)+chr(115)+chr(101)+chr(110)+chr(116)+chr(101)+chr(110)+chr(99)+chr(101)+chr(115)+chr(46)
    try:
        resp = client.chat.completions.create(model=model_name, messages=[{chr(114)+chr(111)+chr(108)+chr(101): chr(115)+chr(121)+chr(115)+chr(116)+chr(101)+chr(109), chr(99)+chr(111)+chr(110)+chr(116)+chr(101)+chr(110)+chr(116): sys},{chr(114)+chr(111)+chr(108)+chr(101): chr(117)+chr(115)+chr(101)+chr(114), chr(99)+chr(111)+chr(110)+chr(116)+chr(101)+chr(110)+chr(116): raw_text[:4000]}], temperature=0.1, max_tokens=900, response_format={chr(116)+chr(121)+chr(112)+chr(101): chr(106)+chr(115)+chr(111)+chr(110)+chr(95)+chr(111)+chr(98)+chr(106)+chr(101)+chr(99)+chr(116)})
        p = json.loads(resp.choices[0].message.content)
        p[chr(95)+chr(115)+chr(111)+chr(117)+chr(114)+chr(99)+chr(101)] = chr(108)+chr(108)+chr(109)
        p[chr(95)+chr(114)+chr(97)+chr(119)+chr(95)+chr(116)+chr(101)+chr(120)+chr(116)+chr(95)+chr(112)+chr(114)+chr(101)+chr(118)+chr(105)+chr(101)+chr(119)] = raw_text[:500]
        return p
    except:
        return _rule_based_extraction(raw_text)

def _rule_based_extraction(text):
    tl = text.lower()
    cm = {chr(118)+chr(97)+chr(110)+chr(105)+chr(108)+chr(108)+chr(97): chr(86)+chr(97)+chr(110)+chr(105)+chr(108)+chr(108)+chr(97), chr(107)+chr(97)+chr(107)+chr(97)+chr(111): chr(75)+chr(97)+chr(107)+chr(97)+chr(111), chr(107)+chr(111)+chr(102)+chr(105): chr(75)+chr(111)+chr(112)+chr(105)}
    commodity = next((v for k,v in cm.items() if k in tl), chr(32))
    return {chr(102)+chr(97)+chr(114)+chr(109)+chr(95)+chr(110)+chr(97)+chr(109)+chr(101): chr(32), chr(102)+chr(97)+chr(114)+chr(109)+chr(95)+chr(108)+chr(111)+chr(99)+chr(97)+chr(116)+chr(105)+chr(111)+chr(110): chr(32), chr(99)+chr(111)+chr(109)+chr(109)+chr(111)+chr(100)+chr(105)+chr(116)+chr(121): commodity, chr(99)+chr(117)+chr(108)+chr(116)+chr(105)+chr(118)+chr(97)+chr(116)+chr(105)+chr(111)+chr(110)+chr(95)+chr(109)+chr(101)+chr(116)+chr(104)+chr(111)+chr(100): chr(32), chr(115)+chr(111)+chr(105)+chr(108)+chr(95)+chr(105)+chr(110)+chr(102)+chr(111): chr(32), chr(97)+chr(108)+chr(116)+chr(105)+chr(116)+chr(117)+chr(100)+chr(101): chr(32), chr(102)+chr(101)+chr(114)+chr(109)+chr(101)+chr(116)+chr(97)+chr(116)+chr(105)+chr(111)+chr(110)+chr(95)+chr(100)+chr(117)+chr(114)+chr(97)+chr(116)+chr(105)+chr(111)+chr(110): chr(32), chr(100)+chr(114)+chr(121)+chr(105)+chr(110)+chr(103)+chr(95)+chr(109)+chr(101)+chr(116)+chr(104)+chr(111)+chr(100): chr(32), chr(104)+chr(97)+chr(114)+chr(118)+chr(101)+chr(115)+chr(116)+chr(95)+chr(109)+chr(101)+chr(116)+chr(104)+chr(111)+chr(100): chr(32), chr(102)+chr(97)+chr(109)+chr(105)+chr(108)+chr(121)+chr(95)+chr(104)+chr(105)+chr(115)+chr(116)+chr(111)+chr(114)+chr(121): chr(32), chr(99)+chr(101)+chr(114)+chr(116)+chr(105)+chr(102)+chr(105)+chr(99)+chr(97)+chr(116)+chr(105)+chr(111)+chr(110)+chr(115): [], chr(115)+chr(101)+chr(110)+chr(115)+chr(111)+chr(114)+chr(121)+chr(95)+chr(116)+chr(97)+chr(103)+chr(115): [], chr(97)+chr(100)+chr(100)+chr(105)+chr(116)+chr(105)+chr(111)+chr(110)+chr(97)+chr(108)+chr(95)+chr(100)+chr(101)+chr(116)+chr(97)+chr(105)+chr(108)+chr(115): chr(32), chr(102)+chr(97)+chr(114)+chr(109)+chr(95)+chr(115)+chr(116)+chr(111)+chr(114)+chr(121)+chr(95)+chr(100)+chr(114)+chr(97)+chr(102)+chr(116): chr(32), chr(95)+chr(115)+chr(111)+chr(117)+chr(114)+chr(99)+chr(101): chr(114)+chr(117)+chr(108)+chr(101)+chr(95)+chr(98)+chr(97)+chr(115)+chr(101)+chr(100)}
