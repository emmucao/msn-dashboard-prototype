import { useRef, useState } from "react";
import { BookOpen, Share2 } from "lucide-react";
import { readingWeeks, maxWeekRead, weekChange } from "../readingActivity";
import ReadingActivity from "./ReadingActivity";

const latest = readingWeeks.length - 1;
const weekDelta = weekChange(latest);

const stats = [
  { icon: BookOpen, label: "Read this week", value: readingWeeks[latest].read },
  { icon: Share2, label: "Shared this week", value: 6 },
];

export default function YourStats() {
  // Index of the week the activity panel opened on, or null while it's closed
  const [openWeek, setOpenWeek] = useState(null);
  const opener = useRef(null);

  const open = (week, e) => { opener.current = e.currentTarget; setOpenWeek(week); };
  const close = () => { setOpenWeek(null); opener.current?.focus({ preventScroll: true }); };

  return (
    <>
      <section className="card stats-card" aria-labelledby="stats-title">
        <h2 id="stats-title" className="card-title">Your Stats</h2>
        <div className="stats-body">
          <div className="stats-delta">{weekDelta >= 0 ? "+" : ""}{weekDelta}% from last week</div>

          <div className="stats-grid">
            {stats.map(stat => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="stat-box">
                  <div className="stat-icon"><Icon size={14} /></div>
                  <div>
                    <div className="stat-label">{stat.label}</div>
                    <div className="stat-val">{stat.value}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="chart-label">Articles read per week</div>
          <div className="week-chart">
            {readingWeeks.map((d, i) => (
              <button key={d.week} className="week" aria-haspopup="dialog" aria-label={`Week of ${d.week}: ${d.read} articles. See reading activity`} onClick={e => open(i, e)}>
                <span className="week-bar">
                  <span className="week-fill" style={{ height: `${(d.read / maxWeekRead) * 100}%` }} />
                </span>
                <span className="week-val">{d.read}</span>
                <span className="week-name">{d.week}</span>
              </button>
            ))}
          </div>

          <div className="stats-foot">
            <button className="soft-btn" aria-haspopup="dialog" onClick={e => open(latest, e)}>
              <span>See all <span className="stats-foot-long">reading </span>activity</span>
              <span className="arrow" aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </section>

      {/* Outside the card, so the card's hover and sizing rules don't reach it */}
      {openWeek !== null && <ReadingActivity startWeek={openWeek} onClose={close} />}
    </>
  );
}
