import json
import os


class SymptomAnalyzer:
    def __init__(self):
        data_path = os.path.join(os.path.dirname(__file__), "..", "data", "symptoms_db.json")
        with open(data_path, "r", encoding="utf-8") as f:
            self.symptoms_db = json.load(f)

    def analyze(self, symptoms: list) -> dict:
        """Analyze symptoms and return possible conditions."""
        symptoms_lower = [s.lower().strip() for s in symptoms]
        matched_conditions = []

        for condition in self.symptoms_db["conditions"]:
            condition_symptoms = [s.lower() for s in condition["symptoms"]]
            matches = set(symptoms_lower) & set(condition_symptoms)

            if matches:
                match_score = len(matches) / len(condition_symptoms)
                matched_conditions.append({
                    "name": condition["name"],
                    "description": condition["description"],
                    "matched_symptoms": list(matches),
                    "match_percentage": round(match_score * 100, 1),
                    "severity": condition["severity"]
                })

        # Sort by match percentage
        matched_conditions.sort(key=lambda x: x["match_percentage"], reverse=True)

        # Determine overall severity
        if matched_conditions:
            max_severity = max(c["severity"] for c in matched_conditions[:3])
        else:
            max_severity = "low"

        severity_map = {
            "low": "Your symptoms appear mild. Monitor and rest.",
            "medium": "Your symptoms suggest a moderate condition. Consider visiting a doctor.",
            "high": "Your symptoms could indicate a serious condition. Please seek medical attention soon.",
            "critical": "Your symptoms may require immediate medical attention. Please visit the nearest hospital or call emergency services."
        }

        return {
            "possible_conditions": matched_conditions[:5],
            "severity": max_severity,
            "recommendation": severity_map.get(max_severity, severity_map["low"])
        }