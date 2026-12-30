import { useEffect, useRef } from "react";

const INTERVAL = 5000;   // between automatic turns, and after the visitor leaves the card
const AFTER_USE = 10000; // after the visitor picks, taps or opens something in the card
const TICK = 200;

const reduced = matchMedia("(prefers-reduced-motion: reduce)");

// Calls `turn` every few seconds while `ref` is on screen and nobody is using the card around it.
// Returns a function that holds the next turn back after the visitor has used the card.
export function useAutoRotate(ref, enabled, turn) {
  const latest = useRef(turn);
  const clock = useRef({ due: 0 });
  useEffect(() => { latest.current = turn; });

  const hold = (ms = AFTER_USE) => { clock.current.due = Math.max(clock.current.due, performance.now() + ms); };

  useEffect(() => {
    if (!enabled) return;
    const card = ref.current.closest(".card");
    const c = clock.current;
    const wait = (ms) => { c.due = Math.max(c.due, performance.now() + ms); };
    let visible = false;
    let hovered = false;
    let pressed = false;
    c.due = performance.now() + INTERVAL;

    const onMove = (e) => { if (e.pointerType !== "touch") hovered = true; };
    const onLeave = (e) => {
      if (e.pointerType === "touch") return;
      hovered = false;
      wait(INTERVAL);
    };
    const onDown = () => { pressed = true; wait(AFTER_USE); };
    const onUp = () => {
      if (!pressed) return;
      pressed = false;
      wait(AFTER_USE);
    };
    const onUse = () => wait(AFTER_USE);
    const onBlur = () => wait(INTERVAL);

    const cardEvents = { pointerenter: onMove, pointermove: onMove, pointerleave: onLeave, pointerdown: onDown, keydown: onUse, click: onUse, focusout: onBlur };
    const windowEvents = { pointerup: onUp, pointercancel: onUp, blur: onUp };
    Object.entries(cardEvents).forEach(([type, fn]) => card.addEventListener(type, fn));
    Object.entries(windowEvents).forEach(([type, fn]) => addEventListener(type, fn));

    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.5 });
    observer.observe(ref.current);

    const timer = setInterval(() => {
      // Only keyboard focus holds it: a tap or click can leave focus behind on a tile
      const focused = card.contains(document.activeElement) && document.activeElement.matches(":focus-visible");
      if (!visible || hovered || pressed || focused || document.hidden || reduced.matches) {
        wait(INTERVAL);
        return;
      }
      const now = performance.now();
      if (now < c.due) return;
      c.due = now + INTERVAL;
      latest.current();
    }, TICK);

    return () => {
      clearInterval(timer);
      observer.disconnect();
      Object.entries(cardEvents).forEach(([type, fn]) => card.removeEventListener(type, fn));
      Object.entries(windowEvents).forEach(([type, fn]) => removeEventListener(type, fn));
    };
  }, [ref, enabled]);

  return hold;
}
