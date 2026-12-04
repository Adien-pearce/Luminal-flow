import { motion } from 'framer-motion';
import { Sparkles, Database, Cpu, ShieldCheck, Rocket, Code2, TestTube, Search } from 'lucide-react';

export default function About() {
  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', paddingBottom: '60px' }}>
      
      {/* Header */}
      <div className="page-header" style={{ textAlign: 'center', marginBottom: '48px' }}>
        <h2 style={{ fontSize: '3rem', marginBottom: '16px' }}>About LUMEN</h2>
        <p className="text-muted" style={{ fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto' }}>
          The last line of truth for your technical documentation. We combine high-speed PDF parsing with strict AI guardrails to deliver accurate, hallucination-free answers.
        </p>
      </div>

      {/* THE TEAM: 3 CUBOID BOXES */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', marginBottom: '60px', flexWrap: 'wrap' }}>
        
        <motion.div whileHover={{ y: -5, rotateX: 5, rotateY: 5 }} className="cuboid-box">
          <div className="cuboid-icon"><Search size={24} /></div>
          <h3 style={{ fontSize: '1.1rem' }}>Jelostina Mary</h3>
          <p className="text-muted">Research</p>
        </motion.div>

        <motion.div whileHover={{ y: -5, rotateX: 5, rotateY: 5 }} className="cuboid-box">
          <div className="cuboid-icon"><TestTube size={24} /></div>
          <h3 style={{ fontSize: '1.1rem' }}>Rosa Akther</h3>
          <p className="text-muted">Testing</p>
        </motion.div>

        <motion.div whileHover={{ y: -5, rotateX: 5, rotateY: 5 }} className="cuboid-box">
          <div className="cuboid-icon"><Code2 size={24} /></div>
          <h3 style={{ fontSize: '1.1rem' }}>Samyak Pawar</h3>
          <p className="text-muted">Coding</p>
        </motion.div>

      </div>

      {/* WHAT WE DO & HOW IT WORKS */}
      <div className="grid-2" style={{ marginBottom: '60px' }}>
        <div className="card">
          <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Sparkles className="text-blue" /> What We Do
          </h3>
          <p className="text-muted" style={{ lineHeight: 1.6 }}>
            Technical documents are often bloated and hard to navigate. LUMEN acts as an intelligent layer on top of your PDFs. Upload a document, ask a question, and receive a precise answer with clickable citations. If the answer isn't in the document, our strict AI guardrails ensure it tells you so, rather than making something up.
          </p>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Cpu className="text-blue" /> How It Works
          </h3>
          <ul className="text-muted" style={{ lineHeight: 1.8, paddingLeft: '20px' }}>
            <li><strong>Extraction:</strong> We parse the raw text from your PDFs instantly.</li>
            <li><strong>Storage:</strong> Data is safely stored in a MongoDB database.</li>
            <li><strong>Key Rotation:</strong> We cycle through multiple Gemini API keys for 99.9% uptime.</li>
            <li><strong>Verification:</strong> The AI is strictly bound to the document context to prevent hallucinations.</li>
          </ul>
        </div>
      </div>

      {/* FUTURE PLANS */}
      <div className="card" style={{ background: 'linear-gradient(135deg, rgba(0,85,255,0.05), transparent)' }}>
        <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Rocket className="text-blue" /> Future Plans
        </h3>
        <div className="grid-3">
          <div style={{ padding: '16px', background: 'var(--bg-main)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
            <Database className="text-blue" style={{ marginBottom: '12px' }} />
            <h4 style={{ marginBottom: '8px' }}>Vector Search</h4>
            <p className="text-muted" style={{ fontSize: '0.85rem' }}>Upgrading from basic text extraction to MongoDB Atlas Vector Search for semantic chunking.</p>
          </div>
          <div style={{ padding: '16px', background: 'var(--bg-main)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
            <ShieldCheck className="text-blue" style={{ marginBottom: '12px' }} />
            <h4 style={{ marginBottom: '8px' }}>Auth & Teams</h4>
            <p className="text-muted" style={{ fontSize: '0.85rem' }}>Implementing secure user authentication so teams can share document libraries.</p>
          </div>
          <div style={{ padding: '16px', background: 'var(--bg-main)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
            <Rocket className="text-blue" style={{ marginBottom: '12px' }} />
            <h4 style={{ marginBottom: '8px' }}>Cloud Deploy</h4>
            <p className="text-muted" style={{ fontSize: '0.85rem' }}>Migrating the backend to Render and the frontend to Vercel for global access.</p>
          </div>
        </div>
      </div>

    </div>
  );
}