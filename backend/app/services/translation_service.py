from deep_translator import GoogleTranslator


class TranslationService:
    LANG_MAP = {
        "en": "english",
        "te": "telugu",
        "kn": "kannada",
        "ta": "tamil",
        "hi": "hindi"
    }

    def translate(self, text: str, src: str = "en", dest: str = "hi") -> str:
        """Translate text between supported languages."""
        if src == dest:
            return text

        try:
            translator = GoogleTranslator(source=src, target=dest)
            translated = translator.translate(text)
            return translated if translated else text
        except Exception as e:
            print(f"Translation error: {e}")
            return text