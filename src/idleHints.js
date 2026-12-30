import { useEffect, useRef } from "react";

const FIRST = 1500;    // wait after a card scrolls into view
const SPACING = 2000;  // between the starts of any two hints, so only one card moves at a time
const PERIOD = 8000;   // between hints on the same card
const REST = 3000;     // wait after the visitor leaves a card
const ROUNDS = 4;      // hints per card before they stop
const AWAY = 60000;    // no input for this long counts as leaving; coming back brings the hints back

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const hints = new Set();
let timer = 0;
let lastStart = 0;
let lastInput = { time: 0, x: NaN, y: NaN };

function tick() {
  const now = performance.now();
  if (document.hidden || reduced.matches || now - lastStart < SPACING) return;
  // Whoever has had the fewest hints goes next, in page order
  const [next] = [...hints]
    .filter(h => h.visible && !h.used && h.rounds > 0 && h.due <= now && !h.hovered && !h.card.matches(":focus-within"))
    .sort((a, b) => b.rounds - a.rounds);
  if (!next) return;
  lastStart = now;
  next.due = now + PERIOD;
  next.rounds--;
  next.play();
}

function onInput(e) {
  // Browsers also send a move when content shifts under a still pointer
  if (e.type === "pointermove" && e.clientX === lastInput.x && e.clientY === lastInput.y) return;
  const now = performance.now();
  if (now - lastInput.time > AWAY) hints.forEach(h => { h.rounds = ROUNDS; });
  lastInput = { time: now, x: e.clientX, y: e.clientY };
}

const INPUTS = ["pointermove", "pointerdown", "keydown", "wheel"];

function add(hint) {
  if (hints.size === 0) {
    timer = setInterval(tick, 250);
    INPUTS.forEach(type => addEventListener(type, onInput, { capture: true, passive: true }));
  }
  hints.add(hint);
}

function remove(hint) {
  hints.delete(hint);
  if (hints.size > 0) return;
  clearInterval(timer);
  INPUTS.forEach(type => removeEventListener(type, onInput, { capture: true }));
}

// Eases anything mid-hint back to rest from where it is, so a hover never starts with a jump.
function settle(card) {
  card.getAnimations({ subtree: true }).filter(a => a.id === "hint").forEach(a => {
    const el = a.effect.target;
    const { translate, rotate, scale } = getComputedStyle(el);
    a.cancel();
    el.animate([{ offset: 0, translate, rotate, scale }], { id: "settle", duration: 220, easing: "ease-out" });
  });
}

// Runs `play` now and then while the card around `ref` is on screen and nobody is using it.
// `play` starts animations with the id "hint" that change only translate, rotate or scale.
// Returns a function that ends the hints for good. With `enabled` false, the card never hints.
export function useIdleHint(ref, play, enabled = true) {
  const hint = useRef(null);
  const latest = useRef(play);
  useEffect(() => { latest.current = play; });

  useEffect(() => {
    if (!enabled) return;
    const card = ref.current.closest(".card");
    const h = hint.current = { card, play: () => latest.current(), rounds: ROUNDS, due: 0, visible: false, hovered: false, used: false };
    const wait = (ms) => { h.due = Math.max(h.due, performance.now() + ms); };
    const enter = () => { h.hovered = true; settle(card); };
    const leave = () => { h.hovered = false; wait(REST); };
    const focus = () => settle(card);
    const blur = () => wait(REST);
    card.addEventListener("pointerenter", enter);
    card.addEventListener("pointerleave", leave);
    card.addEventListener("focusin", focus);
    card.addEventListener("focusout", blur);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !h.visible) wait(FIRST);
      h.visible = entry.isIntersecting;
    }, { threshold: 0.6 });
    observer.observe(ref.current);
    add(h);
    return () => {
      remove(h);
      observer.disconnect();
      card.removeEventListener("pointerenter", enter);
      card.removeEventListener("pointerleave", leave);
      card.removeEventListener("focusin", focus);
      card.removeEventListener("focusout", blur);
    };
  }, [ref, enabled]);

  return () => { if (hint.current) hint.current.used = true; };
}
