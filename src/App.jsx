import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import NewsHeader from "./components/NewsHeader";
import TopTopics from "./components/TopTopics";
import WelcomeCard from "./components/WelcomeCard";
import Headlines from "./components/Headlines";
import MoodCards from "./components/MoodCards";
import LibraryCard from "./components/LibraryCard";
import SourceBias from "./components/SourceBias";
import GlobalMap from "./components/GlobalMap";
import ChatBar from "./components/ChatBar";
import NotBuilt from "./components/NotBuilt";
import TodayView from "./components/TodayView";
import SavedView from "./components/SavedView";

export default function App() {
  const [page, setPage] = useState("News");
  const [tab, setTab] = useState("For you");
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
          <NewsHeader tab={tab} onTab={setTab} menuOpen={menuOpen} onOpenMenu={openMenu} onOpen={openPage} />

          <div className="content">
            {tab === "Today" ? <TodayView /> : tab === "Saved" ? <SavedView /> : (
              <>
                <div className="reading-row">
                  <WelcomeCard />
                  <LibraryCard />
                  <SourceBias />
                </div>

                <TopTopics />

                <div className="bottom-row">
                  <Headlines />
                  <MoodCards />
                  <div className="map-col">
                    <GlobalMap />
                  </div>
                </div>
              </>
            )}
          </div>

          <ChatBar />
        </main>
      )}
    </div>
  );
}
