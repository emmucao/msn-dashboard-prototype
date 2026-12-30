import { useState } from "react";
import { Info } from "lucide-react";
import { sourceGroups, articlesReadTotal, outletCount, averageLean, readingPeriod } from "../data";
import { PublisherIcon } from "./PublisherBadge";
import SourceBreakdown, { SplitBar } from "./SourceBreakdown";
import Grain from "./Grain";

const ARC = { cx: 130, cy: 122, r: 104, width: 20 };
const ARC_PATH = `M${ARC.cx - ARC.r} ${ARC.cy} A${ARC.r} ${ARC.r} 0 0 1 ${ARC.cx + ARC.r} ${ARC.cy}`;
// Colors at even steps along the arc, from the left end to the right end
const ARC_COLORS = ["#5b7f9a", "#7f9eb5", "#aabcc8", "#cfc6b5", "#e2b9a5", "#cf8c73", "#b8694f"];
const MAX_ICONS = 3;

// Where a lean from -1 to 1 falls on the arc
const arcPoint = (lean) => {
  const angle = Math.PI * (1 - (lean + 1) / 2);
  return { x: ARC.cx + ARC.r * Math.cos(angle), y: ARC.cy - ARC.r * Math.sin(angle) };
};

function describe(lean) {
  const side = lean < 0 ? "left" : "right";
  const size = Math.abs(lean);
  if (size < 0.1) return "Near the center";
  if (size < 0.35) return `Leans slightly ${side}`;
  return `Leans ${side}`;
}

const summary = describe(averageLean);
const marker = arcPoint(averageLean);
const markerColor = Math.abs(averageLean) < 0.1 ? "#8f8576" : ARC_COLORS[averageLean < 0 ? 0 : ARC_COLORS.length - 1];

// A group made up entirely of one in-between rating is worth pointing out
const milderGroups = sourceGroups.filter(g =>
  g.outlets.every(o => o.rating === g.outlets[0].rating) && g.outlets[0].rating.startsWith("Lean"));

function Arc() {
  return (
    <div className="bias-gauge">
      <div className="bias-arc">
        <svg viewBox="0 4 260 132" aria-hidden="true">
          <defs>
            {/* Stops follow the curve, so each color lands at its step along the arc */}
            <linearGradient id="bias-gradient" gradientUnits="userSpaceOnUse" x1={ARC.cx - ARC.r} y1="0" x2={ARC.cx + ARC.r} y2="0">
              {ARC_COLORS.map((color, i) => (
                <stop key={color} offset={(arcPoint((i / (ARC_COLORS.length - 1)) * 2 - 1).x - (ARC.cx - ARC.r)) / (2 * ARC.r)} stopColor={color} />
              ))}
            </linearGradient>
            <filter id="bias-sheen" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4" /></filter>
            <Grain id="bias-grain" mottle={0.25} grain={0.45} />
            <mask id="bias-mask"><path d={ARC_PATH} fill="none" stroke="#fff" strokeWidth={ARC.width} strokeLinecap="round" /></mask>
          </defs>
          <path d={ARC_PATH} fill="none" stroke="url(#bias-gradient)" strokeWidth={ARC.width} strokeLinecap="round" />
          <g mask="url(#bias-mask)">
            <rect width="260" height="140" filter="url(#bias-grain)" />
            <path className="bias-sheen" d={ARC_PATH} pathLength="100" fill="none" stroke="#fff" strokeWidth={ARC.width} strokeLinecap="round" filter="url(#bias-sheen)" />
          </g>
          <g transform={`translate(${marker.x} ${marker.y})`}>
            <g className="bias-marker">
              <circle r="14" fill="#fffefb" />
              <circle r="8.5" fill={markerColor} />
            </g>
          </g>
        </svg>
      </div>
      <div className="bias-result">
        <strong>{summary}</strong>
        <span>Your average</span>
      </div>
    </div>
  );
}

function Group({ group, onOpen, onPoint }) {
  const { outlets } = group;
  const shown = outlets.length > MAX_ICONS ? outlets.slice(0, MAX_ICONS - 1) : outlets;
  const rest = outlets.length - shown.length;
  return (
    <button
      className={`bias-group lean-${group.id}`}
      aria-haspopup="dialog"
      aria-label={`${group.label}: ${group.percent}%, ${group.articles} articles from ${outlets.length} outlets. Show these outlets`}
      onClick={() => onOpen(group.id)}
      onPointerEnter={e => e.pointerType !== "touch" && onPoint(group.id)}
      onPointerLeave={() => onPoint(null)}
      onFocus={e => e.target.matches(":focus-visible") && onPoint(group.id)}
      onBlur={() => onPoint(null)}
    >
      <span className="bias-label"><i className="lean-key" />{group.label}</span>
      <span className="bias-percent">{group.percent}%</span>
      <span className="bias-count">{group.articles}<span> articles</span></span>
      <span className="bias-icons">
        {shown.map(o => <PublisherIcon key={o.name} publisher={o.name} />)}
        {rest > 0 && <span>+{rest}</span>}
      </span>
    </button>
  );
}

export default function SourceBias() {
  const [explaining, setExplaining] = useState(false);
  const [pointed, setPointed] = useState(null);
  // null while closed; `group` is the group to open at, if one was picked
  const [breakdown, setBreakdown] = useState(null);
  const open = (group = null) => { setPointed(null); setBreakdown({ group }); };

  return (
    <section
      className="card bias"
      aria-labelledby="bias-title"
      onKeyDown={e => { if (e.key === "Escape" && explaining && !breakdown) { setExplaining(false); e.currentTarget.querySelector(".bias-info").focus(); } }}
    >
      <div className="bias-head">
        <h2 id="bias-title" className="bias-title">Source Political Diversity</h2>
        <button className="bias-info" aria-label="How this is measured" title="How this is measured" aria-expanded={explaining} aria-controls="bias-explain" onClick={() => setExplaining(!explaining)}>
          <Info size={17} />
        </button>
      </div>
      <div className="bias-sub">{articlesReadTotal} articles from {outletCount} outlets in the {readingPeriod}</div>

      {/* Both views share one cell, so switching between them keeps the card's height */}
      <div className="bias-body">
        <div className="bias-chart" inert={explaining}>
          <Arc />
          <SplitBar active={pointed} />
          <div className="bias-groups">
            {sourceGroups.map(g => <Group key={g.id} group={g} onOpen={open} onPoint={setPointed} />)}
          </div>
        </div>
        <div className="bias-explain" id="bias-explain" inert={!explaining}>
          <div className="bias-explain-in">
            <div><b>What we counted</b>{articlesReadTotal} articles from the {readingPeriod}.</div>
            <div>
              <b>Who rates the outlets</b>
              <a href="https://www.allsides.com/media-bias/ratings" target="_blank" rel="noreferrer">AllSides Media Bias Ratings</a>. Ratings apply to whole outlets.
            </div>
            <div><b>How your average works</b>We average all your articles. Lean Left and Lean Right count half as much as Left and Right.</div>
            {milderGroups.map(g => (
              <div key={g.id}><b>Worth knowing</b>All {g.articles} {g.label} articles are from {g.outlets[0].rating} outlets.</div>
            ))}
          </div>
        </div>
      </div>

      <div className="bias-foot">
        <button className="soft-btn" aria-haspopup="dialog" onClick={() => open()}>
          See all {outletCount} outlets <span className="arrow" aria-hidden="true">→</span>
        </button>
        <span className="bias-credit">Ratings by AllSides</span>
      </div>

      {breakdown && <SourceBreakdown group={breakdown.group} onClose={() => setBreakdown(null)} />}
    </section>
  );
}
