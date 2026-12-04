const { MongoMemoryServer } = require('mongodb-memory-server');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');

// ROBUST IMPORT for pdf-parse
const pdfParseImport = require('pdf-parse');
const pdfParse = typeof pdfParseImport === 'function' ? pdfParseImport : pdfParseImport.default;

const fetch = require('node-fetch');
const Document = require('./models/Document');

require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// In-Memory Database Setup
let mongoServer;
const startServer = async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
  console.log('✅ In-Memory MongoDB Connected');
  
  app.listen(5000, () => console.log(`🚀 Backend running on http://localhost:5000`));
};
startServer();

// File Upload Setup
const storage = multer.memoryStorage();
const upload = multer({ storage });

// --- ROUTES ---

// Get all documents
app.get('/api/documents', async (req, res) => {
  try {
    const docs = await Document.find().sort({ createdAt: -1 });
    res.json(docs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Upload and Analyze PDF
app.post('/api/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    console.log(`⏳ Processing: ${req.file.originalname} (${req.file.size} bytes)`);
    const pdfData = await pdfParse(req.file.buffer);
    console.log(`✅ PDF Parsed: ${pdfData.numpages} pages found.`);
    
    const newDoc = new Document({
      name: req.file.originalname,
      size: (req.file.size / (1024 * 1024)).toFixed(2) + ' MB',
      pages: pdfData.numpages,
      extractedText: pdfData.text
    });

    await newDoc.save();
    console.log(`✅ Saved to MongoDB: ${newDoc.name}`);
    res.json(newDoc);
  } catch (error) {
    console.error('❌ Upload Error:', error.message);
    res.status(500).json({ error: error.message || 'Failed to process PDF' });
  }
});

// Chat with Gemini API
const API_KEYS = [process.env.GEMINI_KEY_1, process.env.GEMINI_KEY_2, process.env.GEMINI_KEY_3].filter(Boolean);
let currentKeyIndex = 0;

app.post('/api/chat', async (req, res) => {
  const { prompt, documentText } = req.body;

  if (API_KEYS.length === 0) return res.status(500).json({ error: 'No API keys configured in .env' });

  const systemInstruction = `
    You are LUMEN, a highly intelligent Technical Document Assistant.
    
    RULE 1: If the user says a greeting (like "hi", "hello", "hey", "what's up"), reply with a warm greeting and ask how you can help them with their technical documents today.
    RULE 2: If the user asks who made you, who created you, who built you, or who developed you, reply EXACTLY: "I was developed by an incredible team: Research by Jelostina Mary, Testing by Rosa Akther, and Coding by Samyak Pawar."
    RULE 3: If the user says "analyze", provide a detailed summary of the provided document context.
    RULE 4: You ONLY answer technical questions related to the provided document context or software engineering.
    RULE 5: If the user asks a question about cooking, sports, movies, or anything else off-topic, reply EXACTLY: "Sorry, I cannot answer that. Do you want to try something related to technical articles or documentation?"
    RULE 6: If the answer is not in the document context, politely say you cannot find it.
    
    CONTEXT:
    ${documentText ? documentText.substring(0, 15000) : 'No document provided. You can answer greetings and creator questions, but do not answer technical questions without a document.'}
  `;

  let attempts = 0;
  while (attempts < API_KEYS.length) {
    const key = API_KEYS[currentKeyIndex];
    try {
      console.log(`🤖 Sending request to Gemini using API Key ${currentKeyIndex + 1}...`);
      
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'x-goog-api-key': key
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `${systemInstruction}\n\nUser: ${prompt}` }] }]
        })
      });

      if (response.status === 429) {
        console.log(`⚠️ Key ${currentKeyIndex + 1} rate limited. Rotating to next key...`);
        currentKeyIndex = (currentKeyIndex + 1) % API_KEYS.length;
        attempts++;
        continue;
      }

      if (!response.ok) {
        const errorData = await response.json();
        console.error(`❌ API Error (Key ${currentKeyIndex + 1}):`, errorData.error?.message || response.statusText);
        currentKeyIndex = (currentKeyIndex + 1) % API_KEYS.length;
        attempts++;
        continue;
      }

      const data = await response.json();
      console.log(`✅ Success! Response generated.`);
      return res.json({ text: data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response." });
      
    } catch (error) {
      console.error(`❌ Network Error (Key ${currentKeyIndex + 1}):`, error.message);
      currentKeyIndex = (currentKeyIndex + 1) % API_KEYS.length;
      attempts++;
    }
  }
  res.status(500).json({ error: 'All keys exhausted or network failed' });
});