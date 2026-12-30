import { articlesReadTotal } from "../data";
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
  { icon: BookOpen, label: "Read total", value: articlesReadTotal },
  { icon: Share2, label: "Shared total", value: 40 },
];

export default function YourStats() {
  return (
    <div className="card" style={s.card}>
      <div style={s.header}>
        <div style={s.title}>Your Stats</div>
        <div style={s.delta}>{weekDelta >= 0 ? "+" : ""}{weekDelta}% from last week</div>
      </div>

      <div style={s.statsGrid}>
        {stats.map(stat => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} style={s.statBox}>
              <div style={s.statIcon}><Icon size={14} color="#2456d6" /></div>
              <div>
                <div style={s.statLabel}>{stat.label}</div>
                <div style={s.statVal}>{stat.value}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={s.chartLabel}>Articles read per week</div>
      <div style={s.chart}>
        {weeklyData.map(d => (
          <div key={d.week} className="week" style={s.barCol}>
            <div className="week-bar" style={s.barWrap}>
              <div style={{ ...s.bar, height: `${(d.read / maxRead) * 100}%` }} />
            </div>
            <div style={s.barVal}>{d.read}</div>
            <div style={s.barWeek}>{d.week}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const s = {
  card: { padding: "16px 18px", display: "flex", flexDirection: "column", gap: 10 },
  header: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8 },
  title: { fontSize: 14, fontWeight: 600, color: "#1a1a1a" },
  delta: { fontSize: 13, color: "#1a7a40", fontWeight: 500 },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8 },
  statBox: { background: "#f6f8f1", borderRadius: 10, padding: "9px 10px", display: "flex", alignItems: "center", gap: 9 },
  statIcon: { width: 28, height: 28, borderRadius: 7, background: "#e6ebfd", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  statLabel: { fontSize: 12, color: "#6b6b6b" },
  statVal: { fontSize: 19, fontWeight: 600, color: "#1a1a1a", letterSpacing: "-0.4px" },
  chartLabel: { fontSize: 12, color: "#707070", marginTop: 4 },
  chart: { display: "flex", gap: 8, alignItems: "flex-end", flex: 1, minHeight: 84 },
  barCol: { flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, alignSelf: "stretch" },
  barWrap: { flex: 1, width: "100%", display: "flex", alignItems: "flex-end" },
  bar: { width: "100%", background: "linear-gradient(180deg, #5b8bff, #2863f0)", borderRadius: "10px 10px 4px 4px", transition: "height .3s ease", minHeight: 4 },
  barVal: { fontSize: 12, color: "#555", fontWeight: 500 },
  barWeek: { fontSize: 12, color: "#757575", textAlign: "center" },
};
