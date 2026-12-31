import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Briefcase, Wallet, Trophy, Landmark, Ellipsis, ChevronRight, ChevronDown, X } from "lucide-react";
import { readingWeeks, readingTopics, allArticles, rankTopics, maxWeekRead, totalRead, averageWeekRead, weekChange } from "../readingActivity";
import PublisherBadge from "./PublisherBadge";

const ICONS = { business: Briefcase, money: Wallet, sports: Trophy, politics: Landmark, other: Ellipsis };
const FIRST_SHOWN = 4;
const count = (n) => `${n} ${n === 1 ? "article" : "articles"}`;

// Matches the breakpoint in index.css where the panel becomes one column
const NARROW = "(max-width: 767px)";
const watchNarrow = (fn) => {
  const q = matchMedia(NARROW);
  q.addEventListener("change", fn);
  return () => q.removeEventListener("change", fn);
};

function ArticleList({ articles }) {
  const [all, setAll] = useState(false);
  const list = useRef(null);
  const shown = all ? articles : articles.slice(0, FIRST_SHOWN);
  const hidden = articles.length - shown.length;

  const showAll = () => {
    setAll(true);
    // The button goes away, so carry on from the first article it revealed
    requestAnimationFrame(() => {
      const next = list.current?.children[FIRST_SHOWN];
      (next?.querySelector("a") || next)?.focus();
    });
  };

  return (
    <>
      <ul className="activity-articles" ref={list}>
        {shown.map(a => {
          const body = (
            <>
              <span className="headline-text">{a.title}</span>
              <span className="activity-meta"><PublisherBadge publisher={a.publisher} /><span>Read {a.readOn}</span></span>
            </>
          );
          return (
            <li key={a.id} tabIndex={a.url ? undefined : -1}>
              {a.url
                ? <a className="activity-article" href={a.url} target="_blank" rel="noreferrer">{body}</a>
                : <div className="activity-article">{body}</div>}
            </li>
          );
        })}
      </ul>
      {hidden > 0 && <button className="activity-more" onClick={showAll}>Show {hidden} more</button>}
    </>
  );
}

export default function ReadingActivity({ startWeek, onClose }) {
  const dialog = useRef(null);
  const [week, setWeek] = useState(startWeek);
  const [showAll, setShowAll] = useState(false);
  // null follows the top topic on wide screens and leaves every topic closed on phones
  const [picked, setPicked] = useState(null);
  const [pointed, setPointed] = useState(null);
  const narrow = useSyncExternalStore(watchNarrow, () => matchMedia(NARROW).matches);

  useEffect(() => {
    const el = dialog.current;
    el.showModal();
    return () => el.close();
  }, []);

  const articles = showAll ? allArticles : readingWeeks[week].articles;
  const ranked = rankTopics(articles);
  const most = Math.max(...ranked.map(t => t.count));
  const current = ranked.find(t => t.id === picked) || (narrow ? null : ranked[0]);
  const change = weekChange(week);

  const pickWeek = (i, topic) => {
    setWeek(i);
    setShowAll(false);
    if (topic) setPicked(topic);
  };

  return (
    <dialog
      ref={dialog}
      className="breakdown activity"
      aria-labelledby="activity-title"
      onClose={onClose}
      onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}
    >
      <div className="breakdown-panel">
        <div className="breakdown-head">
          <div>
            <h2 id="activity-title">Your reading activity</h2>
            <div className="bias-sub">{count(totalRead)} in the last {readingWeeks.length} weeks</div>
          </div>
          <button className="breakdown-close" aria-label="Close" onClick={() => dialog.current.close()}>
            <X size={16} />
          </button>
        </div>

        <div className="activity-top">
          <div className="activity-summary">
            <div className="activity-range" role="group" aria-label="Time period">
              <button aria-pressed={!showAll} onClick={() => setShowAll(false)}>Week</button>
              <button aria-pressed={showAll} onClick={() => setShowAll(true)}>All {readingWeeks.length} weeks</button>
            </div>
            <div aria-live="polite">
              <div className="activity-period">{showAll ? `Last ${readingWeeks.length} weeks` : `Week of ${readingWeeks[week].week}`}</div>
              <div className="activity-total">{showAll ? totalRead : readingWeeks[week].read} <small>articles</small></div>
              <div className={`activity-change${!showAll && change > 0 ? " up" : ""}`}>
                {showAll
                  ? `About ${Math.round(averageWeekRead)} a week`
                  : change === null ? "Earliest week shown" : `${change > 0 ? "+" : change < 0 ? "−" : ""}${Math.abs(change)}% from the week before`}
              </div>
            </div>
          </div>

          <div className={`activity-chart${pointed ? " pointing" : ""}`} role="group" aria-label="Articles read each week, by topic">
            <div className="activity-avg" style={{ "--at": averageWeekRead / maxWeekRead }} aria-hidden="true">
              <span>avg {Math.round(averageWeekRead)}</span>
            </div>
            {readingWeeks.map((w, i) => (
              <button
                key={w.week}
                className={`activity-col${showAll || i === week ? " on" : ""}`}
                aria-pressed={!showAll && i === week}
                aria-label={`Week of ${w.week}: ${count(w.read)}. ${readingTopics.map(t => `${t.label} ${w.articles[t.id].length}`).join(", ")}`}
                onClick={e => pickWeek(i, e.target.dataset.topic)}
              >
                <span className="activity-plot">
                  <span className="activity-val">{w.read}</span>
                  <span className="activity-stack" style={{ "--share": w.read / maxWeekRead }}>
                    {readingTopics.map(t => (
                      <i key={t.id} data-topic={t.id} className={`topic-${t.id}${pointed === t.id ? " lit" : ""}`} style={{ flexGrow: w.articles[t.id].length }} />
                    ))}
                  </span>
                </span>
                <span className="activity-week">{w.week}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="activity-lower">
          <section aria-labelledby="activity-topics">
            <h3 id="activity-topics">Most read topics</h3>
            <ul className="activity-topics">
              {ranked.map(t => {
                const Icon = ICONS[t.id];
                const on = current?.id === t.id;
                const Chevron = narrow && on ? ChevronDown : ChevronRight;
                return (
                  <li key={t.id} className={`topic-${t.id}`}>
                    <button
                      className={`activity-topic${on ? " on" : ""}`}
                      aria-label={`${t.label}: ${count(t.count)}`}
                      aria-expanded={narrow ? on : undefined}
                      aria-pressed={narrow ? undefined : on}
                      aria-controls={on || !narrow ? "activity-list" : undefined}
                      onClick={() => setPicked(narrow && on ? null : t.id)}
                      onPointerEnter={e => e.pointerType !== "touch" && setPointed(t.id)}
                      onPointerLeave={() => setPointed(null)}
                      onFocus={e => e.target.matches(":focus-visible") && setPointed(t.id)}
                      onBlur={() => setPointed(null)}
                    >
                      <span className="activity-icon"><Icon size={15} /></span>
                      <span className="activity-name">
                        {t.label}
                        <span className="activity-track"><i style={{ width: `${(t.count / most) * 100}%` }} /></span>
                      </span>
                      <b>{t.count}</b>
                      <Chevron size={15} />
                    </button>
                    {narrow && on && (
                      <div className="activity-inline" id="activity-list">
                        <ArticleList key={`${t.id}-${showAll ? "all" : week}`} articles={articles[t.id]} />
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>

          {!narrow && (
            <section id="activity-list" className={`topic-${current.id}`} aria-labelledby="activity-list-title">
              <h3 id="activity-list-title"><i className="activity-key" />{current.label} <small>{count(current.count)}</small></h3>
              <ArticleList key={`${current.id}-${showAll ? "all" : week}`} articles={articles[current.id]} />
            </section>
          )}
        </div>
      </div>
    </dialog>
  );
}
