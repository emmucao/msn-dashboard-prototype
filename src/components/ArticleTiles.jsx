import { useEffect, useLayoutEffect, useRef, useState } from "react";
import PublisherBadge from "./PublisherBadge";
import { useSeen } from "../useSeen";
import { useIdleHint } from "../idleHints";
import { useAutoRotate } from "../useAutoRotate";

const SKEW = Math.tan((14 * Math.PI) / 180);
const HOVER_DELAY = 90;
const SWAP_MS = 560;
const HINT_MS = 950;
const HINT_STAGGER = 300;
// A tile's hint: how far along its path to the front it is at each moment
const HINT_STEPS = [[0, 0], [0.34, 0.15], [0.6, -0.025], [0.8, 0.04], [1, 0]];

// Slots are where tiles sit, front first. Units are percent of the tile area's width:
// center x and y, size relative to the front tile, and how far a tile drifts when the card is hovered.
const LAYOUTS = {
  four: {
    height: 58, tile: { w: 50, h: 49 },
    slots: [
      { x: 49, y: 29, s: 1, dx: 0, dy: 0 },
      { x: 16.5, y: 39, s: 0.62, dx: -7, dy: 5 },
      { x: 83, y: 15, s: 0.6, dx: 7, dy: -5 },
      { x: 80.5, y: 44.5, s: 0.52, dx: 7, dy: 6 },
    ],
  },
  two: {
    height: 52, tile: { w: 56, h: 50 },
    slots: [
      { x: 34.5, y: 26, s: 1, dx: 0, dy: 0 },
      { x: 76, y: 32, s: 0.74, dx: 7, dy: 4 },
    ],
  },
};

// Moves and zooms a photo inside its tile. `x` and `y` are percent of the tile's width and height.
// The shift happens in the tile's skewed space, so x makes up for the lean.
const frameStyle = ([x, y, zoom], tile) => {
  const dy = (y / 100) * tile.h;
  return { translate: `${(x / 100) * tile.w + SKEW * dy}cqw ${dy}cqw`, scale: String(zoom) };
};

const swapsOn = (el) => el.getAnimations().filter(a => a.id === "swap");
const lerp = (a, b, t) => a + (b - a) * t;

function readPose(el) {
  const cs = getComputedStyle(el);
  const [x, y = 0] = cs.translate.split(" ").map(parseFloat);
  return { x, y, s: parseFloat(cs.scale), z: Number(cs.zIndex) };
}

// The two tiles circle each other: both arcs bend the same way around their shared midpoint.
// An arc that would rise over the card's heading is flattened to stay near the tile area.
function orbit(from, to, grow, size) {
  const bend = { x: -(to.y - from.y) * 0.38, y: (to.x - from.x) * 0.38 };
  if (bend.y < 0) {
    const top = (from.y + to.y) / 2 + (size * (1 - (from.s + to.s) / 2 - grow)) / 2;
    const flatten = Math.min(1, Math.max(0, top + 8) / -bend.y);
    bend.x *= flatten;
    bend.y *= flatten;
  }
  return (t) => {
    const arc = Math.sin(Math.PI * t);
    return {
      translate: `${lerp(from.x, to.x, t) + bend.x * arc}px ${lerp(from.y, to.y, t) + bend.y * arc}px`,
      scale: lerp(from.s, to.s, t) + arc * grow,
      zIndex: t < 0.4 ? from.z : to.z,
    };
  };
}

// With `autoRotate`, the articles take turns in front on their own, and the card has no idle bounce.
export default function ArticleTiles({ articles, layout, autoRotate = false }) {
  const { height, tile, slots } = LAYOUTS[layout];
  // order[slot] is the article sitting in that slot
  const [order, setOrder] = useState(() => articles.map((_, i) => i));
  const [areaRef, seen] = useSeen();
  const [turnedItself, setTurnedItself] = useState(autoRotate);
  const tiles = useRef([]);
  const before = useRef(null);
  const hover = useRef({ timer: 0, slot: -1, restingSlot: -1, x: NaN, y: NaN, type: "mouse" });

  const front = articles[order[0]];
  const openArticle = (a) => window.open(a.url, "_blank", "noopener");

  // Each back tile in turn starts toward the front, then bounces back.
  // Only runs before the first swap, while tile 0 is still in front.
  const endHints = useIdleHint(areaRef, () => {
    const to = readPose(tiles.current[0]);
    tiles.current.slice(1).forEach((el, i) => {
      const at = orbit(readPose(el), to, 0.07, el.offsetHeight);
      const frames = HINT_STEPS.map(([offset, t]) => ({ offset, translate: at(t).translate, scale: at(t).scale, easing: "ease-in-out" }));
      el.animate(frames, { id: "hint", duration: HINT_MS, delay: i * HINT_STAGGER });
    });
  }, !autoRotate);

  const swapIn = (article, fromSlot = -1) => {
    before.current = tiles.current.map(readPose);
    // Animations started here have ids; the CSS ones don't
    tiles.current.forEach(el => el.getAnimations().filter(a => a.id).forEach(a => a.cancel()));
    hover.current.restingSlot = fromSlot;
    setOrder(prev => {
      const next = [...prev];
      const slot = prev.indexOf(article);
      [next[0], next[slot]] = [next[slot], next[0]];
      return next;
    });
  };

  const holdRotation = useAutoRotate(areaRef, autoRotate, () => {
    setTurnedItself(true);
    swapIn((order[0] + 1) % articles.length);
  });

  const bringForward = (article, fromSlot = -1) => {
    endHints();
    holdRotation();
    setTurnedItself(false);
    swapIn(article, fromSlot);
  };

  useLayoutEffect(() => {
    const from = before.current;
    before.current = null;
    if (!from || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    tiles.current.forEach((el, i) => {
      const to = readPose(el);
      if (Math.hypot(to.x - from[i].x, to.y - from[i].y) < 1 && to.s === from[i].s) return;
      const at = orbit(from[i], to, i === order[0] ? 0.07 : -0.05, el.offsetHeight);
      el.animate(Array.from({ length: 17 }, (_, k) => at(k / 16)), { id: "swap", duration: SWAP_MS, easing: "cubic-bezier(.4, 0, .15, 1)" });
    });
  }, [order]);

  useEffect(() => {
    const h = hover.current;
    return () => clearTimeout(h.timer);
  }, []);

  // Hovering is judged by the fixed slots, not the moving tiles, so tiles that trade places
  // under the pointer can't start another swap.
  const slotAt = (e) => {
    const r = areaRef.current.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * 100;
    const py = ((e.clientY - r.top) / r.width) * 100;
    return slots.findIndex(({ x, y, s }) =>
      Math.abs(py - y) <= (tile.h * s) / 2 && Math.abs(px - x + SKEW * (py - y)) <= (tile.w * s) / 2);
  };

  const onPointerMove = (e) => {
    const h = hover.current;
    // Browsers also send a move when content shifts under a still pointer
    if (e.pointerType === "touch" || (e.clientX === h.x && e.clientY === h.y)) return;
    h.x = e.clientX;
    h.y = e.clientY;
    const slot = slotAt(e);
    if (slot !== h.restingSlot) h.restingSlot = -1;
    if (slot === h.slot) return;
    clearTimeout(h.timer);
    h.slot = slot;
    if (slot > 0 && slot !== h.restingSlot) {
      h.timer = setTimeout(() => bringForward(order[slot], slot), HOVER_DELAY);
    }
  };

  const onPointerLeave = () => {
    const h = hover.current;
    clearTimeout(h.timer);
    h.slot = h.restingSlot = -1;
  };

  const onTileClick = (e, article) => {
    const h = hover.current;
    clearTimeout(h.timer);
    const byKeyboard = e.detail === 0;
    if (!byKeyboard && tiles.current.some(el => swapsOn(el).length > 0)) {
      // Mid-swap, a click where the pointer already rests is meant for the article it just picked
      if (h.type === "mouse" && [0, h.restingSlot].includes(slotAt(e))) openArticle(front);
      return;
    }
    if (article === order[0]) openArticle(front);
    else bringForward(article, !byKeyboard && h.type === "mouse" ? slotAt(e) : -1);
  };

  return (
    // Screen readers hear manual turns only, so the live region turns on once someone engages
    <div className={`article-tiles ${layout}`} onFocus={() => setTurnedItself(false)} onPointerDown={() => setTurnedItself(false)}>
      <div
        ref={areaRef}
        className={`tile-area${seen ? " seen" : ""}`}
        style={{ aspectRatio: `100 / ${height}` }}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        onPointerDown={e => { hover.current.type = e.pointerType; }}
      >
        <div className="tile-stage">
          {articles.map((a, i) => {
            const slot = order.indexOf(i);
            const { x, y, s, dx, dy } = slots[slot];
            return (
              <button
                key={a.url}
                ref={el => { tiles.current[i] = el; }}
                className={`tile tone-${a.tone}${slot === 0 ? " front" : ""}`}
                aria-label={`${slot === 0 ? "Open article" : "Show article"}: ${a.title}, ${a.publisher}`}
                onClick={e => onTileClick(e, i)}
                style={{
                  width: `${tile.w}cqw`, height: `${tile.h}cqw`, borderRadius: `${tile.h * 0.27}cqw`,
                  translate: `${x - tile.w / 2}cqw ${y - tile.h / 2}cqw`, scale: s, zIndex: slots.length - slot,
                  "--dx": `${dx / s}px`, "--dy": `${dy / s}px`, "--i": slot,
                }}
              >
                <img src={a.image} alt="" draggable="false" className={a.frames ? "framed" : undefined}
                  style={a.frames ? frameStyle(a.frames[slot], tile) : { objectPosition: a.focus }} />
              </button>
            );
          })}
        </div>
      </div>

      <a className="tile-story" href={front.url} target="_blank" rel="noreferrer" title={front.title} aria-live={turnedItself ? "off" : "polite"}>
        <span key={front.url} className="tile-story-in">
          <span className="tile-title">{front.title}</span>
          <span className="tile-meta">
            <PublisherBadge publisher={front.publisher} />
            <span className="tile-dots" aria-hidden="true">
              {articles.map((a, i) => <i key={a.url} className={i === order[0] ? "on" : undefined} />)}
            </span>
          </span>
        </span>
      </a>
    </div>
  );
}
