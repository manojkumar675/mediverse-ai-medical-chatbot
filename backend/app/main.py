from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.routes import chat, hospital, translate

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="BERT-Based Multilingual Medical Chatbot with Hospital Finder"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat.router, prefix="/api/chat", tags=["Chat"])
app.include_router(hospital.router, prefix="/api/hospitals", tags=["Hospitals"])
app.include_router(translate.router, prefix="/api/translate", tags=["Translation"])


@app.get("/")
async def root():
    return {
        "message": f"Welcome to {settings.APP_NAME}",
        "version": settings.APP_VERSION,
        "docs": "/docs"
    }


@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "model": settings.BERT_MODEL_NAME}