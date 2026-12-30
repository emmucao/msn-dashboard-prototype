import { useState } from "react";
import { Search, SlidersHorizontal, Menu } from "lucide-react";

const tabs = ["For you", "My feed", "Finance", "Sports", "Politics", "Saved", "Alerts"];

export default function NewsHeader({ menuOpen, onOpenMenu, onOpen }) {
  const [tab, setTab] = useState(tabs[0]);
  const [query, setQuery] = useState("");

  return (
    <div className="top-bar">
      <button className="icon-btn menu-btn" aria-label="Open menu" aria-expanded={menuOpen} onClick={onOpenMenu}>
        <Menu size={18} />
      </button>
      <div className="tabs">
        {tabs.map(t => (
          <button key={t} className="tab" aria-pressed={tab === t} onClick={() => setTab(t)}>{t}</button>
        ))}
      </div>
      <label className="search-wrap">
        <Search size={14} color="#616161" strokeWidth={2} />
        <input className="text-input" aria-label="Search news" placeholder="Search news…" value={query} onChange={e => setQuery(e.target.value)} />
      </label>
      <button className="preferences" onClick={() => onOpen("Preferences")}>
        <SlidersHorizontal size={16} strokeWidth={1.7} />
        <span>Preferences</span>
      </button>
    </div>
  );
}
