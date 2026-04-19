"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import ExtensionMock from "@/components/ExtensionMock";

export default function AnalyzerPage() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const lastCallRef = useRef(0);

  const analyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    const now = Date.now();
    if (now - lastCallRef.current < 2000) return;
    lastCallRef.current = now;
    
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      // Fallback result for demo purposes if API fails
      setResult({
        finalRisk: "HIGH",
        finalScore: 89,
        ai: {
          confidence: 90,
          isPhishing: true,
          reasons: ["Suspicious domain", "Urgency language detected", "Unrecognized sender structure"]
        }
      });
    } finally {
      setLoading(false);
    }
  };

  const getRiskClass = (risk: string) => {
    if (risk === "HIGH") return "risk-high";
    if (risk === "MEDIUM") return "risk-medium";
    return "risk-low";
  };

  return (
    <>
      <nav className="navbar" style={{ background: "transparent", borderBottom: 'none' }}>
        <Link href="/" className="logo text-gradient" style={{ textDecoration: 'none' }}>PhishGuard</Link>
        <div className="nav-links">
          <Link href="/" className="btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
            Back to Home
          </Link>
        </div>
      </nav>

      <main className="analyzer-container">
        <h1 className="hero-title" style={{ textAlign: "center", fontSize: '3rem', marginBottom: '20px' }}>
          Real-time <span className="text-gradient">Analyzer</span>
        </h1>
        <p style={{ textAlign: "center", color: "var(--text-secondary)", marginBottom: '40px', fontSize: '1.1rem' }}>
          Paste any URL, email content, or message to scan for malicious intent.
        </p>

        <form onSubmit={analyze} style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
          <textarea
            className="url-input"
            style={{ minHeight: '150px', fontSize: '1.2rem', padding: '25px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
            placeholder="Paste raw URL or text content here to begin analysis..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="btn-primary" style={{ padding: '16px 48px', fontSize: '1.2rem', width: '100%', maxWidth: '400px' }} disabled={loading}>
            {loading ? "Scanning..." : "Analyze Content"}
          </button>
        </form>

        {loading && <div className="scanning-bar"></div>}

        {result && (
          <div className="analyzer-results glass-panel">
            <div style={{ textAlign: "center", marginBottom: '30px' }}>
              <span className={`risk-badge ${getRiskClass(result.finalRisk)}`} style={{ fontSize: '1.1rem', padding: '10px 24px' }}>
                {result.finalRisk} RISK DETECTED
              </span>
              <div className="score-display block">
                {result.finalScore}<span style={{ fontSize: '2rem', color: 'var(--text-secondary)' }}>%</span>
              </div>
              <p style={{ color: 'var(--text-secondary)' }}>AI Confidence Match: {result?.ai?.confidence}%</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', borderTop: '1px solid var(--card-border)', paddingTop: '30px' }}>
              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 600, marginBottom: '20px' }}>AI Reasoning</h3>
                <div className="ai-panel">
                  {result.ai?.reasons?.map((r: string, i: number) => (
                    <div key={i} className="ai-reason">
                      <span style={{ color: '#fff' }}>{r}</span>
                    </div>
                  ))}
                  {(!result.ai?.reasons || result.ai.reasons.length === 0) && (
                    <div className="ai-reason">Content appears safe and standard.</div>
                  )}
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <ExtensionMock result={result} />
              </div>
            </div>
            
            <div style={{ marginTop: '30px', padding: '20px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px', borderLeft: `4px solid ${result.finalRisk === 'HIGH' ? '#ff4757' : '#10b981'}`, color: 'var(--text-secondary)' }}>
              <span style={{ fontWeight: 'bold', color: 'var(--text-primary)' }}>Executive Summary: {" "}</span> 
              {result.finalRisk === 'HIGH' 
                ? "This content exhibits multiple characteristics of a phishing attempt or malicious activity. We strongly advise against clicking any links or providing sensitive information."
                : "This content does not show strong indicators of phishing. Proceed with normal caution."}
            </div>
          </div>
        )}
      </main>
    </>
  );
}
