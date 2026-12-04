const API_KEYS = [
  import.meta.env.VITE_GEMINI_KEY_1,
  import.meta.env.VITE_GEMINI_KEY_2,
  import.meta.env.VITE_GEMINI_KEY_3
].filter(Boolean);

let currentKeyIndex = 0;

export async function fetchFromGemini(userPrompt) {
  if (API_KEYS.length === 0) {
    return { offline: true, reason: "No API keys configured." };
  }

  const maxRetries = API_KEYS.length;
  let attempts = 0;

  const systemInstruction = `
    You are LUMEN, a strict Technical Document Assistant. 
    RULE 1: You ONLY answer questions related to software engineering, technical documents, APIs, databases, and system architecture.
    RULE 2: If the user asks an off-topic question (like cooking, movies, personal advice), you MUST reply with EXACTLY this phrase: "Sorry, I cannot answer that. Do you want to try something related to technical articles or documentation? Or do you need help with something else?"
    RULE 3: The user may have typos. You MUST understand their intent based on context.
  `;

  while (attempts < maxRetries) {
    const key = API_KEYS[currentKeyIndex];
    
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{ 
            parts: [{ text: `${systemInstruction}\n\nUser Question: ${userPrompt}` }] 
          }]
        })
      });
      
      clearTimeout(timeoutId);

      if (response.status === 429) {
        currentKeyIndex = (currentKeyIndex + 1) % API_KEYS.length;
        attempts++;
        continue; 
      }

      if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      
      return { text: text || "No response generated." };

    } catch (error) {
      currentKeyIndex = (currentKeyIndex + 1) % API_KEYS.length;
      attempts++;
    }
  }

  return { offline: true, reason: "All keys exhausted or network failed." };
}