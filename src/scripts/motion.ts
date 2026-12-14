import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export {gsap, ScrollTrigger};

/** Motion runs only for people who have not asked their system to reduce it. */
export const MOTION = '(prefers-reduced-motion: no-preference)';

/** Writes text into an element one character at a time, as a tween that a timeline can hold. */
export function typeInto(element: HTMLElement, text: string, duration = text.length * 0.035) {
  const state = {count: 0};
  return gsap.to(state, {
    count: text.length,
    duration,
    ease: 'none',
    onStart: () => {
      element.textContent = '';
    },
    onUpdate: () => {
      element.textContent = text.slice(0, Math.round(state.count));
    },
  });
}

/** Counts a number up inside an element, keeping the number of decimals it is written with. */
export function countUp(element: HTMLElement, duration = 1.2) {
  const target = Number(element.dataset.count ?? element.textContent);
  const decimals = (element.dataset.count ?? element.textContent ?? '').split('.')[1]?.length ?? 0;
  const state = {value: 0};
  return gsap.to(state, {
    value: target,
    duration,
    ease: 'power2.out',
    onUpdate: () => {
      element.textContent = state.value.toFixed(decimals);
    },
  });
}
