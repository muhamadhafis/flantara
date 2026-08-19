import os
from dotenv import load_dotenv
from groq import Groq

load_dotenv()

def get_llm_client(role: str = "buyer") -> Groq:
    """
    Get LLM client based on role (farmer or buyer).
    Checks role-specific env vars first before falling back to generic GROQ_API_KEY.
    """
    role = (role or "buyer").lower()
    api_key = None

    if role == "farmer":
        api_key = os.getenv("FARMER_LLM_API_KEY") or os.getenv("GROQ_API_KEY_FARMER") or os.getenv("FARMER_API_KEY")
    elif role == "buyer":
        api_key = os.getenv("BUYER_LLM_API_KEY") or os.getenv("GROQ_API_KEY_BUYER") or os.getenv("BUYER_API_KEY")

    if not api_key:
        api_key = os.getenv("GROQ_API_KEY") or os.getenv("LLM_API_KEY")

    if not api_key or api_key == "masukan_disini":
        try:
            env_path = os.path.join(os.path.dirname(__file__), "../../frontend/.env.local")
            if os.path.exists(env_path):
                with open(env_path, "r") as f:
                    for line in f:
                        line = line.strip()
                        if role == "farmer" and (line.startswith("GROQ_API_KEY_FARMER=") or line.startswith("FARMER_LLM_API_KEY=")):
                            api_key = line.split("=", 1)[1].strip()
                            break
                        elif role == "buyer" and (line.startswith("GROQ_API_KEY_BUYER=") or line.startswith("BUYER_LLM_API_KEY=")):
                            api_key = line.split("=", 1)[1].strip()
                            break
                        elif line.startswith("GROQ_API_KEY=") and not api_key:
                            api_key = line.split("=", 1)[1].strip()
        except Exception:
            pass

    if not api_key or api_key == "masukan_disini":
        key_name = "GROQ_API_KEY_FARMER / FARMER_LLM_API_KEY" if role == "farmer" else "GROQ_API_KEY_BUYER / BUYER_LLM_API_KEY"
        raise ValueError(f"API key for role '{role}' is not set. Set {key_name} or GROQ_API_KEY in .env / docker-compose environment.")

    base_url = os.getenv("LLM_BASE_URL") or os.getenv("GROQ_BASE_URL") or None
    if base_url:
        return Groq(api_key=api_key, base_url=base_url)
    return Groq(api_key=api_key)


def get_llm_model(role: str = "buyer") -> str:
    """
    Get configured model for specified role. Default: openai/gpt-oss-120b.
    """
    role = (role or "buyer").lower()
    if role == "farmer":
        model = os.getenv("LLM_MODEL_FARMER") or os.getenv("FARMER_LLM_MODEL")
    else:
        model = os.getenv("LLM_MODEL_BUYER") or os.getenv("BUYER_LLM_MODEL")

    if not model:
        model = os.getenv("LLM_MODEL") or os.getenv("GROQ_MODEL") or "openai/gpt-oss-120b"

    return model
