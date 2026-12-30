import { useState } from "react";
import { useSeen } from "../useSeen";
import { useIdleHint } from "../idleHints";

const CHEER_ARTICLES = [
  { url: "https://www.positive.news/environment/king-of-the-birds-set-to-return-to-englands-skies/" },
  { url: "https://www.positive.news/environment/energy/what-does-the-new-1bn-investment-in-community-energy-really-mean/" },
  { url: "https://www.positive.news/society/good-news-stories-from-week-15-of-2026/" },
  { url: "https://www.positive.news/lifestyle/health/cancer-deaths-fall-to-historic-low-in-uk-this-is-probably-why/" },
  { url: "https://www.positive.news/society/good-news-stories-from-week-13-of-2026/" },
];

const LUCKY_ARTICLES = [
  { url: "https://www.nytimes.com/live/2026/04/15/us/trump-news" },
  { url: "https://apnews.com/article/philippine-marcos-health-exercises-10041aaa1dca49fa2ba29e4da7fd9334" },
  { url: "https://www.npr.org/2026/03/13/nx-s1-5680260/robowar-robot-battle-detroit" },
  { url: "https://www.npr.org/2025/07/30/nx-s1-5482984/dude-big-lebowski-surfer-origin-etymology" },
  { url: "https://www.npr.org/2025/05/19/nx-s1-5395983/baby-monkey-kidnappings-capuchin-howler-culture" },
];

function getRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

const openRandom = (pool) => window.open(getRandom(pool).url, "_blank");

function SmileIcon() {
  return (
    <svg className="mood-icon" viewBox="13 2 96 84" aria-hidden="true">
      <defs>
        <linearGradient id="smileFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe08a" /><stop offset=".55" stopColor="#ffc655" /><stop offset="1" stopColor="#ff9d5c" />
        </linearGradient>
      </defs>
      <g className="confetti">
        <rect x="16" y="12" width="9" height="10" rx="3" fill="#d94fe0" />
        <rect x="98" y="8" width="8" height="9" rx="2.6" fill="#5b9bff" />
        <rect x="100" y="56" width="8" height="9" rx="2.6" fill="#7cc04a" />
        <rect x="32" y="76" width="7" height="8" rx="2.3" fill="#ff9f73" />
      </g>
      <g className="smile">
        <rect x="32" y="14" width="50" height="56" rx="14" fill="url(#smileFill)" transform="skewX(-14)" />
        <g className="smile-eyes" fill="#4a2508"><ellipse cx="39" cy="37" rx="3" ry="3.8" /><ellipse cx="56" cy="37" rx="3" ry="3.8" /></g>
        <path className="smile-small" d="M38 47 Q46.5 55 55 47" fill="none" stroke="#4a2508" strokeWidth="3" strokeLinecap="round" />
        <path className="smile-big" d="M37 46 Q46 62 56 46 Z" fill="#4a2508" stroke="#4a2508" strokeWidth="2.5" strokeLinejoin="round" />
        <g fill="#ff7d5c" opacity=".55"><ellipse cx="32" cy="46" rx="4" ry="2.6" /><ellipse cx="62" cy="46" rx="4" ry="2.6" /></g>
      </g>
    </svg>
  );
}

const PIPS = { three: [[43, 27], [56, 40], [69, 53]], five: [[43, 27], [69, 27], [56, 40], [43, 53], [69, 53]] };

function DieIcon() {
  return (
    <svg className="mood-icon" viewBox="13 2 96 84" aria-hidden="true">
      <defs>
        <linearGradient id="dieFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7aa7ff" /><stop offset=".5" stopColor="#3f6bff" /><stop offset="1" stopColor="#7a35d8" />
        </linearGradient>
      </defs>
      <rect x="52" y="22" width="44" height="50" rx="12" fill="#cdbcf8" transform="skewX(-14)" />
      <g className="die">
        <g transform="skewX(-14)">
          <rect x="30" y="12" width="52" height="56" rx="14" fill="url(#dieFill)" />
          {Object.entries(PIPS).map(([face, dots]) => (
            <g key={face} className={`die-${face}`} fill="#fff">{dots.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4.2" />)}</g>
          ))}
        </g>
      </g>
    </svg>
  );
}

const HINTS = {
  cheer: [{}, { rotate: "-6deg", translate: "0 -3px" }, { rotate: "4deg" }, { rotate: "-2deg" }, {}],
  lucky: [{}, { rotate: "10deg", translate: "0 -3px" }, { rotate: "-5deg" }, { rotate: "2deg" }, {}],
};

const matches = (query) => matchMedia(query).matches;
const canMove = () => !matches("(prefers-reduced-motion: reduce)");

function MoodCard({ kind, title, desc, pool, children }) {
  const [ref, seen] = useSeen();
  const [playing, setPlaying] = useState(false);
  // Touch screens have no hover, so the animation plays once when the card scrolls into view
  const [intro, setIntro] = useState(() => matches("(hover: none)") && canMove());

  // A class rather than :hover, so the animation always finishes and starts again on the next hover
  const play = () => { if (canMove()) setPlaying(true); };
  const endHints = useIdleHint(ref, () => {
    const frames = HINTS[kind].map(f => ({ rotate: "0deg", translate: "0 0", easing: "ease-in-out", ...f }));
    ref.current.querySelector(".smile, .die").animate(frames, { id: "hint", duration: 900 });
  });

  return (
    <button
      ref={ref}
      className={`card mood ${kind}${playing || (intro && seen) ? " playing" : ""}`}
      onClick={() => { endHints(); openRandom(pool); }}
      onPointerEnter={e => { if (e.pointerType !== "touch") play(); }}
      onFocus={e => { if (e.target.matches(":focus-visible")) play(); }}
      onAnimationEnd={() => { setPlaying(false); setIntro(false); }}
    >
      {children}
      <span className="mood-title">{title}</span>
      <span className="mood-desc">{desc}</span>
    </button>
  );
}

export default function MoodCards() {
  return (
    <div className="mood-cards">
      <MoodCard kind="cheer" title="Cheer Me Up" desc="Positive news to brighten your day" pool={CHEER_ARTICLES}><SmileIcon /></MoodCard>
      <MoodCard kind="lucky" title="Feeling Lucky" desc="A random article based on your likes" pool={LUCKY_ARTICLES}><DieIcon /></MoodCard>
    </div>
  );
}
