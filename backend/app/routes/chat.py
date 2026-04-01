from fastapi import APIRouter, HTTPException
from app.models.chatbot import ChatRequest, ChatResponse, SymptomRequest, SymptomResponse
from app.services.bert_service import BertMedicalService
from app.services.symptom_analyzer import SymptomAnalyzer
from app.services.translation_service import TranslationService

router = APIRouter()
bert_service = BertMedicalService()
symptom_analyzer = SymptomAnalyzer()
translation_service = TranslationService()


@router.post("/message", response_model=ChatResponse)
async def chat_message(request: ChatRequest):
    try:
        original_message = request.message

        # Translate to English if needed
        if request.language != "en":
            original_message = translation_service.translate(
                request.message, src=request.language, dest="en"
            )

        # Process with BERT
        result = bert_service.process_query(original_message)

        # Translate response back if needed
        response_text = result["response"]
        suggestions = result.get("suggestions", [])

        if request.language != "en":
            response_text = translation_service.translate(
                response_text, src="en", dest=request.language
            )
            suggestions = [
                translation_service.translate(s, src="en", dest=request.language)
                for s in suggestions
            ]

        return ChatResponse(
            response=response_text,
            language=request.language,
            intent=result["intent"],
            confidence=result["confidence"],
            suggestions=suggestions
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/symptoms", response_model=SymptomResponse)
async def analyze_symptoms(request: SymptomRequest):
    try:
        symptoms = request.symptoms

        # Translate symptoms to English if needed
        if request.language != "en":
            symptoms = [
                translation_service.translate(s, src=request.language, dest="en")
                for s in request.symptoms
            ]

        result = symptom_analyzer.analyze(symptoms)

        # Translate results back
        if request.language != "en":
            result["recommendation"] = translation_service.translate(
                result["recommendation"], src="en", dest=request.language
            )
            for condition in result["possible_conditions"]:
                condition["name"] = translation_service.translate(
                    condition["name"], src="en", dest=request.language
                )
                condition["description"] = translation_service.translate(
                    condition["description"], src="en", dest=request.language
                )

        return SymptomResponse(**result)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))