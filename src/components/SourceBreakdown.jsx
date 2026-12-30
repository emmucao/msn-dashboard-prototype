import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { sourceGroups, articlesReadTotal } from "../data";
import PublisherBadge from "./PublisherBadge";

const outletCount = sourceGroups.reduce((n, g) => n + g.outlets.length, 0);
const maxArticles = Math.max(...sourceGroups.flatMap(g => g.outlets.map(o => o.articles)));

export default function SourceBreakdown({ onClose }) {
  const dialog = useRef(null);

  // The native modal dialog keeps focus inside, closes on Escape, and returns focus to the opener.
  useEffect(() => {
    const el = dialog.current;
    el.showModal();
    return () => el.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      className="breakdown"
      aria-labelledby="breakdown-title"
      onClose={onClose}
      onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}
    >
      <div style={s.panel}>
        <div style={s.header}>
          <div>
            <h2 id="breakdown-title" style={s.title}>Your sources by political leaning</h2>
            <div style={s.subtitle}>{articlesReadTotal} articles read from {outletCount} outlets</div>
          </div>
          <button style={s.closeBtn} aria-label="Close" onClick={() => dialog.current.close()}>
            <X size={16} />
          </button>
        </div>

        <div className="breakdown-groups">
          {sourceGroups.map(g => (
            <section key={g.label} aria-labelledby={`breakdown-${g.label}`}>
              <div style={s.groupHeader}>
                <div style={{ ...s.groupDot, background: g.color }} />
                <h3 id={`breakdown-${g.label}`} style={s.groupLabel}>{g.label}</h3>
                <div style={s.groupTotal}>{g.articles}</div>
              </div>
              <ul style={s.list}>
                {g.outlets.map(o => (
                  <li key={o.name} style={s.outlet}>
                    <div style={s.outletTop}>
                      <PublisherBadge publisher={o.name} />
                      <span style={s.rating}>{o.rating}</span>
                      <span style={s.count}>{o.articles}</span>
                    </div>
                    <div style={s.track}>
                      <div style={{ ...s.fill, width: `${(o.articles / maxArticles) * 100}%`, background: g.color }} />
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <p style={s.note}>
          Leanings are{" "}
          <a href="https://www.allsides.com/media-bias/ratings" target="_blank" rel="noreferrer" style={s.noteLink}>AllSides Media Bias Ratings</a>
          , December 2026. Left includes Lean Left, and Right includes Lean Right.
        </p>
      </div>
    </dialog>
  );
}

const s = {
  panel: { padding: "0 20px 18px" },
  header: { position: "sticky", top: 0, zIndex: 1, background: "#fff", display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, padding: "16px 0 12px", borderBottom: "1px solid #f2ede8" },
  title: { fontSize: 16, fontWeight: 600, color: "#1a1a1a" },
  subtitle: { fontSize: 12.5, color: "#666", marginTop: 3 },
  closeBtn: { width: 32, height: 32, borderRadius: "50%", background: "#f3f0eb", border: "1px solid #ddd", color: "#555", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  groupHeader: { display: "flex", alignItems: "center", gap: 7, paddingBottom: 6 },
  groupDot: { width: 8, height: 8, borderRadius: "50%", flexShrink: 0 },
  groupLabel: { fontSize: 14, fontWeight: 600, color: "#1a1a1a", flex: 1 },
  groupTotal: { fontSize: 19, fontWeight: 600, color: "#1a1a1a", letterSpacing: "-0.4px" },
  list: { listStyle: "none" },
  outlet: { padding: "9px 0", borderTop: "1px solid #f2ede8" },
  outletTop: { display: "flex", alignItems: "center", gap: 8, marginBottom: 7 },
  rating: { fontSize: 11.5, color: "#707070", marginLeft: "auto", whiteSpace: "nowrap" },
  count: { fontSize: 13, fontWeight: 500, color: "#1a1a1a", width: 20, textAlign: "right" },
  track: { height: 4, background: "#f0ece7", borderRadius: 2, overflow: "hidden" },
  fill: { height: "100%", borderRadius: 2 },
  note: { fontSize: 12, color: "#666", lineHeight: 1.5, borderTop: "1px solid #f2ede8", paddingTop: 12, marginTop: 6 },
  noteLink: { color: "#0067b8" },
};
