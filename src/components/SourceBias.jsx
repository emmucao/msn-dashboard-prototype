import { useState } from "react";
import { sourceGroups, articlesReadTotal } from "../data";
import SourceBreakdown from "./SourceBreakdown";

export default function SourceBias() {
  const [open, setOpen] = useState(false);
  // Average lean of all articles read: 0 = all left, 0.5 = balanced, 1 = all right
  const lean = sourceGroups.reduce((sum, g) => sum + g.lean * g.articles, 0) / articlesReadTotal;
  const dotAngle = Math.PI - lean * Math.PI;
  const dotX = 80 + 64 * Math.cos(dotAngle);
  const dotY = 82 - 64 * Math.sin(dotAngle);

  return (
    <div style={s.card}>
      <div style={s.header}>
        <div style={s.title}>Source Political Diversity</div>
        <div style={s.subtitle}>Political leaning of the {articlesReadTotal} articles you've read</div>
      </div>

      <div style={s.gaugeWrap}>
        <svg style={s.gauge} viewBox="0 0 160 106" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="biasGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0a4a8a" />
              <stop offset="50%" stopColor="#888888" />
              <stop offset="100%" stopColor="#9e2218" />
            </linearGradient>
            <filter id="glow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path d="M16 82 A64 64 0 0 1 144 82" fill="none" stroke="#eee" strokeWidth="10" strokeLinecap="round" />
          <path d="M16 82 A64 64 0 0 1 144 82" fill="none" stroke="url(#biasGrad)" strokeWidth="10" strokeLinecap="round" />
          {/* glowing dot on arc */}
          <circle cx={dotX} cy={dotY} r="7" fill="white" opacity="0.5" filter="url(#glow)" />
          <circle cx={dotX} cy={dotY} r="5" fill="white" filter="url(#glow)" />
          <circle cx={dotX} cy={dotY} r="3" fill="white" />
          <text x="16" y="102" textAnchor="middle" style={s.endLabel}>Left</text>
          <text x="144" y="102" textAnchor="middle" style={s.endLabel}>Right</text>
        </svg>
      </div>

      <div style={s.rows}>
        {sourceGroups.map(g => (
          <div key={g.label} style={s.row}>
            <div style={{ ...s.rowDot, background: g.color }} />
            <div style={s.rowLabel}>{g.label}</div>
            <div style={s.rowBar}>
              <div style={{ ...s.rowFill, width: `${(g.articles / articlesReadTotal) * 100}%`, background: g.color }} />
            </div>
            <div style={s.rowVal}>{g.articles}</div>
          </div>
        ))}
      </div>

      <button style={s.link} aria-haspopup="dialog" onClick={() => setOpen(true)}>
        View a breakdown of your sources <span style={s.arrow}>→</span>
      </button>
      {open && <SourceBreakdown onClose={() => setOpen(false)} />}
    </div>
  );
}

const s = {
  card: { background: "#fff", border: "1px solid #e8e4de", borderRadius: 14, padding: "13px 15px", display: "flex", flexDirection: "column" },
  header: { marginBottom: 8 },
  title: { fontSize: 14, fontWeight: 600, color: "#1a1a1a" },
  subtitle: { fontSize: 11.5, color: "#707070", marginTop: 2 },
  gaugeWrap: { display: "flex", justifyContent: "center", alignItems: "center", flex: 1, margin: "4px 0 8px" },
  gauge: { width: "100%", maxWidth: 230, height: "auto" },
  endLabel: { fontSize: 9, fill: "#666" },
  rows: { display: "flex", flexDirection: "column", gap: 10 },
  row: { display: "flex", alignItems: "center", gap: 7 },
  rowDot: { width: 8, height: 8, borderRadius: "50%", flexShrink: 0 },
  rowLabel: { fontSize: 12, color: "#555", width: 36 },
  rowBar: { flex: 1, height: 4, background: "#f0ece7", borderRadius: 2, overflow: "hidden" },
  rowFill: { height: "100%", borderRadius: 2 },
  rowVal: { fontSize: 12, color: "#666", width: 28, textAlign: "right" },
  link: { alignSelf: "flex-start", background: "none", border: "none", padding: "12px 0 0", fontSize: 12.5, fontFamily: "inherit", color: "#0067b8", textAlign: "left", cursor: "pointer" },
  arrow: { fontSize: 13 },
};
