// Page-load entrance for the home hero, timed from the reference recording
// (seconds from first paint). Background shows first; then the name rises
// letter by letter, the panel slides in from the right, the portrait rises
// from below, and the smaller pieces fade in last.

export const EASE = [0.16, 1, 0.3, 1] as const; // expo-out: fast start, long soft landing
export const EASE_NAME = [0.33, 1, 0.68, 1] as const; // cubic-out: the name glides up more evenly

export const intro = {
  name: { delay: 0, stagger: 0.03, duration: 0.85 },
  panel: { delay: 0.3, duration: 0.95 },
  portrait: { delay: 0.3, duration: 0.8 },
  actions: { delay: 0.7, duration: 0.7 },
  nav: { delay: 1.0, duration: 0.5 },
  resume: { delay: 1.2, duration: 0.6 },
};
