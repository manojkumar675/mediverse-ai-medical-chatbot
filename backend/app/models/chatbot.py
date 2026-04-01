from pydantic import BaseModel
from typing import Optional, List


class ChatRequest(BaseModel):
    message: str
    language: str = "en"
    session_id: Optional[str] = None


class ChatResponse(BaseModel):
    response: str
    language: str
    intent: str
    confidence: float
    suggestions: List[str] = []
    disclaimer: str = "⚠️ This is AI-generated medical information. Always consult a qualified healthcare professional."


class SymptomRequest(BaseModel):
    symptoms: List[str]
    language: str = "en"


class SymptomResponse(BaseModel):
    possible_conditions: List[dict]
    severity: str
    recommendation: str
    disclaimer: str = "⚠️ This is not a diagnosis. Please consult a doctor."