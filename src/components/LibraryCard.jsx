import { useState } from "react";
import Collections from "./Collections";
import YourStats from "./YourStats";

const tabs = [
  { id: "collections", label: "Collections" },
  { id: "stats", label: "Your Stats" },
];

export default function LibraryCard() {
  const [tab, setTab] = useState("stats");

  return (
    <div className="card library">
      <div className="library-tabs" role="tablist" aria-label="Collections and your stats">
        {tabs.map(t => (
          <button
            key={t.id}
            className="library-tab"
            role="tab"
            id={`library-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls="library-panel"
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="library-panel" role="tabpanel" id="library-panel" aria-labelledby={`library-${tab}`}>
        {tab === "collections" ? <Collections /> : <YourStats />}
      </div>
    </div>
  );
}
