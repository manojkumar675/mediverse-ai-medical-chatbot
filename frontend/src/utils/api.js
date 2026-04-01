import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Chat API
export const sendMessage = async (message, language = "en") => {
  try {
    const response = await api.post("/chat/message", {
      message,
      language,
    });
    return response.data;
  } catch (error) {
    console.error("Chat API Error:", error);
    // Fallback response when backend is not running
    return {
      response: getFallbackResponse(message),
      language,
      intent: "fallback",
      confidence: 0.5,
      suggestions: [
        "What are symptoms of diabetes?",
        "How to prevent cold?",
        "Find nearby hospitals",
      ],
      disclaimer:
        "⚠️ This is AI-generated medical information. Always consult a qualified healthcare professional.",
    };
  }
};

// Symptom Analysis API
export const analyzeSymptoms = async (symptoms, language = "en") => {
  try {
    const response = await api.post("/chat/symptoms", {
      symptoms,
      language,
    });
    return response.data;
  } catch (error) {
    console.error("Symptom API Error:", error);
    return getFallbackSymptomAnalysis(symptoms);
  }
};

// Hospital Finder API
export const findNearbyHospitals = async (latitude, longitude, radius = 5000) => {
  try {
    const response = await api.post("/hospitals/nearby", {
      latitude,
      longitude,
      radius,
    });
    return response.data;
  } catch (error) {
    console.error("Hospital API Error:", error);
    // Try direct Overpass API call as fallback
    return await findHospitalsDirectly(latitude, longitude, radius);
  }
};

// Direct Overpass API fallback (works without backend)
const findHospitalsDirectly = async (latitude, longitude, radius) => {
  try {
    const query = `
      [out:json][timeout:25];
      (
        node["amenity"="hospital"](around:${radius},${latitude},${longitude});
        way["amenity"="hospital"](around:${radius},${latitude},${longitude});
        node["amenity"="clinic"](around:${radius},${latitude},${longitude});
      );
      out center body;
    `;
    const response = await axios.get(
      `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`
    );
    const elements = response.data.elements || [];
    const hospitals = elements.map((el) => ({
      id: el.id,
      name: el.tags?.name || "Unknown Hospital",
      latitude: el.lat || el.center?.lat,
      longitude: el.lon || el.center?.lon,
      distance: calculateDistance(
        latitude,
        longitude,
        el.lat || el.center?.lat,
        el.lon || el.center?.lon
      ),
      address: el.tags?.["addr:full"] || el.tags?.["addr:street"] || "",
      phone: el.tags?.phone || el.tags?.["contact:phone"] || "",
      emergency: el.tags?.emergency === "yes",
      website: el.tags?.website || el.tags?.["contact:website"] || "",
    }));

    hospitals.sort((a, b) => (a.distance || 999) - (b.distance || 999));

    return {
      hospitals: hospitals.slice(0, 20),
      total: hospitals.length,
      search_radius: radius,
    };
  } catch (err) {
    console.error("Overpass API Error:", err);
    return { hospitals: [], total: 0, search_radius: radius };
  }
};

// Translation API
export const translateText = async (text, sourceLang, targetLang) => {
  try {
    const response = await api.post("/translate/", {
      text,
      source_lang: sourceLang,
      target_lang: targetLang,
    });
    return response.data.translated_text;
  } catch (error) {
    console.error("Translation error:", error);
    return text;
  }
};

// Haversine distance
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 100) / 100;
}

// Fallback responses when backend is offline
function getFallbackResponse(message) {
  const msg = message.toLowerCase();

  const responses = {
    greetings: {
      keywords: ["hello", "hi", "hey", "greetings", "good morning", "good evening"],
      response:
        "Hello! 👋 I'm MedBot AI, your multilingual medical assistant. I can help you with health questions, symptom checking, and finding nearby hospitals. How can I help you today?",
    },
    diabetes: {
      keywords: ["diabetes", "blood sugar", "insulin", "glucose"],
      response:
        "**Diabetes** is a chronic condition affecting blood sugar regulation.\n\n**Common Symptoms:**\n- 🔹 Increased thirst & frequent urination\n- 🔹 Extreme hunger & unexplained weight loss\n- 🔹 Fatigue & blurred vision\n- 🔹 Slow-healing sores\n\n**Management Tips:**\n- Monitor blood sugar regularly\n- Follow a balanced diet (low glycemic index)\n- Exercise 150+ minutes/week\n- Take medications as prescribed\n\n*Please consult an endocrinologist for proper diagnosis.*",
    },
    headache: {
      keywords: ["headache", "migraine", "head pain", "head ache"],
      response:
        "**Headaches & Migraines** can have many causes.\n\n**Common Types:**\n- 🔹 Tension headache — stress/posture related\n- 🔹 Migraine — throbbing, often one-sided\n- 🔹 Cluster headache — severe, around one eye\n\n**Quick Relief:**\n- Rest in a dark, quiet room\n- Apply cold/warm compress\n- Stay hydrated\n- Try OTC pain relievers (as directed)\n\n**See a doctor if:** Headaches are severe, frequent (>4/month), or accompanied by vision changes.",
    },
    fever: {
      keywords: ["fever", "temperature", "hot", "chills"],
      response:
        "**Fever** is usually a sign your body is fighting an infection.\n\n**When to worry:**\n- 🔹 Adults: Temperature above 103°F (39.4°C)\n- 🔹 Lasting more than 3 days\n- 🔹 Accompanied by severe headache, stiff neck, confusion\n\n**Home care:**\n- Rest and stay hydrated\n- Take acetaminophen or ibuprofen\n- Use light clothing and cool compresses\n\n*Seek immediate care if fever is very high or you have difficulty breathing.*",
    },
    cold: {
      keywords: ["cold", "cough", "sneeze", "runny nose", "congestion"],
      response:
        "**Common Cold** is a viral upper respiratory infection.\n\n**Symptoms:** Runny nose, sneezing, sore throat, mild cough, congestion\n\n**Home Remedies:**\n- 🍯 Honey and warm water\n- 🍵 Ginger tea with lemon\n- 💊 OTC decongestants\n- 💧 Stay well hydrated\n- 😴 Get plenty of rest\n\n**Prevention:** Wash hands frequently, avoid touching face, boost immunity with Vitamin C.\n\n*Usually resolves in 7-10 days. See a doctor if symptoms worsen.*",
    },
    heart: {
      keywords: ["heart", "chest pain", "heart attack", "cardiac"],
      response:
        "**Heart Attack Warning Signs — CALL EMERGENCY IMMEDIATELY:**\n\n🚨 **Critical Symptoms:**\n- Chest pain/pressure/squeezing\n- Pain spreading to arms, neck, jaw\n- Shortness of breath\n- Cold sweat, nausea, lightheadedness\n\n**DO THIS NOW:**\n1. Call emergency services (112/911)\n2. Chew an aspirin if available\n3. Sit upright and rest\n4. Don't drive yourself\n\n*Every minute matters. Don't ignore chest pain.*",
    },
    hospital: {
      keywords: ["hospital", "doctor", "clinic", "emergency", "nearby"],
      response:
        "I can help you find nearby hospitals! 🏥\n\nPlease go to the **Hospital Finder** page and allow location access. I'll search for hospitals, clinics, and emergency rooms near you using OpenStreetMap data.\n\n**In an emergency, always call:**\n- 🇮🇳 India: **112**\n- 🇺🇸 USA: **911**\n- 🇬🇧 UK: **999**",
    },
  };

  for (const [, data] of Object.entries(responses)) {
    if (data.keywords.some((keyword) => msg.includes(keyword))) {
      return data.response;
    }
  }

  return "I understand your health concern. While I'm currently running in offline mode, I can still help with basic medical questions about common conditions, symptoms, and general health tips.\n\n**Try asking about:**\n- Diabetes, hypertension, cold & flu\n- Headaches and migraines\n- Heart health\n- Finding nearby hospitals\n\n*For specific medical advice, please consult a healthcare professional.*";
}

function getFallbackSymptomAnalysis(symptoms) {
  const symptomConditionMap = {
    fever: ["Common Cold", "Flu", "COVID-19", "Dengue"],
    headache: ["Migraine", "Tension Headache", "Hypertension"],
    cough: ["Common Cold", "Flu", "Asthma", "Pneumonia"],
    fatigue: ["Anemia", "Diabetes", "Thyroid Disorder"],
    "chest pain": ["Heart Attack", "Pneumonia", "Anxiety"],
    nausea: ["Food Poisoning", "Gastritis", "Migraine"],
    "sore throat": ["Common Cold", "Flu", "Strep Throat"],
    diarrhea: ["Food Poisoning", "Gastritis", "IBS"],
  };

  const matchedConditions = new Set();
  symptoms.forEach((s) => {
    const key = s.toLowerCase().trim();
    Object.entries(symptomConditionMap).forEach(([symptom, conditions]) => {
      if (key.includes(symptom)) {
        conditions.forEach((c) => matchedConditions.add(c));
      }
    });
  });

  const conditions = Array.from(matchedConditions).map((name) => ({
    name,
    description: `Condition possibly related to your symptoms: ${symptoms.join(", ")}`,
    matched_symptoms: symptoms,
    match_percentage: Math.round(Math.random() * 30 + 40),
    severity: "medium",
  }));

  return {
    possible_conditions: conditions.slice(0, 5),
    severity: conditions.length > 3 ? "high" : "medium",
    recommendation:
      "Based on your symptoms, we recommend consulting a healthcare professional for proper diagnosis.",
    disclaimer: "⚠️ This is not a medical diagnosis. Please consult a doctor.",
  };
}

export default api;