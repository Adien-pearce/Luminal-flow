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
