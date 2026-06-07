export default function ScoreRing({ score, verdict }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const color =
    score >= 70 ? "#3ddc84" :
    score >= 40 ? "#ff8c42" :
    "#ff4545";

  const label =
    verdict === "FAKE" ? { text: "FAKE", color: "#ff4545" } :
    verdict === "MISLEADING" ? { text: "MISLEADING", color: "#ff8c42" } :
    verdict === "UNVERIFIED" ? { text: "UNVERIFIED", color: "#ff8c42" } :
    { text: "CREDIBLE", color: "#3ddc84" };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
      <svg width="130" height="130" viewBox="0 0 130 130" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="65" cy="65" r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
        <circle
          cx="65" cy="65" r={radius}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)", filter: `drop-shadow(0 0 8px ${color}66)` }}
        />
        <g style={{ transform: "rotate(90deg) translate(0, -130px)" }}>
          <text x="65" y="58" textAnchor="middle" fill="#f0f0f0" fontSize="28" fontWeight="700" fontFamily="'Space Mono', monospace">{score}</text>
          <text x="65" y="76" textAnchor="middle" fill="#888" fontSize="11" fontFamily="'DM Sans', sans-serif">/ 100</text>
        </g>
      </svg>
      <div style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: "13px",
        fontWeight: "700",
        letterSpacing: "2px",
        color: label.color,
        padding: "4px 16px",
        border: `1px solid ${label.color}33`,
        borderRadius: "4px",
        background: `${label.color}11`
      }}>
        {label.text}
      </div>
    </div>
  );
}
