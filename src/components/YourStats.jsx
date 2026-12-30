import { BookOpen, Share2 } from "lucide-react";

const weeklyData = [
  { week: "Mar 24", read: 18 },
  { week: "Mar 31", read: 22 },
  { week: "Apr 7",  read: 20 },
  { week: "Apr 14", read: 25 },
];

const maxRead = Math.max(...weeklyData.map(d => d.read));
const [lastWeek, thisWeek] = weeklyData.slice(-2).map(d => d.read);
const weekDelta = Math.round(((thisWeek - lastWeek) / lastWeek) * 100);

const stats = [
  { icon: BookOpen, label: "Read this week", value: thisWeek },
  { icon: Share2, label: "Shared this week", value: 6 },
];

export default function YourStats() {
  return (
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
          {weeklyData.map(d => (
            <div key={d.week} className="week">
              <div className="week-bar">
                <div className="week-fill" style={{ height: `${(d.read / maxRead) * 100}%` }} />
              </div>
              <div className="week-val">{d.read}</div>
              <div className="week-name">{d.week}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
