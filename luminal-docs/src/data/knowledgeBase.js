export const knowledgeBase = [
  // --- GREETINGS ---
  {
    keywords: ["hi", "hello", "hey", "greetings", "morning", "afternoon", "evening", "yo", "sup", "wassup", "whats up", "wahts up", "whats good", "howdy", "hiya", "wasup", "wasspspsp", "wassp"],
    answer: "Hello! I am the LUMEN Technical Assistant. How can I help you with your engineering specifications today?"
  },
  // --- CREATOR CREDITS ---
  {
    keywords: ["who made you", "who created you", "who built you", "who built u", "who made u", "who created u", "who r u", "who are u", "creator", "developer", "team", "maker", "research by", "coded by"],
    answer: "I was developed by an incredible team: Research by Pookie Jelostina Mary, Testing by Roza, and Coding by Adien Pearce."
  },
  // --- PRAISE ---
  {
    keywords: ["well done", "good job", "great work", "awesome", "thank you", "thanks", "thx", "appreciate", "nice"],
    answer: "Thank you! I am glad I could assist. Let me know if you need to parse any other technical documentation."
  },
  {
    keywords: ["how are you", "how r u", "hows it going", "status"],
    answer: "System status: All local nodes operational. API nodes are in standby. Ready to process technical queries."
  },
  {
    keywords: ["bye", "goodbye", "exit", "quit", "see ya"],
    answer: "Goodbye! Feel free to return if you need more help with your documents."
  },

  // --- TECHNICAL DOCS ---
  {
    keywords: ["auth", "authentication", "login", "sign in", "token", "oauth", "jwt", "bearer", "authentcation", "logn", "singin"],
    answer: "According to the Architecture Specification (Page 4), the system uses OAuth 2.0. The client must request a Bearer token from the `/auth/token` endpoint using their client ID and secret.",
    citation: "[Architecture_Spec.pdf, Page 4]"
  },
  {
    keywords: ["rate limit", "throttle", "429", "too many requests", "quota", "limit", "rate limt", "ratelimit"],
    answer: "I searched the provided documents, but I could not find specific rate limit information for this endpoint. You may need to check the API Gateway configuration.",
    isMissing: true
  },
  {
    keywords: ["database", "mongo", "mongodb", "schema", "collection", "store", "vector", "databse", "mongo db"],
    answer: "The Database Schema (Page 2) outlines a MongoDB architecture using three main collections: `users`, `documents`, and `chats`. Vector embeddings are stored in the `documents` collection for semantic search.",
    citation: "[Database_Schema.pdf, Page 2]"
  },
  {
    keywords: ["deploy", "deployment", "server", "render", "host", "production"],
    answer: "The deployment guide specifies using Render for backend hosting and Vercel for the frontend. Environment variables must be set in the Render dashboard.",
    citation: "[Deployment_Guide.pdf, Page 1]"
  },
  {
    keywords: ["upload", "pdf", "file", "document", "size", "format"],
    answer: "The system supports uploading multiple PDF and TXT files up to a maximum size of 10MB per file. Files are chunked and embedded upon upload.",
    citation: "[User_Manual.pdf, Page 3]"
  }
];

// Very strict off-topic words
export const offTopicKeywords = ["pizza", "recipe", "cook", "movie", "song", "weather", "sports", "joke", "story", "girlfriend", "boyfriend", "football", "cricket"];