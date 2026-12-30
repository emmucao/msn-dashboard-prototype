import { useState } from "react";
import { Search, Settings, Bell, Menu } from "lucide-react";

export default function TopBar({ menuOpen, onOpenMenu }) {
  const [query, setQuery] = useState("");
  return (
    <div className="top-bar" style={s.bar}>
      <button className="menu-btn" aria-label="Open menu" aria-expanded={menuOpen} onClick={onOpenMenu}>
        <Menu size={17} color="#555" />
      </button>
      <div className="breadcrumb" style={s.breadcrumb}>Pages / <span style={{ color: "#555" }}>Dashboard</span></div>
      <div className="search-wrap" style={s.searchWrap}>
        <Search size={13} color="#767676" strokeWidth={2} />
        <input className="text-input" style={s.input} placeholder="Search news…" value={query} onChange={e => setQuery(e.target.value)} />
      </div>
      <div style={{ display: "flex", gap: 6 }}>
        <div style={s.iconBtn}><Settings size={14} color="#777" /></div>
        <div style={s.iconBtn}><Bell size={14} color="#777" /></div>
      </div>
    </div>
  );
}

const s = {
  bar: { display: "flex", alignItems: "center", gap: 12, borderBottom: "1px solid #e0dbd3", background: "#f3f0eb", flexShrink: 0 },
  breadcrumb: { fontSize: 13, color: "#696969" },
  searchWrap: { marginLeft: "auto", display: "flex", alignItems: "center", gap: 7, background: "#fff", border: "1px solid #e0dbd3", borderRadius: 24, padding: "6px 13px" },
  input: { background: "none", border: "none", outline: "none", color: "#333", minWidth: 0, fontFamily: "inherit", flex: 1, width: "100%" },
  iconBtn: { width: 30, height: 30, borderRadius: "50%", background: "transparent", border: "1px solid #ddd", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" },
};