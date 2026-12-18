export const EASE = [0.22, 1, 0.36, 1];

// Moves the --mx / --my variables to the pointer so a card can show a spotlight there
export function trackPointer(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}
