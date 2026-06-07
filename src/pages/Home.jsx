import { useState } from "react";
import { analyzeNews } from "../services/gemini";
import ResultCard from "../components/ResultCard";

const EXAMPLES = [
  "Scientists discover that drinking coffee reverses aging by 20 years, study shows",
  "Government secretly adding mind-control chemicals to tap water, whistleblower reveals",
  "NASA confirms water ice found on Mars surface in latest rover mission",
];

export default function Home() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [charCount, setCharCount] = useState(0);

  const handleAnalyze = async () => {
    if (!text.trim() || text.trim().length < 20) {
      setError("Please enter at least 20 characters of news text.");
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await analyzeNews(text);
      setResult(data);
    } catch (e) {
      setError("Analysis failed. Please check your API key or try again.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleExample = (ex) => {
    setText(ex);
    setCharCount(ex.length);
    setResult(null);
    setError(null);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0b" }}>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        .analyze-btn { background: #e8ff47; color: #000; border: none; padding: 14px 36px; border-radius: 8px; font-size: 15px; font-weight: 600; letter-spacing: 0.3px; transition: all 0.2s; font-family: 'DM Sans', sans-serif; }
        .analyze-btn:hover:not(:disabled) { background: #f5ff7a; transform: translateY(-1px); }
        .analyze-btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }
        .example-btn { background: transparent; border: 1px solid rgba(255,255,255,0.1); color: #888; padding: 7px 14px; border-radius: 20px; font-size: 12px; transition: all 0.2s; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 240px; }
        .example-btn:hover { border-color: rgba(232,255,71,0.4); color: #e8ff47; }
        .textarea { width: 100%; background: #111114; border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; color: #f0f0f0; font-size: 15px; line-height: 1.7; padding: 18px 20px; resize: none; outline: none; transition: border-color 0.2s; font-family: 'DM Sans', sans-serif; }
        .textarea:focus { border-color: rgba(232,255,71,0.3); }
        .textarea::placeholder { color: #444; }
        .scan-line { position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, transparent, #e8ff47, transparent); animation: scanMove 1.5s ease-in-out infinite; }
        @keyframes scanMove { 0%{top:0;opacity:1} 100%{top:100%;opacity:0} }
      `}</style>

      {/* Nav */}
      <nav style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "0 24px", height: "56px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "24px", letterSpacing: "2px", color: "#f0f0f0" }}>
          TRUTH<span style={{ color: "#e8ff47" }}>SCAN</span>
        </div>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: "#555", letterSpacing: "1px" }}>
          AI-POWERED FACT CHECKER
        </div>
      </nav>

      <div style={{ maxWidth: "760px", margin: "0 auto", padding: "48px 24px 80px" }}>

        {/* Hero */}
        <div style={{ marginBottom: "40px", animation: "fadeIn 0.6s ease-out" }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", letterSpacing: "3px", color: "#e8ff47", marginBottom: "16px" }}>
            DETECT · ANALYZE · VERIFY
          </div>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(48px, 8vw, 80px)", lineHeight: "0.95", letterSpacing: "1px", color: "#f0f0f0", marginBottom: "16px" }}>
            IS THIS<br /><span style={{ color: "#e8ff47" }}>FAKE NEWS?</span>
          </h1>
          <p style={{ fontSize: "16px", color: "#666", lineHeight: "1.6", maxWidth: "480px" }}>
            Paste any news headline or article. Our AI analyzes credibility, detects red flags, and suggests trusted sources to verify.
          </p>
        </div>

        {/* Input */}
        <div style={{ position: "relative", marginBottom: "16px" }}>
          {loading && <div className="scan-line" />}
          <textarea
            className="textarea"
            rows={6}
            placeholder="Paste a news headline or article text here..."
            value={text}
            onChange={e => { setText(e.target.value); setCharCount(e.target.value.length); setResult(null); setError(null); }}
            disabled={loading}
          />
          <div style={{ position: "absolute", bottom: "14px", right: "16px", fontFamily: "'Space Mono', monospace", fontSize: "11px", color: "#444" }}>
            {charCount} chars
          </div>
        </div>

        {/* Examples */}
        <div style={{ marginBottom: "20px" }}>
          <div style={{ fontSize: "12px", color: "#555", marginBottom: "8px", fontFamily: "'Space Mono', monospace", letterSpacing: "1px" }}>TRY AN EXAMPLE:</div>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {EXAMPLES.map((ex, i) => (
              <button key={i} className="example-btn" onClick={() => handleExample(ex)} title={ex}>
                {ex.slice(0, 38)}…
              </button>
            ))}
          </div>
        </div>

        {/* Analyze Button */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "32px" }}>
          <button className="analyze-btn" onClick={handleAnalyze} disabled={loading || !text.trim()}>
            {loading ? "Analyzing..." : "Analyze Now →"}
          </button>
          {loading && (
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "16px", height: "16px", border: "2px solid #333", borderTopColor: "#e8ff47", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
              <span style={{ fontSize: "13px", color: "#555", fontFamily: "'Space Mono', monospace" }}>AI thinking...</span>
            </div>
          )}
        </div>

        {/* Error */}
        {error && (
          <div style={{ background: "rgba(255,69,69,0.08)", border: "1px solid rgba(255,69,69,0.2)", borderRadius: "8px", padding: "14px 18px", marginBottom: "24px", color: "#ff8080", fontSize: "14px" }}>
            {error}
          </div>
        )}

        {/* Result */}
        {result && <ResultCard result={result} />}

        {/* How it works */}
        {!result && !loading && (
          <div style={{ marginTop: "60px", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "40px", animation: "fadeIn 0.8s ease-out" }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", letterSpacing: "2px", color: "#444", marginBottom: "24px" }}>HOW IT WORKS</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "16px" }}>
              {[
                { step: "01", title: "Paste News", desc: "Enter any headline, article, or social media post" },
                { step: "02", title: "AI Analyzes", desc: "Gemini AI cross-checks facts, tone, and credibility signals" },
                { step: "03", title: "Get Score", desc: "Receive a credibility score from 0–100 with full reasoning" },
                { step: "04", title: "Verify", desc: "Use our suggested trusted sources to confirm the truth" },
              ].map(item => (
                <div key={item.step} style={{ padding: "16px", background: "#111114", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.05)" }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: "#e8ff47", marginBottom: "8px" }}>{item.step}</div>
                  <div style={{ fontSize: "14px", fontWeight: "600", color: "#ddd", marginBottom: "6px" }}>{item.title}</div>
                  <div style={{ fontSize: "13px", color: "#555", lineHeight: "1.5" }}>{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
