# 🤖 Interview-AI — AI-Powered Automated Hiring Platform

An end-to-end AI hiring platform that lets recruiters create campaigns, invite candidates, and get structured hire/reject reports — all automatically.

[![Recruiter Portal](https://img.shields.io/badge/Recruiter%20Portal-hire--karo--ai.vercel.app-blue?style=for-the-badge)](https://hire-karo-ai.vercel.app)
[![Candidate Portal](https://img.shields.io/badge/Candidate%20Portal-interviewkaro.vercel.app-green?style=for-the-badge)](https://interviewkaro.vercel.app)
[![AI Engine](https://img.shields.io/badge/AI%20Engine-HF%20Spaces-yellow?style=for-the-badge)](https://krishna032003-interview-ai-engine.hf.space)

---

## 🌐 Live Deployments

| Service | URL | Host |
|---|---|---|
| 🏢 **Recruiter Portal** | https://hire-karo-ai.vercel.app | Vercel |
| 👤 **Candidate Portal** | https://interviewkaro.vercel.app | Vercel |
| ⚙️ **Node.js Backend API** | https://interview-ai-backend-sigma.vercel.app | Vercel |
| 🤖 **AI Engine (Flask)** | https://krishna032003-interview-ai-engine.hf.space | HF Spaces (ZeroGPU) |

---

## 📁 Project Structure

```
Interview-AI/
├── frontend/         # React — Recruiter / HR Dashboard
├── user_frontend/    # React — Candidate Interview Experience
├── backend/          # Node.js + Express — Auth, campaigns, emails, payments
└── ai/               # Python + Flask — AI engine (questions, TTS, resume parsing)
```

---

## 🌟 Features

- **Campaign Management** — Create interview campaigns with custom roles, JD, skill tags, number of questions, and pass threshold
- **Candidate Invites** — Bulk CSV upload or manual invite; sends personalized email links
- **AI Interview Engine** — Dynamic question generation via Google Gemini based on resume + prior answers
- **Resume Parsing** — Extracts skills, experience, and education from uploaded PDFs
- **Text-to-Speech** — Kyutai Pocket-TTS voice synthesis for interviewer voice
- **Proctoring** — Browser-side `face-api.js` identity verification pre- and mid-interview
- **AI Reports** — Structured hire/reject recommendations with technical, HR, and general scores
- **Bulk Outcomes** — Send selection/rejection emails to all campaign candidates

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Recruiter Frontend | React, Tailwind CSS |
| Candidate Frontend | React |
| Backend API | Node.js, Express, MongoDB Atlas |
| AI Engine | Python, Flask, Gradio (HF Spaces), PostgreSQL (Neon), Redis (Upstash) |
| Auth | Firebase Authentication |
| AI Model | Google Gemini (`gemini-3-flash-preview`) |
| TTS | Kyutai Pocket-TTS (via HuggingFace) |
| Email | Gmail SMTP via Nodemailer |
| Hosting | Vercel (frontend + backend), HuggingFace Spaces ZeroGPU (AI engine) |

---

## ⚙️ Environment Variables

> **Never commit real `.env` files.** Use the `.env.example` files in each service directory as a reference.

### `backend/.env`
```env
PORT=8000
JWT_SECRET=your_secure_random_jwt_secret
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/<db>?retryWrites=true&w=majority
AI_BACKEND_URL=https://krishna032003-interview-ai-engine.hf.space   # production
AI_BACKEND_API_KEY=your_flask_api_key
USER_FRONTEND_URL=https://interviewkaro.vercel.app
ALLOW_MOCK_PAYMENT=true
GMAIL_USER=your@gmail.com
GMAIL_APP_PASSWORD=your_gmail_app_password
FIREBASE_SERVICE_ACCOUNT={"type":"service_account","project_id":"..."}
```

### `ai/.env`
```env
ENV=production
API_KEY=your_flask_api_key
DATABASE_URL=postgresql://<user>:<pass>@<host>/<db>?sslmode=require
REDIS_URL=rediss://default:<pass>@<host>:6379
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3-flash-preview
HF_TOKEN=your_huggingface_read_token
PRELOAD_TTS=true
NUMBER_OF_QUESTIONS=6
INTERVIEW_SESSION_TTL_SECONDS=3600
```

### `frontend/.env` (Recruiter)
```env
REACT_APP_API_BASE_URL=http://localhost:8000/api
REACT_APP_USER_URL=http://localhost:3001
REACT_APP_FIREBASE_API_KEY=...
REACT_APP_FIREBASE_AUTH_DOMAIN=...
REACT_APP_FIREBASE_PROJECT_ID=...
```

### `user_frontend/.env` (Candidate)
```env
PORT=3001
REACT_APP_API_BASE_URL=http://localhost:8000/api
REACT_APP_FLASK_API_BASE_URL=http://127.0.0.1:5000
REACT_APP_FLASK_API_KEY=your_flask_api_key
```

---

## 🚀 Local Development

You need **4 terminals** running simultaneously.

### Prerequisites
- Node.js v18+
- Python 3.10+
- A Redis instance (Upstash free tier works)
- A PostgreSQL instance (Neon free tier works)
- MongoDB Atlas account
- Google Gemini API key
- HuggingFace account + read token

### 1. AI Engine
```bash
cd ai
pip install -r requirements.txt
python -m app.main
# Runs on http://127.0.0.1:5000
```

### 2. Node.js Backend
```bash
cd backend
npm install
npm start
# Runs on http://localhost:8000
```

### 3. Recruiter Dashboard
```bash
cd frontend
npm install
npm start
# Runs on http://localhost:3000
```

### 4. Candidate Portal
```bash
cd user_frontend
npm install
npm start
# Runs on http://localhost:3001
```

> 💡 Or just run `start_all.bat` on Windows to launch all 4 services at once.

---

## 🔒 Security

- All API routes protected with `API_KEY` header validation
- Firebase JWT tokens validate recruiter dashboard endpoints
- CORS configured on both Flask and Express
- Secrets stored in `.env` files (never committed — see `.gitignore`)
- `.env.example` files provided for reference

---

## 📄 License

MIT — feel free to fork and build on it!
