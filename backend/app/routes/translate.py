from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.translation_service import TranslationService
from app.config import settings

router = APIRouter()
translation_service = TranslationService()


class TranslateRequest(BaseModel):
    text: str
    source_lang: str = "en"
    target_lang: str = "hi"


class TranslateResponse(BaseModel):
    translated_text: str
    source_lang: str
    target_lang: str


@router.post("/", response_model=TranslateResponse)
async def translate_text(request: TranslateRequest):
    try:
        translated = translation_service.translate(
            text=request.text,
            src=request.source_lang,
            dest=request.target_lang
        )
        return TranslateResponse(
            translated_text=translated,
            source_lang=request.source_lang,
            target_lang=request.target_lang
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/languages")
async def get_supported_languages():
    return settings.SUPPORTED_LANGUAGES