# 🏥 MedBot AI — BERT-Based Multilingual Medical Chatbot with Hospital Finder

![React](https://img.shields.io/badge/React-18.3-blue?logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-green?logo=fastapi)
![Python](https://img.shields.io/badge/Python-3.10+-yellow?logo=python)
![BERT](https://img.shields.io/badge/BERT-BioBERT-red?logo=huggingface)
![License](https://img.shields.io/badge/License-MIT-purple)

A production-quality, full-stack medical chatbot powered by **Bio-BERT** NLP models with **multilingual support** (English, Telugu, Kannada, Tamil, Hindi), an **interactive hospital finder** using OpenStreetMap, and a beautiful **3D-animated glassmorphism UI**.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🤖 **AI Medical Chat** | BERT-powered chatbot trained on medical literature |
| 🌍 **Multilingual** | English, Telugu (తెలుగు), Kannada (ಕನ್ನಡ), Tamil (தமிழ்), Hindi (हिन्दी) |
| 🏥 **Hospital Finder** | GPS-based search using OpenStreetMap + Leaflet |
| 🩺 **Symptom Checker** | AI-powered symptom analysis with severity assessment |
| 🎨 **3D Animations** | React Three Fiber + Framer Motion |
| 🌙 **Dark/Light Mode** | Glassmorphism UI with theme toggle |
| 📱 **Responsive** | Works on mobile, tablet, and desktop |

---

## 🛠️ Tech Stack

### Frontend
- **React 18** — Component-based UI
- **Tailwind CSS** — Utility-first styling + glassmorphism
- **React Three Fiber** — 3D DNA helix & particle animations
- **Framer Motion** — Page transitions & micro-interactions
- **React Leaflet** — Interactive maps
- **React Router** — Client-side routing

### Backend
- **FastAPI** — High-performance Python API
- **Bio-BERT (BioBERT v1.2)** — Medical NLP model from HuggingFace
- **Transformers** — HuggingFace model inference
- **scikit-learn** — Cosine similarity matching
- **deep-translator** — Multilingual translation
- **httpx** — Async HTTP for Overpass API

### APIs & Data
- **OpenStreetMap Overpass API** — Hospital/clinic geolocation
- **Google Translate (via deep-translator)** — Language translation
- **Custom Medical KB** — Curated medical Q&A dataset

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+ and **npm**
- **Python** 3.10+
- **pip**

### 1. Clone the Repository
```bash
git clone https://github.com/manojkumar675/medical-chatbot-bert.git
cd medical-chatbot-bert
```

### 2. Backend Setup
```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate it
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the server
python run.py
```
Backend runs at: `http://localhost:8000`
API docs at: `http://localhost:8000/docs`

### 3. Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Start the dev server
npm start
```
Frontend runs at: `http://localhost:3000`

---

## 📁 Project Structure

```
medical-chatbot-bert/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI application entry
│   │   ├── config.py            # Configuration settings
│   │   ├── models/              # Pydantic data models
│   │   ├── routes/              # API route handlers
│   │   ├── services/            # Business logic
│   │   │   ├── bert_service.py  # BERT NLP engine
│   │   │   ├── hospital_service.py
│   │   │   ├── symptom_analyzer.py
│   │   │   └── translation_service.py
│   │   └── data/                # Medical knowledge base
│   ├── requirements.txt
│   └── run.py
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatBot/         # Chat interface
│   │   │   ├── HospitalFinder/  # Map & hospital cards
│   │   │   ├── SymptomChecker/  # Symptom analysis UI
│   │   │   ├── ThreeD/          # 3D animations
│   │   │   ├── Layout/          # Navbar, Footer
│   │   │   └── UI/              # Reusable components
│   │   ├── context/             # Theme & Language providers
│   │   ├── hooks/               # Custom React hooks
│   │   ├── pages/               # Route pages
│   │   └── utils/               # API client & translations
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

---

## 🔑 Key API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/chat/message` | Send message to chatbot |
| `POST` | `/api/chat/symptoms` | Analyze symptoms |
| `POST` | `/api/hospitals/nearby` | Find nearby hospitals |
| `GET`  | `/api/hospitals/search` | Search hospitals by coordinates |
| `POST` | `/api/translate/` | Translate text |
| `GET`  | `/api/translate/languages` | Get supported languages |
| `GET`  | `/api/health` | Health check |

---

## 🧠 How the BERT Engine Works

1. **Model Loading** — BioBERT v1.2 (trained on PubMed + PMC) is loaded via HuggingFace Transformers
2. **Knowledge Base** — Medical Q&A pairs are pre-embedded using BERT's `[CLS]` token
3. **Query Processing** — User query is embedded and compared via cosine similarity
4. **Response Selection** — Best matching answer is returned with confidence score
5. **Translation** — If non-English, input is translated → processed → response translated back

---

## 🌐 Supported Languages

| Code | Language | Script |
|------|----------|--------|
| `en` | English | Latin |
| `te` | Telugu | తెలుగు |
| `kn` | Kannada | ಕನ್ನಡ |
| `ta` | Tamil | தமிழ் |
| `hi` | Hindi | हिन्दी |

---

## ⚠️ Disclaimer

This application is for **educational and informational purposes only**. It is **NOT** a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider for medical concerns.

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Manoj Kumar** — [GitHub](https://github.com/manojkumar675)

---

Built with ❤️ using BERT, React, FastAPI & Three.js