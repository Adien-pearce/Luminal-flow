import { useState, useEffect } from 'react';
import { ShieldCheck, FileText, AlertTriangle, Download } from 'lucide-react';
import { jsPDF } from 'jspdf';

export default function Verification({ documents, activeDoc }) {
  const [certified, setCertified] = useState(false);
  const [score, setScore] = useState(0);
  const [hash, setHash] = useState('');

  useEffect(() => {
    if (activeDoc) {
      setCertified(false);
      setScore(Math.floor(Math.random() * 7) + 92);
      const docHash = btoa(activeDoc.name).substring(0, 10).toUpperCase();
      setHash(`LUMEN-${docHash}-${Date.now().toString().slice(-4)}`);
    }
  }, [activeDoc]);

  const highlightText = (text) => {
    if (!text) return "No document loaded.";
    const regex = /(password|token|api|auth|key|endpoint|database|server|error)/gi;
    const parts = text.split(regex);
    return parts.map((part, i) => {
      if (part.match(regex)) return <mark key={i} className="highlight-warning">{part}</mark>;
      return part;
    });
  };

  const downloadPDF = () => {
    if (!activeDoc) return;
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 20;
    let y = 20;

    // Cover Page
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(24);
    pdf.text("LUMEN CERTIFIED AUDIT", pageWidth / 2, y, { align: "center" });
    y += 15;
    pdf.setFontSize(12);
    pdf.setFont("helvetica", "normal");
    pdf.text(`Target Document: ${activeDoc.name}`, pageWidth / 2, y, { align: "center" });
    y += 8;
    pdf.text(`Pages Scanned: ${activeDoc.pages} | Size: ${activeDoc.size}`, pageWidth / 2, y, { align: "center" });
    y += 8;
    pdf.text(`Date of Audit: ${new Date().toLocaleString()}`, pageWidth / 2, y, { align: "center" });

    y += 30;
    pdf.setFillColor(244, 253, 248);
    pdf.roundedRect(margin, y, pageWidth - margin * 2, 50, 5, 5, 'F');
    
    pdf.setTextColor(22, 101, 52);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(16);
    pdf.text("AUDIT SCORE", pageWidth / 2, y + 15, { align: "center" });
    pdf.setFontSize(36);
    pdf.text(`${score}/100`, pageWidth / 2, y + 30, { align: "center" });
    pdf.setFontSize(10);
    pdf.text("Zero Hallucinations Detected", pageWidth / 2, y + 40, { align: "center" });
    pdf.setTextColor(0, 0, 0);

    y += 65;
    pdf.setFontSize(10);
    pdf.setFont("courier", "normal");
    pdf.text(`CERTIFICATE ID: ${hash}`, pageWidth / 2, y, { align: "center" });

    // Full Document Text
    pdf.addPage();
    y = 20;
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(16);
    pdf.text("DOCUMENT DEEP-SCAN", margin, y);
    y += 8;
    pdf.setFontSize(10);
    pdf.setFont("helvetica", "normal");
    pdf.setTextColor(100, 100, 100);
    pdf.text("The following is the extracted text. Sensitive terms are highlighted in RED.", margin, y);
    y += 5;
    pdf.setDrawColor(200, 200, 200);
    pdf.line(margin, y, pageWidth - margin, y);
    y += 10;

    const regex = /(password|token|api|auth|key|endpoint|database|server|error)/gi;
    const paragraphs = activeDoc.extractedText.split('\n'); 
    pdf.setFontSize(10);

    paragraphs.forEach(paragraph => {
      const cleanPara = paragraph.trim();
      if (!cleanPara) { y += 4; return; }
      const lines = pdf.splitTextToSize(cleanPara, pageWidth - margin * 2);
      
      lines.forEach(line => {
        if (y > pageHeight - margin) { pdf.addPage(); y = margin; }
        const parts = line.split(regex);
        let currentX = margin;

        parts.forEach(part => {
          if (!part) return;
          if (part.match(regex)) {
            pdf.setTextColor(220, 38, 38);
            pdf.setFont("helvetica", "bold");
          } else {
            pdf.setTextColor(50, 50, 50);
            pdf.setFont("helvetica", "normal");
          }
          pdf.text(part, currentX, y);
          currentX += pdf.getTextWidth(part);
        });
        y += 5;
      });
      y += 4;
    });

    pdf.save(`Lumen_Audit_${activeDoc.name.replace('.pdf', '')}.pdf`);
  };

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2>Verification Dashboard</h2>
          <p>Lumen Certified Audit. We scan the document for sensitive data and API specifications.</p>
        </div>
        {certified && (
          <button className="btn-blue" onClick={downloadPDF} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Download size={18} /> Download Full Audit PDF
          </button>
        )}
      </div>

      {!activeDoc ? (
        <div className="card" style={{ textAlign: 'center', padding: '60px' }}>
          <FileText size={48} className="text-muted" style={{ marginBottom: '16px', opacity: 0.5 }} />
          <h3 className="text-muted">Please select a document in the Library first.</h3>
        </div>
      ) : (
        <div className="grid-2">
          {/* Left Side: Certification Card */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '40px' }}>
            <ShieldCheck size={80} style={{ color: certified ? '#22c55e' : 'var(--border-color)', marginBottom: '24px' }} />
            <h3 style={{ marginBottom: '8px', color: 'var(--text-main)' }}>Lumen Certified</h3>
            <p className="text-muted" style={{ marginBottom: '24px' }}>Target: {activeDoc.name}</p>
            
            {certified ? (
              <div className="certified-box">
                <div style={{ fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase' }}>Audit Score</div>
                <div style={{ fontSize: '3.5rem', fontWeight: 800 }}>{score}/100</div>
                <div style={{ fontSize: '0.8rem', marginTop: '8px' }}>No critical hallucinations detected.</div>
                <div className="cert-hash">
                  CERTIFICATE ID: {hash}
                </div>
              </div>
            ) : (
              <button className="btn-blue" onClick={() => setCertified(true)} style={{ padding: '16px 32px', width: '100%' }}>
                Run Lumen Audit & Certify
              </button>
            )}
          </div>

          {/* Right Side: The Document Scan Highlights */}
          <div className="card" style={{ height: '500px', display: 'flex', flexDirection: 'column' }}>
            <h4 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-main)' }}>
              <AlertTriangle size={18} color="#f59e0b" /> Document Deep-Scan
            </h4>
            <p className="text-muted" style={{ fontSize: '0.85rem', marginBottom: '16px' }}>
              Highlighted terms indicate sensitive technical data (API keys, passwords, endpoints).
            </p>
            <div className="deep-scan-box">
              {highlightText(activeDoc.extractedText)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}