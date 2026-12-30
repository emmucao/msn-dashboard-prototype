import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { sourceGroups, articlesReadTotal, outletCount, readingPeriod } from "../data";
import PublisherBadge from "./PublisherBadge";

const maxArticles = Math.max(...sourceGroups.flatMap(g => g.outlets.map(o => o.articles)));

// Each group's share of the articles read. The groups beside it give the same numbers in text.
export function SplitBar({ active }) {
  return (
    <div className={`split-bar${active ? " picking" : ""}`} aria-hidden="true">
      {sourceGroups.map(g => (
        <i key={g.id} className={`lean-${g.id}${active === g.id ? " on" : ""}`} style={{ flexGrow: g.articles }} />
      ))}
    </div>
  );
}

export default function SourceBreakdown({ group, onClose }) {
  const dialog = useRef(null);

  // The native modal dialog keeps focus inside, closes on Escape, and returns focus to the opener.
  useEffect(() => {
    const el = dialog.current;
    el.showModal();
    const picked = group && el.querySelector(`#breakdown-${group}`);
    if (picked) {
      picked.focus({ preventScroll: true });
      picked.scrollIntoView({ block: "start" });
    }
    return () => el.close();
  }, [group]);

  return (
    <dialog
      ref={dialog}
      className="breakdown"
      aria-labelledby="breakdown-title"
      onClose={onClose}
      onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}
    >
      <div className="breakdown-panel">
        <div className="breakdown-head">
          <div>
            <h2 id="breakdown-title">Your sources by political leaning</h2>
            <div className="bias-sub">{articlesReadTotal} articles from {outletCount} outlets in the {readingPeriod}</div>
          </div>
          <button className="breakdown-close" aria-label="Close" onClick={() => dialog.current.close()}>
            <X size={16} />
          </button>
        </div>

        <SplitBar active={group} />

        <div className="breakdown-groups">
          {sourceGroups.map(g => (
            <section
              key={g.id}
              id={`breakdown-${g.id}`}
              className={`breakdown-group lean-${g.id}${group === g.id ? " on" : ""}`}
              aria-labelledby={`breakdown-${g.id}-title`}
              tabIndex={group === g.id ? -1 : undefined}
            >
              <div className="breakdown-group-head">
                <i className="lean-key" />
                <h3 id={`breakdown-${g.id}-title`}>{g.label}</h3>
                <span className="breakdown-total">{g.articles}</span>
              </div>
              <ul>
                {g.outlets.map(o => (
                  <li key={o.name}>
                    <div className="breakdown-outlet">
                      <PublisherBadge publisher={o.name} />
                      <span className="breakdown-rating">{o.rating}</span>
                      <span className="breakdown-count">{o.articles}</span>
                    </div>
                    <div className="breakdown-track">
                      <div style={{ width: `${(o.articles / maxArticles) * 100}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <p className="breakdown-note">
          Leanings are{" "}
          <a href="https://www.allsides.com/media-bias/ratings" target="_blank" rel="noreferrer">AllSides Media Bias Ratings</a>
          . Left includes Lean Left, and Right includes Lean Right. In your average, those two count half as much.
        </p>
      </div>
    </dialog>
  );
}
