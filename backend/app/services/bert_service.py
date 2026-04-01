import torch
import numpy as np
from transformers import AutoTokenizer, AutoModel
from sklearn.metrics.pairwise import cosine_similarity
from app.config import settings
import json
import os


class BertMedicalService:
    def __init__(self):
        print(f"Loading BERT model: {settings.BERT_MODEL_NAME}...")
        self.tokenizer = AutoTokenizer.from_pretrained(settings.BERT_MODEL_NAME)
        self.model = AutoModel.from_pretrained(settings.BERT_MODEL_NAME)
        self.model.eval()

        # Load medical knowledge base
        data_path = os.path.join(os.path.dirname(__file__), "..", "data", "medical_data.json")
        with open(data_path, "r", encoding="utf-8") as f:
            self.knowledge_base = json.load(f)

        # Pre-compute embeddings for knowledge base
        self.kb_embeddings = {}
        self._precompute_embeddings()
        print("BERT Medical Service initialized successfully!")

    def _precompute_embeddings(self):
        """Pre-compute embeddings for all knowledge base entries."""
        for category, entries in self.knowledge_base.items():
            for entry in entries:
                key = entry["question"]
                self.kb_embeddings[key] = {
                    "embedding": self._get_embedding(key),
                    "answer": entry["answer"],
                    "category": category,
                    "suggestions": entry.get("suggestions", [])
                }

    def _get_embedding(self, text: str) -> np.ndarray:
        """Get BERT embedding for a text string."""
        inputs = self.tokenizer(
            text,
            return_tensors="pt",
            padding=True,
            truncation=True,
            max_length=512
        )
        with torch.no_grad():
            outputs = self.model(**inputs)
        # Use [CLS] token embedding
        cls_embedding = outputs.last_hidden_state[:, 0, :].numpy()
        return cls_embedding

    def process_query(self, query: str) -> dict:
        """Process a medical query and return the best matching response."""
        query_embedding = self._get_embedding(query)

        best_match = None
        best_score = -1

        for key, data in self.kb_embeddings.items():
            score = cosine_similarity(query_embedding, data["embedding"])[0][0]
            if score > best_score:
                best_score = score
                best_match = data

        # Determine intent based on category
        if best_match and best_score > 0.5:
            return {
                "response": best_match["answer"],
                "intent": best_match["category"],
                "confidence": float(best_score),
                "suggestions": best_match.get("suggestions", [])
            }
        else:
            return {
                "response": (
                    "I'm not entirely sure about that specific medical question. "
                    "I'd recommend consulting with a healthcare professional for accurate advice. "
                    "You can try asking about common symptoms, diseases, medications, or general health tips."
                ),
                "intent": "unknown",
                "confidence": float(best_score) if best_score > 0 else 0.0,
                "suggestions": [
                    "What are symptoms of diabetes?",
                    "Tell me about hypertension",
                    "How to prevent common cold?",
                    "Find nearby hospitals"
                ]
            }