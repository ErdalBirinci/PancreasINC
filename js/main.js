/* ==========================================================================
   main.js — the shell. Owns the state, re-renders, and routes input.
   ========================================================================== */

import { createState, reduce, PHASE, ORDER_KEYS, dailySeed, resultText } from './state.js';
import { renderApp } from './ui.js';

const root = document.getElementById('app');

/** A shared seed can be pinned in the URL: #seed=20261201 */
function seedFromUrl() {
  const match = /seed=(\d+)/.exec(window.location.hash);
  return match ? Number(match[1]) : dailySeed();
}

let state = createState(seedFromUrl());

function paint(next, effect) {
  const prev = state;
  state = next;
  root.innerHTML = renderApp(state);

  if (effect === 'shake') {
    root.classList.remove('shake');
    void root.offsetWidth;
    root.classList.add('shake');
    window.setTimeout(() => root.classList.remove('shake'), 460);
  }

  // Shake once, on the transition into a failed ending.
  if (prev.phase !== PHASE.OVER && state.phase === PHASE.OVER && state.ending?.kind !== 'good') {
    root.classList.remove('shake');
    void root.offsetWidth;
    root.classList.add('shake');
    window.setTimeout(() => root.classList.remove('shake'), 460);
  }

  // Every screen change starts at the top, so the masthead is never half-scrolled.
  if (state.phase !== prev.phase) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function copyResult(button) {
  const text = resultText(state);
  const done = () => {
    button.textContent = 'COPIED';
    window.setTimeout(() => { button.textContent = 'COPY RESULT'; }, 1600);
  };

  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(done, () => fallback(text, done));
  } else {
    fallback(text, done);
  }
}

function fallback(text, done) {
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  try {
    document.execCommand('copy');
    done();
  } catch {
    button.textContent = 'COPY FAILED';
  }
  document.body.removeChild(area);
}

const acts = {
  start: () => reduce(state, { type: 'START' }),
  plan: (el) => reduce(state, { type: 'PLAN', order: el.dataset.order }),
  pick: (el) => reduce(state, { type: 'PICK', index: Number(el.dataset.index) }),
  buy: (el) => reduce(state, { type: 'BUY', key: el.dataset.key }),
  overtime: () => reduce(state, { type: 'OVERTIME' }),
  restart: () => reduce(state, { type: 'RESTART', seed: Date.now() >>> 0 }),
  copy: (el) => { copyResult(el); return state; },
};

root.addEventListener('click', (event) => {
  const el = event.target.closest('[data-act]');
  if (!el || el.disabled) return;
  const run = acts[el.dataset.act];
  if (!run) return;
  const next = run(el);
  if (next !== state) paint(next, el.dataset.act === 'start' ? 'shake' : null);
});

document.addEventListener('keydown', (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey) return;

  if (state.phase === PHASE.TITLE && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    paint(reduce(state, { type: 'START' }));
    return;
  }

  if (state.phase === PHASE.OVER && event.key === 'Enter') {
    event.preventDefault();
    paint(reduce(state, { type: 'RESTART', seed: Date.now() >>> 0 }));
    return;
  }

  const n = Number(event.key);
  if (!Number.isInteger(n) || n < 1 || n > 3) return;

  if (state.phase === PHASE.PLAN) {
    event.preventDefault();
    paint(reduce(state, { type: 'PLAN', order: ORDER_KEYS[n - 1] }));
  } else if (state.phase === PHASE.EVENT) {
    event.preventDefault();
    paint(reduce(state, { type: 'PICK', index: n - 1 }));
  }
});

paint(state);
