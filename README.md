# Interview AI – AI-Powered Interview Platform

Interview AI is a full-stack AI-driven interview platform that enables organizations to schedule, conduct, and evaluate interviews automatically. It uses speech recognition, AI-powered dynamic questioning (via Google Gemini), client-side facial analysis + embedding verification, Pocket-TTS voice synthesis, and structured reporting.

## 📁 Project Structure

This project consists of 4 main services, which must all be running simultaneously in development.

```
project-root/
│
├── backend/          # Node.js + Express backend (MongoDB) for core app management (users, campaigns, payments, basic reports).
├── ai/               # Python + Flask AI engine (PostgreSQL + Redis) for real-time interview generation, TTS, and Face Verification.
├── frontend/         # React application for the Admin / HR Dashboard.
└── user_frontend/    # React application for the Candidate Interview Experience.
```

---

## 🛠️ Prerequisites

Make sure you have the following installed on your machine:
* **Node.js** (v18 or later)
* **Python** (v3.10 or later)
* **Redis** (Cloud Redis URL such as Redis Labs, or a local Redis server)
* **MongoDB Atlas** account (or local MongoDB)
* **PostgreSQL** database (Cloud like NeonDB, or local PostgreSQL)
* Accounts / keys for active APIs:
  * **Google Gemini API** (`GEMINI_API_KEY`)
  * **Hugging Face Token** (`HF_TOKEN` for Pocket-TTS model access)
  * **Google Firebase Service Account** (Auth)

---

## ⚙️ Environment Variables Setup

The `.env` files are already pre-configured in all four service directories. Only create or edit them if setting up from scratch or rotating keys:

### 1. `backend/.env`
```env
PORT=8000
JWT_SECRET=your_secure_random_jwt_secret
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/<database>?retryWrites=true&w=majority
AI_BACKEND_URL=http://127.0.0.1:5000
AI_BACKEND_API_KEY=your_flask_api_key
ALLOW_MOCK_PAYMENT=true

# Firebase settings
FIREBASE_SERVICE_ACCOUNT={ "type": "...", "project_id": "...", ... }
```

### 2. `ai/.env`
```env
HOST=127.0.0.1
PORT=5000
ENV=development
API_KEY=your_flask_api_key
DATABASE_URL=postgresql://<user>:<pass>@<database-host>/<db>?sslmode=require
REDIS_URL=redis://<user>:<pass>@<redis-host>:<port>
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.1-flash-lite
HF_TOKEN=your_huggingface_token
PRELOAD_TTS=true
NUMBER_OF_QUESTIONS=8
```

### 3. `frontend/.env` (Admin / HR)
```env
REACT_APP_API_BASE_URL=http://localhost:8000/api
REACT_APP_USER_URL=http://localhost:3001
```

### 4. `user_frontend/.env` (Candidate / User)
```env
PORT=3001
REACT_APP_API_BASE_URL=http://localhost:8000/api
REACT_APP_FLASK_API_BASE_URL=http://127.0.0.1:5000
REACT_APP_FLASK_API_KEY=your_flask_api_key
```

---

## 🚀 Setup & Launch Guide

To run the full stack, open **4 separate terminal windows** in the project root and run one service per terminal.

> **Note:** Everything (`.env` files and dependencies) is already set up in this project. On this machine (or if extracted with dependencies), skip the `install` steps and run only the final start command in each terminal. On a fresh machine without `node_modules`/Python packages, run the commented install step once.

### 1. Launch the AI Engine (Terminal 1)
This service handles dynamic question generation, resume parsing, Pocket-TTS synthesis, and face embedding verification. Database tables are bootstrapped automatically on startup.
```powershell
cd ai

# First-time setup only (if packages are not already installed):
# pip install -r requirements.txt
# (On Python 3.14+, install runtime dependencies without tf-keras/deepface if tensorflow wheels are unavailable)

# Start the Flask AI server
python -m app.main
```
_Runs on `http://127.0.0.1:5000` (health check: `/health/live`, `/health/ready`)_

### 2. Launch the Node Core Backend (Terminal 2)
This handles authentication, campaigns, emails, and candidate data.
```powershell
cd backend
# First-time setup only: npm install
npm start
```
_Runs on `http://localhost:8000`_

### 3. Launch the Admin / HR Dashboard (Terminal 3)
```powershell
cd frontend
# First-time setup only: npm install
npm start
```
_Runs on `http://localhost:3000`_

### 4. Launch the Candidate UI (Terminal 4)
```powershell
cd user_frontend
# First-time setup only: npm install
npm start
```
_Runs on `http://localhost:3001`_

---

## 🌟 Core Features
* **Interview Session Scheduling:** Create timed campaigns and generate candidate access links.
* **Proctoring & Identity Check:** Browser-side `face-api.js` + TensorFlow.js proctoring paired with Euclidean-distance face embedding verification pre- and mid-interview.
* **AI-Driven Question Flow:** Generates dynamic technical and non-technical questions in real-time using Google Gemini based on the candidate's resume and prior responses.
* **Speech-to-Text & Text-to-Speech:** Web Speech API recognition paired with Kyutai Pocket-TTS voice synthesis (`audio.wav` voice cloning).
* **Comprehensive AI Reports:** Evaluates candidate competency (Technical, HR, and General metrics) and generates structured hire/reject recommendations.
* **Bulk Outcome Management:** Send selection and rejection emails to campaign participants.

---

## 🔒 Security Practices
* API key validation using `API_KEY` / `REACT_APP_FLASK_API_KEY`.
* CORS configuration on Flask & Express.
* Database URLs and secrets segregated via `.env` (`dotenv`).
* Firebase JWT tokens validate protected HR endpoints.
