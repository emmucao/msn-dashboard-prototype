import { collections } from "../data";

export default function Collections() {
  return (
    <div className="card" style={s.card}>
      <div style={s.title}>Collections</div>
      <div style={s.collList}>
        {collections.map(c => (
          <div key={c.id} style={s.collItem}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={s.collName}>{c.name}</div>
              <div style={s.collCount}>{c.count} articles</div>
            </div>
            <div style={s.collDate}>{c.date}</div>
          </div>
        ))}
      </div>
      <div style={s.moreBtn}>+ 5 more collections</div>
      <div style={s.addBtn}>+ Add new collection</div>
    </div>
  );
}

const s = {
  card: { padding: "16px 18px", display: "flex", flexDirection: "column", gap: 10 },
  title: { fontSize: 14, fontWeight: 600, color: "#1a1a1a" },
  collList: { display: "flex", flexDirection: "column", flex: 1 },
  collItem: { flex: "1 0 auto", display: "flex", alignItems: "center", gap: 8, padding: "7px 0", borderBottom: "1px solid #eef0e8", cursor: "pointer" },
  collName: { fontSize: 13, fontWeight: 500, color: "#1a1a1a", marginBottom: 2 },
  collCount: { fontSize: 12, color: "#707070" },
  collDate: { fontSize: 12, color: "#757575", flexShrink: 0, marginLeft: 8 },
  moreBtn: { fontSize: 12.5, color: "#1f55d6", textAlign: "center", padding: "10px 0 2px", cursor: "pointer", borderTop: "1px solid #eef0e8", marginTop: 4 },
  addBtn: { fontSize: 12.5, color: "#666", textAlign: "center", padding: "8px 0 2px", cursor: "pointer", borderTop: "1px solid #eef0e8", marginTop: 2 },
};
