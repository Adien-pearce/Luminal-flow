import { useState, useRef, useEffect } from 'react';
import { UploadCloud, FileText, Trash2 } from 'lucide-react';

export default function Library({ documents, setDocuments, activeDoc, setActiveDoc, setActiveTab }) {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/documents')
      .then(res => res.json())
      .then(data => { if (Array.isArray(data)) setDocuments(data); })
      .catch(err => console.log("Backend offline"));
  }, [setDocuments]);

  const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = (e) => { e.preventDefault(); setIsDragging(false); };

  const uploadFile = async (file) => {
    setIsProcessing(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:5000/api/upload', { method: 'POST', body: formData });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);

      setDocuments(prev => [data, ...prev]);
      setActiveDoc(data);
      setActiveTab('workspace'); // Automatically jump to workspace after upload
    } catch (err) {
      alert(`Upload Failed: Check backend.`);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2>Document Library</h2>
          <p>Upload PDFs to store them in the in-memory database.</p>
        </div>
        <button className="btn-blue" onClick={() => fileInputRef.current.click()}>
          <UploadCloud size={18} style={{ marginRight: '8px' }} /> Upload PDF
        </button>
        <input type="file" ref={fileInputRef} onChange={(e) => uploadFile(e.target.files[0])} style={{ display: 'none' }} accept=".pdf,.txt" />
      </div>

      <div className="grid-3">
        <div className="card" onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={(e) => { e.preventDefault(); setIsDragging(false); uploadFile(e.dataTransfer.files[0]); }} onClick={() => fileInputRef.current.click()}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderStyle: 'dashed', borderColor: isDragging ? 'var(--blue-bright)' : 'var(--border-color)', background: isDragging ? 'rgba(0, 85, 255, 0.1)' : 'var(--bg-card)', cursor: 'pointer', minHeight: '220px' }}>
          <UploadCloud size={40} className="text-blue" style={{ marginBottom: '16px' }} />
          <span style={{ fontWeight: 600, color: 'var(--blue-bright)' }}>{isProcessing ? 'Extracting Text...' : 'Drag & Drop Files'}</span>
        </div>
        
        {documents.map(doc => {
          const docId = doc._id || doc.id;
          const isActive = (activeDoc?._id || activeDoc?.id) === docId;
          return (
            <div key={docId} className="card" onClick={() => { setActiveDoc(doc); setActiveTab('workspace'); }}
              style={{ position: 'relative', cursor: 'pointer', border: isActive ? '2px solid var(--blue-bright)' : '1px solid var(--border-color)' }}>
              {isActive && <div style={{ position: 'absolute', top: -10, right: 20, background: 'var(--blue-bright)', color: 'white', padding: '2px 10px', borderRadius: '12px', fontSize: '0.7rem', fontWeight: 600 }}>Active</div>}
              <div style={{ background: 'rgba(0, 85, 255, 0.1)', width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}><FileText size={24} className="text-blue" /></div>
              <h4 style={{ marginBottom: '8px', fontSize: '1.1rem' }}>{doc.name}</h4>
              <span className="text-muted" style={{ fontSize: '0.9rem' }}>{doc.pages} Pages · {doc.size}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}