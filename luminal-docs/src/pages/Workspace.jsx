import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Sparkles, ArrowUp, AlertTriangle, FileText } from 'lucide-react';

export default function Workspace({ activeDoc, setActiveTab }) {
  const [messages, setMessages] = useState([
    { 
      type: 'bot', 
      text: activeDoc 
        ? `I have analyzed **"${activeDoc.name}"**. Say "analyze" for a summary, or ask a specific question.` 
        : 'Hello! I am LUMEN. Please upload a document in the Library to get started, or ask me who built me!' 
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { type: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          prompt: userMsg, 
          documentText: activeDoc ? activeDoc.extractedText : null 
        })
      });

      const data = await response.json();
      
      if (data.error) {
        setMessages(prev => [...prev, { type: 'bot', text: data.error, isMissing: true }]);
      } else {
        setMessages(prev => [...prev, { 
          type: 'bot', 
          text: data.text, 
          citation: activeDoc ? `[${activeDoc.name}]` : "" 
        }]);
      }
    } catch (err) {
      setMessages(prev => [...prev, { type: 'bot', text: "❌ Offline: Cannot reach the backend server. Is it running?", isMissing: true }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2>Workspace</h2>
          <p>AI Q&A. Ask "analyze" or query specific details from the document.</p>
        </div>
        {activeDoc ? (
          <div style={{ background: 'rgba(0, 85, 255, 0.1)', border: '1px solid var(--blue-bright)', padding: '8px 16px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileText size={18} className="text-blue" />
            <span style={{ fontWeight: 600, color: 'var(--blue-bright)' }}>Active: {activeDoc.name}</span>
          </div>
        ) : (
          <button className="btn-blue" onClick={() => setActiveTab('library')}>Upload a Document</button>
        )}
      </div>
      
      <div className="card chat-box">
        <div className="chat-messages">
          {messages.map((msg, i) => (
            <div key={i} className={`message ${msg.type}`}>
              {msg.type === 'bot' && (
                <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--blue-bright)', padding: '10px', borderRadius: '12px', height: 'max-content' }}>
                  <Sparkles size={18} />
                </div>
              )}
              <div className="bubble">
                {msg.isMissing && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ef4444', fontWeight: 600, marginBottom: '8px' }}>
                    <AlertTriangle size={16} /> Error
                  </div>
                )}
                <div className="markdown-content">
                  <ReactMarkdown>{msg.text}</ReactMarkdown>
                </div>
                {msg.citation && <span className="citation">{msg.citation}</span>}
              </div>
            </div>
          ))}
          
          {loading && (
            <div className="message bot">
              <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--blue-bright)', padding: '10px', borderRadius: '12px', height: 'max-content' }}>
                <Sparkles size={18} />
              </div>
              <div className="bubble" style={{ display: 'flex', gap: '6px', alignItems: 'center', padding: '20px' }}>
                <span className="dot-loading"></span>
                <span className="dot-loading"></span>
                <span className="dot-loading"></span>
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSend} className="chat-input-area">
          <input 
            type="text" 
            value={input} 
            onChange={(e) => setInput(e.target.value)} 
            placeholder={activeDoc ? "Ask a question or say 'analyze'..." : "Ask who built me, or say hi..."} 
            disabled={loading} 
          />
          <button type="submit" className="btn-blue" style={{ borderRadius: '12px', padding: '0 24px' }} disabled={loading}>
            <ArrowUp size={20} />
          </button>
        </form>
      </div>
    </div>
  );
}