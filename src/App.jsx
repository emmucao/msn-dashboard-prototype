import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import NewsHeader from "./components/NewsHeader";
import TopTopics from "./components/TopTopics";
import WelcomeCard from "./components/WelcomeCard";
import Headlines from "./components/Headlines";
import MoodCards from "./components/MoodCards";
import Collections from "./components/Collections";
import YourStats from "./components/YourStats";
import SourceBias from "./components/SourceBias";
import GlobalMap from "./components/GlobalMap";
import ChatBar from "./components/ChatBar";
import NotBuilt from "./components/NotBuilt";

export default function App() {
  const [page, setPage] = useState("News");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const openPage = (name) => {
    setPage(name);
    setMenuOpen(false);
  };
  const openMenu = () => setMenuOpen(true);

  return (
    <div className="app">
      <Sidebar page={page} onOpen={openPage} open={menuOpen} onClose={() => setMenuOpen(false)} />
      {menuOpen && <div className="menu-backdrop" onClick={() => setMenuOpen(false)} />}

      {page !== "News" ? (
        <NotBuilt page={page} onBack={() => openPage("News")} menuOpen={menuOpen} onOpenMenu={openMenu} />
      ) : (
        <main className="main">
          <NewsHeader menuOpen={menuOpen} onOpenMenu={openMenu} onOpen={openPage} />

          <div className="content">
            <h1 className="page-title">Let’s catch up on the news</h1>

            {/* Row 1 — how you read: welcome | your stats | source bias */}
            <div className="reading-row">
              <WelcomeCard />
              <YourStats />
              <SourceBias />
            </div>

            {/* Row 2 — topics */}
            <TopTopics />

            {/* Row 3 — headlines + mood | collections | global map */}
            <div className="bottom-row">
              <div className="headlines-col">
                <Headlines />
                <MoodCards />
              </div>
              <Collections />
              <div className="map-col">
                <GlobalMap />
              </div>
            </div>
          </div>

          <ChatBar />
        </main>
      )}
    </div>
  );
}
