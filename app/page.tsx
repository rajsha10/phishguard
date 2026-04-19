"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import ExtensionMock from "@/components/ExtensionMock";
import { useRouter } from "next/navigation";

export default function LandingPage() {
  const router = useRouter();
  const [demoInput, setDemoInput] = useState("");
  const [showDemoOutput, setShowDemoOutput] = useState(false);
  const [splashVisible, setSplashVisible] = useState(true);
  const [splashFading, setSplashFading] = useState(false);

  useEffect(() => {
    const fadeOut = setTimeout(() => setSplashFading(true), 1400);
    const remove = setTimeout(() => setSplashVisible(false), 2000);
    return () => { clearTimeout(fadeOut); clearTimeout(remove); };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          entry.target.classList.remove('is-hidden');
        } else {
          entry.target.classList.remove('is-visible');
          if (entry.boundingClientRect.top < 0) {
            entry.target.classList.add('is-hidden');
          } else {
            entry.target.classList.remove('is-hidden');
          }
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.section-container').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleDemoAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoInput) return;
    setShowDemoOutput(true);
  };

  return (
    <>
      {splashVisible && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 9999,
          background: '#050505',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'opacity 0.6s ease',
          opacity: splashFading ? 0 : 1,
          pointerEvents: 'none',
        }}>
          <Image
            src="/logo.png"
            alt="PhishGuard"
            width={180}
            height={180}
            style={{
              animation: 'splashPulse 1.4s ease forwards',
            }}
          />
        </div>
      )}
      <nav className="navbar">
        <div className="logo text-gradient">PhishGuard</div>
        <div className="nav-links">
          <Link href="#features">Features</Link>
          <Link href="#extension">Extension</Link>
          <Link href="/analyze" className="btn-primary" style={{ marginLeft: "20px" }}>
            Open App
          </Link>
        </div>
      </nav>

      {/* SECTION 1 — HERO */}
      <section className="section-container" style={{ paddingTop: 0 }}>
        <div className="hero-section">
          <div className="hero-content">
            <h1 className="hero-title">
              Detect Phishing <span className="text-gradient">Instantly</span> with AI
            </h1>
            <p className="hero-subtitle">
              Stay protected from scams, fake links, and malicious content in real-time. Unmatched accuracy powered by advanced LLMs and heuristic scanning.
            </p>
            <div className="hero-buttons">
              <Link href="/analyze" className="btn-primary">
                Analyze URL
              </Link>
              <a href="#demo" className="btn-secondary">
                Try Demo
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="glass-panel" style={{ transform: "rotate(2deg)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px', marginBottom: '20px' }}>
                <span style={{ fontWeight: 600, color: '#94a3b8' }}>Live Scan Dashboard</span>
                <span className="risk-badge risk-high" style={{ padding: '4px 8px', fontSize: '0.7rem' }}>THREAT BLOCKED</span>
              </div>
              <div style={{ fontSize: '3rem', fontWeight: 800, color: '#ef4444' }}>98%</div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '15px' }}>Malicious confidence score</p>
              <div style={{ height: '6px', background: '#333', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ width: '98%', height: '100%', background: '#ef4444' }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — PROBLEM */}
      <section className="section-container">
        <div className="problem-grid">
          <div>
            <h2 className="section-title">The Internet is <span style={{ color: '#ef4444' }}>Not Safe</span> Anymore</h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Users cannot differentiate real vs fake content. Phishing attacks are evolving faster than ever with hyper-realistic AI-generated scams.
            </p>
          </div>
          <div className="glass-panel">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#ff4757', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>S</div>
              <div>
                <div style={{ fontWeight: 'bold' }}>Support Team</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>security@paypal-update-now.com</div>
              </div>
            </div>
            <div className="fake-message">
              Action Required: Please <span className="highlight-danger">verify</span> your account <span className="highlight-danger">immediately</span> by clicking the link below or your account will be suspended.
              <br /><br />
              <div style={{ background: 'rgba(255,255,255,0.1)', padding: '10px', borderRadius: '4px', textAlign: 'center', color: '#60a5fa' }}>
                https://paypal-secure-login.net/verify
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — SOLUTION */}
      <section id="features" className="section-container inner-container">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 className="section-title">AI-Powered Phishing Detection</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>Four layers of security to keep you safe.</p>
        </div>
        <div className="cards-grid">
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Real-time URL Scanning</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '10px', fontSize: '0.9rem' }}>Instant analysis of domains, redirects, and SSL certificates.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🧠</div>
            <h3>AI Reasoning Engine</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '10px', fontSize: '0.9rem' }}>Advanced contextual analysis to detect manipulative text.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Risk Scoring System</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '10px', fontSize: '0.9rem' }}>Aggregated scoring mechanism yielding precision confidence.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Rule-based Detection</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '10px', fontSize: '0.9rem' }}>Heuristics database with constantly updated threat signatures.</p>
          </div>
        </div>
      </section>

      {/* SECTION 4 & 5 — LIVE DEMO & AI EXPLANATION */}
      <section id="demo" className="section-container inner-container">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 className="section-title">Live Demo Preview</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>See PhishGuard in action. Paste a suspicious link or message below.</p>
        </div>
        
        <div className="glass-panel demo-input-wrapper">
          <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} onSubmit={handleDemoAnalyze}>
            <textarea 
              className="url-input" 
              placeholder="Paste URL, email body, or SMS content..."
              value={demoInput}
              onChange={(e) => setDemoInput(e.target.value)}
            ></textarea>
            <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', padding: '15px 40px', fontSize: '1.1rem' }}>
              Analyze Content
            </button>
          </form>

          {showDemoOutput && (
            <div className="demo-output">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="risk-badge risk-high">🔴 HIGH RISK</span>
                <span style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>Score: 85%</span>
              </div>
              
              <div className="ai-panel">
                <h4 style={{ marginBottom: '15px', color: 'var(--text-primary)' }}>Why this is phishing?</h4>
                <div className="ai-reason">
                  <span style={{ color: '#fff' }}>Suspicious domain:</span> mismatched with official brand.
                </div>
                <div className="ai-reason">
                  <span style={{ color: '#fff' }}>Urgency language:</span> "immediately", "suspended" attempt to panic users.
                </div>
                <div className="ai-reason">
                  <span style={{ color: '#fff' }}>Generic greeting:</span> lacks personalized user information.
                </div>
                <div style={{ marginTop: '20px', padding: '15px', background: 'rgba(157, 78, 221, 0.1)', borderRadius: '8px', borderLeft: '3px solid var(--accent-purple)', fontSize: '0.9rem', color: '#e2e8f0', lineHeight: 1.5 }}>
                  <span style={{ fontWeight: 'bold', color: 'var(--accent-blue)' }}>AI Reasoning:</span> The text structure heavily matches known credential-harvesting patterns. It bypasses spam filters by hiding the payload in the redirect chain. Do not click.
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 6 — EXTENSION WIDGET */}
      <section id="extension" className="section-container inner-container">
        <div className="problem-grid">
          <div className="glass-panel" style={{ display: 'flex', justifyContent: 'center', padding: '50px 20px', background: 'radial-gradient(circle, rgba(157,78,221,0.1) 0%, rgba(255,255,255,0.02) 100%)' }}>
            <ExtensionMock result={{ finalRisk: "HIGH", finalScore: 92, ai: { isPhishing: true, reasons: ["Deceptive URL", "Fake SSL"] } }} />
          </div>
          <div>
            <div className="extension-banner">
              ⚠️ HIGH RISK DETECTED
            </div>
            <h2 className="section-title">Real-time protection directly in your browser</h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '30px' }}>
              Install the PhishGuard extension to seamlessly scan every website and link as you browse. Get instant alerts before you enter your credentials.
            </p>
            <button className="btn-primary">
              Install Extension
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 7 — TRUST / IMPACT */}
      <section className="section-container inner-container">
        <div style={{ textAlign: 'center' }}>
          <h2 className="section-title">Building Trust in the Digital World</h2>
          <div className="stats-grid">
            <div className="stat-item">
              <h3>10K+</h3>
              <p>URLs Analyzed</p>
            </div>
            <div className="stat-item">
              <h3>95%</h3>
              <p>Detection Accuracy</p>
            </div>
            <div className="stat-item">
              <h3>&lt; 1s</h3>
              <p>Response Time</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 — FOOTER */}
      <footer>
        <div className="logo text-gradient" style={{ fontSize: '1.2rem' }}>PhishGuard</div>
        <div className="footer-links">
          <a href="#">GitHub</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>
        <p style={{ marginTop: '20px', opacity: 0.5 }}>© 2026 PhishGuard. All rights reserved. Do not get phished.</p>
      </footer>
    </>
  );
}