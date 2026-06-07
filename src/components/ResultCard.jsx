import ScoreRing from "./ScoreRing";

export default function ResultCard({ result }) {
  const { score, verdict, summary, reasoning, red_flags, credibility_signals, sources, category } = result;

  return (
    <div style={{ animation: "fadeUp 0.5s ease-out" }}>
      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        .result-section { background: #111114; border: 1px solid rgba(255,255,255,0.07); border-radius: 12px; padding: 20px 24px; margin-bottom: 12px; }
        .section-title { font-family: 'Space Mono', monospace; font-size: 10px; letter-spacing: 2px; color: #555; text-transform: uppercase; margin-bottom: 12px; }
        .flag-chip { display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px; border-radius: 20px; font-size: 13px; margin: 4px; font-family: 'DM Sans', sans-serif; }
        .source-card { border: 1px solid rgba(255,255,255,0.07); border-radius: 8px; padding: 12px 16px; margin-bottom: 8px; transition: border-color 0.2s; }
        .source-card:hover { border-color: rgba(255,255,255,0.15); }
        .source-card a { color: #e8ff47; text-decoration: none; font-size: 14px; font-weight: 600; }
        .source-card a:hover { text-decoration: underline; }
      `}</style>

      {/* Score + Verdict */}
      <div className="result-section" style={{ display: "flex", alignItems: "center", gap: "32px", flexWrap: "wrap" }}>
        <ScoreRing score={score} verdict={verdict} />
        <div style={{ flex: 1, minWidth: "200px" }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", letterSpacing: "2px", color: "#555", marginBottom: "8px" }}>CATEGORY</div>
          <div style={{ fontSize: "13px", color: "#e8ff47", fontWeight: "600", marginBottom: "16px" }}>{category}</div>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", letterSpacing: "2px", color: "#555", marginBottom: "8px" }}>SUMMARY</div>
          <p style={{ fontSize: "14px", lineHeight: "1.7", color: "#ccc" }}>{summary}</p>
        </div>
      </div>

      {/* Reasoning */}
      <div className="result-section">
        <div className="section-title">AI Analysis</div>
        <p style={{ fontSize: "14px", lineHeight: "1.8", color: "#bbb" }}>{reasoning}</p>
      </div>

      {/* Red Flags + Credibility */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
        <div className="result-section" style={{ margin: 0 }}>
          <div className="section-title" style={{ color: "#ff454588" }}>⚠ Red Flags</div>
          <div>
            {red_flags?.length > 0 ? red_flags.map((f, i) => (
              <div key={i} className="flag-chip" style={{ background: "rgba(255,69,69,0.08)", color: "#ff8080", border: "1px solid rgba(255,69,69,0.2)", display: "flex", margin: "0 0 6px 0", width: "100%" }}>
                <span style={{ color: "#ff4545" }}>✕</span> {f}
              </div>
            )) : <span style={{ fontSize: "13px", color: "#555" }}>None found</span>}
          </div>
        </div>
        <div className="result-section" style={{ margin: 0 }}>
          <div className="section-title" style={{ color: "#3ddc8488" }}>✓ Credibility Signals</div>
          <div>
            {credibility_signals?.length > 0 ? credibility_signals.map((s, i) => (
              <div key={i} className="flag-chip" style={{ background: "rgba(61,220,132,0.08)", color: "#7be8a8", border: "1px solid rgba(61,220,132,0.2)", display: "flex", margin: "0 0 6px 0", width: "100%" }}>
                <span style={{ color: "#3ddc84" }}>✓</span> {s}
              </div>
            )) : <span style={{ fontSize: "13px", color: "#555" }}>None found</span>}
          </div>
        </div>
      </div>

      {/* Sources */}
      <div className="result-section">
        <div className="section-title">Verify With These Sources</div>
        {sources?.map((s, i) => (
          <div key={i} className="source-card">
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name} ↗</a>
            <p style={{ fontSize: "12px", color: "#666", marginTop: "4px" }}>{s.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
