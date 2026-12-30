import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import TopTopics from "./components/TopTopics";
import WelcomeCard from "./components/WelcomeCard";
import Headlines from "./components/Headlines";
import MoodCards from "./components/MoodCards";
import Collections from "./components/Collections";
import SourceBias from "./components/SourceBias";
import GlobalMap from "./components/GlobalMap";
import ChatBar from "./components/ChatBar";

export default function App() {
  const [active, setActive] = useState("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const selectPage = (id) => {
    setActive(id);
    setMenuOpen(false);
  };

  return (
    <div style={s.app}>
      <Sidebar active={active} setActive={selectPage} open={menuOpen} />
      {menuOpen && <div className="menu-backdrop" onClick={() => setMenuOpen(false)} />}

      <div style={s.main}>
        <TopBar menuOpen={menuOpen} onOpenMenu={() => setMenuOpen(true)} />

        <div className="content" style={s.content}>
          {/* Row 1 — topic stats */}
          <TopTopics />

          {/* Row 2 — welcome + headlines */}
          <div className="mid-row">
            <WelcomeCard />
            <Headlines />
          </div>

          {/* Row 3 — mood | collections | source bias + global map */}
          <div className="bottom-row">

            {/* Left: mood (half size) + source bias */}
            <div style={s.leftCol}>
              <MoodCards />
              <SourceBias />
            </div>

            {/* Center: collections / stats */}
            <Collections />

            {/* Right: global map (bigger) */}
            <div className="map-col" style={s.mapCol}>
              <GlobalMap />
            </div>

          </div>
        </div>

        <ChatBar />
      </div>
    </div>
  );
}

const s = {
  app: { display: "flex", width: "100%", height: "100%", maxHeight: "100%", background: "#f3f0eb", overflow: "hidden" },
  main: { flex: 1, display: "flex", flexDirection: "column", minWidth: 0, height: "100%", maxHeight: "100%", overflow: "hidden" },
  content: { flex: 1, overflowY: "auto", overscrollBehavior: "contain", display: "flex", flexDirection: "column", gap: 16, minHeight: 0 },
  leftCol: { display: "flex", flexDirection: "column", gap: 14, flex: 1 },
  mapCol: { display: "flex", flexDirection: "column", minHeight: 0 },
};
