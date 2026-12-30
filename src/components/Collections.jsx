import { collections } from "../data";

export default function Collections() {
  return (
    <div style={s.card}>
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
  card: { background: "#fff", border: "1px solid #e8e4de", borderRadius: 14, padding: "13px 15px", display: "flex", flexDirection: "column", gap: 10 },
  title: { fontSize: 14, fontWeight: 600, color: "#1a1a1a" },
  collList: { display: "flex", flexDirection: "column", flex: 1 },
  collItem: { flex: "1 0 auto", display: "flex", alignItems: "center", gap: 8, padding: "7px 0", borderBottom: "1px solid #f2ede8", cursor: "pointer" },
  collName: { fontSize: 13, fontWeight: 500, color: "#1a1a1a", marginBottom: 2 },
  collCount: { fontSize: 11.5, color: "#707070" },
  collDate: { fontSize: 11.5, color: "#757575", flexShrink: 0, marginLeft: 8 },
  moreBtn: { fontSize: 12.5, color: "#0067b8", textAlign: "center", padding: "10px 0 2px", cursor: "pointer", borderTop: "1px solid #f2ede8", marginTop: 4 },
  addBtn: { fontSize: 12.5, color: "#666", textAlign: "center", padding: "8px 0 2px", cursor: "pointer", borderTop: "1px solid #f2ede8", marginTop: 2 },
};
