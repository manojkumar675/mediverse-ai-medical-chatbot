from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    APP_NAME: str = "MedBot AI"
    APP_VERSION: str = "1.0.0"
    BERT_MODEL_NAME: str = "dmis-lab/biobert-base-cased-v1.2"
    OVERPASS_API_URL: str = "https://overpass-api.de/api/interpreter"
    SUPPORTED_LANGUAGES: dict = {
        "en": "English",
        "te": "Telugu",
        "kn": "Kannada",
        "ta": "Tamil",
        "hi": "Hindi"
    }

settings = Settings()