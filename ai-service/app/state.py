import os
from typing import List, Dict, Any, Optional
from pydantic import BaseModel, Field

class ChatMessage(BaseModel):
    role: str # "user" | "assistant" | "system" | "tool"
    content: str
    name: Optional[str] = None
    tool_calls: Optional[List[Dict[str, Any]]] = None

class AgentState(BaseModel):
    messages: List[ChatMessage] = Field(default_factory=list)
    detected_tool: Optional[str] = None
    farmer_a: Optional[str] = None
    farmer_b: Optional[str] = None
    logistics_quantity_kg: Optional[float] = None
    logistics_destination: Optional[str] = None
    needs_clarification: bool = False
    clarification_question: Optional[str] = None
    tool_result: Optional[Dict[str, Any]] = None
