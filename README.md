# LUMEN // Technical Document Assistant

LUMEN is an intelligent, hallucination-free AI workspace for engineering specifications. It extracts text from PDFs, allows you to chat with the document using the Gemini API, audits the document for sensitive terms, and generates certified QA reports.

## ✨ Features

- **PDF Upload & Management:** Drag and drop PDFs in the Library; text is instantly parsed and stored in an in-memory MongoDB.
- **AI Chat (Gemini 2.5/3 Flash):** Ask questions or say "analyze" to get a summary. The AI is strictly context-bound to prevent hallucinations.
- **Key Rotation:** Rotates through up to 3 Gemini API keys for 99.9% uptime. If a key hits a rate limit, the backend automatically switches to the next.
- **Verification Dashboard:** Run a Lumen Audit to generate a score and highlight sensitive terms (API keys, passwords, tokens) in the document text. Download the full audit as a multi-page PDF.
- **Hallucination Testing:** Generate a certified QA report that logs test execution details and hallucination rates. Download as a professional PDF certificate.
- **Dark/Light Mode:** A premium, glassmorphic UI with a dark navy sidebar and a toggleable theme.
- **About Page:** Meet the team and read about the project's architecture and future roadmap.

## 🛠️ Tech Stack

**Frontend**
- React (Vite)
- Framer Motion (Animations)
- Lucide React (Icons)
- `react-markdown` (Chat formatting)
- `jspdf` (PDF generation)

**Backend**
- Node.js + Express
- MongoDB (in-memory for local dev)
- `pdf-parse` (PDF text extraction)
- `multer` (File uploads)
- Google Gemini API

## 🚀 Getting Started (Local Development)

Because the app uses an in-memory database for local development, you **must run both the backend and frontend** to use the full features.

### Prerequisites
- Node.js (v18 or higher)
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey)

### 1. Clone the Repository
```bash
git clone https://github.com/Adien-pearce/Luminal-flow.git
cd Luminal-flow 

### 2. Install Dependencies
Frontend:

bash
# In the root folder
npm install
Backend:

bash
cd backend
npm install
3. Configure Environment Variables
Create a .env file inside the backend folder and add your Gemini API keys:

env
# backend/.env
GEMINI_KEY_1=your_first_key_here
GEMINI_KEY_2=your_second_key_here
GEMINI_KEY_3=your_third_key_here
(You can use just one key; the rotation logic will skip empty entries).

4. Run the Application
You need two terminals open simultaneously.

Terminal 1 (Backend):

bash
cd backend
node server.js
You will see: ✅ In-Memory MongoDB Connected and 🚀 Backend running on http://localhost:5000

Terminal 2 (Frontend):

bash
# In the root folder
npm run dev
Open http://localhost:5173 in your browser.

🧪 How to Use
Library: Upload a PDF. The backend will parse the text and save it to the in-memory database.

Workspace: Ask questions like "What is the main topic?" or simply type "analyze".

Verification: Click "Run Lumen Audit & Certify" to generate a score and highlight sensitive text. Download the multi-page PDF.

Testing: Click "Generate QA Report" to see a test execution log and download a signed certificate.

👥 The Team
Jelostina Mary – Research

Rosa Akther – Testing

Samyak Pawar – Coding

🔮 Future Plans
Vector Search: Migrate from basic text extraction to MongoDB Atlas Vector Search for semantic chunking.

Authentication: Implement secure user logins so teams can share document libraries.

Cloud Deployment: Move the backend to Render and the frontend to Vercel for public access.
